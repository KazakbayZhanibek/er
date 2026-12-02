import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Plus, Minus } from '@phosphor-icons/react';
import { contentAssetUrl } from './content-assets.js';
import './content-sections.css';

const originalVideos = [
  {
    key: 'welcome',
    number: '01',
    title: 'Bienvenido a Kompas',
    description: 'Conoce las dos vías de empleo de Kompas y cómo aclarar tus dudas antes de empezar.',
    duration: '0:40',
    seconds: 40,
    file: 'kompas-bienvenida',
    transcript: [
      'Te damos la bienvenida a Kompas. Empezar una nueva etapa trae ilusión y también preguntas. Este vídeo te ayudará a situarte.',
      'Kompas incorpora personas a su propio equipo y selecciona candidatos para otras empresas. Si vas a trabajar en otra compañía, sus condiciones se comentan contigo de forma individual.',
      'Antes de empezar, revisa la información que has recibido y anota lo que necesites aclarar. Consulta tus dudas con la persona de contacto que te hayan indicado.',
      'En el siguiente vídeo veremos cómo prepararte para tu primer día.',
      'Kompas. El siguiente paso, juntos.',
    ],
  },
  {
    key: 'firstDay',
    number: '02',
    title: 'Tu primer día',
    description: 'Qué confirmar antes de salir, cómo preparar la llegada y cuándo pedir orientación.',
    duration: '0:45',
    seconds: 45,
    file: 'kompas-primer-dia',
    transcript: [
      'Tu primer día empieza antes de salir de casa.',
      'Revisa la fecha y la hora de incorporación, la dirección del centro de trabajo y el nombre de tu persona de contacto.',
      'Confirma qué documentación, ropa o material necesitas llevar. Planifica el trayecto y comprueba cómo llegar.',
      'Al llegar, preséntate a la persona que te hayan indicado. Escucha las instrucciones del centro y pregunta cómo se organiza tu jornada.',
      'Antes de realizar una tarea que no conoces, pide que te expliquen cómo hacerla y qué medidas debes seguir. Anota lo importante y consulta cualquier indicación que no entiendas.',
      'Kompas. El siguiente paso, juntos.',
    ],
  },
];

export default function ContentSections({ onOpenIntake, content }) {
  const playerRefs = useRef([]);
  const { texts } = content;
  const videos = originalVideos.map((original) => {
    const card = content.videos?.[original.key];
    return {
      ...original,
      title: card?.title ?? original.title,
      description: card?.description ?? original.description,
      source: card?.video || `media/${original.file}.mp4`,
      hasCustomVideo: Boolean(card?.video),
      poster: card?.poster || `media/${original.file}-poster.webp`,
    };
  });
  const applicationDetails = [
    { id: 'language', title: texts.languageTitle, description: texts.languageDescription },
    { id: 'conditions', title: texts.conditionsTitle, description: texts.conditionsDescription },
    { id: 'support', title: texts.supportTitle, description: texts.supportDescription },
  ];

  function pauseOtherVideos(currentPlayer) {
    playerRefs.current.forEach((player) => {
      if (player && player !== currentPlayer) player.pause();
    });
  }

  return (
    <>
      <section className="content-section section-onboarding" id="incorporacion" aria-labelledby="onboarding-title">
        <div className="container">
          <div className="section-onboarding-heading">
            <div>
              <p className="eyebrow">{texts.onboardingEyebrow}</p>
              <h2 id="onboarding-title">{texts.onboardingTitle}</h2>
            </div>
            <p>{texts.onboardingDescription}</p>
          </div>
          <div className="section-videos">
            {videos.map((video, index) => (
              <article className="section-video" key={video.number} aria-labelledby={`video-title-${video.number}`}>
                <div className="section-video-meta">
                  <span className="section-video-number">GUÍA {video.number}</span>
                  {!video.hasCustomVideo && <span className="section-video-duration" aria-label={`Duración: ${video.seconds} segundos`}>{video.duration}</span>}
                </div>
                <h3 className="section-video-title" id={`video-title-${video.number}`}>{video.title}</h3>
                <p className="section-video-description">{video.description}</p>
                <video
                  className="section-video-player"
                  ref={(element) => { playerRefs.current[index] = element; }}
                  controls
                  playsInline
                  preload="none"
                  poster={contentAssetUrl(video.poster)}
                  aria-labelledby={`video-title-${video.number}`}
                  aria-describedby={video.hasCustomVideo ? undefined : `video-language-${video.number}`}
                  onPlay={(event) => pauseOtherVideos(event.currentTarget)}
                >
                  <source src={contentAssetUrl(video.source)} type="video/mp4" />
                  Tu navegador no puede reproducir este vídeo. <a href={contentAssetUrl(video.source)}>Abrir el vídeo</a>.
                </video>
                {!video.hasCustomVideo && <p className="section-video-language" id={`video-language-${video.number}`}>Español · Subtítulos integrados</p>}
                {!video.hasCustomVideo && <details className="section-video-transcript">
                  <summary className="section-video-action">
                    <span className="section-video-label-closed">Leer transcripción</span>
                    <span className="section-video-label-open">Ocultar transcripción</span>
                    <Plus className="section-video-plus" size={23} aria-hidden="true" />
                    <Minus className="section-video-minus" size={23} aria-hidden="true" />
                  </summary>
                <div className="section-video-details">
                  {video.transcript.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                </details>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-employment" id="empleo" aria-labelledby="employment-title">
        <div className="container">
          <div className="section-employment-layout">
            <div className="section-introduction">
              <p className="eyebrow">{texts.employmentEyebrow}</p>
              <h2 id="employment-title">{texts.employmentTitleFirst}<br />{texts.employmentTitleSecond}</h2>
              <p className="section-lead">{texts.employmentIntro}</p>
              <button
                className="button button-primary section-application-cta"
                type="button"
                onClick={() => onOpenIntake?.('candidate')}
              >
                {texts.employmentAction}
                <ArrowUpRight size={22} aria-hidden="true" />
              </button>
            </div>
            <dl className="section-application-details">
              {applicationDetails.map((detail) => (
                <div key={detail.id}>
                  <dt>{detail.title}</dt>
                  <dd>{detail.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="content-section section-about" id="nosotros" aria-labelledby="about-title">
        <div className="container section-about-layout">
          <p className="eyebrow">{texts.aboutEyebrow}</p>
          <div className="section-about-copy">
            <h2 id="about-title">{texts.aboutTitleFirst}<br /><span>{texts.aboutTitleSecond}</span></h2>
            <div className="section-about-bottom">
              <p>{texts.aboutDescription}</p>
              <a className="section-text-link" href="#contacto">{texts.aboutAction} <ArrowRight size={23} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


export function EmployerSection({ onOpenIntake, content }) {
  const { texts } = content;
  return (
    <section className="content-section section-business" id="empresas" aria-labelledby="business-title">
      <div className="container section-business-heading">
        <div>
          <p className="eyebrow">{texts.employerEyebrow}</p>
          <h2 id="business-title">{texts.employerTitleFirst}<br />{texts.employerTitleSecond}</h2>
        </div>
        <div className="section-business-intro">
          <p>{texts.employerDescription}</p>
          <button type="button" className="button section-business-cta" onClick={() => onOpenIntake?.('employer')}>
            {texts.employerAction}
            <ArrowUpRight size={22} weight="regular" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function AdditionalSections({ blocks }) {
  return (Array.isArray(blocks) ? blocks : []).filter((block) => block.enabled !== false).map((block) => {
    const titleId = `additional-title-${block.id}`;
    if (block.type === 'faq' || block.type === 'list') {
      const List = block.listStyle === 'numbered' ? 'ol' : 'ul';
      return <section className="content-section section-additional" id={`additional-${block.id}`}
        aria-labelledby={titleId} key={block.id}>
        <div className="container section-additional-layout">
          <div>
            {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
            <h2 id={titleId}>{block.title}</h2>
            {block.body && <p className="section-additional-intro">{block.body}</p>}
          </div>
          {block.type === 'faq' ? (
            <div className="section-faq">
              {block.questions.map(({ question, answer }, index) => (
                <details key={index}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          ) : (
            <List className="section-editor-list">
              {block.items.map((item, index) => <li key={index}>{item}</li>)}
            </List>
          )}
        </div>
      </section>;
    }
    if (block.type === 'image_text') {
      return <section className={`content-section section-additional section-additional--image section-additional--image-${block.imageSide || 'right'}`}
        id={`additional-${block.id}`} aria-labelledby={titleId} key={block.id}>
        <div className="container section-additional-image-layout">
          <div className="section-additional-copy">
            {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
            <h2 id={titleId}>{block.title}</h2>
            <p>{block.body}</p>
          </div>
          <img className="section-additional-image" src={contentAssetUrl(block.image)} alt={block.imageAlt} loading="lazy" />
        </div>
      </section>;
    }
    if (block.type === 'callout') {
      return <section className="content-section section-additional section-additional--callout"
        id={`additional-${block.id}`} aria-labelledby={titleId} key={block.id}>
        <div className="container section-additional-callout-layout">
          <div>
            {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
            <h2 id={titleId}>{block.title}</h2>
          </div>
          <div className="section-additional-callout-copy">
            <p>{block.body}</p>
            <a className="button section-additional-callout-action" href={block.buttonTarget}>{block.buttonLabel}</a>
          </div>
        </div>
      </section>;
    }
    return <section className="content-section section-additional" id={`additional-${block.id}`}
      aria-labelledby={titleId} key={block.id}>
      <div className="container section-additional-layout">
        <div>
          {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
          <h2 id={titleId}>{block.title}</h2>
        </div>
        <p>{block.body}</p>
      </div>
    </section>;
  });
}
