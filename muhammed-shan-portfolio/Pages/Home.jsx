import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile, projectsData, experience, faqsData } from '../src/portfolio-content';
import WorkflowPreview from '../src/Components/WorkflowPreview';
import TechStackMarquee from '../src/Components/TechStackMarquee';
import TechnicalSkills from '../src/Components/TechnicalSkills';
import resume from '../src/assets/resume.pdf';
import './MailerLayout.css';

gsap.registerPlugin(ScrollTrigger);
const links = [['About','approach'],['Projects','projects'],['Skills','why-me'],['Experience','experience'],['Contact','contact']];
const pictures = [2,3,5,6,8,9,10,12,13,15,16,17,18];
const art = n => '/reference-art/' + String(n).padStart(2,'0') + '.png';
function Stack({ reverse = false }) {
  const ref = useRef(null);
  const strip = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(strip.current, { xPercent: reverse ? -12 : 8 }, {
        xPercent: reverse ? 14 : -10,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.2,
        },
      });
    });
    return () => media.revert();
  }, [reverse]);

  return (
    <div className={reverse ? 'art-window reverse' : 'art-window'} ref={ref} aria-hidden="true">
      <div className="art-strip" ref={strip}>
        {pictures.map((n, index) => <img key={n} src={art(n)} alt="" style={{ '--i': index }}/>)}
      </div>
    </div>
  );
}
const statement = 'I work directly with customers to understand their problems, build software that solves them, and refine it through real feedback. I want to help teams turn ideas into products that grow.';

function ReadingStatement() {
  const section = useRef(null);
  const progress = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const words = section.current.querySelectorAll('.statement-word');
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      timeline.fromTo(words, { color: '#a6a6a2' }, {
        color: '#151515',
        duration: 1,
        stagger: 0.75,
        ease: 'none',
      });
      timeline.fromTo(progress.current, { scaleX: 0 }, {
        scaleX: 1,
        duration: timeline.duration(),
        ease: 'none',
      }, 0);
    });
    return () => media.revert();
  }, []);

  return (
    <section ref={section} id="approach" className="reading-statement" aria-label="My approach to product development">
      <div className="reading-statement-inner">
        <p>
          {statement.split(' ').map((word, index) => (
            <React.Fragment key={index}>
              <span className="statement-word">{word}</span>{' '}
            </React.Fragment>
          ))}
        </p>
        <div className="statement-track" aria-hidden="true">
          <div ref={progress} className="statement-progress" />
        </div>
      </div>
    </section>
  );
}

function Button({href,children}) {return <a className="paper-button" href={href}>{children}<ArrowUpRight size={14}/></a>}
const projectWorkflows = {
  'Echo Note': ['Speech input', 'OpenAI Whisper', 'Text transcript'],
  Findiff: ['Staged Git changes', 'AI-generated draft', 'Commit message'],
};

function SelectedWork() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const count = projectsData.length;

  useEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const articles = Array.from(section.querySelectorAll('.work-project'));
      section.classList.add('is-pinned');

      const stackOffset = 8;
      const stackScale = .018;

      gsap.set(articles, {
        zIndex: index => articles.length - index,
        y: index => index * stackOffset - 24,
        scale: index => 1 - index * stackScale,
        visibility: 'visible',
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.18,
          invalidateOnRefresh: true,
        },
      });

      for (let index = 0; index < articles.length - 1; index++) {
        const start = index + .18;
        const duration = .82;

        // Slide the complete front card out above the deck.
        timeline.to(articles[index], {
          yPercent: -125,
          duration,
          ease: 'none',
        }, start);
        timeline.set(articles[index], { visibility: 'hidden' }, index + 1);

        // Every remaining card stays visible and advances one layer.
        for (let next = index + 1; next < articles.length; next++) {
          const depth = next - index - 1;
          timeline.to(articles[next], {
            y: depth * stackOffset - 24,
            scale: 1 - depth * stackScale,
            duration,
            ease: 'none',
          }, start);
        }
      }

      // Give the final panel the same reading time as the others.
      timeline.to({}, { duration: .55 }, articles.length - 1);
      let current = -1;
      function updateActiveProject() {
        const next = Math.min(articles.length - 1, Math.floor(timeline.time() + .4));
        if (next === current) return;
        current = next;
        setActiveIndex(next);
        articles.forEach((article, index) => {
          article.inert = index !== next;
        });
      }
      timeline.eventCallback('onUpdate', updateActiveProject);
      updateActiveProject();

      return () => {
        section.classList.remove('is-pinned');
        articles.forEach(article => { article.inert = false; });
        setActiveIndex(null);
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="selected-work" aria-labelledby="work-title" style={{ '--work-count': count }}>
      <h2 id="work-title" className="selected-work-heading">Selected work</h2>
      <div className="work-sticky">
        <div className="work-stage">
      {projectsData.map((project, index) => (
        <article className="work-project" key={project.title} style={{ '--project-accent': project.accent }}>
          <div className="work-project-content">
            <div className="work-details">
              <h3>{project.title}</h3>
              <p className="work-category">{project.badge}</p>
              <p className="work-description">{project.description}</p>
              {project.tags.length > 0 && <p className="work-stack">{project.tags.join(' · ')}</p>}
              <div className="work-links">
                {project.liveUrl && <a href={project.liveUrl}>View project <ArrowUpRight size={16}/></a>}
                {project.github && <a href={project.github}>Source code <ArrowUpRight size={16}/></a>}
              </div>
            </div>
            <div className="work-visual">
              {projectWorkflows[project.title] ? (
                <div className="work-flow">
                  <span className="work-flow-label">Project workflow</span>
                  {projectWorkflows[project.title].map((label, step) => (
                    <React.Fragment key={label}>
                      {step > 0 && <span className="work-flow-arrow" aria-hidden="true">↓</span>}
                      <div className="work-flow-node">{label}</div>
                    </React.Fragment>
                  ))}
                </div>
              ) : <WorkflowPreview project={project.title} demo={project.demo} active={activeIndex === null || activeIndex === index}/>}
            </div>
          </div>
          <div className="work-progress" style={{'--work-count': projectsData.length}} aria-hidden="true">
            {projectsData.map((item, step) => (
              <span key={item.title} className={step <= index ? 'completed' : ''}/>
            ))}
          </div>
        </article>
      ))}
        </div>
        <div className="work-progress work-sticky-progress" aria-hidden="true">
          {projectsData.map((project, index) => (
            <span key={project.title} className={index <= activeIndex ? 'completed' : ''}/>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortraitHero({ preview = false }) {
  const Title = preview ? 'div' : 'h1';
  return (
    <section id={preview ? undefined : 'home'} className="portrait-hero"
      aria-labelledby={preview ? undefined : 'portrait-title'}>
      <div className="portrait-image">
        <img src="/shan-portrait-formal.png" alt={preview ? '' : 'Muhammed Shan'} fetchPriority={preview ? 'auto' : 'high'}/>
      </div>
      <Title id={preview ? undefined : 'portrait-title'} className="portrait-title" aria-label="Hi, I’m Muhammed Shan">
        <span className="portrait-greeting">Hi, I’m</span>
        <span className="portrait-name">Shan.</span>
      </Title>
      <div className="portrait-caption">
        <p>Developer · Forward-deployed engineer · Product developer</p>
        <a href="#approach">Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

function PortraitHeader({ open = false, setOpen }) {
  return (
    <header className="portrait-header">
      <a className="portrait-brand" href="#home">MUHAMMED SHAN</a>
      <nav className={open ? 'opened' : ''}>
        {links.map(([name,id]) => <a key={id} href={'#'+id} onClick={() => setOpen?.(false)}>{name}</a>)}
        <a href={resume}>Résumé</a>
        <Button href={'mailto:'+profile.email}>Get in touch</Button>
      </nav>
      <button className="portrait-menu" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen?.(!open)}>
        <span>{open ? 'Close' : 'Menu'}</span>{open ? <X/> : <Menu/>}
      </button>
    </header>
  );
}

export default function HomePage({initialSection}) {
  const [open,setOpen]=useState(false);
  const loopPreview = useRef(null);
  useEffect(()=>{const id=initialSection||location.hash.slice(1);if(id)document.getElementById(id === "about" ? "approach" : id)?.scrollIntoView()},[initialSection]);
  useEffect(()=>{function escape(e){if(e.key==='Escape')setOpen(false)}window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape)},[]);

  useEffect(() => {
    function wrapAtHero() {
      const preview = loopPreview.current;
      if (!preview || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const bounds = preview.getBoundingClientRect();
      if (bounds.top > 1) return;

      // The preview exactly matches the opening hero. Reset to the real
      // interactive section before another frame can show the duplicate.
      setOpen(false);
      window.scrollTo({ top: Math.max(0, -bounds.top), behavior: 'instant' });
      if (window.location.hash && window.location.hash !== '#home') {
        window.history.replaceState(window.history.state, '', '#home');
      }
      ScrollTrigger.update();
    }

    window.addEventListener('scroll', wrapAtHero, { passive: true });
    return () => window.removeEventListener('scroll', wrapAtHero);
  }, []);

  return <div className="folio">
  <PortraitHeader open={open} setOpen={setOpen}/>
  <main id="main-content">
  <PortraitHero/>
  <ReadingStatement/>
  <TechStackMarquee/>
  <SelectedWork/>
  <TechnicalSkills/>

  <section id="experience" className="experience" aria-labelledby="experience-title">
    <div className="closing-section-label">Experience <span>{experience.duration}</span></div>
    <div className="experience-layout">
      <div className="experience-intro">
        <h2 id="experience-title">Building Delta AI Academy</h2>
        <p>{experience.summary}</p>
        <div className="experience-role">
          <span>Delta International Institute</span>
          <strong>{experience.roles.join(' / ')}</strong>
        </div>
      </div>
      <div className="duties">
        {experience.responsibilities.map(r => (
          <article key={r.title}>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
  <div className="ribbon"><Stack reverse/></div>
  <section className="answers" id="faqs" aria-labelledby="answers-title">
    <div className="closing-section-label">Working together</div>
    <div className="answers-intro">
      <h2 id="answers-title">What I bring to a team</h2>
      <p>{profile.nextRole}</p>
    </div>
    <div className="answer-grid">
      {faqsData.map(f => (
        <article key={f.q}>
          <h3>{f.q}</h3><p>{f.a}</p>
        </article>
      ))}
    </div>
  </section>
  <section id="contact" className="contact" aria-labelledby="contact-title">
    <div className="contact-inner">
      <h2 id="contact-title">Have a problem<br/>worth solving?</h2>
      <Button href={'mailto:'+profile.email}>Email Muhammed</Button>
    </div>
  </section>
  </main>
  <footer>
    <div><a className="brand" href="#home">MUHAMMED SHAN</a><p>Developer and forward-deployed engineer in Kerala, India.</p></div>
    <div>{links.map(([name,id])=><a key={id} href={'#'+id}>{name}</a>)}</div>
    <div><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a><a href={resume}>Résumé</a></div>
  </footer>
  <div className="loop-hero-preview" ref={loopPreview} aria-hidden="true" inert>
    <PortraitHeader/>
    <PortraitHero preview/>
  </div>
  </div>;

}
