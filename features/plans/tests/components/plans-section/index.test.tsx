import { screen } from "@testing-library/react";
import { afterEach, vi } from "vitest";

import { PlansSection } from "@/features/plans/components/plans-section";
import { show } from "@/shared/tests/fixtures/show";

const settings = vi.hoisted(() => ({ showSampleLabel: true }));
vi.mock("@/features/plans/plans", async (load) => {
  const real = await load<typeof import("@/features/plans/plans")>();
  return {
    pricing: {
      ...real.pricing,
      get showSampleLabel() {
        return settings.showSampleLabel;
      },
    },
  };
});

afterEach(() => {
  settings.showSampleLabel = true;
});

it("says that the prices are samples", () => {
  show(<PlansSection locale="en" />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  expect(screen.getByTestId("sample-prices")).toHaveTextContent("Sample prices");
});

it("drops that remark with one setting", () => {
  settings.showSampleLabel = false;
  show(<PlansSection locale="en" />);
  expect(screen.queryByTestId("sample-prices")).toBeNull();
});
