import React, { useLayoutEffect, useRef, useState } from 'react';
import { toolIcons } from '../tech-stack';
import './TechnicalSkills.css';

const roadmap = [
  {
    title: 'Full-stack development',
    focus: 'Frontend, APIs and databases',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python', 'Django', 'PostgreSQL', 'Supabase', 'MongoDB'],
  },
  {
    title: 'Mobile applications',
    focus: 'Cross-platform apps for iOS and Android',
    tools: ['React Native', 'Expo', 'TypeScript'],
  },
  {
    title: 'AI-powered products',
    focus: 'Language models, AI APIs and speech-to-text',
    tools: ['OpenAI', 'Gemini', 'Whisper', 'Google AI Studio', 'Hugging Face'],
  },
  {
    title: 'Agentic development',
    focus: 'AI-assisted coding, iteration and automation',
    tools: ['ChatGPT Codex', 'Claude', 'Cursor', 'GitHub Copilot', 'Lovable', 'n8n'],
  },
  {
    title: 'Deployment & delivery',
    focus: 'Version control, hosting and shipping products',
    tools: ['Git', 'GitHub', 'Vercel', 'Cloudflare', 'Hostinger'],
  },
];

const colors = ['#85a7dd', '#edbd67', '#bc9cd6', '#ee9785', '#87bea4'];
const buildingSigns = ['Full-stack', 'Mobile apps', 'AI products', 'Agentic AI', 'Deployment'];
const buildingLevels = [3, 2, 4, 3, 2];
const hold = 0.48;

function segment(a, b, vertical = false) {
  if (vertical) {
    const bend = (b.y - a.y) * .7;
    return `C ${a.x} ${a.y + bend} ${b.x} ${b.y - bend} ${b.x} ${b.y}`;
  }
  const bend = (b.x - a.x) * .78;
  return `C ${a.x + bend} ${a.y} ${b.x - bend} ${b.y} ${b.x} ${b.y}`;
}

function Tree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="7" cy="4" rx="14" ry="5" fill="#354135" opacity=".13"/>
      <path d="M-2 3V-18h4V3Z" fill="#78644f"/>
      <circle cy="-22" r="11" fill="#61785d"/>
      <circle cx="-5" cy="-26" r="9" fill="#94a48a"/>
      <circle cx="5" cy="-19" r="7" fill="#71866c"/>
      <circle cx="-2" cy="-30" r="5" fill="#b8c2a8"/>
    </g>
  );
}

function Building({ index, x, y, active, scale = 1 }) {
  const levels = buildingLevels[index];
  const wallHeight = levels * 12 + 10;
  return (
    <g transform={`translate(${x} ${y - 31 * scale}) scale(${scale})`} strokeLinejoin="round">
      <path d="M-49 -4L-10 -24L57 -7L25 13Z" fill="#b6b8a9" opacity=".5"/>
      <path d="M-44 -8L-12 -23L46 -10L15 7Z" fill="#e0ddd1" stroke="#b7b6a9" strokeWidth="1"/>
      <path d={`M-30 -${wallHeight + 8}L12 -${wallHeight}V0L-30 -9Z`} fill="url(#skill-wall)"/>
      <path d={`M12 -${wallHeight}L36 -${wallHeight + 12}V-12L12 0Z`} fill="#a1a49e"/>
      <path d={`M-34 -${wallHeight + 8}L-8 -${wallHeight + 21}L40 -${wallHeight + 12}L13 -${wallHeight - 1}Z`} fill={colors[index]} stroke="#727c73" strokeWidth=".6"/>
      <path d={`M-22 -${wallHeight + 9}L-9 -${wallHeight + 15}L17 -${wallHeight + 10}L4 -${wallHeight + 4}Z`} fill="#e1e3df" opacity=".78"/>
      {Array.from({ length: levels }, (_, floor) => (
        <g key={floor} transform={`translate(0 ${-wallHeight + floor * 12 + 3})`}>
          {[-25,-12,1].map(col => <path key={col} d={`M${col} 0l8 1.5v7l-8 -1.5Z`} fill={active ? '#d2b371' : '#50686e'} stroke="#e9ece6" strokeWidth=".7"/>)}
          <path d="M17 -1l6 -3v7l-6 3ZM27 -6l5 -3v7l-5 3Z" fill="#566b70"/>
        </g>
      ))}
      <path d="M-11 -14L-1 -12V-3L-11 -5Z" fill="#34474a"/>
      <path d="M-15 -15L4 -11L9 -14L-10 -18Z" fill={colors[index]}/>
      <Tree x={-41} y={-1} scale={.68}/>
      <Tree x={42} y={-9} scale={.72}/>
      <g transform={`translate(0 ${-wallHeight - 36})`}>
        <path d="M-18 8v16M18 8v16" stroke="#737970" strokeWidth="2.5"/>
        <rect x="-57" y="-11" width="114" height="27" rx="3" fill="#343d38" opacity=".16" transform="translate(2 2)"/>
        <rect x="-57" y="-11" width="114" height="27" rx="3" fill={active ? '#343d38' : '#f7f7ed'} stroke={active ? '#343d38' : '#93998b'} strokeWidth="1"/>
        <path d="M-53 -7h106" stroke={colors[index]} strokeWidth="2" strokeLinecap="round"/>
        <text x="0" y="7" textAnchor="middle" fontSize={scale < .85 ? 14 : 12} fontWeight="600" fill={active ? '#fffdf5' : '#343d38'}>{buildingSigns[index]}</text>
      </g>
      {active && <circle cx="0" cy="7" r="3" fill="#c59645"/>}
    </g>
  );
}

function Walker({ smiling }) {
  return (
    <g>
      <ellipse cx="2" cy="2" rx="13" ry="4" fill="#1d2923" opacity=".28"/>
      <g className="walker-body">
        <g className="walker-step walker-leg-back">
          <path d="M-3 -22L-4 -11L-6 -2" fill="none" stroke="#283b43" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M-6 -2h5" stroke="#292b29" strokeWidth="4" strokeLinecap="round"/>
        </g>
        <g className="walker-step walker-arm-back">
          <path d="M1 -36L5 -27L10 -24" fill="none" stroke="#667f6f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="10" cy="-24" r="2.5" fill="#b97b59"/>
        </g>
        <g className="walker-step walker-leg-front">
          <path d="M3 -22L5 -12L5 -2" fill="none" stroke="#49606a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5 -2h6" stroke="#292b29" strokeWidth="4" strokeLinecap="round"/>
        </g>
        <path d="M-6 -39Q-1 -42 5 -38L8 -25Q1 -21 -6 -24L-9 -31Z" fill="url(#walker-jacket)"/>
        <path d="M-8 -37Q-14 -37 -13 -31L-12 -25Q-10 -22 -6 -25L-5 -35Z" fill="#a8844e" stroke="#755a34" strokeWidth=".7"/>
        <path d="M-6 -37Q-2 -35 0 -29" fill="none" stroke="#d2b47b" strokeWidth="2"/>
        <path d="M0 -42v4" stroke="#b97b59" strokeWidth="4" strokeLinecap="round"/>
        <g className={smiling ? 'walker-head smiling' : 'walker-head'}>
          <svg className="walker-face neutral-face" x="-15" y="-81" width="32" height="44" viewBox="328 0 650 870">
            <clipPath id="walker-neutral-cut">
              <path d="M330 0H980V570Q965 640 910 674L875 728Q858 770 821 803Q744 862 660 864Q573 857 508 820L459 769Q433 733 429 674Q377 664 365 599L342 350Z"/>
            </clipPath>
            <image href="/shan-portrait-formal.png" width="1312" height="1199" clipPath="url(#walker-neutral-cut)"/>
          </svg>
          <svg className="walker-face smiling-face" x="-15" y="-81" width="32" height="44" viewBox="235 52 790 1160">
            <clipPath id="walker-smile-cut">
              <path d="M321 600Q252 524 252 411Q254 279 366 190Q455 100 568 78Q680 51 791 98Q928 125 981 255Q1028 363 1012 465Q1005 544 969 609L966 667Q996 646 1000 688L982 828Q979 894 932 898Q898 1011 824 1103Q737 1193 642 1199Q532 1192 447 1101Q382 1030 349 908Q299 910 301 848L290 705Q285 658 321 661Z"/>
            </clipPath>
            <image href="/shan-roadmap-smile.png" width="1254" height="1254" clipPath="url(#walker-smile-cut)"/>
          </svg>
        </g>
        <g className="walker-step walker-arm-front">
          <path d="M-3 -35L-1 -28L5 -24" fill="none" stroke="#48705b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="5" cy="-24" r="2.5" fill="#c48965"/>
        </g>
      </g>
    </g>
  );
}

export default function TechnicalSkills() {
  const section = useRef(null);
  const scene = useRef(null);
  const walker = useRef(null);
  const curves = useRef([]);
  const [size, setSize] = useState({ width: 1000, height: 500 });
  const [active, setActive] = useState(0);
  const { width, height } = size;
  const compact = width < 700 && height > width;
  const short = height < 650 && !compact;
  const mapWidth = short ? width * .64 : width;
  const objectScale = compact ? Math.min(.75, Math.max(.52, width / 540)) : short ? Math.min(.76, Math.max(.45, height / 640)) : 1;
  const firstStopY = compact ? Math.max(height * .40, 210 + 115 * objectScale) : height * .57;
  const stops = roadmap.map((_, i) => ({
    x: compact ? width * (i % 2 ? .72 : .28) : mapWidth * (.09 + i * .205),
    y: compact ? firstStopY + i * (height - firstStopY - 26) / 4 : height * [.57, .76, .52, .86, .70][i],
  }));
  const points = [
    compact ? { x: -22, y: firstStopY - 45 } : { x: -28, y: height * .23 },
    ...stops,
    compact ? { x: width + 28, y: height + 18 } : { x: mapWidth + 28, y: height + 8 },
  ];
  const route = points.slice(1).map((b, i) => segment(points[i], b, compact)).join(' ');
  const road = `M ${points[0].x} ${points[0].y} ${route}`;


  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const paths = curves.current.map(path => ({ path, length: path.getTotalLength() }));
    const body = walker.current.querySelector('.walker-body');
    const lengthsBefore = paths.map((_, i) => paths.slice(0, i).reduce((sum, entry) => sum + entry.length, 0));
    let progress = readProgress();
    let target = progress;
    let direction = 1;
    let frame = 0;
    let previousTime = 0;

    function readProgress() {
      const bounds = section.current.getBoundingClientRect();
      const travel = bounds.height - section.current.firstElementChild.offsetHeight;
      return Math.max(0, Math.min(1, -bounds.top / Math.max(1, travel)));
    }

    function render() {
      const phase = progress * (roadmap.length + 1 - hold);
      const leg = Math.min(roadmap.length, Math.floor(phase));
      const fraction = Math.min(1, (phase - leg) / (1 - hold));
      const { path, length } = paths[leg];
      const distance = fraction * length;
      const point = path.getPointAtLength(distance);
      const stopped = fraction >= .999;
      const gait = (lengthsBefore[leg] + distance) * .23;
      const strideStrength = Math.min(1, distance / 17, (length - distance) / 17);
      const stride = Math.sin(gait) * 23 * strideStrength;
      const bounce = -(Math.sin(gait) ** 2) * 1.7 * strideStrength;
      const tangentStart = path.getPointAtLength(Math.max(0, distance - 1));
      const tangentEnd = path.getPointAtLength(Math.min(length, distance + 1));
      const facing = tangentEnd.x < tangentStart.x - .01 ? -direction : direction;
      walker.current.setAttribute('transform', `translate(${point.x} ${point.y}) scale(${facing * objectScale} ${objectScale})`);
      body.setAttribute('transform', `translate(0 ${bounce})`);
      body.style.setProperty('--stride', stride + 'deg');
      body.style.setProperty('--reverse-stride', -stride + 'deg');
      setActive(stopped && leg < roadmap.length ? leg : -1);
    }

    function update(time) {
      frame = 0;
      const elapsed = previousTime ? Math.min(time - previousTime, 40) : 16;
      const difference = target - progress;
      if (Math.abs(difference) > .00005) {
        direction = difference > 0 ? 1 : -1;
        progress += difference * (1 - Math.exp(-elapsed / 85));
        previousTime = time;
        frame = requestAnimationFrame(update);
      } else {
        progress = target;
        previousTime = 0;
      }
      render();
    }

    function schedule() {
      target = readProgress();
      if (!frame && Math.abs(target - progress) > .00005) frame = requestAnimationFrame(update);
    }

    render();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [width, height, objectScale]);

  return (
    <section id="why-me" ref={section} className="technical-skills" aria-labelledby="technical-title">
      <div className="roadmap-screen">
        <h2 id="technical-title">Technical skills</h2>
        <div className={`skill-scene${compact ? " skill-scene-compact" : short ? " skill-scene-short" : ""}`} ref={scene}>
          <svg width="100%" height="100%" aria-hidden="true">
            <defs>
              <linearGradient id="skill-wall"><stop stopColor="#e2e2d9"/><stop offset="1" stopColor="#faf7ea"/></linearGradient>
              <linearGradient id="walker-jacket" x1="0" x2="1"><stop stopColor="#375c49"/><stop offset="1" stopColor="#78947e"/></linearGradient>
              <pattern id="skill-asphalt" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#444a48"/><circle cx="1" cy="2" r=".4" fill="#727876"/><circle cx="5" cy="5" r=".5" fill="#303735"/></pattern>
              {points.slice(1).map((b, i) =>
              <path key={i} ref={el => { curves.current[i] = el; }} d={`M ${points[i].x} ${points[i].y} ${segment(points[i], b, compact)}`}/>
            )}</defs>
            <path d={road} fill="none" stroke="#b5b6a7" strokeWidth={57 * objectScale} strokeLinecap="round"/>
            <path d={road} fill="none" stroke="#f6f3e8" strokeWidth={51 * objectScale} strokeLinecap="round"/>
            <path d={road} fill="none" stroke="url(#skill-asphalt)" strokeWidth={45 * objectScale} strokeLinecap="round"/>
            <path d={road} fill="none" stroke="#e9deba" strokeWidth={1.4 * objectScale} strokeDasharray={`${12 * objectScale} ${13 * objectScale}`}/>
            {[.04, .23, .43, .66, .83, .96].map((fraction, i) => (
              <Tree key={fraction} x={mapWidth * fraction} y={height * (i % 2 ? (short ? .24 : .15) : .94)} scale={(i % 2 ? .85 : .72) * objectScale}/>
            ))}
            {stops.map(({ x, y }, i) => <Building key={i} index={i} x={x + (compact ? (i % 2 ? 15 : -15) : 0)} y={y} scale={objectScale} active={active === i}/>)}
            <g ref={walker}><Walker smiling={active !== -1}/></g>
          </svg>
          {roadmap.map(({ title, focus, tools }, i) => (
            <article className={'skill-popup' + (active === i ? ' arrived' : '')} key={title}
              style={{ '--stop-x': stops[i].x + 'px', '--stop-y': stops[i].y + 'px', '--roof': (buildingLevels[i] * 12 + 95) + 'px', '--accent': colors[i] }}>
              <h3>{title}</h3><p>{focus}</p>
              <ul>{tools.map(tool => <li key={tool}>
                {toolIcons[tool] && <img src={'/tech-logos/' + toolIcons[tool] + '.svg'} alt="" width="15" height="15"/>}{tool}
              </li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
