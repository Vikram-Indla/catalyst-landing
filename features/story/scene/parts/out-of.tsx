import { useSetting } from "../kit/setting";
import { Count } from "./count";
import { Label } from "./label";

interface OutOfProps {
  readonly value: (t: number) => number;
  readonly whole: string;
  readonly digits?: 2 | 3 | undefined;
  readonly size?: number | undefined;
}

/** A large number of so many digits that counts, and beside it the whole it is a part of. */
export function OutOf({ value, whole, digits = 2, size = 0.66 }: OutOfProps) {
  const { lead, start } = useSetting();
  return (
    <>
      <Count value={value} size={size} align="center" />
      <Label
        text={whole}
        size={size * 0.36}
        ink="soft"
        align={start}
        at={[lead * size * (digits * 0.36 + 0.24), -size * 0.09, 0]}
      />
    </>
  );
}
