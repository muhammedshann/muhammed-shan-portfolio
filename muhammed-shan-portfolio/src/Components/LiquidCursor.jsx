import { useEffect, useRef } from 'react';
import './LiquidCursor.css';

export default function LiquidCursor() {
  const overlay = useRef(null);
  const pointer = useRef(null);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const root = overlay.current;
    const dot = pointer.current;
    let active = false;

    function hide() {
      if (!active) return;
      active = false;
      root.classList.remove('visible');
      document.documentElement.classList.remove('liquid-cursor-active');
    }

    function move(event) {
      if (!media.matches || event.pointerType !== 'mouse' || !event.target.closest?.('.folio')) {
        hide();
        return;
      }

      dot.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)';
      dot.classList.toggle('over-link', Boolean(event.target.closest('a, button')));
      if (!active) {
        active = true;
        root.classList.add('visible');
        document.documentElement.classList.add('liquid-cursor-active');
      }
    }

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    media.addEventListener('change', hide);
    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      media.removeEventListener('change', hide);
    };
  }, []);

  return (
    <div ref={overlay} className="liquid-cursor" aria-hidden="true">
      <div ref={pointer} className="liquid-cursor-position">
        <span className="liquid-cursor-dot" />
      </div>
    </div>
  );
}
