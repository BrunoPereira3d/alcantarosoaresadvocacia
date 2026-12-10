/**
 * Design note — página da live completa (link da bio dos reels). Mesmo sistema da Home: vinho, papel quente,
 * carvão e dourado. O player só carrega o YouTube (domínio youtube-nocookie) depois do clique — antes disso
 * nenhum script ou cookie de terceiros. Os temas abrem o vídeo no trecho de cada reel.
 */
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Instagram, MessageCircle, Play } from "lucide-react";

const VIDEO_ID = "VrQ07N_tJls";
// A live abre com uma contagem regressiva de ~3min23s; o botão principal pula direto para o início da conversa.
const INICIO_CONVERSA = 203;

const assets = {
  logoOnDark: "/assets/logo-horizontal-fundo-escuro.webp",
  portrait: "/assets/cintia-portrait.webp",
};

// Início de cada tema na live (segundos), na ordem da conversa — os mesmos trechos dos reels.
const topics = [
  { start: 860, title: "Responder o chefe com joinha no domingo conta como hora extra?" },
  { start: 1105, title: "Atestado médico e foto na praia: qual é o risco?" },
  { start: 1274, title: "“Eu sempre fiz assim e nunca deu nada.”" },
  { start: 1290, title: "A foto com seis dedos: quando a prova digital é questionada" },
  { start: 1550, title: "Se o grupo da firma fosse analisado por um juiz, quem sobreviveria?" },
  { start: 2376, title: "Reforma tributária: por que o pequeno do Simples pode perder clientes" },
  { start: 2674, title: "A testemunha orientada e a polícia na audiência" },
  { start: 3160, title: "Cargo de confiança que é só nome bonito" },
  { start: 3375, title: "Reunião que podia ser um e-mail gera indenização?" },
  { start: 3670, title: "Não esconda o puxadinho do seu advogado" },
];

const whatsappUrl = `https://wa.me/5511964189875?text=${encodeURIComponent(
  "Olá! Assisti à live da Dra. Cintia e gostaria de conversar com a Alcântaro Soares Advocacia.",
)}`;

const clock = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
};

export default function Live() {
  const [start, setStart] = useState<number | null>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("has-motion");
  }, []);

  const play = (at: number) => {
    setStart(at);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="site-shell live-page">
      <header className="topbar topbar--scrolled">
        <div className="topbar__inner page-shell">
          <a href="/" className="brand" aria-label="Alcântaro Soares Advocacia — página inicial">
            <img src={assets.logoOnDark} alt="Alcântaro Soares Advocacia" width={2400} height={795} decoding="async" fetchPriority="high" />
          </a>
          <a className="nav-cta live-nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
            Fale conosco <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <main>
        <section className="live-hero" aria-labelledby="live-title">
          <div className="page-shell live-hero__inner">
            <div className="section-bar section-bar--gold"><span>Live completa · entrevista ao vivo</span></div>
            <h1 id="live-title">Direito do trabalho <em>sem rodeios.</em></h1>
            <p>
              A conversa inteira com a Dra. Cintia Alves Soares, de onde saíram os nossos reels: hora extra, atestado,
              prova digital, cargo de confiança, audiências e reforma tributária.
            </p>

            <div className="live-player" ref={playerRef}>
              {start === null ? (
                <button type="button" className="live-player__cover" onClick={() => play(INICIO_CONVERSA)} aria-label="Assistir à live completa">
                  <img src={assets.portrait} alt="" width={1536} height={2048} decoding="async" />
                  <span className="live-player__label">
                    <span className="live-player__play"><Play size={26} fill="currentColor" /></span>
                    <span>
                      <b>Assistir à live completa</b>
                      <small>1h30 · o vídeo abre aqui, pelo YouTube</small>
                    </span>
                  </span>
                </button>
              ) : (
                <iframe
                  key={start}
                  src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&start=${start}`}
                  title="Live completa com a Dra. Cintia Alves Soares"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              )}
            </div>
          </div>
        </section>

        <section className="live-topics" aria-labelledby="topics-title">
          <div className="page-shell live-topics__inner">
            <div className="section-heading section-heading--compact">
              <div className="section-bar"><span>Temas da conversa</span></div>
              <h2 id="topics-title">Vá direto ao <em>trecho.</em></h2>
              <p>Veio por um reel? Escolha o tema e o vídeo começa nesse ponto.</p>
            </div>
            <ol className="live-topics__list">
              {topics.map((topic) => (
                <li key={topic.start}>
                  <button type="button" onClick={() => play(topic.start)}>
                    <span className="live-topics__time">{clock(topic.start)}</span>
                    <span className="live-topics__title">{topic.title}</span>
                    <Play size={16} />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact" aria-labelledby="live-contact-title">
          <div className="page-shell contact__inner">
            <div className="contact__copy">
              <div className="section-bar section-bar--gold"><span>Contato</span></div>
              <h2 id="live-contact-title">Algum desses casos parece com o da sua <em>empresa?</em></h2>
            </div>
            <div className="contact__actions">
              <a className="button button--sand" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Conversar pelo WhatsApp <ArrowUpRight size={17} />
              </a>
              <a className="contact__email" href="/">Conheça o escritório <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page-shell footer__inner">
          <div className="footer__top live-footer__top">
            <img className="footer__logo" src={assets.logoOnDark} alt="Alcântaro Soares Advocacia" width={2400} height={795} loading="lazy" decoding="async" />
            <div className="footer__socials">
              <a href="https://www.instagram.com/alcantaro.soares.advocacia/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
            </div>
          </div>
          <div className="footer__lower"><span>© {new Date().getFullYear()} Alcântaro Soares Advocacia.</span><span>Compliance Trabalhista &amp; LGPD</span></div>
        </div>
      </footer>
    </div>
  );
}
