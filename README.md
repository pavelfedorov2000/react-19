# React 19

Небольшое приложение с заметками, где каждая новая возможность React 19 решает обычную задачу.

## Запуск

```bash
npm install
npm run dev
```

## Что попробовать

- **Лайк.** Счётчик меняется сразу, до ответа сервера. У второй заметки сервер отклоняет лайк, и счётчик откатывается.
- **Добавление.** Введите название, которое уже есть: форма покажет ошибку и сохранит текст.
- **Удаление.** Карточка исчезает плавно, остальные подвигаются.
- **Вкладки.** Начните писать заметку и уйдите на «Счётчик»: текст останется. Запущенный счётчик на скрытой вкладке стоит на паузе.
- **Клавиша `/`** ставит фокус в поле названия.

## Где какая возможность

| Возможность                             | Версия          | Файл в `src`                                                           |
| --------------------------------------- | --------------- | ---------------------------------------------------------------------- |
| `use` с промисом                        | 19.0            | `widgets/note-list/ui/note-list.tsx`                                   |
| `use` с контекстом                      | 19.0            | `entities/note/model/hooks/use-notes.ts`                               |
| `useActionState`, `<form action>`       | 19.0            | `features/add-note/model/hooks/use-add-note.ts`                        |
| `useFormStatus`                         | 19.0            | `shared/ui/submit-button/submit-button.tsx`                            |
| `useOptimistic`                         | 19.0            | `features/like-note/model/hooks/use-like-note.ts`                      |
| async-функция в `startTransition`       | 19.0            | `features/delete-note/model/hooks/use-delete-note.ts`                  |
| `ref` как проп                          | 19.0            | `shared/ui/text-field/text-field.tsx`                                  |
| Очистка ref-колбэка                     | 19.0            | `features/add-note/lib/utils/attach-focus-hotkey.ts`                   |
| `<Context>` без `.Provider`             | 19.0            | `entities/note/ui/notes-provider/notes-provider.tsx`                   |
| `<title>` в компоненте                  | 19.0            | `pages/home/ui/home-page.tsx`                                          |
| `<Activity>`                            | 19.2            | `features/switch-tab/ui/tab-panel/tab-panel.tsx`                       |
| `useEffectEvent`                        | 19.2            | `features/run-counter/model/hooks/use-counter.ts`                      |
| `<ViewTransition>`, `addTransitionType` | 19.3            | `features/switch-tab`, `widgets/note-list`                             |
| Ref на `<Fragment>`                     | 19.3            | `features/add-note/ui/add-note-form/add-note-form.tsx`                 |
| React Compiler                          | отдельный пакет | `vite.config.ts`, поэтому в коде нет `useMemo`, `useCallback` и `memo` |

Server Components и Server Actions здесь нет: им нужен серверный фреймворк, например Next.js.

Данные отдаёт фейковый сервер в `entities/note/api`. Они хранятся в памяти и сбрасываются при перезагрузке страницы.
