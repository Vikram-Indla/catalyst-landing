import { useMemo } from "react";
import type { Group } from "three";

import { nth } from "@/shared/functions/list/list";

import { arc, lerp } from "../../logic/easing";
import {
  heldBy,
  isLate,
  type Job,
  jobLanded,
  jobMoved,
  jobs,
  lateAt,
  people,
} from "../../logic/jobs";
import { colourOf, solid } from "../kit/palette";
import { useSetting } from "../kit/setting";
import { useAct, useMade } from "../kit/use-act";
import { Count } from "../parts/count";
import { Label } from "../parts/label";
import { Person } from "../parts/person";
import { Show } from "../parts/show";
import { Slab } from "../parts/slab";

const personX = (person: number) => (person - 1.5) * 1.58;
const newFace = () => solid("blue").clone();

interface JobCardProps {
  readonly job: Job;
}

function JobCard({ job }: JobCardProps) {
  const { lead } = useSetting();
  const face = useMade(newFace);
  const [bad, calm] = useMemo(() => [colourOf("red"), colourOf("blue")], []);
  const long = 0.5 + ((job.row * 3 + job.from) % 4) * 0.11;
  const card = useAct<Group>((group, t) => {
    const landed = jobLanded(job, t);
    const moved = jobMoved(job, t);
    group.visible = landed > 0.01;
    group.position.set(
      lead * lerp(personX(job.from), personX(job.to), moved),
      lerp(job.row, job.toRow, moved) * 0.36 + (1 - landed) * 2.2 + arc(moved) * 0.55,
      arc(moved) * 0.7,
    );
    group.rotation.z = -lead * arc(moved) * 0.22;
    face.color.copy(isLate(job) ? bad : calm).lerp(calm, moved);
  });
  return (
    <group ref={card} visible={false}>
      <Slab size={[1.3, 0.3, 0.42]} round={0.08} />
      <Slab size={[0.07, 0.16, 0.02]} material={face} at={[-lead * 0.53, 0, 0.215]} />
      <Slab size={[long, 0.06, 0.01]} tone="dim" at={[-lead * (0.4 - long / 2), 0, 0.214]} />
    </group>
  );
}

interface OwnerProps {
  readonly person: number;
  readonly name: string;
}

function Owner({ person, name }: OwnerProps) {
  const { lead, start } = useSetting();
  return (
    <group position={[lead * personX(person), -0.5, 0]}>
      <Slab size={[1.46, 0.08, 0.6]} tone="lane" at={[0, 0.26, 0]} />
      <Person initials={nth(people, person)} size={0.16} at={[-lead * 0.5, -0.12, 0.11]} />
      <Label text={name} size={0.115} weight={600} align={start} at={[-lead * 0.26, -0.12, 0.13]} />
      <Count
        value={(t) => heldBy(person, t)}
        size={0.2}
        align="center"
        at={[lead * 0.52, -0.12, 0.13]}
      />
    </group>
  );
}

/** Tasks: twenty small jobs land in uneven piles, then even out. */
export function Tasks() {
  const { lead, start, words } = useSetting();
  const { scene } = words.story;
  return (
    <Show from={8} to={8.88} at={[0, -2.1, 0]}>
      {jobs.map((job) => (
        <JobCard key={`${String(job.from)}-${String(job.row)}`} job={job} />
      ))}
      {scene.people.map((name, person) => (
        <Owner key={name} person={person} name={name} />
      ))}
      <group position={[lead * 1.05, 3.1, 0]}>
        <Slab size={[2, 0.62, 0.1]} round={0.12} />
        <Count value={lateAt} size={0.23} align={start} at={[-lead * 0.82, 0, 0.056]} />
        <Label
          text={scene.overdue}
          size={0.12}
          ink="soft"
          align={start}
          at={[-lead * 0.42, -0.02, 0.056]}
        />
      </group>
    </Show>
  );
}
