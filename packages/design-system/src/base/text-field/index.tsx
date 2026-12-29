import { type Ref, useId } from "react";

import { FieldError } from "../field-error";
import { FieldLabel } from "../field-label";
import styles from "./index.module.css";

interface TextFieldProps {
  readonly ref?: Ref<HTMLInputElement> | undefined;
  readonly name: string;
  readonly type: "text" | "email";
  readonly label: string;
  readonly placeholder: string;
  readonly autoComplete: string;
  readonly value: string;
  readonly error?: string | undefined;
  readonly isReadOnly?: boolean | undefined;
  readonly onChange: (value: string) => void;
}

/** One line the visitor types: its name above, what is wrong with it below. An address reads left to right in both languages. */
export function TextField({
  ref,
  type,
  label,
  value,
  error,
  isReadOnly,
  onChange,
  ...rest
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={styles.root}>
      <label htmlFor={id}>
        <FieldLabel>{label}</FieldLabel>
      </label>
      <input
        ref={ref}
        id={id}
        name={rest.name}
        type={type}
        className={styles.input}
        autoComplete={rest.autoComplete}
        placeholder={rest.placeholder}
        dir={type === "email" ? "ltr" : undefined}
        value={value}
        readOnly={isReadOnly}
        required
        aria-invalid={error !== undefined}
        aria-describedby={error === undefined ? undefined : errorId}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}
