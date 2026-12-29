import { type Ref, useId } from "react";

import { FieldError } from "../field-error";
import { FieldLabel } from "../field-label";
import { Icon } from "../icon";
import type { IconName } from "../icon/glyphs";
import styles from "./index.module.css";

interface Choice<Value extends string> {
  readonly value: Value;
  readonly icon: IconName;
  readonly name: string;
  readonly hint: string;
}

interface ChoiceCardsProps<Value extends string> {
  readonly ref?: Ref<HTMLInputElement> | undefined;
  readonly name: string;
  readonly label: string;
  readonly choices: readonly Choice<Value>[];
  readonly value: Value | undefined;
  readonly error?: string | undefined;
  readonly isReadOnly?: boolean | undefined;
  readonly onChoose: (value: Value) => void;
}

/** One answer out of a few, each a card with a picture, a name and a hint. `ref` is the first of them. */
export function ChoiceCards<Value extends string>(props: ChoiceCardsProps<Value>) {
  const { ref, name, label, choices, value, error, isReadOnly, onChoose } = props;
  const errorId = `${useId()}-error`;
  return (
    <fieldset
      className={styles.root}
      aria-describedby={error === undefined ? undefined : errorId}
      disabled={isReadOnly}
    >
      <legend className={styles.label}>
        <FieldLabel>{label}</FieldLabel>
      </legend>
      <div className={styles.cards}>
        {choices.map((choice, index) => (
          <label key={choice.value} className={styles.card} data-chosen={value === choice.value}>
            <input
              ref={index === 0 ? ref : undefined}
              className={styles.input}
              type="radio"
              name={name}
              value={choice.value}
              checked={value === choice.value}
              required
              onChange={() => {
                onChoose(choice.value);
              }}
            />
            <Icon name={choice.icon} />
            <span className={styles.words}>
              <span className={styles.name}>{choice.name}</span>
              <span className={styles.hint}>{choice.hint}</span>
            </span>
          </label>
        ))}
      </div>
      <FieldError id={errorId}>{error}</FieldError>
    </fieldset>
  );
}
