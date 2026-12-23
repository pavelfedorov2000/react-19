import { Fragment } from 'react';

import { attachFocusHotkey } from '../../lib';
import { NOTE_FIELDS, useAddNote } from '../../model';

import { BUTTON_MODS, SubmitButton, TextField } from '@shared/ui';

import './add-note-form.scss';

export const AddNoteForm = () => {
  const { state, formAction, fieldsRef } = useAddNote();

  return (
    <form className="add-note-form" action={formAction}>
      {/* Fragment ref управляет группой полей без лишнего div */}
      <Fragment ref={fieldsRef}>
        <TextField
          ref={attachFocusHotkey}
          label="Название (клавиша / ставит сюда фокус)"
          name={NOTE_FIELDS.title}
          defaultValue={state.title}
          aria-invalid={Boolean(state.error)}
          required
        />
        <TextField label="Текст" name={NOTE_FIELDS.text} defaultValue={state.text} />
      </Fragment>
      <SubmitButton
        className="add-note-form__submit"
        mods={[BUTTON_MODS.variant.primary]}
        pendingText="Сохраняем…"
      >
        Добавить
      </SubmitButton>
      <p className="add-note-form__error" role="alert">
        {state.error}
      </p>
    </form>
  );
};
