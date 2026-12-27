"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

const TAKEN = new Set(["Ánh", "Đạt"]);

function ProfileForm(): ReactNode {
  const [name, setName] = useState("Yến");
  const taken = TAKEN.has(name.trim());

  return (
    <form
      className="grid gap-4"
      onSubmit={(event: SyntheticEvent) => {
        event.preventDefault();
        toast({ title: `Saved as ${name}`, variant: "success" });
      }}
    >
      <TextField
        description="Everyone sees this name. Try “Ánh”."
        error={taken ? "This name is already taken." : undefined}
        label="Display name"
        onValueChange={setName}
        value={name}
      />
      <Button className="justify-self-start" type="submit" variant="primary">
        Save changes
      </Button>
    </form>
  );
}

export { ProfileForm };
