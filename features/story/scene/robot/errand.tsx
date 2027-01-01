import type { HubSlug } from "@/shared/functions/hubs/hubs";

import { arc, clamp01, lerp, span } from "../../logic/easing";
import { doingAt, type Job, jobs, type Parcel, placeAt } from "../../logic/hubs/jobs";
import { kinds } from "../../logic/kinds";
import { moodAt } from "../../logic/robot";
import { Move } from "../parts/move";
import { Plate } from "../parts/plate";
import { Slab } from "../parts/slab";
import { Robot } from "./robot";
import { Thing } from "./thing";

const flight = 0.14;

function leanAt(job: Job, t: number): number {
  const pace = placeAt(job, t + 0.02).x - placeAt(job, t - 0.02).x;
  return -0.3 * Math.sign(pace) * clamp01(Math.abs(pace) * 0.8);
}

interface FlyingProps {
  readonly job: Job;
  readonly parcel: Parcel;
  readonly name?: string | undefined;
}

function Flying({ job, parcel, name }: FlyingProps) {
  const { at, tone, stays = false, mark = "task" } = parcel;
  return (
    <Move
      pose={(t) => {
        const robot = placeAt(job, t);
        const hand = [robot.x, robot.y + 0.1] as const;
        const [from, to] = [parcel.from ?? hand, parcel.to ?? hand];
        const k = span(t, at, at + flight);
        return {
          x: lerp(from[0], to[0], k),
          y: lerp(from[1], to[1], k) + arc(k) * 0.3,
          z: 0.95 + arc(k) * 0.6,
          tilt: arc(k) * 0.5,
          size: k >= 1 ? (stays ? 1 : 0) : Math.min(1, (stays ? k : arc(k)) * 2.4),
        };
      }}
    >
      {name === undefined ? (
        <>
          <Slab size={[0.56, 0.36, 0.08]} round={0.08} tone={tone} />
          <Slab size={[0.32, 0.05, 0.02]} tone="paper" at={[0, 0.05, 0.05]} />
          <Slab size={[0.22, 0.05, 0.02]} tone="paper" at={[0, -0.06, 0.05]} />
        </>
      ) : (
        <Plate wide={2.45} tall={0.54} title={name} mark={kinds[mark]} letters={0.155} />
      )}
    </Move>
  );
}

function AtWork({ job, names }: { readonly job: Job; readonly names: readonly string[] }) {
  return (
    <>
      <Move
        pose={(t) => {
          const place = placeAt(job, t);
          return { ...place, tilt: place.tilt + leanAt(job, t) };
        }}
      >
        <Robot mood={(t, seconds) => moodAt(doingAt(job, t), seconds)}>
          {job.holds === undefined ? null : <Thing kind={job.holds} />}
        </Robot>
      </Move>
      {job.parcels.map((parcel, n) => (
        <Flying key={parcel.at} job={job} parcel={parcel} name={names[n]} />
      ))}
    </>
  );
}

interface ErrandProps {
  readonly hub: HubSlug;
  readonly names?: readonly string[] | undefined;
}

/** The robot in a hub's story, where the words speak of AI. What it carries can have `names`. */
export function Errand({ hub, names = [] }: ErrandProps) {
  return jobs[hub].map((job) => <AtWork key={job.works[0]} job={job} names={names} />);
}
