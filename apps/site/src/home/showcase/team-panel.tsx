"use client";

import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import type { ReactNode, SyntheticEvent } from "react";
import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import { Button } from "@lynstack/gom-react/button";
import { MEMBERS } from "@/home/showcase/members.ts";
import type { Member } from "@/home/showcase/members.ts";
import { MemberRow } from "@/home/showcase/member-row.tsx";
import { Panel } from "@/home/showcase/panel.tsx";
import { TextField } from "@lynstack/gom-react/text-field";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

/**
 * The question that removing `asked` asks first, with its two answers.
 * It names the member while it fades out too, so `open` is apart.
 */
function question(
  open: boolean,
  asked: Member | undefined,
  answer: (remove: boolean) => void,
): ReactNode {
  return (
    <Dialog
      closeLabel="Close"
      description="They lose access to every voice of this team at once."
      onOpenChange={() => {
        answer(false);
      }}
      open={open}
      role="alertdialog"
      size="sm"
      title={`Remove ${asked?.name ?? "this member"}?`}
    >
      <DialogBody>
        <p className="text-sm/6 text-muted-foreground">
          You can invite them again at any time.
        </p>
      </DialogBody>
      <DialogFooter>
        <Button
          onClick={() => {
            answer(false);
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={() => {
            answer(true);
          }}
          variant="destructive"
        >
          Remove
        </Button>
      </DialogFooter>
    </Dialog>
  );
}

/** The form that invites someone: a field and its action, which a toast answers. */
function invite(): ReactNode {
  return (
    <form
      className="flex flex-col gap-4 pt-4"
      onSubmit={(event: SyntheticEvent) => {
        event.preventDefault();
        toast({ title: "Invitation sent", variant: "success" });
      }}
    >
      <TextField
        defaultValue="yen.le@example.com"
        description="They get a link that works for seven days."
        label="Email address"
        name="email"
        type="email"
      />
      <Button className="self-start" type="submit" variant="primary">
        Send the invitation
      </Button>
    </form>
  );
}

/** The two views of the team, each behind its tab. */
function tabs(): ReactNode {
  return (
    <TabList label="Team">
      <Tab value="members">Members</Tab>
      <Tab value="invite">Invite</Tab>
    </TabList>
  );
}

/**
 * A team as an app lists one: tabs over its members and the form that
 * invites one. A menu on each member leads to a dialog that asks before
 * it removes them, and a toast then offers to undo it.
 */
function TeamPanel(props: { readonly className: string }): ReactNode {
  const [view, setView] = useState("members");
  const [members, setMembers] = useState(MEMBERS);
  const [asked, setAsked] = useState<Member>();
  const [asking, setAsking] = useState(false);

  function answer(remove: boolean): void {
    const kept = members;
    if (remove && asking && asked !== undefined) {
      setMembers(members.filter((one: Member) => one !== asked));
      toast({
        action: {
          label: "Undo",
          onClick: () => {
            setMembers(kept);
          },
        },
        title: `Removed ${asked.name}`,
      });
    }
    setAsking(false);
  }

  const list = (
    <ul className="pt-2">
      {members.map((member: Member) => (
        <MemberRow
          key={member.name}
          member={member}
          onRemove={() => {
            setAsked(member);
            setAsking(true);
          }}
        />
      ))}
    </ul>
  );

  return (
    <Panel className={props.className} title="Team">
      <Tabs className="-mt-2" onValueChange={setView} value={view}>
        {tabs()}
        <TabPanel value="members">{list}</TabPanel>
        <TabPanel value="invite">{invite()}</TabPanel>
      </Tabs>
      {question(asking, asked, answer)}
    </Panel>
  );
}

export { TeamPanel };
