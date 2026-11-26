import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Github, Linkedin, Mail, FileText, Menu, X, ExternalLink, GraduationCap } from 'lucide-react'
import { skills, projects, videos } from './data'
import { MangaFrame } from './Manga'
import { MangaTechBackground } from './MangaTechBackground'

const image = (name: string) => `${import.meta.env.BASE_URL}images/${name}`

// Falas do balão na introdução. Edite, adicione ou remova linhas à vontade.
const dialogue = [
  'Prazer em conhecer você! Seja bem-vindo(a) ao meu portfólio!',
  'Meu nome é Alexia Eduarda, tenho 21 anos e curso Tecnologia em Sistemas para Internet.',
  'Gosto de transformar ideias em experiências digitais e explorar a criatividade através da tecnologia.',
]

function ImageSlot({ name, label, className = '', fit = 'contain' }: { name: string; label: string; className?: string; fit?: 'contain' | 'cover' | 'fill' }) {
  return (
    <div className={`image-slot ${className}`}>
      <img src={image(name)} alt="" style={{ objectFit: fit }} onError={(e) => { e.currentTarget.style.display = 'none' }} />
      <span className="slot-hint">ADICIONE A IMAGEM<br /><small>{label}</small><code>{name}</code></span>
    </div>
  )
}

function SpeechBubble({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`speech-bubble ${className}`}>{children}</div>
}

function YoutubeVideo({ videoId, title }: { videoId: string; title: string }) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="video-thumb">
      {isPlaying ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="youtube-thumbnail"
          onClick={() => setIsPlaying(true)}
          aria-label={`Reproduzir vídeo: ${title}`}
          style={{ backgroundImage: `url(https://img.youtube.com/vi/${videoId}/hqdefault.jpg)` }}
        >
          <span className="youtube-play" aria-hidden="true">
            <span className="play-icon" />
          </span>
        </button>
      )}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [step, setStep] = useState(0)
  const nextLine = () => setStep((s) => (s + 1) % dialogue.length) // volta para a 1ª fala no final

  const nav = [
    ['sobre', 'Sobre mim'], ['habilidades', 'Habilidades'], ['multimidia', 'Multimídia'],
    ['projetos', 'Projetos'], ['formacao', 'Formação'], ['contato', 'Contato'],
  ]
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <MangaFrame as="header" className="site-header">
        <a className="brand" href="#inicio">ALEXIA<span>.DEV</span></a>
        <button className="menu-toggle" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
      </MangaFrame>

      <main>
        <div className="manga-page-bg">
        <MangaTechBackground />
        <MangaFrame className="chapter-frame chapter-frame--opening">
        <section className="intro section-wrap" id="inicio">
          <div className="intro-stage" id="sobre">

            {/* Foto fixa na lateral esquerda, alinhada com os títulos das seções */}
            <div className="profile-wrap">
              <ImageSlot name="perfil.png" label="Sua foto de perfil" className="profile-slot" fit="contain" />
            </div>

            <div className="intro-character-panel">
              <button type="button" className="speech-bubble intro-bubble" onClick={nextLine} aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={step}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {dialogue[step]}
                  </motion.span>
                </AnimatePresence>
                <small className="bubble-hint">{step === dialogue.length - 1 ? 'Clique para recomeçar ↺' : 'Clique para continuar ▸'}</small>
              </button>

              <div className="chibi-click" onClick={nextLine}>
                <ImageSlot name="chibi.png" label="Sua personagem (chibi)" className="chibi-slot" />
              </div>
            </div>

          </div>
        </section>
        </MangaFrame>

        <MangaFrame className="chapter-frame chapter-frame--skills">
        <section className="skills section-wrap" id="habilidades">
          <div className="section-heading"><span>01 / HABILIDADES</span><h2>Ferramentas do meu arsenal</h2></div>
          <div className="skills-grid">
            {skills.map((skill, i) => (
              <motion.article className={`skill-panel skill-${i}`} key={skill.name} whileHover={{ y: -5, scale: 1.025 }} tabIndex={0}>
                <div className="skill-art">
                  <ImageSlot name={`skills/${skill.file}`} label={skill.name} />
                </div>

                <div className="skill-tooltip" role="tooltip">
                  <strong>{skill.name}</strong>
                  <br />
                  {skill.detail}
                </div>
              </motion.article>
            ))}
          </div>
        </section>
        </MangaFrame>

        <MangaFrame className="chapter-frame chapter-frame--media">
        <section className="multimedia section-wrap" id="multimidia">
          <div className="section-heading"><span>02 / MULTIMÍDIA</span><h2>Projetos em movimento</h2><p>Produções desenvolvidas para a disciplina de Hipermídia e Multimídia.</p></div>
          <div className="video-grid">
            {videos.map((video) => (
              <article className="video-panel" key={video.title}>
                <YoutubeVideo videoId={video.youtubeId} title={video.title} />
                <h3>{video.title}</h3>
                <a className="text-link" href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noreferrer">Assistir no YouTube <ExternalLink size={14} /></a>
              </article>
            ))}
          </div>
        </section>
        </MangaFrame>

        <MangaFrame className="chapter-frame chapter-frame--projects">
        <section className="projects section-wrap" id="projetos">
          <div className="section-heading"><span>03 / PROJETOS</span><h2>Ideias que ganharam forma</h2></div>
          {projects.map((project) => (
            <article className="project-feature" key={project.title}>
              <a
                className="project-thumbnail"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Acessar o projeto ${project.title}`}
              >
                <ImageSlot name={`projects/${project.image}`} label="Miniatura do projeto" className="project-image" />
                <span>Visitar projeto <ExternalLink size={14} /></span>
              </a>
              <div className="project-copy">
                <span className="project-kicker">PROJETO EM DESTAQUE</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="tech-line">{project.technologies}</p>
                <div className="project-actions">
                  <a className="action-link" href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={17} /> Acessar plataforma</a>
                  <a className="action-link" href={project.github} target="_blank" rel="noreferrer"><Github size={17} /> Ver GitHub <ExternalLink size={14} /></a>
                </div>
              </div>
            </article>
          ))}
        </section>
        </MangaFrame>

        </div>
        <section className="education" id="formacao">
          <div className="education-scene">

            {/* Fundo: faculdade ocupa a seção inteira */}
            <ImageSlot
              name="faculdade.png"
              label="Ilustração panorâmica da faculdade"
              className="campus-image"
              fit="cover"
            />

            {/* Nuvens ATRÁS da faculdade (z-index menor) */}
            <div className="cloud cloud-back cloud-01"><ImageSlot name="clouds/nuvem1.png" label="Nuvem 01" /></div>
            <div className="cloud cloud-back cloud-02"><ImageSlot name="clouds/nuvem2.png" label="Nuvem 02" /></div>

            {/* Nuvens NA FRENTE (z-index maior) */}
            <div className="cloud cloud-front cloud-03"><ImageSlot name="clouds/nuvem3.png" label="Nuvem 03" /></div>

            {/* Título */}
            <div className="education-title">
              <span>04 / FORMAÇÃO</span>
              <h2>Onde minha jornada começou</h2>
            </div>

            {/* Cards sobrepostos no canto superior direito */}
            <div className="education-info">
              <article className="education-card">
                <GraduationCap size={25} />
                <span>FORMAÇÃO TÉCNICA</span>
                <h3>Técnico em Informática</h3>
                <p>Instituto Federal de São Paulo — Campus Birigui</p>
                <small>2020 – 2022</small>
              </article>
              <article className="education-card">
                <GraduationCap size={25} />
                <span>ENSINO SUPERIOR</span>
                <h3>Tecnologia em Sistemas para Internet</h3>
                <p>Instituto Federal de São Paulo — Campus Birigui</p>
                <small>2024 – 2026</small>
              </article>
            </div>

          </div>
        </section>
      </main>

      <MangaFrame as="footer" className="footer" id="contato">
        <div className="footer-inner section-wrap">
          <div className="footer-content">
            <div className="footer-message">
              <span>ÚLTIMO QUADRINHO</span>
              <h2>Vamos criar algo juntos?</h2>
              <p>Obrigada por chegar até aqui! Você pode me encontrar por estes canais:</p>
              <div className="contact-links">
                <a href="https://github.com/Alexia01Edu" target="_blank" rel="noreferrer"><Github /> GitHub</a>
                <a href="mailto:alexiaedu012004@gmail.com"><Mail /> E-mail</a>
                <a href="https://canva.link/ivu8ngorda6b9kp" target="_blank"><FileText /> Currículo</a>
              </div>
            </div>
            <div className="footer-chibi">
              <SpeechBubble className="footer-bubble">Até a próxima aventura! ✦</SpeechBubble>
              <ImageSlot name="chibi-rodape.png" label="Chibi maior para o rodapé" className="footer-chibi-slot" />
            </div>
          </div>
          <small className="footer-copyright">© {new Date().getFullYear()} Alexia Eduarda. Feito com criatividade e código.</small>
        </div>
      </MangaFrame>
    </>
  )
}
