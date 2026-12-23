import type { TReactFeature } from '../types';

export const REACT_FEATURES: readonly TReactFeature[] = [
  {
    name: 'use',
    version: '19.0',
    description: 'Читает промис внутри Suspense и контекст. Можно вызывать в условии.',
    file: 'widgets/note-list/ui/note-list.tsx',
  },
  {
    name: 'useActionState и <form action>',
    version: '19.0',
    description: 'Хранит результат отправки и ошибку, форма после отправки сбрасывается сама.',
    file: 'features/add-note/model/hooks/use-add-note.ts',
  },
  {
    name: 'useFormStatus',
    version: '19.0',
    description: 'Кнопка узнаёт об отправке своей формы без пропсов.',
    file: 'shared/ui/submit-button/submit-button.tsx',
  },
  {
    name: 'useOptimistic',
    version: '19.0',
    description: 'Лайк меняется сразу, при ошибке сервера откатывается.',
    file: 'features/like-note/model/hooks/use-like-note.ts',
  },
  {
    name: 'async в useTransition',
    version: '19.0',
    description: 'isPending держится до конца запроса, отдельный isLoading не нужен.',
    file: 'features/delete-note/model/hooks/use-delete-note.ts',
  },
  {
    name: 'ref как проп',
    version: '19.0',
    description: 'forwardRef больше не нужен.',
    file: 'shared/ui/text-field/text-field.tsx',
  },
  {
    name: 'Очистка ref-колбэка',
    version: '19.0',
    description: 'Колбэк возвращает функцию очистки, как useEffect.',
    file: 'features/add-note/lib/utils/attach-focus-hotkey.ts',
  },
  {
    name: '<Context> без .Provider',
    version: '19.0',
    description: 'Контекст рендерится сам.',
    file: 'entities/note/ui/notes-provider/notes-provider.tsx',
  },
  {
    name: '<title> в компоненте',
    version: '19.0',
    description: 'React сам переносит тег в head. Заголовок вкладки браузера меняется.',
    file: 'pages/home/ui/home-page.tsx',
  },
  {
    name: 'Activity',
    version: '19.2',
    description: 'Скрытая вкладка сохраняет состояние, а её эффекты стоят на паузе.',
    file: 'features/switch-tab/ui/tab-panel/tab-panel.tsx',
  },
  {
    name: 'useEffectEvent',
    version: '19.2',
    description: 'Интервал видит свежий шаг и не перезапускается.',
    file: 'features/run-counter/model/hooks/use-counter.ts',
  },
  {
    name: 'ViewTransition и addTransitionType',
    version: '19.3',
    description: 'Анимация карточек и вкладок, направление зависит от типа перехода.',
    file: 'features/switch-tab/ui/tab-panel/tab-panel.tsx',
  },
  {
    name: 'Fragment ref',
    version: '19.3',
    description: 'Фокус на первое поле группы без лишней обёртки.',
    file: 'features/add-note/ui/add-note-form/add-note-form.tsx',
  },
];
