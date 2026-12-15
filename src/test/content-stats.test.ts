import { describe, expect, it } from "vitest";

import { STATS, WORLDS } from "@/lib/content";

const stat = (label: string) => STATS.find((item) => item.label === label);

describe("published statistics", () => {
  it("shows 10M+ people reached in the impact stats and influencer brief", () => {
    expect(stat("People reached")).toMatchObject({ value: 10, suffix: "M+" });
    expect(WORLDS[1]?.stats).toContainEqual({ value: "10M+", label: "People reached" });
  });

  it("shows 100+ campuses in the impact stats and campus brief", () => {
    expect(stat("Campuses covered")).toMatchObject({ value: 100, suffix: "+" });
    expect(WORLDS[0]?.stats).toContainEqual({ value: "100+", label: "Campuses" });
  });

  it("shows 150+ creators in the impact stats and influencer brief", () => {
    expect(stat("Creators engaged")).toMatchObject({ value: 150, suffix: "+" });
    expect(WORLDS[1]?.stats).toContainEqual({ value: "150+", label: "Creators" });
  });
});
