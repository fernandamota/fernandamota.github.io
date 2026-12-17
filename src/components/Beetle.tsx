import { useEffect, useRef } from 'react';

// A single decorative sprite: no work on scroll frames, only on heading entry.
export default function Beetle() {
    const ref = useRef<HTMLSpanElement>(null);
    useEffect(() => {
        const sprite = ref.current;
        const main = sprite?.closest('main');
        if (!sprite || !main) return;
        const media = matchMedia('(prefers-reduced-motion: reduce)');
        const titles = Array.from(main.querySelectorAll<HTMLHeadingElement>('section[id] h2'));
        const visible = new Set<HTMLHeadingElement>();
        const visited = new Set<HTMLHeadingElement>();
        let current: HTMLHeadingElement | undefined;
        let pending: HTMLHeadingElement | undefined;
        let flight: Animation | undefined;
        let delay = 0;
        let fromLogo = true;
                const position = (title: HTMLHeadingElement) => {
            const heading = title.getBoundingClientRect();
            const range = document.createRange();
            range.selectNodeContents(title.querySelector('em') ?? title);
            const tail = Array.from(range.getClientRects()).pop() ?? heading;
            const width = sprite.offsetWidth;
            const along = tail.top + tail.height * .28;
            const center = Math.max(heading.left, tail.left - width * .62);
            // Rest on the last words of the italic, feet planted on the letter line.
            const west = Math.min(center, document.documentElement.clientWidth - width - 5);
            // Alternate perched sides between stops so the journey has real horizontal legs
            // and the profile mirrors when flying right to left.
            const east = Math.min(tail.right - width * .5, document.documentElement.clientWidth - width - 5);
            return {
                x: titles.indexOf(title) % 2 === 0 ? west : east,
                y: along,
            };
        };
        const place = (x: number, y: number, angle: number, size = 1) => {
            const rect = main.getBoundingClientRect();
            return `translate(${x - rect.left}px, ${y - rect.top}px) rotate(${angle}deg) scale(${size})`;
        };
        const park = () => {
            if (!current || flight || media.matches || pending) return;
            const { x, y } = position(current);
            sprite.style.transform = place(x, y, sprite.hasAttribute('data-facing-left') ? 8 : -8);
        };
        const stop = () => {
            window.clearTimeout(delay);
            delay = 0;
            if (flight) {
                flight.cancel();
                flight = undefined;
                delete sprite.dataset.flying;
                if (!current) sprite.hidden = true;
                else park();
            }
            pending = undefined;
        };
        const fly = (title: HTMLHeadingElement) => {
            if (!visible.has(title) || visited.has(title) || media.matches || document.hidden) return;
            const previous = current ? sprite.getBoundingClientRect() : null;
            sprite.hidden = false;
            const { x, y } = position(title);
            const logo = main.parentElement?.querySelector('.fm-sign')?.getBoundingClientRect();
            const from = fromLogo && logo ? {
                x: logo.left + logo.width * .147 - sprite.offsetWidth / 2,
                y: logo.top + logo.height * .61 - sprite.offsetHeight / 2,
            } : previous && previous.top > 60 && previous.top < innerHeight - 30 ? { x: previous.x, y: previous.y }
                : { x: Math.max(6, x - 74), y: Math.max(74, y - 70) };
            const direction = x < from.x - 6 ? -1 : 1;
                        const along = (part: number) => from.x + (x - from.x) * part;
            const crown = Math.max(48, Math.min(from.y, y) - 35);
            sprite.toggleAttribute('data-facing-left', direction < 0);
            sprite.dataset.flying = '';
            // Hind-leg launch → powered flight → legs touch down before the body settles.
            flight = sprite.animate([
                { transform: place(from.x, from.y, -12, fromLogo ? .77 : 1), opacity: fromLogo ? 0 : 1, offset: 0, easing: 'ease-in' },
                { transform: place(along(.035), from.y + 2, -5, .96), opacity: 1, offset: .08, easing: 'cubic-bezier(.12,.75,.32,1)' },
                { transform: place(along(.24), crown, -24 * direction), opacity: 1, offset: .25, easing: 'ease-in-out' },
                { transform: place(along(.72), crown + (y - crown) * .24, -10 * direction), opacity: 1, offset: .63, easing: 'ease-out' },
                { transform: place(x - 5 * direction, y - 8, 3 * direction), opacity: 1, offset: .86, easing: 'ease-out' },
                { transform: place(x, y, -9), opacity: 1, offset: 1 },
            ], { duration: 790, fill: 'forwards' });
            flight.onfinish = () => {
                const finished = flight;
                flight = undefined;
                pending = undefined;
                current = title;
                visited.add(title);
                fromLogo = false;
                sprite.dataset.landed = title.closest('section')!.id;
                delete sprite.dataset.flying;
                park();
                finished?.cancel();
            };
        };
        const select = () => {
            const next = [...visible].filter(title => !visited.has(title))
                .sort((a, b) => Math.abs(a.getBoundingClientRect().top - innerHeight * .43)
                    - Math.abs(b.getBoundingClientRect().top - innerHeight * .43))[0];
            if (next === pending) return;
            stop();
            if (!next || media.matches || document.hidden) return;
            pending = next;
            delay = window.setTimeout(() => fly(next), 190);
        };
        const entry = new IntersectionObserver(entries => {
            for (const e of entries) {
                const title = e.target as HTMLHeadingElement;
                if (e.isIntersecting) visible.add(title);
                else visible.delete(title);
            }
            select();
        }, { rootMargin: '-18% 0px -35% 0px' });
        const layout = new ResizeObserver(park);
        const sync = () => {
            stop();
            if (media.matches || document.hidden) sprite.hidden = true;
            else {
                if (current) { sprite.hidden = false; park(); }
                select();
            }
        };
        titles.forEach(title => entry.observe(title));
        layout.observe(main);
        titles.forEach(title => layout.observe(title));
        media.addEventListener('change', sync);
        document.addEventListener('visibilitychange', sync);
        return () => {
            entry.disconnect();
            layout.disconnect();
            media.removeEventListener('change', sync);
            document.removeEventListener('visibilitychange', sync);
            stop();
        };
    }, []);
    return (
        <span className="fm-beetle" ref={ref} hidden aria-hidden="true">
            <svg viewBox="0 0 64 64" focusable="false">
                {/* Cached to keep flights off the main thread. */}
                {/* True side view: the far wing is a faint overlap, never a symmetrical pair. */}
                <g className="fm-beetle-wing-deploy" opacity="0" transform="translate(39 34)">
                    <g className="fm-beetle-wing-stroke" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M0 0C-12 1-27-4-34-16c11-3 27 1 34 16Z" fill="#efdbc1" stroke="#81907c" strokeWidth=".8" opacity=".57" />
                        <path d="M0 0C-10 2-27 0-37-13c8-5 23-6 34 5Z" fill="#fff1d8" fillOpacity=".82" stroke="#68786c" strokeWidth="1" />
                        <path d="M-35-13C-19-13-12-7-1-1m-23-10-2 5m11-2-3 5" fill="none" stroke="#8d9a81" strokeWidth=".7" opacity=".75" />
                    </g>
                </g>
                <g stroke="#536252" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m43 39 6 5 1 6m-12-9 2 6-2 7" />
                    <g className="fm-beetle-hind-leg">
                        <path d="M32 40l-8 7-7 8 5 2" />
                        <path d="M34 41l-7 8-5 6" stroke="#9a7d64" strokeWidth=".9" />
                    </g>
                </g>
                <path d="M19 42c5-9 15-13 24-10 5 1 7 4 6 7-1 4-7 7-14 9-7 2-13 1-16-1Z" fill="#dce0c5" stroke="#526253" strokeWidth="1.2" />
                <path d="M45 37c4-4 9-3 10 1 2 4-1 7-5 7l-5-2Z" fill="#e9c4ab" stroke="#6e6151" strokeWidth="1.2" />
                <path d="m52 38 4-3m-2 5 4-1" fill="none" stroke="#5f6050" strokeWidth=".8" strokeLinecap="round" />
                <circle cx="52" cy="39" r=".9" fill="#3e5143" />
                {/* The arched ivory pronotum and its three terracotta brush marks stay rigid. */}
                <path d="M11 43C10 30 18 19 29 13c9-5 16-4 21 2 5 6 6 14 3 20-7-4-13 0-19 3-8 4-15 8-23 5Z" fill="#f6e9d3" stroke="#455e50" strokeWidth="1.45" />
                <path d="M12 41c1-12 8-23 18-27 8-4 16-3 21 3" fill="none" stroke="#a4b29b" strokeWidth="1.05" strokeLinecap="round" />
                <path d="M34 15c10-3 16 5 18 14-4-3-6-7-12-9-2-1-5-3-6-5Z" fill="#cc6653" />
                <path d="M24 23c4 1 9 5 10 9 1 4-3 6-5 3-3-3-3-7-5-12Z" fill="#d07660" />
                <path d="M16 32c3 1 6 4 7 6 1 3-2 5-4 3-3-2-4-5-3-9Z" fill="#ce7865" />
                <path d="M13 42c8-5 18-9 28-11 4-1 7 0 8 2-9 2-13 7-22 11-6 3-11 5-14 4-3-1-3-4 0-6Z" fill="#efe6ce" stroke="#62705b" strokeWidth="1.1" />
                <path d="M18 46c7-2 15-7 21-10" fill="none" stroke="#a1a286" strokeWidth=".85" strokeLinecap="round" />
            </svg>
        </span>
    );
}
