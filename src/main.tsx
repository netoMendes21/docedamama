import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/dm-sans';
import { roteador } from './roteador';
import './estilos.css';
import './doceriamama.css';

const root = document.getElementById('root');

if (!root) throw new Error('Elemento principal ausente.');

createRoot(root).render(
  <StrictMode>
    <RouterProvider router={roteador} />
  </StrictMode>,
);
