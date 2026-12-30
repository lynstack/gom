import { describe, expect, it } from "vitest";
import { isGroup, optionsIn } from "./option-groups.ts";

const HUE = { label: "Huế", value: "hue" };
const HA_NOI = { label: "Hà Nội", value: "ha-noi" };
const NORTH = { label: "Miền Bắc", options: [HA_NOI] };

describe(isGroup, () => {
  it("tells a group of options from an option", () => {
    expect([isGroup(NORTH), isGroup(HUE)]).toStrictEqual([true, false]);
  });
});

describe(optionsIn, () => {
  it("gives every option in its order, those of a group where the group stands", () => {
    expect(optionsIn<typeof HUE>([HUE, NORTH, { options: [] }])).toStrictEqual([
      HUE,
      HA_NOI,
    ]);
  });
});
