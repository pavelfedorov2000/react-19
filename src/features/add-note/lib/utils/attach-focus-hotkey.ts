const FOCUS_HOTKEY_CODE = 'Slash';

const getIsTextInput = (target: EventTarget | null) => target instanceof HTMLInputElement;

/** Ref-колбэк возвращает функцию очистки: React вызовет её, когда поле исчезнет или скроется */
export const attachFocusHotkey = (input: HTMLInputElement) => {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.code !== FOCUS_HOTKEY_CODE || getIsTextInput(event.target)) {
      return;
    }

    event.preventDefault();
    input.focus();
  };

  document.addEventListener('keydown', handleKeyDown);

  return () => document.removeEventListener('keydown', handleKeyDown);
};
