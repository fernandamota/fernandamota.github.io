import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import routes from '../seo/routes.json';

import professional from '../seo/professional.json';

const homeSchema = JSON.stringify(professional);

export default function RouteMetadata() {
    const { pathname } = useLocation();
    useEffect(() => {
        const path = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
        const known = routes[path as keyof typeof routes];
        const page = known ?? { ...routes['/'], robots: 'noindex, follow' };
        document.title = page.title;
        document.documentElement.lang = 'pt-BR';
        const set = (selector: string, content: string) => {
            document.querySelector(selector)?.setAttribute('content', content);
        };
        set('meta[name="robots"]', page.robots);
        set('meta[name="description"]', page.description);
        set('meta[property="og:title"]', page.title);
        set('meta[property="og:description"]', page.description);
        set('meta[property="og:url"]', page.canonical);
        set('meta[name="twitter:title"]', page.title);
        set('meta[name="twitter:description"]', page.description);
        set('meta[name="twitter:url"]', page.canonical);
        document.querySelector('link[rel="canonical"]')?.setAttribute('href', page.canonical);
        if (path !== '/') document.getElementById('professional-data')?.remove();
        else if (homeSchema && !document.getElementById('professional-data')) {
            const script = document.createElement('script');
            script.id = 'professional-data';
            script.type = 'application/ld+json';
            script.textContent = homeSchema;
            document.head.append(script);
        }
    }, [pathname]);
    return null;
}
