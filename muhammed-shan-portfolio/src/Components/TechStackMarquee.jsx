import React from 'react';
import './TechStackMarquee.css';

import { technologies, aiTools } from '../tech-stack';

function LogoRow({ items, label, className }) {
  return (
    <div className={'tech-marquee-row ' + className} role="group" aria-label={label}>
      <div className="tech-marquee-track">
        {[false, true].map(duplicate => (
          <ul key={String(duplicate)} className="tech-marquee-list" aria-hidden={duplicate || undefined}>
            {items.map(([name, icon]) => (
              <li key={name}>
                <img src={'/tech-logos/' + icon + '.svg'} alt="" width="34" height="34" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function TechStackMarquee() {
  return (
    <section className="tech-marquee" aria-labelledby="tech-marquee-title">
      <h2 id="tech-marquee-title">Tech stack &amp; AI tools</h2>
      <LogoRow items={technologies} label="Development technologies" className="development-tools" />
      <LogoRow items={aiTools} label="AI tools" className="ai-tools" />
    </section>
  );
}
