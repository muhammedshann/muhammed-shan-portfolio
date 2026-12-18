import React, { useEffect, useRef } from 'react';
import './WorkflowPreview.css';

const projectImages = {
  'Delta AI Academy LMS': '/project-screens/delta-academy-cover.png',
  'Employee Management System': '/project-screens/delta-hrms-guide.jpg',
  VelVault: '/project-screens/shan-project-velvault.webp',
  Indiagram: '/project-screens/shan-project-indiagram.webp',
};
const skillProjects = ['Indiagram', null, 'VelVault'];

function ProjectVideo({ title, src, poster, active }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    let visible = false;

    function updatePlayback() {
      if (active && visible && !document.hidden) {
        video.muted = true;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    }, { threshold: .4 });
    observer.observe(video);
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updatePlayback);
      video.pause();
    };
  }, [active, src]);

  return (
    <figure className="project-screen project-demo">
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none"
        aria-label={title + ' product demo'}/>
    </figure>
  );
}

export default function WorkflowPreview({ project, skill, demo, active = true }) {
  const title = project ?? skillProjects[skill];
  const image = projectImages[title];
  if (demo) return <ProjectVideo title={title} src={demo} poster={image} active={active}/>;
  if (!image) return null;
  return <figure className="project-screen"><img src={image} alt={title + ' project preview'} loading="lazy" /></figure>;
}
