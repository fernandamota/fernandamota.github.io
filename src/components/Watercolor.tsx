import { useEffect, useRef } from 'react';
import signature from '../assets/images/aquarela/assinatura.webp';
import flower from '../assets/images/aquarela/flor.svg';
import arch from '../assets/images/aquarela/arco.webp';
import archSmall from '../assets/images/aquarela/arco-mobile.webp';
import leaves from '../assets/images/aquarela/folhas.webp';
import bench from '../assets/images/aquarela/banco.webp';

export function Signature() {
    const mark = useRef<SVGSVGElement>(null);
    useEffect(() => {
        try {
            if (localStorage.getItem('fm:assinatura')) return;
            mark.current?.classList.add('fm-draw');
            localStorage.setItem('fm:assinatura', '1');
        } catch { /* Sem armazenamento, mostramos a marca estática. */ }
    }, []);
    return (
        <svg ref={mark} className="fm-sign" viewBox="0 0 665 208" role="img" aria-label="Fernanda Mota">
            <defs>
                <mask id="flor" maskUnits="userSpaceOnUse" x="0" y="0" width="204" height="208">
                    <g stroke="white" fill="none" strokeLinecap="round">
                        <path pathLength="1" strokeWidth="19" d="M80 206 Q58 165 113 134 Q164 89 135 12" />
                        <path pathLength="1" strokeWidth="56" d="M57 172L117 162L90 125L165 111L180 66L128 76L143 16" />
                        <path pathLength="1" strokeWidth="17" d="M77 201 C-34 166 -10 16 103 16" />
                    </g>
                </mask>
            </defs>
            <image className="fm-traced-mark" href={flower} width="204" height="208" mask="url(#flor)" />
            <image className="fm-original" href={signature} width="665" height="208" />
        </svg>
    );
}

export function Scene() {
    const scene = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = scene.current;
        const cover = el?.parentElement;
        const arch = el?.querySelector<HTMLElement>('.fm-arch');
        if (!cover || !el || !arch) return;
        const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
        let raf = 0;
        let clientX = 0, clientY = 0;
        const frame = () => {
            raf = 0;
            const rect = cover.getBoundingClientRect();
            const x = (clientX - rect.left) / rect.width * 10 - 5;
            const y = (clientY - rect.top) / rect.height * 6 - 3;
            arch.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
        };
        const move = (event: PointerEvent) => {
            if (!media.matches || event.pointerType === 'touch' || !el.hasAttribute('data-visible')) return;
            clientX = event.clientX;
            clientY = event.clientY;
            if (!raf) raf = requestAnimationFrame(frame);
        };
        const clear = () => {
            cancelAnimationFrame(raf);
            raf = 0;
            arch.style.removeProperty('transform');
        };
        let inView = false;
        const sync = () => {
            const visible = inView && !document.hidden;
            el.toggleAttribute('data-visible', visible);
            if (!visible) clear();
        };
        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting && entry.intersectionRect.height > 0;
            sync();
        });
        observer.observe(el);
        document.addEventListener('visibilitychange', sync);
        cover.addEventListener('pointermove', move);
        cover.addEventListener('pointerleave', clear);
        media.addEventListener('change', clear);
        return () => {
            observer.disconnect();
            document.removeEventListener('visibilitychange', sync);
            cover.removeEventListener('pointermove', move);
            cover.removeEventListener('pointerleave', clear);
            media.removeEventListener('change', clear);
            clear();
        };
    }, []);
    return (
        <div className="fm-scene" ref={scene} aria-hidden="true">
            <div className="fm-arch">
                <picture>
                    <source media="(max-width: 760px)" srcSet={archSmall} />
                    <img src={arch} alt="" fetchPriority="high" />
                </picture>
                <div className="fm-garden">
                    <img className="fm-leaves" src={leaves} alt="" />
                    <i /><i /><i /><i />
                </div>
            </div>
            <div className="fm-garden"><img className="fm-bench" src={bench} alt="" /></div>
            <div className="fm-fall">
                {[0, 1].map(leaf => (
                    <svg className="fm-dry-leaf" key={leaf} viewBox="0 0 26 20" focusable="false">
                        <path fill="currentColor" d="M2 15C5 8 4 5 11 4c4-1 7 1 13-2-1 6-3 8-5 11-4 4-11 5-17 2Z" />
                        <path fill="none" stroke="#784127" strokeWidth=".8" strokeLinecap="round" d="M1 17C8 13 11 12 21 5m-11 7 1-5m3 3 4 1" />
                    </svg>
                ))}
            </div>
        </div>
    );
}

// Draw in document coordinates so the line follows the actual sections, even after a FAQ opens.
export function Thread() {
    const line = useRef<SVGPathElement>(null);
    useEffect(() => {
        const stroke = line.current;
        const main = stroke?.closest('main');
        if (!main || !stroke) return;
        const layout = () => {
            const w = main.clientWidth;
            const narrow = w <= 760;
            const y = (id: string) => main.querySelector<HTMLElement>(id)!.offsetTop;
            const a = y('#comeco'), b = y('#sobre'), c = y('#trabalho'), d = y('#duvidas'), e = y('#contato');
            const left = (w - main.querySelector<HTMLElement>('.fm-width')!.offsetWidth) * .28;
            const r = w - left;
            const x = narrow ? left + 35 : w * .16;
            const end = e + (narrow ? 30 : 138);
            const shape = `M${w * .8} ${a * .84}
                C${w} ${a * .85} ${r} ${a} ${r} ${a + 104}
                S${w - 2} ${b - 42} ${w * .68} ${b - 16}
                C${w * .4} ${b + 8} ${left} ${b - 65} ${left} ${b + (c-b)*.42}
                C${left} ${c - 60} ${narrow ? left : w * .33} ${c - 70} ${narrow ? left : w * .2} ${c - 12}
                S${left} ${c + 94} ${left} ${c + 172}
                C${left + Math.min(22, left)} ${d - 90} 0 ${d - 140} ${left} ${d + 27}
                S${Math.max(2, left - 35)} ${e - 10} ${x} ${end}
                q-28 -4 -29 -35 q27 10 29 35 q16 -31 37 -26 q-8 28 -37 26`;
            if (stroke.getAttribute('d') !== shape) stroke.setAttribute('d', shape);
        };
        layout();
        const observer = new ResizeObserver(layout);
        observer.observe(main);
        for (const section of main.querySelectorAll(':scope > section')) observer.observe(section);
        return () => observer.disconnect();
    }, []);
    return <svg aria-hidden="true" className="fm-thread"><path ref={line} /></svg>;
}