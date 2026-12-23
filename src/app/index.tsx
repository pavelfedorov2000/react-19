import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { HomePage } from '@pages/home';
import { NotesProvider } from '@entities/note';

import './styles/index.scss';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Элемент #root не найден в index.html');
}

createRoot(root).render(
  <StrictMode>
    <NotesProvider>
      <HomePage />
    </NotesProvider>
  </StrictMode>,
);
