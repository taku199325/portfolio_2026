import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import '@mantine/core/styles.css';

import './css/main.css'
import './css/common.css'
import Nav from './parts/main/nav.tsx'
import Profile from './parts/main/profile.tsx'
import Skill from './parts/main/skill.tsx'
import Career from './parts/main/career.tsx'
import Myapp from './parts/main/myapp.tsx'
import Question from './parts/main/question.tsx'
import Contact from './parts/main/contact.tsx'
import Header from './parts/common/header.tsx'
import Footer from './parts/common/footer.tsx'
import { MantineProvider } from '@mantine/core'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function FadeInObserver(): null {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('js-show');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.js-fadein').forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return null;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider>
      <FadeInObserver />
      <Header />
      <Nav />
      <Profile />
      <Skill />
      <Career />
      <Myapp />
      <Question />
      <Contact />
      <Footer />
    </MantineProvider>
  </StrictMode>,
)
