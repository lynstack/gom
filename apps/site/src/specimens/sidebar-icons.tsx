import { CopyIcon } from "@lynstack/gom-react/icons/copy";
import { DownloadIcon } from "@lynstack/gom-react/icons/download";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { FlameIcon } from "@lynstack/gom-react/icons/flame";
import { HelpIcon } from "@lynstack/gom-react/icons/help";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import { PanelIcon } from "@lynstack/gom-react/icons/panel";
import { TrashIcon } from "@lynstack/gom-react/icons/trash";

/** The icons of a sidebar that stands still, by what each is for. */
const sidebarIcons = {
  copy: <CopyIcon />,
  download: <DownloadIcon />,
  file: <FileIcon />,
  flame: <FlameIcon />,
  help: <HelpIcon />,
  inbox: <InboxIcon />,
  logo: <FlameIcon className="size-6 text-primary" />,
  panel: <PanelIcon />,
  trash: <TrashIcon />,
} as const;

export { sidebarIcons };
