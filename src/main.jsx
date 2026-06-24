import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import heroImage from './assets/portfolio-hero.png';

const projects = [
  {
    id: '01',
    title: 'Portfólio HTML',
    text: 'Estrutura semântica com header, hero, about, projects, contact, footer e página de sucesso.',
    tag: 'HTML',
  },
  {
    id: '02',
    title: 'Estilização CSS',
    text: 'Layout visual com variáveis, cores, tipografia, cards, efeitos de hover, grid e flexbox.',
    tag: 'CSS',
  },
  {
    id: '03',
    title: 'Portfólio React',
    text: 'Componentização da interface, renderização de listas e controle simples de navegação entre páginas.',
    tag: 'React',
  },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'E-mail', href: 'mailto:ana@example.com' },
];

function Header({ onNavigate }) {
  return (
    <header className="site-header">
      <button className="brand" type="button" onClick={() => onNavigate('home')} aria-label="Voltar ao início">
        AK
      </button>

      <nav className="site-nav" aria-label="Navegação principal">
        <a href="#about">Sobre</a>
        <a href="#projects">Projetos</a>
        <a href="#contact">Contato</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow">Atividade React + CSS</p>
        <h1 id="hero-title">Portfólio desenvolvido com React.</h1>
        <p className="hero-text">
          Uma interface com duas páginas, componentes reutilizáveis, CSS organizado e responsividade para tablets e celulares.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">Ver projetos</a>
          <a className="button secondary" href="#contact">Entrar em contato</a>
        </div>
      </div>

      <figure className="hero-card">
        <img src={heroImage} alt="Ilustração de mesa com notebook e códigos HTML." />
        <figcaption>Estudo prático de CSS aplicado a um projeto React.</figcaption>
      </figure>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="eyebrow">Sobre</p>
        <h2 id="about-title">CSS transforma estrutura em experiência.</h2>
      </div>

      <div className="about-layout">
        <article>
          <h3>Objetivo da atividade</h3>
          <p>
            Estilizar as páginas do portfólio usando recursos fundamentais do CSS, como variáveis, box model, flexbox, grid, transições e responsividade.
          </p>
        </article>

        <article>
          <h3>Conteúdos praticados</h3>
          <ul className="skills">
            <li>Seletores</li>
            <li>Cores</li>
            <li>Tipografia</li>
            <li>Flexbox</li>
            <li>Grid</li>
            <li>Responsividade</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <p className="eyebrow">Projetos</p>
        <h2 id="projects-title">Carrossel de trabalhos</h2>
      </div>

      <div className="project-carousel" aria-label="Lista horizontal de projetos">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <span className="project-id">{project.id}</span>
            <span className="project-tag">{project.tag}</span>
            <h3>{project.title}</h3>
            <p>{project.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ onNavigate }) {
  function handleSubmit(event) {
    event.preventDefault();
    onNavigate('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-heading">
        <p className="eyebrow">Contato</p>
        <h2 id="contact-title">Vamos conversar?</h2>
      </div>

      <div className="contact-grid">
        <aside className="social-card" aria-label="Redes sociais">
          <h3>Redes sociais</h3>
          <p>Acompanhe meus estudos e projetos pelos canais abaixo.</p>
          <div className="social-links">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Nome</label>
          <input id="name" name="name" type="text" placeholder="Seu nome" required />

          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" placeholder="seuemail@exemplo.com" required />

          <label htmlFor="message">Mensagem</label>
          <textarea id="message" name="message" rows="5" placeholder="Escreva sua mensagem" required />

          <button className="button primary" type="submit">Enviar mensagem</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>© 2026 Ana Karen. Projeto React para atividade de CSS.</p>
      <a href="#home">Voltar ao início</a>
    </footer>
  );
}

function HomePage({ onNavigate }) {
  return (
    <>
      <Header onNavigate={onNavigate} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact onNavigate={onNavigate} />
      </main>
      <Footer />
    </>
  );
}

function SuccessPage({ onNavigate }) {
  return (
    <main className="success-page">
      <section className="success-panel" aria-labelledby="success-title">
        <p className="eyebrow">Mensagem recebida</p>
        <h1 id="success-title">Contato enviado com sucesso!</h1>
        <p>Obrigada por entrar em contato. Esta é a segunda página da aplicação React.</p>
        <button className="button primary" type="button" onClick={() => onNavigate('home')}>
          Voltar ao portfólio
        </button>
      </section>
    </main>
  );
}

function App() {
  const [page, setPage] = React.useState('home');

  function navigate(nextPage) {
    setPage(nextPage);
  }

  return page === 'success' ? <SuccessPage onNavigate={navigate} /> : <HomePage onNavigate={navigate} />;
}

createRoot(document.getElementById('root')).render(<App />);
