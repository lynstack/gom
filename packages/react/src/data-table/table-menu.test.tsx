import { BILLS, Still } from "./data-table-bills.cases.tsx";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import type { Bill } from "./data-table-bills.cases.tsx";
import { MenuLinkItem } from "#src/menu/menu-link-item.tsx";
import type { ReactNode } from "react";
import { TableMenu } from "./table-menu.tsx";
import { WORDS } from "./data-table-words.cases.tsx";
import { setupUser } from "@gom/vitest-config/user";

type OnFollow = (href: string) => void;

/** Waits until `told` says that the app was told of a link. */
async function followed(told: () => boolean): Promise<void> {
  await waitFor(() => {
    if (!told()) {
      throw new Error("Still waiting until the link is followed.");
    }
  });
}

/** Waits until the menu of the table has the focus, which it takes a frame after it opens. */
async function menuReached(): Promise<void> {
  await waitFor(() => {
    if (document.activeElement?.getAttribute("role") !== "menu") {
      throw new Error("Still waiting until the menu has the focus.");
    }
  });
}

describe(TableMenu, () => {
  it("follows a link of a row that Enter chose, and tells the app its address once in place of the browser, which stays where it is", async () => {
    expect.assertions(2);

    const user = setupUser();
    const onFollow = vi.fn<OnFollow>();
    const items = (bill: Bill): ReactNode => (
      <MenuLinkItem href={`#${bill.id}`} onFollow={onFollow}>
        Mở hóa đơn
      </MenuLinkItem>
    );
    render(<Still rowActions={items} rowCount={5} rows={BILLS} />);
    const name = WORDS.rowActions("Cao Minh");
    await user.click(screen.getByRole("button", { name }));
    await menuReached();

    await user.keyboard("{ArrowDown}");
    await user.keyboard("{Enter}");
    await followed(() => onFollow.mock.calls.length > 0);

    expect(onFollow).toHaveBeenCalledExactlyOnceWith("#c");
    expect(globalThis.location.hash).toBe("");
  });
});
