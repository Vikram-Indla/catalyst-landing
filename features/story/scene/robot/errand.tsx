import type { HubSlug } from "@/shared/functions/hubs/hubs";

import { arc, clamp01, lerp, span } from "../../logic/easing";
import { doingAt, type Job, jobs, type Parcel, placeAt } from "../../logic/hubs/jobs";
import { moodAt } from "../../logic/robot";
import { Move } from "../parts/move";
import { Slab } from "../parts/slab";
import { Robot } from "./robot";
import { Thing } from "./thing";

const front = 0.9;
const flight = 0.14;

function leanAt(job: Job, t: number): number {
  const pace = placeAt(job, t + 0.02).x - placeAt(job, t - 0.02).x;
  return -0.34 * Math.sign(pace) * clamp01(Math.abs(pace) * 1.4);
}

function Flying({ job, parcel }: { readonly job: Job; readonly parcel: Parcel }) {
  const { at, tone } = parcel;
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
          z: front + arc(k) * 0.6,
          tilt: arc(k) * 0.5,
          size: k >= 1 ? 0 : Math.min(1, arc(k) * 2.4),
        };
      }}
    >
      <Slab size={[0.56, 0.36, 0.08]} round={0.08} tone={tone} />
      <Slab size={[0.32, 0.05, 0.02]} tone="paper" at={[0, 0.05, 0.05]} />
      <Slab size={[0.22, 0.05, 0.02]} tone="paper" at={[0, -0.06, 0.05]} />
    </Move>
  );
}

function AtWork({ job }: { readonly job: Job }) {
  return (
    <>
      <Move pose={(t) => ({ ...placeAt(job, t), z: front, tilt: leanAt(job, t) })}>
        <Robot mood={(t, seconds) => moodAt(doingAt(job, t), seconds)}>
          {job.holds === undefined ? null : <Thing kind={job.holds} />}
        </Robot>
      </Move>
      {job.parcels.map((parcel) => (
        <Flying key={parcel.at} job={job} parcel={parcel} />
      ))}
    </>
  );
}

/** The robot in a hub's story: it flies in where the words speak of AI, does that job, and leaves. */
export function Errand({ hub }: { readonly hub: HubSlug }) {
  return jobs[hub].map((job) => <AtWork key={job.until} job={job} />);
}
