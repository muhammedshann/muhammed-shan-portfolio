import { useCallback, useState } from 'react';
import IntroReel from './Components/IntroReel';
import LiquidCursor from './Components/LiquidCursor';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '../Pages/Home';

export default function App() {
  const [introDone, setIntroDone] = useState(() =>
    window.location.pathname !== '/' || Boolean(window.location.hash) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const finishIntro = useCallback(() => setIntroDone(true), []);

  return (
    <>
    <div inert={!introDone}>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/why-me' element={<HomePage initialSection="why-me" />} />
      <Route path='/why-me/' element={<HomePage initialSection="why-me" />} />
      <Route path='/skills' element={<HomePage initialSection="why-me" />} />
      <Route path='/skills/' element={<HomePage initialSection="why-me" />} />
      <Route path='/about' element={<HomePage initialSection="about" />} />
      <Route path='/about/' element={<HomePage initialSection="about" />} />
      <Route path='/projects' element={<HomePage initialSection="projects" />} />
      <Route path='/projects/' element={<HomePage initialSection="projects" />} />
      <Route path='/contact' element={<HomePage initialSection="contact" />} />
      <Route path='/contact/' element={<HomePage initialSection="contact" />} />
      <Route path='*' element={<HomePage />} />
    </Routes>
    </BrowserRouter>
    </div>
    {introDone ? <LiquidCursor /> : <IntroReel onDone={finishIntro} />}
    </>
  );
}
