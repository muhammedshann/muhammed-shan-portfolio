import { experience, faqsData, profile, projectsData, skills } from './src/portfolio-content.js';

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

function portfolioMetadata() {
  const { name, title, description, url, roles, github, linkedin } = profile;
  const personId = `${url}#person`;
  const image = `${url}og-image.png`;
  const imageAlt = `${name} · ${roles.join(' · ')}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name,
        url,
        description,
        jobTitle: roles,
        image: `${url}MuhammedShan.jpg`,
        sameAs: [github, linkedin],
        knowsAbout: ['Full-stack development', 'Forward-deployed engineering', 'Product development', 'Web and mobile apps', 'AI-assisted software development', 'Curriculum design', 'Mentoring'],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: title,
        description,
        mainEntity: { '@id': personId },
      },
    ],
  };

  return `<title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="author" content="${escapeHtml(name)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="profile" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`;
}

function portfolioFallback() {
  const projects = projectsData.map(({ title, badge, description, github, liveUrl }) => `
        <article>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(badge)}. ${escapeHtml(description)}</p>
          ${github ? `<a href="${escapeHtml(github)}">View source</a>` : ''}
          ${liveUrl ? `<a href="${escapeHtml(liveUrl)}">Open project</a>` : ''}
        </article>`).join('');
  const faqs = faqsData.map(({ q, a }) => `
          <dt>${escapeHtml(q)}</dt>
          <dd>${escapeHtml(a)}</dd>`).join('');

  const skillList = skills.map(({ area, tools, example }) => `
          <li>
            <h3>${escapeHtml(area)}</h3>
            <p>${escapeHtml(tools)}</p>
            <p>${escapeHtml(example)}</p>
          </li>`).join('');

  const responsibilities = experience.responsibilities.map(({ title, description }) => `
          <li><strong>${escapeHtml(title)}</strong> ${escapeHtml(description)}</li>`).join('');

  return `<main>
      <h1>${escapeHtml(profile.name)}</h1>
      <p>${escapeHtml(profile.roles.join(' · '))}</p>
      <p>${escapeHtml(profile.summary)}</p>
      <nav aria-label="Portfolio sections">
        <a href="#about">About Me</a>
        <a href="#projects">Projects</a>
        <a href="#why-me">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#faqs">FAQs</a>
        <a href="#contact">Contact</a>
      </nav>
      <section id="about">
        <h2>About me</h2>
        <p>${escapeHtml(profile.bio)}</p>
        <h3>What I want to build next</h3>
        <p>${escapeHtml(profile.nextRole)}</p>
      </section>
      <section id="projects">
        <h2>Selected projects</h2>${projects}
      </section>
      <section id="why-me">
        <h2>Skills &amp; tech stack</h2>
        <ul>${skillList}
        </ul>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        <h3>${escapeHtml(experience.academy)}</h3>
        <p>${escapeHtml(experience.employer)} · ${escapeHtml(experience.duration)}</p>
        <p>${escapeHtml(experience.roles.join(' · '))}</p>
        <p>${escapeHtml(experience.summary)}</p>
        <ul>${responsibilities}
        </ul>
      </section>
      <section id="faqs">
        <h2>FAQs</h2>
        <dl>${faqs}
        </dl>
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <a href="mailto:${profile.email}">Email Muhammed Shan</a>
        <a href="${profile.github}">GitHub</a>
        <a href="${profile.linkedin}">LinkedIn</a>
      </section>
    </main>`;
}

export function portfolioHtml() {
  return {
    name: 'portfolio-html',
    transformIndexHtml(html) {
      return html
        .replace('<!-- portfolio-metadata -->', portfolioMetadata)
        .replace('<!-- portfolio-fallback -->', portfolioFallback);
    },
  };
}
