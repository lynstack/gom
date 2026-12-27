"use client";

import { Badge } from "@lynstack/gom-react/badge";
import { Button } from "@lynstack/gom-react/button";
import { Checkbox } from "@lynstack/gom-react/checkbox";
import { Panel } from "@/home/showcase/panel.tsx";
import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { Switch } from "@lynstack/gom-react/switch";
import { TextField } from "@lynstack/gom-react/text-field";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

/** How fast a voice reads. */
type Speed = "fast" | "normal" | "slow";

/** Who may listen to a voice. */
type Audience = "link" | "me";

/** The settings of a voice, as the panel holds them. */
interface Settings {
  readonly audience: Audience;
  readonly autoplay: boolean;
  readonly emails: boolean;
  readonly name: string;
  readonly speed: Speed;
}

/** What the panel opens with, and what "Reset" brings back. */
const SAVED: Settings = {
  audience: "me",
  autoplay: true,
  emails: false,
  name: "Giọng của Ánh",
  speed: "normal",
};

const SPEEDS: readonly { readonly label: string; readonly value: Speed }[] = [
  { label: "Slow", value: "slow" },
  { label: "Normal", value: "normal" },
  { label: "Fast", value: "fast" },
];

const AUDIENCES: readonly {
  readonly description: string;
  readonly label: string;
  readonly value: Audience;
}[] = [
  { description: "The voice stays private.", label: "Only me", value: "me" },
  {
    description: "They listen without an account.",
    label: "Anyone with the link",
    value: "link",
  },
];

/** Whether two sets of settings are the same, setting by setting. */
function same(one: Settings, other: Settings): boolean {
  return (
    one.audience === other.audience &&
    one.autoplay === other.autoplay &&
    one.emails === other.emails &&
    one.name === other.name &&
    one.speed === other.speed
  );
}

/** One choice of a few, in sight, and the two choices that are on or off. */
function choices(
  settings: Settings,
  change: (changed: Partial<Settings>) => void,
): ReactNode {
  return (
    <>
      <RadioGroup
        label="Who can listen"
        onValueChange={(audience: Audience) => {
          change({ audience });
        }}
        options={AUDIENCES}
        value={settings.audience}
      />
      <Switch
        checked={settings.autoplay}
        description="Plays the next passage when this one ends."
        label="Autoplay"
        onCheckedChange={(autoplay: boolean) => {
          change({ autoplay });
        }}
      />
      <Checkbox
        checked={settings.emails}
        label="Email me when a reading is done"
        onCheckedChange={(emails: boolean) => {
          change({ emails });
        }}
      />
    </>
  );
}

/** The name of the voice, which says when it is empty, and how fast the voice reads. */
function fields(
  settings: Settings,
  change: (changed: Partial<Settings>) => void,
): ReactNode {
  return (
    <>
      <TextField
        description="Shown in your list of voices."
        error={
          settings.name.trim() === ""
            ? "Enter a name for the voice."
            : undefined
        }
        label="Voice name"
        onValueChange={(name: string) => {
          change({ name });
        }}
        value={settings.name}
      />
      <SegmentedControl
        label="Reading speed"
        onValueChange={(speed: Speed) => {
          change({ speed });
        }}
        options={SPEEDS}
        value={settings.speed}
      />
    </>
  );
}

/**
 * A form of settings as an app builds one: a text field that says when
 * it is empty, a segmented control, a radio group, a switch and a
 * checkbox, over the two actions. A badge says whether something is
 * unsaved, and saving shows a toast.
 */
function SettingsPanel(props: { readonly className: string }): ReactNode {
  const [kept, setKept] = useState(SAVED);
  const [settings, setSettings] = useState(SAVED);
  const unsaved = !same(settings, kept);

  function change(changed: Partial<Settings>): void {
    setSettings({ ...settings, ...changed });
  }

  const actions = (
    <>
      <Button
        disabled={!unsaved}
        onClick={() => {
          setSettings(kept);
        }}
        variant="ghost"
      >
        Reset
      </Button>
      <Button
        disabled={settings.name.trim() === ""}
        onClick={() => {
          setKept(settings);
          toast({ title: "Changes saved", variant: "success" });
        }}
        variant="primary"
      >
        Save changes
      </Button>
    </>
  );

  return (
    <Panel
      aside={
        <Badge variant={unsaved ? "warning" : "success"}>
          {unsaved ? "Unsaved" : "Saved"}
        </Badge>
      }
      className={props.className}
      foot={actions}
      title="Voice settings"
    >
      {fields(settings, change)}
      {choices(settings, change)}
    </Panel>
  );
}

export { SettingsPanel };
