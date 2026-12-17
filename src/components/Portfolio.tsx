import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faFileAlt, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp, faInstagram } from '@fortawesome/free-brands-svg-icons';
import './Portfolio.css';
import { Scene, Signature, Thread } from './Watercolor';
import Beetle from './Beetle';
import logo from '../assets/images/aquarela/logo.webp';
import portrait from '../assets/images/aquarela/fernanda.webp';
import pause from '../assets/images/aquarela/pausa.webp';
import message from '../assets/images/aquarela/mensagem.webp';

import sentir from '../assets/images/aquarela/sentir.webp';
import brincar from '../assets/images/aquarela/brincar.webp';
import ritmos from '../assets/images/aquarela/ritmos.webp';
import porta from '../assets/images/aquarela/porta.webp';
import escuta from '../assets/images/aquarela/escuta.webp';
import livros from '../assets/images/aquarela/livros.webp';

const phone = '5581981297306';
const whatsapp = `https://wa.me/${phone}`;
const background = [
    {
        title: 'Abordagem', art: escuta,
        text: 'Trabalho com a Gestalt-terapia. Nas sessões, prestamos atenção ao que você sente, pensa e percebe no corpo enquanto fala sobre o que está vivendo. É uma forma de entender como você se relaciona consigo e com as outras pessoas.',
    },
    {
        title: 'Experiência', art: brincar,
        text: 'Na AACD e no consultório, acompanho crianças, adolescentes e adultos. Tenho experiência com pessoas com deficiência física e com pessoas neurodivergentes, incluindo pessoas autistas e com TDAH.',
    },
    {
        title: 'Formação', art: livros,
        text: 'Sou graduada em Psicologia pela Universidade Federal de Alagoas, com pós-graduações em Neuropsicologia e Transtorno do Espectro Autista (TEA). Tenho formação em Gestalt-terapia e capacitações em TEACCH e ABA.',
    },
];

const faqData = [
    { question: 'Como funciona a primeira consulta?', answer: 'Começamos com uma conversa. Você pode me contar o que motivou a busca por terapia e perguntar como trabalho. Ao final, conversamos sobre a possibilidade de continuar o acompanhamento.' },
    { question: 'O atendimento é presencial ou online?', answer: 'Atendo presencialmente em Recife e também online. Na hora de marcar, me conte qual formato você prefere.' },
    { question: 'Quanto tempo dura cada sessão?', answer: 'Em geral, as sessões duram 50 minutos e acontecem uma vez por semana. Podemos ajustar a frequência de acordo com suas necessidades.' },
    { question: 'Você aceita plano de saúde?', answer: 'Os atendimentos são particulares. Forneço recibo para que você possa solicitar o reembolso ao seu plano, conforme as condições do contrato.' },
];

const paths = [
    {
        title: 'Quero entender melhor o que sinto', art: sentir,
        text: 'Podemos começar por uma situação do seu dia que ficou na memória. O que você percebeu naquele momento? Não é preciso dar nome a tudo agora.',
    },
    {
        title: 'Procuro terapia para meu filho', art: brincar,
        text: 'O que mudou em casa ou na escola? Você pode me contar o que percebeu e perguntar como funciona o acompanhamento de crianças e adolescentes.',
    },
    {
        title: 'Quero saber sobre neurodivergência', art: ritmos,
        text: 'Tenho experiência com pessoas autistas e com TDAH. Podemos conversar sobre como você prefere se comunicar e o que ajuda ou dificulta sua rotina.',
    },
    {
        title: 'Estou pensando em começar a terapia', art: porta,
        text: 'Você pode começar com uma pergunta, até mesmo sobre horários ou valores. Na primeira conversa, também há espaço para conhecer meu jeito de trabalhar.',
    },
];

type Page = { title: string; art: string; text: string };

function Paintings({ pages, current }: { pages: Page[]; current: number }) {
    return (
        <div className="fm-paintings" aria-hidden="true">
            {pages.map(({ art }) => (
                <img key={art} src={art} data-active={pages[current].art === art} alt="" loading="lazy" />
            ))}
        </div>
    );
}

function FirstSteps() {
    const [step, setStep] = useState(0);
    return (
        <section id="comeco" className="fm-width fm-steps" aria-labelledby="motivo">
            <div data-reveal>
                <p className="fm-label">Por onde começar</p>
                <h2 id="motivo">O que trouxe <em>você até aqui?</em></h2>
                <div className="fm-reasons" role="group" aria-labelledby="motivo">
                    {paths.map(({ title }, i) => (
                        <button key={title} aria-pressed={step === i} aria-controls="acolhimento" onClick={() => setStep(i)}>
                            {title}<FontAwesomeIcon icon={faArrowRight} />
                        </button>
                    ))}
                </div>
            </div>
            <div className="fm-response" data-reveal>
                <Paintings pages={paths} current={step} />
                <div id="acolhimento" aria-live="polite" aria-atomic="true"><p key={step}>{paths[step].text}</p></div>
            </div>
        </section>
    );
}

function Notebook() {
    const [page, setPage] = useState(0);
    return (
        <section id="trabalho" className="fm-width fm-work" aria-labelledby="caderno">
            <h2 id="caderno">Conheça <em>meu trabalho</em></h2>
            <div className="fm-choices" role="group" aria-labelledby="caderno">
                {background.map(({ title }, i) => (
                    <button key={title} aria-pressed={page === i} aria-controls="percurso" onClick={() => setPage(i)}>{title}</button>
                ))}
            </div>
            <div className="fm-book" data-reveal>
                <Paintings pages={background} current={page} />
                <div id="percurso" aria-live="polite" aria-atomic="true">
                    <p className="fm-label">Capítulo 0{page + 1}</p>
                    <h3>Minha {background[page].title.toLowerCase()}</h3>
                    <p key={page}>{background[page].text}</p>
                </div>
            </div>
        </section>
    );
}

function Portfolio() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        document.title = 'Fernanda Mota | Psicóloga em Recife e online';
    }, []);
    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const media = matchMedia('(prefers-reduced-motion: reduce)');
        const observer = new IntersectionObserver(entries => {
            entries.forEach(({ target, isIntersecting }) => {
                if (!isIntersecting) return;
                target.setAttribute('data-in', '');
                observer.unobserve(target);
            });
        });
        const syncMotion = () => {
            observer.disconnect();
            root.classList.toggle('fm-motion', !media.matches);
            root.querySelectorAll('[data-reveal]:not([data-in])').forEach(node => {
                if (media.matches) node.setAttribute('data-in', '');
                else observer.observe(node);
            });
        };
        const header = root.querySelector('header')!;
        const links = Array.from(header.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]'));
        const sections = links.map(link => root.querySelector(link.hash)!);
        const mark = header.querySelector<HTMLElement>('.fm-marker')!;
        let frame = 0;
        let active = -1;
        let compact = false;
        let positions: number[] = [];
        let metrics: { width: number; left: number }[] = [];
        const update = () => {
            frame = 0;
            const y = window.scrollY;
            const nextCompact = y > 24;
            if (nextCompact !== compact) {
                compact = nextCompact;
                header.toggleAttribute('data-scrolled', compact);
            }
            const firstBelow = positions.findIndex(top => top > y + innerHeight * .4);
            const next = (firstBelow < 0 ? positions.length : firstBelow) - 1;
            if (active !== next) {
                links[active]?.removeAttribute('aria-current');
                links[next]?.setAttribute('aria-current', 'location');
                active = next;
            }
            const { width = 0, left = 0 } = metrics[active] ?? {};
            const transform = `translateX(${left}px) scaleX(${width})`;
            if (mark.style.transform !== transform) mark.style.transform = transform;
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        const measure = () => {
            const y = window.scrollY;
            positions = sections.map(section => section.getBoundingClientRect().top + y);
            metrics = links.map(link => ({ width: link.offsetWidth, left: link.offsetLeft }));
            schedule();
        };
        const resize = new ResizeObserver(measure);
        resize.observe(root);
        resize.observe(header.querySelector('nav')!);
        for (const section of root.querySelectorAll('main > section')) resize.observe(section);
        media.addEventListener('change', syncMotion);
        window.addEventListener('scroll', schedule, { passive: true });
        syncMotion();
        measure();
        return () => {
            observer.disconnect();
            resize.disconnect();
            cancelAnimationFrame(frame);
            media.removeEventListener('change', syncMotion);
            window.removeEventListener('scroll', schedule);
        };
    }, []);

    return (
        <div className="fm" lang="pt-BR" id="inicio" ref={rootRef}>
            <header className="fm-top fm-width" onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
            }} onKeyDown={event => {
                if (event.key === 'Escape' && menuOpen) {
                    setMenuOpen(false);
                    event.currentTarget.querySelector('button')?.focus();
                }
            }}>
                <a href="#inicio" onClick={() => setMenuOpen(false)}>
                    <Signature />
                </a>
                <button className="fm-menu" aria-controls="navegacao" aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Fechar' : 'Menu'}<span /></button>
                <nav id="navegacao" aria-label="Principal" data-open={menuOpen} onClick={() => setMenuOpen(false)}>
                    <span className="fm-marker" aria-hidden="true" />
                    <a href="#comeco">Por onde começar</a>
                    <a href="#sobre">Sobre mim</a>
                    <a href="#trabalho">Meu trabalho</a>
                    <a href="#duvidas">Dúvidas</a>
                    <a href="#contato">Contato</a>
                    <a className="fm-link" href={whatsapp}><FontAwesomeIcon icon={faWhatsapp} /> WhatsApp</a>
                </nav>
            </header>
            <main>
                <Thread />
                <Beetle />
                <section className="fm-cover">
                    <Scene />
                    <div className="fm-width">
                        <div className="fm-copy">
                            <p className="fm-label">Psicoterapia em Recife e online</p>
                            <h1 className="fm-h1">
                                <span className="fm-line"><span>Um espaço para</span></span>
                                <span className="fm-line"><em>falar de você.</em></span>
                            </h1>
                            <p>Sou Fernanda Mota, psicóloga. Atendo crianças, adolescentes e adultos. Aqui, você pode começar pelo que quiser contar, no seu tempo.</p>
                            <a href={whatsapp} className="fm-button">Conversar pelo WhatsApp <FontAwesomeIcon icon={faArrowRight} /></a>
                        </div>
                    </div>
                </section>
                <FirstSteps />
                <section className="fm-width fm-about" id="sobre">
                    <div className="fm-portrait" data-reveal>
                        <span aria-hidden="true" />
                        <img src={portrait} alt="Fernanda Mota, psicóloga" width="400" height="400" />
                    </div>
                    <div data-reveal data-reveal-group>
                        <p className="fm-label">Psicóloga · CRP 02/21789</p>
                        <h2>Olá, sou a <em>Fernanda.</em></h2>
                        <p>Atendo crianças, adolescentes e adultos em Recife e online. Meu trabalho na AACD e no consultório inclui o acompanhamento de pessoas com deficiência física e de pessoas neurodivergentes.</p>
                        <p>Na Gestalt-terapia, há espaço para prestar atenção ao que acontece enquanto você conta sua história. Às vezes, vale parar um instante e perceber como é falar disso aqui, agora.</p>
                        <a href="#trabalho" className="fm-ink">Conheça meu trabalho <FontAwesomeIcon icon={faArrowRight} /></a>
                    </div>
                </section>
                <Notebook />
                <section id="duvidas" className="fm-questions">
                    <div className="fm-width fm-faq">
                        <div data-reveal data-reveal-group>
                            <p className="fm-label">Sobre o atendimento</p>
                            <h2>Como funciona <em>a terapia?</em></h2>
                            <div className="faq-container">
                                {faqData.map(({ question, answer }, index) => {
                                    const expanded = openFaq === index;
                                    const id = `resposta-${index}`;
                                    return (
                                        <div key={question} className="faq-item">
                                            <button className="faq-question" aria-controls={id} aria-expanded={expanded}
                                                onClick={() => setOpenFaq(expanded ? null : index)}>
                                                {question}<span className="fm-plus" aria-hidden="true" />
                                            </button>
                                            <div className="faq-answer" id={id} aria-hidden={!expanded}>
                                                <div><p>{answer}</p></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                        <img src={pause} data-reveal data-reveal-wipe loading="lazy" width="690" height="1010" alt="" />
                    </div>
                </section>
                <section className="fm-width fm-contact" id="contato">
                    <img src={message} data-reveal data-reveal-wipe loading="lazy" alt="" width="561" height="943" />
                    <div data-reveal data-reveal-group>
                        <p className="fm-label">Contato</p>
                        <h2>Vamos <em>conversar?</em></h2>
                        <p>Para saber sobre horários ou tirar uma dúvida, me escreva pelo WhatsApp ou por e-mail.</p>
                        <a className="fm-button" href={whatsapp}><FontAwesomeIcon icon={faWhatsapp} /> Chamar no WhatsApp</a>
                        <a href="mailto:psicofernanda85@gmail.com"><FontAwesomeIcon icon={faEnvelope} /> psicofernanda85@gmail.com</a>
                        <a href={`tel:+${phone}`}><FontAwesomeIcon icon={faPhone} /> (81) 98129-7306</a>
                        <a href="https://instagram.com/fernandamotapsi"><FontAwesomeIcon icon={faInstagram} /> @fernandamotapsi</a>
                    </div>
                </section>
            </main>
            <footer className="fm-width" data-reveal>
                <a href="#inicio"><img src={logo} width="449" height="419" alt="Fernanda Mota" /></a>
                <span>Psicóloga · CRP 02/21789</span>
                <Link to="/client-contact">Cadastro após agendamento</Link>
                <Link to="/gerar-contrato"><FontAwesomeIcon icon={faFileAlt} /> Gerador de contrato para psicólogos</Link>
                <a href="#inicio">Voltar ao topo ↑</a>
            </footer>
        </div>
    );
}

export default Portfolio;