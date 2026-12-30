import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** Each variant. The variant tells the user what the action is for. */
function ButtonVariants(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Save changes</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="outline">Export</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="destructive">Delete forever</Button>
      <Button variant="destructive-ghost">Delete…</Button>
      <Button variant="destructive-outline">Stop sharing</Button>
      <Button variant="link">View all</Button>
      <Button variant="active">Password on</Button>
      <Button variant="success">2 devices</Button>
      <Button variant="warning">Offline</Button>
    </div>
  );
}

export { ButtonVariants };
