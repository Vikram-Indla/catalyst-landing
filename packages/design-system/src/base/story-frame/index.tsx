import type { ReactNode, Ref } from "react";

import { Heading } from "../heading";
import { Text } from "../text";
import styles from "./index.module.css";

interface StoryStep {
  readonly module: string;
  readonly title: string;
  readonly body: string;
}

interface StoryFrameProps {
  readonly ref?: Ref<HTMLElement> | undefined;
  readonly id: string;
  readonly label: string;
  readonly stage: ReactNode;
  readonly steps: readonly StoryStep[];
  readonly modules: readonly string[];
  readonly onPick: (module: number) => void;
}

/**
 * The part of the page that stays still while scrolling moves a story on: the stage, one step's words at a time, and a
 * mark for each module that fills as the story passes through it and leads there when pressed.
 */
export function StoryFrame(props: StoryFrameProps) {
  const { ref, id, label, stage, steps, modules, onPick } = props;
  return (
    <section ref={ref} id={id} className={styles.root} aria-label={label}>
      <div className={styles.pin}>
        {stage}
        <div className={styles.words}>
          {steps.map((step, index) => (
            <div key={step.title} className={styles.step} data-step={index} data-on={index === 0}>
              <p className={styles.module}>{step.module}</p>
              <Heading as="h2" size="title">
                {step.title}
              </Heading>
              <Text size="lede" tone="subtle">
                {step.body}
              </Text>
            </div>
          ))}
          <nav className={styles.rail} aria-label={label}>
            {modules.map((name, index) => (
              <button
                key={name}
                type="button"
                className={styles.mark}
                data-mark={index}
                aria-label={name}
                onClick={() => {
                  onPick(index);
                }}
              >
                <span className={styles.name} aria-hidden="true">
                  {name}
                </span>
                <span className={styles.track} aria-hidden="true" />
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
