import { Suspense } from 'react';

import { FeatureList } from '@widgets/feature-list';
import { NoteList } from '@widgets/note-list';
import { AddNoteForm } from '@features/add-note';
import { Counter } from '@features/run-counter';
import { TabNav, TabPanel, TABS, useTabs } from '@features/switch-tab';

import './home-page.scss';

export const HomePage = () => {
  const { activeTabId, selectTab } = useTabs();

  return (
    <main className="home-page">
      {/* React сам перенесёт title в head */}
      <title>{`${TABS[activeTabId].title} — React 19`}</title>
      <h1 className="home-page__title">React 19</h1>
      <TabNav aria-label="Разделы" activeTabId={activeTabId} onTabSelect={selectTab} />
      <TabPanel isActive={activeTabId === TABS.notes.id}>
        <AddNoteForm />
        <Suspense fallback={<p>Загружаем заметки…</p>}>
          <NoteList />
        </Suspense>
      </TabPanel>
      <TabPanel isActive={activeTabId === TABS.counter.id}>
        <p>
          Запустите счётчик и уйдите на другую вкладку. Он встанет на паузу, а по возвращении
          продолжит с того же числа.
        </p>
        <Counter />
      </TabPanel>
      <TabPanel isActive={activeTabId === TABS.features.id}>
        <FeatureList />
      </TabPanel>
    </main>
  );
};
