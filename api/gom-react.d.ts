// @lynstack/gom-react/accordion
import { Accordion, AccordionProps } from "./accordion.js";
import { AccordionItem, AccordionItemProps } from "./accordion-item.js";
import { AccordionSwitch, AccordionSwitchProps } from "./accordion-switch.js";
import { AccordionHeadingLevel } from "./accordion-style.js";
import { AccordionItemVariant, AccordionVariant, accordionRecipe } from "@lynstack/gom-core/accordion";
export { Accordion, type AccordionHeadingLevel, AccordionItem, type AccordionItemProps, type AccordionItemVariant, type AccordionProps, AccordionSwitch, type AccordionSwitchProps, type AccordionVariant, accordionRecipe };

// ./accordion
import { ReactNode, Ref } from "react";
import { AccordionVariant } from "@lynstack/gom-core/accordion";
import { AccordionHeadingLevel } from "./accordion-style.js";
import { DataAttributes } from "../shared/data-attributes.js";
interface AccordionProps extends DataAttributes {
  readonly children: ReactNode;
  readonly variant?: AccordionVariant | undefined;
  readonly single?: boolean | undefined;
  readonly headingLevel?: AccordionHeadingLevel | undefined;
  readonly value?: readonly string[] | undefined;
  readonly onValueChange?: ((value: readonly string[]) => void) | undefined;
  readonly defaultValue?: readonly string[] | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function Accordion(props: AccordionProps): ReactNode;
export { Accordion, type AccordionProps };

// ./accordion-item
import { ReactNode, Ref } from "react";
import { AccordionItemVariant } from "@lynstack/gom-core/accordion";
import { DataAttributes } from "../shared/data-attributes.js";
interface AccordionItemProps extends DataAttributes {
  readonly value: string;
  readonly title: ReactNode;
  readonly icon?: ReactNode | undefined;
  readonly detail?: ReactNode | undefined;
  readonly variant?: AccordionItemVariant | undefined;
  readonly disabled?: boolean | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}
declare function AccordionItem(props: AccordionItemProps): ReactNode;
export { AccordionItem, type AccordionItemProps };

// ./accordion-switch
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface AccordionSwitchProps extends DataAttributes {
  readonly label: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly icon?: ReactNode | undefined;
  readonly checked: boolean;
  readonly onCheckedChange: (checked: boolean) => void;
  readonly name?: string | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
declare function AccordionSwitch(props: AccordionSwitchProps): ReactNode;
export { AccordionSwitch, type AccordionSwitchProps };

// ./accordion-style
import "@lynstack/gom-core/accordion";
import "react";
import "../shared/given-ids.js";
type AccordionHeadingLevel = 2 | 3 | 4 | 5 | 6;
export type { AccordionHeadingLevel };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/announce
import { Politeness, announce, mountAnnouncer } from "@lynstack/gom-core/announce";
export { type Politeness, announce, mountAnnouncer };

// @lynstack/gom-react/avatar
import { Avatar, AvatarProps } from "./avatar.js";
import { AvatarIdentity, AvatarSize, avatarRecipe } from "@lynstack/gom-core/avatar";
export { Avatar, type AvatarIdentity, type AvatarProps, type AvatarSize, avatarRecipe };

// ./avatar
import { AvatarIdentity, AvatarSize } from "@lynstack/gom-core/avatar";
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface AvatarProps extends DataAttributes {
  readonly initials: string;
  readonly src?: string | undefined;
  readonly identity?: AvatarIdentity | undefined;
  readonly size?: AvatarSize | undefined;
  readonly mark?: Readonly<ReactElement> | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLSpanElement> | undefined;
}
declare function Avatar(props: AvatarProps): ReactNode;
export { Avatar, type AvatarProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/avatar-group
import { AvatarGroup, AvatarGroupProps, GroupedAvatar } from "./avatar-group.js";
import { avatarGroupRecipe } from "@lynstack/gom-core/avatar-group";
import { AvatarIdentity, AvatarSize } from "@lynstack/gom-core/avatar";
export { AvatarGroup, type AvatarGroupProps, type AvatarIdentity, type AvatarSize, type GroupedAvatar, avatarGroupRecipe };

// ./avatar-group
import { AvatarIdentity, AvatarSize } from "@lynstack/gom-core/avatar";
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface GroupedAvatar {
  readonly id: string;
  readonly initials: string;
  readonly src?: string | undefined;
  readonly identity?: AvatarIdentity | undefined;
}
interface AvatarGroupProps extends DataAttributes {
  readonly label: string;
  readonly avatars: readonly GroupedAvatar[];
  readonly count?: number | undefined;
  readonly max?: number | undefined;
  readonly size?: AvatarSize | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLSpanElement> | undefined;
}
declare function AvatarGroup(props: AvatarGroupProps): ReactNode;
export { AvatarGroup, type AvatarGroupProps, type GroupedAvatar };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/badge
import { ComponentProps, ReactNode } from "react";
import { BadgeVariant, BadgeVariant as BadgeVariant$1, badgeRecipe } from "@lynstack/gom-core/badge";
interface BadgeProps extends Omit<ComponentProps<"span">, "children"> {
  readonly children: ReactNode;
  readonly variant?: BadgeVariant$1 | undefined;
  readonly outlined?: boolean | undefined;
  readonly className?: string | undefined;
}
declare function Badge(props: BadgeProps): ReactNode;
export { Badge, type BadgeProps, type BadgeVariant, badgeRecipe };

// @lynstack/gom-react/banner
import { Banner, BannerBaseProps, BannerCloseProps, BannerProps } from "./banner.js";
import { BannerLayout, BannerVariant, bannerRecipe } from "@lynstack/gom-core/banner";
export { Banner, type BannerBaseProps, type BannerCloseProps, type BannerLayout, type BannerProps, type BannerVariant, bannerRecipe };

// ./banner
import { BannerLayout, BannerVariant } from "@lynstack/gom-core/banner";
import { ReactElement, ReactNode, Ref } from "react";
import { Politeness } from "@lynstack/gom-core/announce";
import { DataAttributes } from "../shared/data-attributes.js";
interface BannerBaseProps extends DataAttributes {
  readonly children: ReactNode;
  readonly variant?: BannerVariant | undefined;
  readonly layout?: BannerLayout | undefined;
  readonly column?: string | undefined;
  readonly icon?: Readonly<ReactElement> | undefined;
  readonly title?: ReactNode | undefined;
  readonly actions?: ReactNode | undefined;
  readonly onClose?: (() => void) | undefined;
  readonly closeLabel?: string | undefined;
  readonly announce?: Politeness | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
type BannerCloseProps = {
  readonly onClose: () => void;
  readonly closeLabel: string;
} | {
  readonly onClose?: undefined;
  readonly closeLabel?: undefined;
};
type BannerProps = BannerBaseProps & BannerCloseProps;
declare function Banner(props: BannerProps): ReactNode;
export { Banner, type BannerBaseProps, type BannerCloseProps, type BannerProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/breadcrumb
import { BreadcrumbItem } from "./breadcrumb-path.js";
import { Breadcrumb, BreadcrumbProps } from "./breadcrumb.js";
import { breadcrumbRecipe } from "@lynstack/gom-core/breadcrumb";
export { Breadcrumb, type BreadcrumbItem, type BreadcrumbProps, breadcrumbRecipe };

// ./breadcrumb-path
import "@lynstack/gom-core/breadcrumb";
interface BreadcrumbItem {
  readonly label: string;
  readonly href: string;
}
export type { BreadcrumbItem };

// ./breadcrumb
import { BreadcrumbItem } from "./breadcrumb-path.js";
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface BreadcrumbProps extends DataAttributes {
  readonly label: string;
  readonly items: readonly BreadcrumbItem[];
  readonly currentLabel?: string | undefined;
  readonly moreLabel: string;
  readonly onFollow?: ((href: string) => void) | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLElement> | undefined;
}
declare function Breadcrumb(props: BreadcrumbProps): ReactNode;
export { Breadcrumb, type BreadcrumbItem, type BreadcrumbProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/button
import { Button, ButtonProps } from "./button.js";
import { ButtonSize, ButtonVariant, buttonRecipe } from "@lynstack/gom-core/button";
export { Button, type ButtonProps, type ButtonSize, type ButtonVariant, buttonRecipe };

// ./button
import { ButtonSize, ButtonVariant } from "@lynstack/gom-core/button";
import { ComponentProps, ReactNode } from "react";
interface ButtonProps extends Omit<ComponentProps<"button">, "children"> {
  readonly children: ReactNode;
  readonly variant?: ButtonVariant | undefined;
  readonly size?: ButtonSize | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly type?: "button" | "reset" | "submit" | undefined;
  readonly className?: string | undefined;
}
declare function Button(props: ButtonProps): ReactNode;
export { Button, type ButtonProps };

// @lynstack/gom-react/card
import { CardPadding, CardPadding as CardPadding$1, CardVariant, CardVariant as CardVariant$1, cardRecipe } from "@lynstack/gom-core/card";
import { ComponentProps, ReactNode } from "react";
interface CardProps extends Omit<ComponentProps<"div">, "children"> {
  readonly children: ReactNode;
  readonly variant?: CardVariant$1 | undefined;
  readonly padding?: CardPadding$1 | undefined;
  readonly className?: string | undefined;
}
declare function Card(props: CardProps): ReactNode;
export { Card, type CardPadding, type CardProps, type CardVariant, cardRecipe };

// @lynstack/gom-react/checkbox
import { Checkbox, CheckboxProps } from "./checkbox.js";
import { CheckboxGroup, CheckboxGroupProps } from "./checkbox-group.js";
import { CheckboxOption } from "./checkbox-option.js";
import { checkboxGroupRecipe, checkboxRecipe } from "@lynstack/gom-core/checkbox";
export { Checkbox, CheckboxGroup, type CheckboxGroupProps, type CheckboxOption, type CheckboxProps, checkboxGroupRecipe, checkboxRecipe };

// ./checkbox
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface CheckboxProps extends DataAttributes {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly checked: boolean | "indeterminate";
  readonly onCheckedChange: (checked: boolean) => void;
  readonly name?: string | undefined;
  readonly required?: boolean | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
declare function Checkbox(props: CheckboxProps): ReactNode;
export { Checkbox, type CheckboxProps };

// ./checkbox-group
import { Dispatch, ReactNode, Ref } from "react";
import { CheckboxOption } from "./checkbox-option.js";
import { DataAttributes } from "../shared/data-attributes.js";
interface CheckboxGroupProps<Value extends string = string> extends DataAttributes {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly value: readonly Value[];
  readonly onValueChange: Dispatch<Value[]>;
  readonly options: readonly CheckboxOption<Value>[];
  readonly name?: string | undefined;
  readonly required?: boolean | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
declare function CheckboxGroup<Value extends string>(props: CheckboxGroupProps<Value>): ReactNode;
export { CheckboxGroup, type CheckboxGroupProps };

// ./checkbox-option
import { ReactNode } from "react";
interface CheckboxOption<Value extends string = string> {
  readonly value: Value;
  readonly label: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly disabled?: boolean | undefined;
}
export type { CheckboxOption };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/clipboard
import { copyText } from "@lynstack/gom-core/clipboard";
export { copyText };

// @lynstack/gom-react/color
import { alphaOf, contrast, inSrgbGamut, isColor, over, sameColor } from "@lynstack/gom-core/color";
export { alphaOf, contrast, inSrgbGamut, isColor, over, sameColor };

// @lynstack/gom-react/combobox
import { Combobox, ComboboxProps } from "./combobox.js";
import { MultiCombobox, MultiComboboxProps } from "./multi-combobox.js";
import { ComboboxCreate, ComboboxOption, ComboboxOptionGroup } from "./combobox-option.js";
import { ComboboxSize, comboboxRecipe } from "@lynstack/gom-core/combobox";
export { Combobox, type ComboboxCreate, type ComboboxOption, type ComboboxOptionGroup, type ComboboxProps, type ComboboxSize, MultiCombobox, type MultiComboboxProps, comboboxRecipe };

// ./combobox
import { ComboboxSharedProps } from "./combobox-props.js";
import { ReactNode } from "react";
interface ComboboxBaseProps<Value extends string = string> extends ComboboxSharedProps<Value> {
  readonly value: Value | undefined;
  readonly onValueChange: (value: Value) => void;
}
type ComboboxClearProps<Value extends string> = {
  readonly clearLabel: string;
  readonly onValueChange: (value: Value | undefined) => void;
} | {
  readonly clearLabel?: undefined;
};
type ComboboxProps<Value extends string = string> = ComboboxBaseProps<Value> & ComboboxClearProps<Value>;
declare function Combobox<Value extends string>(props: ComboboxProps<Value>): ReactNode;
export { Combobox, type ComboboxProps };

// ./multi-combobox
import { Dispatch, ReactNode } from "react";
import { ComboboxSharedProps } from "./combobox-props.js";
interface MultiComboboxProps<Value extends string = string> extends ComboboxSharedProps<Value> {
  readonly value: readonly Value[];
  readonly onValueChange: Dispatch<Value[]>;
  readonly removeLabel: (label: string) => string;
}
declare function MultiCombobox<Value extends string>(props: MultiComboboxProps<Value>): ReactNode;
export { MultiCombobox, type MultiComboboxProps };

// ./combobox-option
import { ReactNode } from "react";
interface ComboboxOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  readonly description?: string | undefined;
  readonly keywords?: readonly string[] | undefined;
  readonly icon?: ReactNode | undefined;
  readonly disabled?: boolean | undefined;
}
interface ComboboxOptionGroup<Value extends string = string> {
  readonly label: ReactNode;
  readonly options: readonly ComboboxOption<Value>[];
}
interface ComboboxCreate {
  readonly label: (text: string) => string;
  readonly onCreate: (text: string) => void;
}
export type { ComboboxCreate, ComboboxOption, ComboboxOptionGroup };

// ./combobox-props
import { ComboboxCreate, ComboboxOption, ComboboxOptionGroup } from "./combobox-option.js";
import { ReactNode, Ref } from "react";
import { ComboboxSize } from "@lynstack/gom-core/combobox";
import { DataAttributes } from "../shared/data-attributes.js";
interface ComboboxSharedProps<Value extends string = string> extends DataAttributes {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly options: readonly (ComboboxOption<Value> | ComboboxOptionGroup<Value>)[];
  readonly placeholder?: string | undefined;
  readonly emptyText: string;
  readonly resultsText: (count: number) => string;
  readonly filter?: "contains" | "none" | undefined;
  readonly onQueryChange?: ((text: string) => void) | undefined;
  readonly loadingText?: string | undefined;
  readonly create?: ComboboxCreate | undefined;
  readonly clearLabel?: string | undefined;
  readonly name?: string | undefined;
  readonly required?: boolean | undefined;
  readonly size?: ComboboxSize | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
export type { ComboboxSharedProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/command-palette
import { CommandPalette } from "./command-palette.js";
import { CommandPaletteProps } from "./command-palette-props.js";
import { CommandPaletteItem, CommandPaletteItemAction, CommandPaletteItemBase, CommandPaletteItemGroup } from "./command-palette-item.js";
import { commandPaletteRecipe } from "@lynstack/gom-core/command-palette";
export { CommandPalette, type CommandPaletteItem, type CommandPaletteItemAction, type CommandPaletteItemBase, type CommandPaletteItemGroup, type CommandPaletteProps, commandPaletteRecipe };

// ./command-palette
import { CommandPaletteProps } from "./command-palette-props.js";
import { ReactNode } from "react";
declare function CommandPalette(props: CommandPaletteProps): ReactNode;
export { CommandPalette };

// ./command-palette-props
import { CommandPaletteItem, CommandPaletteItemGroup } from "./command-palette-item.js";
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface CommandPaletteProps extends DataAttributes {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly label: string;
  readonly items: readonly (CommandPaletteItem | CommandPaletteItemGroup)[];
  readonly closeLabel: string;
  readonly emptyText: string;
  readonly resultsText: (count: number) => string;
  readonly placeholder?: string | undefined;
  readonly filter?: "contains" | "none" | undefined;
  readonly onQueryChange?: ((text: string) => void) | undefined;
  readonly loadingText?: string | undefined;
  readonly footer?: ReactNode | undefined;
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
export type { CommandPaletteProps };

// ./command-palette-item
import { ReactNode } from "react";
interface CommandPaletteItemBase {
  readonly value: string;
  readonly label: string;
  readonly keywords?: readonly string[] | undefined;
  readonly description?: string | undefined;
  readonly icon?: ReactNode | undefined;
  readonly shortcut?: readonly string[] | undefined;
  readonly disabled?: boolean | undefined;
}
interface CommandPaletteItemAction {
  readonly onSelect: () => void;
  readonly href: string;
}
type CommandPaletteItem = CommandPaletteItemBase & ((Pick<CommandPaletteItemAction, "href"> & {
  readonly onSelect?: CommandPaletteItemAction["onSelect"] | undefined;
}) | (Pick<CommandPaletteItemAction, "onSelect"> & {
  readonly href?: CommandPaletteItemAction["href"] | undefined;
}));
interface CommandPaletteItemGroup {
  readonly label: ReactNode;
  readonly items: readonly CommandPaletteItem[];
}
export type { CommandPaletteItem, CommandPaletteItemAction, CommandPaletteItemBase, CommandPaletteItemGroup };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/copy-button
import { CopyButton, CopyButtonProps } from "./copy-button.js";
import { CopyButtonSize, copyButtonRecipe } from "@lynstack/gom-core/copy-button";
export { CopyButton, type CopyButtonProps, type CopyButtonSize, copyButtonRecipe };

// ./copy-button
import { ReactElement, ReactNode, Ref } from "react";
import { ButtonVariant } from "@lynstack/gom-core/button";
import { CopyButtonSize } from "@lynstack/gom-core/copy-button";
import { DataAttributes } from "../shared/data-attributes.js";
import { IconButtonVariant } from "@lynstack/gom-core/icon-button";
interface CopyButtonBaseProps extends DataAttributes {
  readonly value: string | (() => Promise<string> | string);
  readonly label: string;
  readonly copiedLabel: string;
  readonly failedLabel: string;
  readonly labelHidden?: boolean | undefined;
  readonly icon?: Readonly<ReactElement> | undefined;
  readonly variant?: ButtonVariant | undefined;
  readonly size?: CopyButtonSize | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}
type CopyButtonLabelProps = {
  readonly labelHidden?: false | undefined;
} | {
  readonly labelHidden: true;
  readonly variant?: IconButtonVariant | undefined;
};
type CopyButtonProps = CopyButtonBaseProps & CopyButtonLabelProps;
declare function CopyButton(props: CopyButtonProps): ReactNode;
export { CopyButton, type CopyButtonProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/data-table
import { DataTable } from "./data-table.js";
import { DataTableArrangeProps, DataTableBaseProps, DataTableColumn, DataTablePagesProps, DataTableProps, DataTableSelectProps, DataTableSharedProps } from "./data-table-props.js";
import { DataTableRange, DataTableSharedWords, DataTableWords } from "./data-table-words.js";
import { DataTableAnswer, DataTableColumnSort, DataTableDirection, DataTableLayout, DataTableMatch, DataTableNarrow, DataTableNarrowPlace, DataTablePins, DataTableQuery, DataTableQueryChange, DataTableSelected, DataTableSelection, DataTableSide, DataTableSize, DataTableSort, DataTableValue, NOTHING_SELECTED, changeQuery, dataTableRecipe, queryRows, selectedRows } from "@lynstack/gom-core/data-table";
export { DataTable, type DataTableAnswer, type DataTableArrangeProps, type DataTableBaseProps, type DataTableColumn, type DataTableColumnSort, type DataTableDirection, type DataTableLayout, type DataTableMatch, type DataTableNarrow, type DataTableNarrowPlace, type DataTablePagesProps, type DataTablePins, type DataTableProps, type DataTableQuery, type DataTableQueryChange, type DataTableRange, type DataTableSelectProps, type DataTableSelected, type DataTableSelection, type DataTableSharedProps, type DataTableSharedWords, type DataTableSide, type DataTableSize, type DataTableSort, type DataTableValue, type DataTableWords, NOTHING_SELECTED, changeQuery, dataTableRecipe, queryRows, selectedRows };

// ./data-table
import { DataTableProps } from "./data-table-props.js";
import { ReactNode } from "react";
declare function DataTable<Row, Filters extends object = object>(props: DataTableProps<Row, Filters>): ReactNode;
export { DataTable };

// ./data-table-props
import { DataTableColumn as DataTableColumn$1, DataTableLayout, DataTableNarrow, DataTableQuery, DataTableSelection, DataTableSize } from "@lynstack/gom-core/data-table";
import { DataTableWords } from "./data-table-words.js";
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
type DataTableColumn<Row> = DataTableColumn$1<Row, ReactNode>;
interface DataTableSharedProps<Row, Filters extends object> extends DataAttributes {
  readonly label: string;
  readonly columns: readonly DataTableColumn<Row>[];
  readonly rowId: (row: Row) => string;
  readonly rowName: (row: Row) => string;
  readonly query: DataTableQuery<Filters>;
  readonly onQueryChange: (query: DataTableQuery<Filters>) => void;
  readonly rows: readonly Row[] | undefined;
  readonly rowCount?: number | undefined;
  readonly busy?: boolean | undefined;
  readonly error?: ReactNode | undefined;
  readonly onRetry?: (() => void) | undefined;
  readonly selected?: DataTableSelection<Filters> | undefined;
  readonly onSelectedChange?: ((selected: DataTableSelection<Filters>) => void) | undefined;
  readonly selectAll?: "matching" | "page" | undefined;
  readonly bulkActions?: ((selection: DataTableSelection<Filters>, count: number | undefined) => ReactNode) | undefined;
  readonly layout?: DataTableLayout | undefined;
  readonly onLayoutChange?: ((layout: DataTableLayout) => void) | undefined;
  readonly toolbar?: ReactNode | undefined;
  readonly rowActions?: ((row: Row) => ReactNode) | undefined;
  readonly empty: ReactNode;
  readonly narrow?: DataTableNarrow | undefined;
  readonly size?: DataTableSize | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
type DataTableSelectProps<Filters extends object> = {
  readonly bulkActions?: undefined;
  readonly onSelectedChange?: undefined;
  readonly selected?: undefined;
} | {
  readonly onSelectedChange: (selected: DataTableSelection<Filters>) => void;
  readonly selected: DataTableSelection<Filters>;
};
type DataTableArrangeProps = {
  readonly layout: DataTableLayout;
  readonly onLayoutChange: (layout: DataTableLayout) => void;
} | {
  readonly onLayoutChange?: undefined;
};
interface DataTableCursors {
  readonly next?: string | undefined;
  readonly previous?: string | undefined;
}
interface DataTableBaseProps<Row, Filters extends object> extends DataTableSharedProps<Row, Filters> {
  readonly pages?: DataTableCursors | undefined;
  readonly pageSizes?: readonly number[] | undefined;
  readonly words: DataTableWords;
}
type DataTablePagesProps = {
  readonly pages: DataTableCursors;
} | {
  readonly rowCount: number | undefined;
};
type DataTableProps<Row, Filters extends object = object> = DataTableBaseProps<Row, Filters> & DataTableArrangeProps & DataTablePagesProps & DataTableSelectProps<Filters>;
export type { DataTableArrangeProps, DataTableBaseProps, DataTableColumn, DataTableCursors, DataTablePagesProps, DataTableProps, DataTableSelectProps, DataTableSharedProps };

// ./data-table-words
import { DataTableSide } from "@lynstack/gom-core/data-table";
interface DataTableRange {
  readonly from: number;
  readonly to: number;
  readonly rowCount: number | undefined;
}
interface DataTableSharedWords {
  readonly search: string;
  readonly searchPlaceholder?: string | undefined;
  readonly sort: string;
  readonly columns: string;
  readonly resetColumns: string;
  readonly columnMenu: (column: string) => string;
  readonly pin: string;
  readonly pinStart: string;
  readonly pinEnd: string;
  readonly pinNone: string;
  readonly wider: string;
  readonly narrower: string;
  readonly fit: string;
  readonly hide: string;
  readonly columnPinned: (column: string, side: DataTableSide | undefined) => string;
  readonly columnWidth: (column: string, width: number) => string;
  readonly actions: string;
  readonly rowActions: (row: string) => string;
  readonly selectRow: (row: string) => string;
  readonly selectPage: string;
  readonly selectAll: (rowCount: number | undefined) => string;
  readonly selected: (count: number, elsewhere: number) => string;
  readonly selectedAll: (count: number | undefined, rowCount: number | undefined) => string;
  readonly selection: string;
  readonly clear: string;
  readonly failed: string;
  readonly retry: string;
  readonly noRows: string;
}
interface DataTableWords extends DataTableSharedWords {
  readonly range: (range: DataTableRange) => string;
  readonly pages: (table: string) => string;
  readonly page: (page: number) => string;
  readonly previous: string;
  readonly next: string;
  readonly pageSizes: string;
  readonly pageSize: (rows: number) => string;
  readonly pageGone: string;
  readonly lastPage: string;
}
export type { DataTableRange, DataTableSharedWords, DataTableWords };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/dialog
import { Dialog, DialogProps } from "./dialog.js";
import { DialogBody } from "./dialog-body.js";
import { DialogFooter } from "./dialog-footer.js";
import { DialogPartProps } from "./dialog-part-props.js";
import { DialogSize, dialogRecipe } from "@lynstack/gom-core/dialog";
export { Dialog, DialogBody, DialogFooter, type DialogPartProps, type DialogProps, type DialogSize, dialogRecipe };

// ./dialog
import { ReactNode, Ref } from "react";
import { DialogSize } from "@lynstack/gom-core/dialog";
import { DataAttributes } from "../shared/data-attributes.js";
interface DialogProps extends DataAttributes {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly title: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly closeLabel: string;
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  readonly size?: DialogSize | undefined;
  readonly closeOnOutsideClick?: boolean | undefined;
  readonly onEscapeKeyDown?: ((event: KeyboardEvent) => void) | undefined;
  readonly role?: "alertdialog" | "dialog" | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function Dialog(props: DialogProps): ReactNode;
export { Dialog, type DialogProps };

// ./dialog-body
import { ReactNode } from "react";
import { DialogPartProps } from "./dialog-part-props.js";
declare function DialogBody(props: DialogPartProps): ReactNode;
export { DialogBody };

// ./dialog-footer
import { ReactNode } from "react";
import { DialogPartProps } from "./dialog-part-props.js";
declare function DialogFooter(props: DialogPartProps): ReactNode;
export { DialogFooter };

// ./dialog-part-props
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface DialogPartProps extends DataAttributes {
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
export type { DialogPartProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/file-drop
import { FileDropOptions, RejectedFile, RejectedFileReason, takeDroppedFiles } from "@lynstack/gom-core/file-drop";
export { type FileDropOptions, type RejectedFile, type RejectedFileReason, takeDroppedFiles };

// @lynstack/gom-react/file-upload
import { FileUpload, FileUploadProps } from "./file-upload.js";
import { FileUploadButton, FileUploadButtonProps } from "./file-upload-button.js";
import { FileUploadItem, FileUploadItemProps } from "./file-upload-item.js";
import { FilePickProps } from "./file-pick.js";
import { FileUploadSize, fileUploadRecipe } from "@lynstack/gom-core/file-upload";
import { RejectedFile, RejectedFileReason } from "@lynstack/gom-core/file-drop";
export { type FilePickProps, FileUpload, FileUploadButton, type FileUploadButtonProps, FileUploadItem, type FileUploadItemProps, type FileUploadProps, type FileUploadSize, type RejectedFile, type RejectedFileReason, fileUploadRecipe };

// ./file-upload
import { ReactNode, Ref } from "react";
import { FileUploadSize } from "@lynstack/gom-core/file-upload";
import { DataAttributes } from "../shared/data-attributes.js";
import { FilePickProps } from "./file-pick.js";
interface FileUploadProps extends DataAttributes, FilePickProps {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly action: ReactNode;
  readonly dropText?: ReactNode | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly size?: FileUploadSize | undefined;
  readonly disabled?: boolean | undefined;
  readonly children?: ReactNode | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
declare function FileUpload(props: FileUploadProps): ReactNode;
export { FileUpload, type FileUploadProps };

// ./file-upload-button
import { ButtonSize, ButtonVariant } from "@lynstack/gom-core/button";
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
import { FilePickProps } from "./file-pick.js";
interface FileUploadButtonProps extends DataAttributes, FilePickProps {
  readonly children: ReactNode;
  readonly variant?: ButtonVariant | undefined;
  readonly size?: ButtonSize | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}
declare function FileUploadButton(props: FileUploadButtonProps): ReactNode;
export { FileUploadButton, type FileUploadButtonProps };

// ./file-upload-item
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface FileUploadItemProps extends DataAttributes {
  readonly name: string;
  readonly detail?: ReactNode | undefined;
  readonly progress?: number | undefined;
  readonly done?: boolean | undefined;
  readonly error?: ReactNode | undefined;
  readonly picture?: ReactNode | undefined;
  readonly actions?: ReactNode | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLLIElement> | undefined;
}
declare function FileUploadItem(props: FileUploadItemProps): ReactNode;
export { FileUploadItem, type FileUploadItemProps };

// ./file-pick
import { RejectedFile } from "@lynstack/gom-core/file-drop";
import "react";
interface FilePickProps {
  readonly onFilesSelect: (files: readonly Readonly<File>[]) => void;
  readonly onFilesReject: (files: readonly RejectedFile[]) => void;
  readonly accept?: string | undefined;
  readonly maxSize?: number | undefined;
  readonly multiple?: boolean | undefined;
}
export type { FilePickProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icon-button
import { IconButton, IconButtonProps } from "./icon-button.js";
import { IconButtonSize, IconButtonVariant, iconButtonRecipe } from "@lynstack/gom-core/icon-button";
export { IconButton, type IconButtonProps, type IconButtonSize, type IconButtonVariant, iconButtonRecipe };

// ./icon-button
import { ComponentProps, ReactNode } from "react";
import { IconButtonSize, IconButtonVariant } from "@lynstack/gom-core/icon-button";
interface IconButtonProps extends Omit<ComponentProps<"button">, "aria-label" | "aria-labelledby" | "children" | "title"> {
  readonly label: string;
  readonly shortcut?: readonly string[] | undefined;
  readonly children: ReactNode;
  readonly variant?: IconButtonVariant | undefined;
  readonly size?: IconButtonSize | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly type?: "button" | "reset" | "submit" | undefined;
  readonly className?: string | undefined;
}
declare function IconButton(props: IconButtonProps): ReactNode;
export { IconButton, type IconButtonProps };

// @lynstack/gom-react/icons/alert
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function AlertIcon(props: IconProps): ReactNode;
export { AlertIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/bold
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function BoldIcon(props: IconProps): ReactNode;
export { BoldIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/check
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function CheckIcon(props: IconProps): ReactNode;
export { CheckIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/chevron-down
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function ChevronDownIcon(props: IconProps): ReactNode;
export { ChevronDownIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/chevron-right
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function ChevronRightIcon(props: IconProps): ReactNode;
export { ChevronRightIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/clock
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function ClockIcon(props: IconProps): ReactNode;
export { ClockIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/code
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function CodeIcon(props: IconProps): ReactNode;
export { CodeIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/code-block
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function CodeBlockIcon(props: IconProps): ReactNode;
export { CodeBlockIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/copy
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function CopyIcon(props: IconProps): ReactNode;
export { CopyIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/download
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function DownloadIcon(props: IconProps): ReactNode;
export { DownloadIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/eye
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function EyeIcon(props: IconProps): ReactNode;
export { EyeIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/eye-off
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function EyeOffIcon(props: IconProps): ReactNode;
export { EyeOffIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/file
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function FileIcon(props: IconProps): ReactNode;
export { FileIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/flag
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function FlagIcon(props: IconProps): ReactNode;
export { FlagIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/flame
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function FlameIcon(props: IconProps): ReactNode;
export { FlameIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/heading
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function HeadingIcon(props: IconProps): ReactNode;
export { HeadingIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/help
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function HelpIcon(props: IconProps): ReactNode;
export { HelpIcon, type IconProps };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/inbox
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function InboxIcon(props: IconProps): ReactNode;
export { type IconProps, InboxIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/indent
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function IndentIcon(props: IconProps): ReactNode;
export { type IconProps, IndentIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/info
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function InfoIcon(props: IconProps): ReactNode;
export { type IconProps, InfoIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/italic
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function ItalicIcon(props: IconProps): ReactNode;
export { type IconProps, ItalicIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/keyboard-hide
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function KeyboardHideIcon(props: IconProps): ReactNode;
export { type IconProps, KeyboardHideIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/link
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function LinkIcon(props: IconProps): ReactNode;
export { type IconProps, LinkIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/list
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function ListIcon(props: IconProps): ReactNode;
export { type IconProps, ListIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/list-ordered
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function ListOrderedIcon(props: IconProps): ReactNode;
export { type IconProps, ListOrderedIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/list-todo
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function ListTodoIcon(props: IconProps): ReactNode;
export { type IconProps, ListTodoIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/lock
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function LockIcon(props: IconProps): ReactNode;
export { type IconProps, LockIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/mail
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function MailIcon(props: IconProps): ReactNode;
export { type IconProps, MailIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/markdown
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function MarkdownIcon(props: IconProps): ReactNode;
export { type IconProps, MarkdownIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/menu
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function MenuIcon(props: IconProps): ReactNode;
export { type IconProps, MenuIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/minus
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function MinusIcon(props: IconProps): ReactNode;
export { type IconProps, MinusIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/monitor
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function MonitorIcon(props: IconProps): ReactNode;
export { type IconProps, MonitorIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/moon
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function MoonIcon(props: IconProps): ReactNode;
export { type IconProps, MoonIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/more
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function MoreIcon(props: IconProps): ReactNode;
export { type IconProps, MoreIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/outdent
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function OutdentIcon(props: IconProps): ReactNode;
export { type IconProps, OutdentIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/panel
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function PanelIcon(props: IconProps): ReactNode;
export { type IconProps, PanelIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/paperclip
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function PaperclipIcon(props: IconProps): ReactNode;
export { type IconProps, PaperclipIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/plus
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function PlusIcon(props: IconProps): ReactNode;
export { type IconProps, PlusIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/qr-code
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function QrCodeIcon(props: IconProps): ReactNode;
export { type IconProps, QrCodeIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/quote
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function QuoteIcon(props: IconProps): ReactNode;
export { type IconProps, QuoteIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/redo
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function RedoIcon(props: IconProps): ReactNode;
export { type IconProps, RedoIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/refresh
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function RefreshIcon(props: IconProps): ReactNode;
export { type IconProps, RefreshIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/renew
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function RenewIcon(props: IconProps): ReactNode;
export { type IconProps, RenewIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/search
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function SearchIcon(props: IconProps): ReactNode;
export { type IconProps, SearchIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/share
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function ShareIcon(props: IconProps): ReactNode;
export { type IconProps, ShareIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/sliders
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function SlidersIcon(props: IconProps): ReactNode;
export { type IconProps, SlidersIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/strikethrough
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function StrikethroughIcon(props: IconProps): ReactNode;
export { type IconProps, StrikethroughIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/sun
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function SunIcon(props: IconProps): ReactNode;
export { type IconProps, SunIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/table
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function TableIcon(props: IconProps): ReactNode;
export { type IconProps, TableIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/transfer
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function TransferIcon(props: IconProps): ReactNode;
export { type IconProps, TransferIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/trash
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function TrashIcon(props: IconProps): ReactNode;
export { type IconProps, TrashIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/undo
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function UndoIcon(props: IconProps): ReactNode;
export { type IconProps, UndoIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/unlink
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function UnlinkIcon(props: IconProps): ReactNode;
export { type IconProps, UnlinkIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/upload
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function UploadIcon(props: IconProps): ReactNode;
export { type IconProps, UploadIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/icons/x
import { IconProps } from "../shared/icon-frame.js";
import { ReactNode } from "react";
declare function XIcon(props: IconProps): ReactNode;
export { type IconProps, XIcon };

// ./../shared/icon-frame
import { Ref } from "react";
import { DataAttributes } from "./data-attributes.js";
interface IconProps extends DataAttributes {
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
export type { IconProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/kbd
import { Kbd, KbdProps } from "./kbd.js";
import { KbdGroup, KbdGroupProps } from "./kbd-group.js";
import { kbdGroupRecipe, kbdRecipe } from "@lynstack/gom-core/kbd";
export { Kbd, KbdGroup, type KbdGroupProps, type KbdProps, kbdGroupRecipe, kbdRecipe };

// ./kbd
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface KbdProps extends DataAttributes {
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLElement> | undefined;
}
declare function Kbd(props: KbdProps): ReactNode;
export { Kbd, type KbdProps };

// ./kbd-group
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface KbdGroupProps extends DataAttributes {
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLSpanElement> | undefined;
}
declare function KbdGroup(props: KbdGroupProps): ReactNode;
export { KbdGroup, type KbdGroupProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/menu
import { ContextMenu, ContextMenuProps } from "./context-menu.js";
import { Menu, MenuProps } from "./menu.js";
import { MenuCheckboxItem, MenuCheckboxItemProps } from "./menu-checkbox-item.js";
import { MenuGroup, MenuGroupProps } from "./menu-group.js";
import { MenuItem, MenuItemProps } from "./menu-item.js";
import { MenuLinkItem, MenuLinkItemProps } from "./menu-link-item.js";
import { MenuRadioGroup, MenuRadioGroupProps } from "./menu-radio-group.js";
import { MenuRadioItem, MenuRadioItemProps } from "./menu-radio-item.js";
import { MenuSeparator, MenuSeparatorProps } from "./menu-separator.js";
import { MenuSub, MenuSubProps } from "./menu-sub.js";
import { MenuItemVariant, menuRecipe } from "@lynstack/gom-core/menu";
export { ContextMenu, type ContextMenuProps, Menu, MenuCheckboxItem, type MenuCheckboxItemProps, MenuGroup, type MenuGroupProps, MenuItem, type MenuItemProps, type MenuItemVariant, MenuLinkItem, type MenuLinkItemProps, type MenuProps, MenuRadioGroup, type MenuRadioGroupProps, MenuRadioItem, type MenuRadioItemProps, MenuSeparator, type MenuSeparatorProps, MenuSub, type MenuSubProps, menuRecipe };

// ./context-menu
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface ContextMenuProps extends DataAttributes {
  readonly point: Pick<DOMPointReadOnly, "x" | "y"> | null | undefined;
  readonly onClose: () => void;
  readonly label: string;
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function ContextMenu(props: ContextMenuProps): ReactNode;
export { ContextMenu, type ContextMenuProps };

// ./menu
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface MenuProps extends DataAttributes {
  readonly trigger: Readonly<ReactElement>;
  readonly align?: "end" | "start" | undefined;
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function Menu(props: MenuProps): ReactNode;
export { Menu, type MenuProps };

// ./menu-checkbox-item
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface MenuCheckboxItemProps extends DataAttributes {
  readonly children: ReactNode;
  readonly checked: boolean;
  readonly onCheckedChange: (checked: boolean) => void;
  readonly shortcut?: readonly string[] | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function MenuCheckboxItem(props: MenuCheckboxItemProps): ReactNode;
export { MenuCheckboxItem, type MenuCheckboxItemProps };

// ./menu-group
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface MenuGroupProps extends DataAttributes {
  readonly label: ReactNode;
  readonly children: ReactNode;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function MenuGroup(props: MenuGroupProps): ReactNode;
export { MenuGroup, type MenuGroupProps };

// ./menu-item
import { ReactNode, Ref } from "react";
import { MenuItemVariant } from "@lynstack/gom-core/menu";
import { DataAttributes } from "../shared/data-attributes.js";
interface MenuItemProps extends DataAttributes {
  readonly children: ReactNode;
  readonly onSelect: () => void;
  readonly variant?: MenuItemVariant | undefined;
  readonly shortcut?: readonly string[] | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function MenuItem(props: MenuItemProps): ReactNode;
export { MenuItem, type MenuItemProps };

// ./menu-link-item
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface MenuLinkItemProps extends DataAttributes {
  readonly children: ReactNode;
  readonly href: string;
  readonly onFollow?: ((href: string) => void) | undefined;
  readonly shortcut?: readonly string[] | undefined;
  readonly className?: string | undefined;
  readonly ref?: Ref<HTMLAnchorElement> | undefined;
}
declare function MenuLinkItem(props: MenuLinkItemProps): ReactNode;
export { MenuLinkItem, type MenuLinkItemProps };

// ./menu-radio-group
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface MenuRadioGroupProps extends DataAttributes {
  readonly value: string;
  readonly onValueChange: (value: string) => void;
  readonly label?: ReactNode | undefined;
  readonly children: ReactNode;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function MenuRadioGroup(props: MenuRadioGroupProps): ReactNode;
export { MenuRadioGroup, type MenuRadioGroupProps };

// ./menu-radio-item
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface MenuRadioItemProps extends DataAttributes {
  readonly value: string;
  readonly children: ReactNode;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function MenuRadioItem(props: MenuRadioItemProps): ReactNode;
export { MenuRadioItem, type MenuRadioItemProps };

// ./menu-separator
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface MenuSeparatorProps extends DataAttributes {
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLHRElement> | undefined;
}
declare function MenuSeparator(props: MenuSeparatorProps): ReactNode;
export { MenuSeparator, type MenuSeparatorProps };

// ./menu-sub
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface MenuSubProps extends DataAttributes {
  readonly label: ReactNode;
  readonly children: ReactNode;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function MenuSub(props: MenuSubProps): ReactNode;
export { MenuSub, type MenuSubProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/number-field
import { NumberField } from "./number-field.js";
import { NumberFieldProps } from "./number-field-props.js";
import { NumberFieldSize, NumberProblem, numberFieldRecipe } from "@lynstack/gom-core/number-field";
export { NumberField, type NumberFieldProps, type NumberFieldSize, type NumberProblem, numberFieldRecipe };

// ./number-field
import { NumberFieldProps } from "./number-field-props.js";
import { ReactNode } from "react";
declare function NumberField(props: NumberFieldProps): ReactNode;
export { NumberField };

// ./number-field-props
import { NumberFieldSize, NumberProblem } from "@lynstack/gom-core/number-field";
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface NumberFieldBaseProps extends DataAttributes {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly value: number | undefined;
  readonly onValueChange: (value: number | undefined) => void;
  readonly locale: string;
  readonly invalidText: (problem: NumberProblem) => string;
  readonly min?: number | undefined;
  readonly max?: number | undefined;
  readonly step?: number | undefined;
  readonly maxDecimals?: number | undefined;
  readonly icon?: Readonly<ReactElement> | undefined;
  readonly prefix?: string | undefined;
  readonly suffix?: string | undefined;
  readonly placeholder?: string | undefined;
  readonly name?: string | undefined;
  readonly required?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly decrementLabel?: string | undefined;
  readonly incrementLabel?: string | undefined;
  readonly size?: NumberFieldSize | undefined;
  readonly "aria-describedby"?: string | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
type NumberFieldButtonProps = {
  readonly decrementLabel: string;
  readonly incrementLabel: string;
} | {
  readonly decrementLabel?: undefined;
  readonly incrementLabel?: undefined;
};
type NumberFieldProps = NumberFieldBaseProps & NumberFieldButtonProps;
export type { NumberFieldProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/pagination
import { Pagination, PaginationProps } from "./pagination.js";
import { PaginationSize, paginationRecipe } from "@lynstack/gom-core/pagination";
export { Pagination, type PaginationProps, type PaginationSize, paginationRecipe };

// ./pagination
import { ReactNode, Ref } from "react";
import { PaginationSize } from "@lynstack/gom-core/pagination";
import { DataAttributes } from "../shared/data-attributes.js";
interface PaginationBaseProps extends DataAttributes {
  readonly label: string;
  readonly page: number;
  readonly pageCount: number;
  readonly onPageChange?: ((page: number) => void) | undefined;
  readonly pageHref?: ((page: number) => string) | undefined;
  readonly pageLabel: (page: number) => string;
  readonly previousLabel: string;
  readonly nextLabel: string;
  readonly size?: PaginationSize | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLElement> | undefined;
}
type PaginationMoveProps = {
  readonly onPageChange: (page: number) => void;
} | {
  readonly pageHref: (page: number) => string;
};
type PaginationProps = PaginationBaseProps & PaginationMoveProps;
declare function Pagination(props: PaginationProps): ReactNode;
export { Pagination, type PaginationProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/panel
import { Panel, PanelBaseProps, PanelProps } from "./panel.js";
export { Panel, type PanelBaseProps, type PanelProps };

// ./panel
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
import { PopoverOpenProps } from "../popover/popover-props.js";
import { PopoverSize } from "@lynstack/gom-core/popover";
interface PanelBaseProps extends DataAttributes {
  readonly trigger: Readonly<ReactElement>;
  readonly title: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly closeLabel: string;
  readonly align?: "end" | "start" | undefined;
  readonly side?: "bottom" | "top" | undefined;
  readonly size?: PopoverSize | undefined;
  readonly open?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  readonly onEscapeKeyDown?: ((event: KeyboardEvent) => void) | undefined;
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
type PanelProps = PanelBaseProps & PopoverOpenProps;
declare function Panel(props: PanelProps): ReactNode;
export { Panel, type PanelBaseProps, type PanelProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// ./../popover/popover-props
import { PopoverPadding, PopoverSize } from "@lynstack/gom-core/popover";
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface PopoverBaseProps extends DataAttributes {
  readonly trigger: Readonly<ReactElement>;
  readonly title?: ReactNode | undefined;
  readonly label?: string | undefined;
  readonly description?: ReactNode | undefined;
  readonly align?: "end" | "start" | undefined;
  readonly side?: "bottom" | "top" | undefined;
  readonly size?: PopoverSize | undefined;
  readonly padding?: PopoverPadding | undefined;
  readonly arrow?: boolean | undefined;
  readonly open?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  readonly onEscapeKeyDown?: ((event: KeyboardEvent) => void) | undefined;
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
type PopoverOpenProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
} | {
  readonly open?: undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
};
type PopoverProps = PopoverBaseProps & PopoverOpenProps;
export type { PopoverBaseProps, PopoverOpenProps, PopoverProps };

// @lynstack/gom-react/password-field
import { PasswordField, PasswordFieldProps } from "./password-field.js";
import { passwordFieldRecipe } from "@lynstack/gom-core/password-field";
export { PasswordField, type PasswordFieldProps, passwordFieldRecipe };

// ./password-field
import { ReactNode } from "react";
import { TextFieldProps } from "../text-field/text-field.js";
interface PasswordFieldBaseProps extends Omit<TextFieldProps, "actions" | "icon" | "prefix" | "size" | "suffix" | "type"> {
  readonly showLabel: string;
  readonly hideLabel: string;
  readonly visible?: boolean | undefined;
  readonly onVisibleChange?: ((visible: boolean) => void) | undefined;
}
type PasswordFieldVisibleProps = {
  readonly visible: boolean;
  readonly onVisibleChange: (visible: boolean) => void;
} | {
  readonly visible?: undefined;
  readonly onVisibleChange?: undefined;
};
type PasswordFieldProps = PasswordFieldBaseProps & PasswordFieldVisibleProps;
declare function PasswordField(props: PasswordFieldProps): ReactNode;
export { PasswordField, type PasswordFieldProps };

// ./../text-field/text-field
import { ComponentProps, ReactElement, ReactNode, Ref } from "react";
import { TextFieldSize } from "@lynstack/gom-core/text-field";
type TextFieldType = "text" | "email" | "search" | "tel" | "url" | "number" | "date" | "time";
interface TextFieldProps extends Omit<ComponentProps<"input">, "aria-invalid" | "aria-label" | "aria-labelledby" | "children" | "className" | "defaultValue" | "prefix" | "size" | "type" | "value"> {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly icon?: Readonly<ReactElement> | undefined;
  readonly prefix?: string | undefined;
  readonly suffix?: string | undefined;
  readonly actions?: ReactNode | undefined;
  readonly "aria-describedby"?: string | undefined;
  readonly value?: string | undefined;
  readonly defaultValue?: string | undefined;
  readonly onValueChange?: ((value: string) => void) | undefined;
  readonly onChange?: ComponentProps<"input">["onChange"];
  readonly type?: TextFieldType | undefined;
  readonly size?: TextFieldSize | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
  readonly "aria-label"?: never;
  readonly "aria-labelledby"?: never;
}
declare function TextField(props: TextFieldProps): ReactNode;
export { TextField, type TextFieldProps, type TextFieldType };

// @lynstack/gom-react/popover
import { Popover } from "./popover.js";
import { PopoverBaseProps, PopoverOpenProps, PopoverProps } from "./popover-props.js";
import { PopoverPadding, PopoverSize, popoverRecipe } from "@lynstack/gom-core/popover";
export { Popover, type PopoverBaseProps, type PopoverOpenProps, type PopoverPadding, type PopoverProps, type PopoverSize, popoverRecipe };

// ./popover
import { PopoverProps } from "./popover-props.js";
import { ReactNode } from "react";
declare function Popover(props: PopoverProps): ReactNode;
export { Popover };

// ./popover-props
import { PopoverPadding, PopoverSize } from "@lynstack/gom-core/popover";
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface PopoverBaseProps extends DataAttributes {
  readonly trigger: Readonly<ReactElement>;
  readonly title?: ReactNode | undefined;
  readonly label?: string | undefined;
  readonly description?: ReactNode | undefined;
  readonly align?: "end" | "start" | undefined;
  readonly side?: "bottom" | "top" | undefined;
  readonly size?: PopoverSize | undefined;
  readonly padding?: PopoverPadding | undefined;
  readonly arrow?: boolean | undefined;
  readonly open?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  readonly onEscapeKeyDown?: ((event: KeyboardEvent) => void) | undefined;
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
type PopoverOpenProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
} | {
  readonly open?: undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
};
type PopoverProps = PopoverBaseProps & PopoverOpenProps;
export type { PopoverBaseProps, PopoverOpenProps, PopoverProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/progress-bar
import { ReactNode, Ref } from "react";
import { ProgressBarVariant, ProgressBarVariant as ProgressBarVariant$1, progressBarRecipe } from "@lynstack/gom-core/progress-bar";
import { DataAttributes } from "../shared/data-attributes.js";
interface ProgressBarProps extends DataAttributes {
  readonly label: string;
  readonly value: number;
  readonly variant?: ProgressBarVariant$1 | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function ProgressBar(props: ProgressBarProps): ReactNode;
export { ProgressBar, type ProgressBarProps, type ProgressBarVariant, progressBarRecipe };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/qr-code
import { QrCode, QrCodeProps } from "./qr-code.js";
import { QrCodeSize, qrCodeRecipe } from "@lynstack/gom-core/qr-code";
export { QrCode, type QrCodeProps, type QrCodeSize, qrCodeRecipe };

// ./qr-code
import { QrCodeSize } from "@lynstack/gom-core/qr-code";
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface QrCodeProps extends DataAttributes {
  readonly value: string;
  readonly label: string;
  readonly size?: QrCodeSize | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function QrCode(props: QrCodeProps): ReactNode;
export { QrCode, type QrCodeProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/radio-group
import { RadioGroup, RadioGroupProps } from "./radio-group.js";
import { RadioOption } from "./radio-option.js";
import { RadioGroupOrientation, RadioGroupVariant, radioGroupRecipe } from "@lynstack/gom-core/radio-group";
export { RadioGroup, type RadioGroupOrientation, type RadioGroupProps, type RadioGroupVariant, type RadioOption, radioGroupRecipe };

// ./radio-group
import { RadioGroupOrientation, RadioGroupVariant } from "@lynstack/gom-core/radio-group";
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
import { RadioOption } from "./radio-option.js";
interface RadioGroupProps<Value extends string = string> extends DataAttributes {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly value: Value | undefined;
  readonly onValueChange: (value: Value) => void;
  readonly options: readonly RadioOption<Value>[];
  readonly variant?: RadioGroupVariant | undefined;
  readonly orientation?: RadioGroupOrientation | undefined;
  readonly name?: string | undefined;
  readonly required?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
declare function RadioGroup<Value extends string>(props: RadioGroupProps<Value>): ReactNode;
export { RadioGroup, type RadioGroupProps };

// ./radio-option
import { ReactNode } from "react";
interface RadioOption<Value extends string = string> {
  readonly value: Value;
  readonly label: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly disabled?: boolean | undefined;
}
export type { RadioOption };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/search-field
import { SearchField, SearchFieldProps } from "./search-field.js";
import { SearchFieldSize, searchFieldRecipe } from "@lynstack/gom-core/search-field";
export { SearchField, type SearchFieldProps, type SearchFieldSize, searchFieldRecipe };

// ./search-field
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
import { SearchFieldSize } from "@lynstack/gom-core/search-field";
interface SearchFieldProps extends DataAttributes {
  readonly label: string;
  readonly value: string;
  readonly onValueChange: (value: string) => void;
  readonly onSearch?: ((value: string) => void) | undefined;
  readonly placeholder?: string | undefined;
  readonly busy?: boolean | undefined;
  readonly size?: SearchFieldSize | undefined;
  readonly disabled?: boolean | undefined;
  readonly name?: string | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
declare function SearchField(props: SearchFieldProps): ReactNode;
export { SearchField, type SearchFieldProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/segmented-control
import { SegmentedControl, SegmentedControlProps } from "./segmented-control.js";
import { SegmentOption } from "./segment-option.js";
import { SegmentedControlSize, SegmentedControlVariant, segmentedControlRecipe } from "@lynstack/gom-core/segmented-control";
export { type SegmentOption, SegmentedControl, type SegmentedControlProps, type SegmentedControlSize, type SegmentedControlVariant, segmentedControlRecipe };

// ./segmented-control
import { ReactNode, Ref } from "react";
import { SegmentedControlSize, SegmentedControlVariant } from "@lynstack/gom-core/segmented-control";
import { DataAttributes } from "../shared/data-attributes.js";
import { SegmentOption } from "./segment-option.js";
interface SegmentedControlProps<Value extends string = string> extends DataAttributes {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly value: Value;
  readonly onValueChange: (value: Value) => void;
  readonly options: readonly SegmentOption<Value>[];
  readonly size?: SegmentedControlSize | undefined;
  readonly variant?: SegmentedControlVariant | undefined;
  readonly name?: string | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
declare function SegmentedControl<Value extends string>(props: SegmentedControlProps<Value>): ReactNode;
export { SegmentedControl, type SegmentedControlProps };

// ./segment-option
import { ReactNode } from "react";
interface SegmentOption<Value extends string = string> {
  readonly value: Value;
  readonly label: ReactNode;
  readonly icon?: ReactNode | undefined;
  readonly disabled?: boolean | undefined;
}
export type { SegmentOption };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/select
import { Select, SelectProps } from "./select.js";
import { SelectOption, SelectOptionGroup } from "./select-option.js";
import { SelectSize, selectRecipe } from "@lynstack/gom-core/select";
export { Select, type SelectOption, type SelectOptionGroup, type SelectProps, type SelectSize, selectRecipe };

// ./select
import { ReactNode, Ref } from "react";
import { SelectOption, SelectOptionGroup } from "./select-option.js";
import { DataAttributes } from "../shared/data-attributes.js";
import { SelectSize } from "@lynstack/gom-core/select";
interface SelectProps<Value extends string = string> extends DataAttributes {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly value: Value | undefined;
  readonly onValueChange: (value: Value) => void;
  readonly options: readonly (SelectOption<Value> | SelectOptionGroup<Value>)[];
  readonly placeholder?: string | undefined;
  readonly name?: string | undefined;
  readonly required?: boolean | undefined;
  readonly size?: SelectSize | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}
declare function Select<Value extends string>(props: SelectProps<Value>): ReactNode;
export { Select, type SelectProps };

// ./select-option
import { ReactNode } from "react";
interface SelectOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  readonly icon?: ReactNode | undefined;
  readonly disabled?: boolean | undefined;
}
interface SelectOptionGroup<Value extends string = string> {
  readonly label: ReactNode;
  readonly options: readonly SelectOption<Value>[];
}
export type { SelectOption, SelectOptionGroup };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/sheet
import { Sheet } from "./sheet.js";
import { SheetProps } from "./sheet-props.js";
import { SheetBody } from "./sheet-body.js";
import { SheetFooter } from "./sheet-footer.js";
import { SheetPartProps } from "./sheet-part-props.js";
import { sheetRecipe } from "@lynstack/gom-core/sheet";
export { Sheet, SheetBody, SheetFooter, type SheetPartProps, type SheetProps, sheetRecipe };

// ./sheet
import { ReactNode } from "react";
import { SheetProps } from "./sheet-props.js";
declare function Sheet(props: SheetProps): ReactNode;
export { Sheet };

// ./sheet-props
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SheetProps extends DataAttributes {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly title: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly closeLabel: string;
  readonly initialFocus?: (() => HTMLElement | null) | undefined;
  readonly finalFocus?: (() => HTMLElement | null) | undefined;
  readonly closeOnOutsideClick?: boolean | undefined;
  readonly onEscapeKeyDown?: ((event: KeyboardEvent) => void) | undefined;
  readonly role?: "alertdialog" | "dialog" | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
export type { SheetProps };

// ./sheet-body
import { ReactNode } from "react";
import { SheetPartProps } from "./sheet-part-props.js";
declare function SheetBody(props: SheetPartProps): ReactNode;
export { SheetBody };

// ./sheet-footer
import { ReactNode } from "react";
import { SheetPartProps } from "./sheet-part-props.js";
declare function SheetFooter(props: SheetPartProps): ReactNode;
export { SheetFooter };

// ./sheet-part-props
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SheetPartProps extends DataAttributes {
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
export type { SheetPartProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/sidebar
import { Sidebar, SidebarBaseProps, SidebarCollapseProps, SidebarProps } from "./sidebar.js";
import { SidebarBody } from "./sidebar-body.js";
import { SidebarButton, SidebarButtonProps } from "./sidebar-button.js";
import { SidebarFooter } from "./sidebar-footer.js";
import { SidebarGroup, SidebarGroupProps } from "./sidebar-group.js";
import { SidebarHeader, SidebarHeaderProps } from "./sidebar-header.js";
import { SidebarLink, SidebarLinkProps } from "./sidebar-link.js";
import { SidebarPartProps } from "./sidebar-part-props.js";
import { SidebarSubmenu, SidebarSubmenuBaseProps, SidebarSubmenuOpenProps, SidebarSubmenuProps } from "./sidebar-submenu.js";
import { sidebarRecipe } from "@lynstack/gom-core/sidebar";
export { Sidebar, type SidebarBaseProps, SidebarBody, SidebarButton, type SidebarButtonProps, type SidebarCollapseProps, SidebarFooter, SidebarGroup, type SidebarGroupProps, SidebarHeader, type SidebarHeaderProps, SidebarLink, type SidebarLinkProps, type SidebarPartProps, type SidebarProps, SidebarSubmenu, type SidebarSubmenuBaseProps, type SidebarSubmenuOpenProps, type SidebarSubmenuProps, sidebarRecipe };

// ./sidebar
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SidebarBaseProps extends DataAttributes {
  readonly label: string;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly closeLabel: string;
  readonly collapsed?: boolean | undefined;
  readonly onCollapsedChange?: ((collapsed: boolean) => void) | undefined;
  readonly collapseLabel?: string | undefined;
  readonly expandLabel?: string | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLElement> | undefined;
}
type SidebarCollapseProps = {
  readonly collapseLabel: string;
  readonly collapsed: boolean;
  readonly expandLabel: string;
  readonly onCollapsedChange: (collapsed: boolean) => void;
} | {
  readonly collapseLabel?: undefined;
  readonly expandLabel?: undefined;
  readonly onCollapsedChange?: undefined;
};
type SidebarProps = SidebarBaseProps & SidebarCollapseProps;
declare function Sidebar(props: SidebarProps): ReactNode;
export { Sidebar, type SidebarBaseProps, type SidebarCollapseProps, type SidebarProps };

// ./sidebar-body
import { ReactNode } from "react";
import { SidebarPartProps } from "./sidebar-part-props.js";
declare function SidebarBody(props: SidebarPartProps): ReactNode;
export { SidebarBody };

// ./sidebar-button
import { MouseEvent, ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SidebarButtonProps extends DataAttributes {
  readonly children: string;
  readonly icon: Readonly<ReactElement>;
  readonly count?: ReactNode | undefined;
  readonly onClick?: ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}
declare function SidebarButton(props: SidebarButtonProps): ReactNode;
export { SidebarButton, type SidebarButtonProps };

// ./sidebar-footer
import { ReactNode } from "react";
import { SidebarPartProps } from "./sidebar-part-props.js";
declare function SidebarFooter(props: SidebarPartProps): ReactNode;
export { SidebarFooter };

// ./sidebar-group
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SidebarGroupProps extends DataAttributes {
  readonly label?: string | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function SidebarGroup(props: SidebarGroupProps): ReactNode;
export { SidebarGroup, type SidebarGroupProps };

// ./sidebar-header
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SidebarHeaderProps extends DataAttributes {
  readonly icon: Readonly<ReactElement>;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function SidebarHeader(props: SidebarHeaderProps): ReactNode;
export { SidebarHeader, type SidebarHeaderProps };

// ./sidebar-link
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SidebarLinkProps extends DataAttributes {
  readonly href: string;
  readonly children: string;
  readonly icon?: Readonly<ReactElement> | undefined;
  readonly current?: boolean | undefined;
  readonly count?: ReactNode | undefined;
  readonly onFollow?: ((href: string) => void) | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLAnchorElement> | undefined;
}
declare function SidebarLink(props: SidebarLinkProps): ReactNode;
export { SidebarLink, type SidebarLinkProps };

// ./sidebar-part-props
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SidebarPartProps extends DataAttributes {
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
export type { SidebarPartProps };

// ./sidebar-submenu
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SidebarSubmenuBaseProps extends DataAttributes {
  readonly label: string;
  readonly icon: Readonly<ReactElement>;
  readonly defaultOpen?: boolean | undefined;
  readonly open?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}
type SidebarSubmenuOpenProps = {
  readonly defaultOpen?: undefined;
  readonly onOpenChange: (open: boolean) => void;
  readonly open: boolean;
} | {
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  readonly open?: undefined;
};
type SidebarSubmenuProps = SidebarSubmenuBaseProps & SidebarSubmenuOpenProps;
declare function SidebarSubmenu(props: SidebarSubmenuProps): ReactNode;
export { SidebarSubmenu, type SidebarSubmenuBaseProps, type SidebarSubmenuOpenProps, type SidebarSubmenuProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/skeleton
import { ReactNode, Ref } from "react";
import { SkeletonShape, SkeletonShape as SkeletonShape$1, SkeletonSize, SkeletonSize as SkeletonSize$1, skeletonRecipe } from "@lynstack/gom-core/skeleton";
import { DataAttributes } from "../shared/data-attributes.js";
interface SkeletonBaseProps extends DataAttributes {
  readonly shape?: SkeletonShape$1 | undefined;
  readonly size?: SkeletonSize$1 | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLSpanElement> | undefined;
}
type SkeletonSizeProps = {
  readonly shape?: "line" | undefined;
  readonly size?: "none" | undefined;
} | {
  readonly shape: Exclude<SkeletonShape$1, "line">;
  readonly size?: SkeletonSize$1 | undefined;
};
type SkeletonProps = SkeletonBaseProps & SkeletonSizeProps;
declare function Skeleton(props: SkeletonProps): ReactNode;
export { Skeleton, type SkeletonBaseProps, type SkeletonProps, type SkeletonShape, type SkeletonSize, type SkeletonSizeProps, skeletonRecipe };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/slider
import { Slider, SliderProps } from "./slider.js";
import { sliderRecipe } from "@lynstack/gom-core/slider";
export { Slider, type SliderProps, sliderRecipe };

// ./slider
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SliderProps extends DataAttributes {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly value: number;
  readonly valueText: string;
  readonly onValueChange: (value: number) => void;
  readonly min?: number | undefined;
  readonly max?: number | undefined;
  readonly step?: number | undefined;
  readonly name?: string | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
declare function Slider(props: SliderProps): ReactNode;
export { Slider, type SliderProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/spinner
import { ReactNode, Ref } from "react";
import { SpinnerSize, SpinnerSize as SpinnerSize$1, spinnerRecipe } from "@lynstack/gom-core/spinner";
import { DataAttributes } from "../shared/data-attributes.js";
interface SpinnerProps extends DataAttributes {
  readonly size?: SpinnerSize$1 | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<SVGSVGElement> | undefined;
}
declare function Spinner(props: SpinnerProps): ReactNode;
export { Spinner, type SpinnerProps, type SpinnerSize, spinnerRecipe };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/split-button
import { SplitButton, SplitButtonProps } from "./split-button.js";
import { SplitButtonSize, SplitButtonVariant, splitButtonRecipe } from "@lynstack/gom-core/split-button";
export { SplitButton, type SplitButtonProps, type SplitButtonSize, type SplitButtonVariant, splitButtonRecipe };

// ./split-button
import { MouseEvent, ReactElement, ReactNode, Ref } from "react";
import { SplitButtonSize, SplitButtonVariant } from "@lynstack/gom-core/split-button";
import { DataAttributes } from "../shared/data-attributes.js";
interface SplitButtonProps extends DataAttributes {
  readonly children: ReactNode;
  readonly onClick?: ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
  readonly moreLabel: string;
  readonly more: (trigger: Readonly<ReactElement>) => ReactNode;
  readonly variant?: SplitButtonVariant | undefined;
  readonly size?: SplitButtonSize | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly type?: "button" | "submit" | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}
declare function SplitButton(props: SplitButtonProps): ReactNode;
export { SplitButton, type SplitButtonProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/status-screen
import { StatusScreen, StatusScreenProps } from "./status-screen.js";
import { StatusScreenVariant, statusScreenRecipe } from "@lynstack/gom-core/status-screen";
export { StatusScreen, type StatusScreenProps, type StatusScreenVariant, statusScreenRecipe };

// ./status-screen
import { ReactElement, ReactNode, Ref } from "react";
import { StatusScreenVariant } from "@lynstack/gom-core/status-screen";
import { DataAttributes } from "../shared/data-attributes.js";
interface StatusScreenProps extends DataAttributes {
  readonly icon: Readonly<ReactElement>;
  readonly title: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly variant?: StatusScreenVariant | undefined;
  readonly actions?: ReactNode | undefined;
  readonly children?: ReactNode | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function StatusScreen(props: StatusScreenProps): ReactNode;
export { StatusScreen, type StatusScreenProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/switch
import { Switch, SwitchProps } from "./switch.js";
import { switchRecipe } from "@lynstack/gom-core/switch";
export { Switch, type SwitchProps, switchRecipe };

// ./switch
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface SwitchProps extends DataAttributes {
  readonly label: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly checked: boolean;
  readonly onCheckedChange: (checked: boolean) => void;
  readonly name?: string | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
}
declare function Switch(props: SwitchProps): ReactNode;
export { Switch, type SwitchProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/table
import { Table, TableProps } from "./table.js";
import { TableBody, TableBodyProps } from "./table-body.js";
import { TableCell, TableCellProps } from "./table-cell.js";
import { TableFooter, TableFooterProps } from "./table-footer.js";
import { TableHead, TableHeadProps } from "./table-head.js";
import { TableHeader, TableHeaderProps } from "./table-header.js";
import { TableRow, TableRowProps } from "./table-row.js";
import { TableSize, TableVariant, tableRecipe } from "@lynstack/gom-core/table";
export { Table, TableBody, type TableBodyProps, TableCell, type TableCellProps, TableFooter, type TableFooterProps, TableHead, type TableHeadProps, TableHeader, type TableHeaderProps, type TableProps, TableRow, type TableRowProps, type TableSize, type TableVariant, tableRecipe };

// ./table
import { ReactNode, Ref } from "react";
import { TableSize, TableVariant } from "@lynstack/gom-core/table";
import { DataAttributes } from "../shared/data-attributes.js";
interface TableProps extends DataAttributes {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly children: ReactNode;
  readonly variant?: TableVariant | undefined;
  readonly size?: TableSize | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function Table(props: TableProps): ReactNode;
export { Table, type TableProps };

// ./table-body
import { ComponentProps, ReactNode } from "react";
interface TableBodyProps extends ComponentProps<"tbody"> {
  readonly children: ReactNode;
  readonly className?: string | undefined;
}
declare function TableBody(props: TableBodyProps): ReactNode;
export { TableBody, type TableBodyProps };

// ./table-cell
import { ComponentProps, ReactNode } from "react";
interface TableCellProps extends Omit<ComponentProps<"td">, "align" | "valign" | "width"> {
  readonly children?: ReactNode;
  readonly numeric?: boolean | undefined;
  readonly className?: string | undefined;
}
declare function TableCell(props: TableCellProps): ReactNode;
export { TableCell, type TableCellProps };

// ./table-footer
import { ComponentProps, ReactNode } from "react";
interface TableFooterProps extends ComponentProps<"tfoot"> {
  readonly children: ReactNode;
  readonly className?: string | undefined;
}
declare function TableFooter(props: TableFooterProps): ReactNode;
export { TableFooter, type TableFooterProps };

// ./table-head
import { ComponentProps, ReactNode } from "react";
interface TableHeadProps extends Omit<ComponentProps<"th">, "align" | "scope"> {
  readonly children: ReactNode;
  readonly scope?: "col" | "colgroup" | "row" | "rowgroup" | undefined;
  readonly numeric?: boolean | undefined;
  readonly className?: string | undefined;
}
declare function TableHead(props: TableHeadProps): ReactNode;
export { TableHead, type TableHeadProps };

// ./table-header
import { ComponentProps, ReactNode } from "react";
interface TableHeaderProps extends ComponentProps<"thead"> {
  readonly children: ReactNode;
  readonly className?: string | undefined;
}
declare function TableHeader(props: TableHeaderProps): ReactNode;
export { TableHeader, type TableHeaderProps };

// ./table-row
import { ComponentProps, ReactNode } from "react";
interface TableRowProps extends ComponentProps<"tr"> {
  readonly children: ReactNode;
  readonly className?: string | undefined;
}
declare function TableRow(props: TableRowProps): ReactNode;
export { TableRow, type TableRowProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/tabs
import { Tabs, TabsProps } from "./tabs.js";
import { TabList, TabListProps } from "./tab-list.js";
import { Tab, TabProps } from "./tab.js";
import { TabPanel, TabPanelProps } from "./tab-panel.js";
import { TabsOrientation, tabsRecipe } from "@lynstack/gom-core/tabs";
export { Tab, TabList, type TabListProps, TabPanel, type TabPanelProps, type TabProps, Tabs, type TabsOrientation, type TabsProps, tabsRecipe };

// ./tabs
import { ReactNode, Ref } from "react";
import { TabsOrientation } from "@lynstack/gom-core/tabs";
import { DataAttributes } from "../shared/data-attributes.js";
interface TabsProps extends DataAttributes {
  readonly value: string;
  readonly onValueChange: (value: string) => void;
  readonly orientation?: TabsOrientation | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function Tabs(props: TabsProps): ReactNode;
export { Tabs, type TabsProps };

// ./tab-list
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface TabListProps extends DataAttributes {
  readonly label: string;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function TabList(props: TabListProps): ReactNode;
export { TabList, type TabListProps };

// ./tab
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface TabProps extends DataAttributes {
  readonly value: string;
  readonly children: ReactNode;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}
declare function Tab(props: TabProps): ReactNode;
export { Tab, type TabProps };

// ./tab-panel
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface TabPanelProps extends DataAttributes {
  readonly value: string;
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function TabPanel(props: TabPanelProps): ReactNode;
export { TabPanel, type TabPanelProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/text-field
import { TextField, TextFieldProps, TextFieldType } from "./text-field.js";
import { TextFieldSize, textFieldRecipe } from "@lynstack/gom-core/text-field";
export { TextField, type TextFieldProps, type TextFieldSize, type TextFieldType, textFieldRecipe };

// ./text-field
import { ComponentProps, ReactElement, ReactNode, Ref } from "react";
import { TextFieldSize } from "@lynstack/gom-core/text-field";
type TextFieldType = "text" | "email" | "search" | "tel" | "url" | "number" | "date" | "time";
interface TextFieldProps extends Omit<ComponentProps<"input">, "aria-invalid" | "aria-label" | "aria-labelledby" | "children" | "className" | "defaultValue" | "prefix" | "size" | "type" | "value"> {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly icon?: Readonly<ReactElement> | undefined;
  readonly prefix?: string | undefined;
  readonly suffix?: string | undefined;
  readonly actions?: ReactNode | undefined;
  readonly "aria-describedby"?: string | undefined;
  readonly value?: string | undefined;
  readonly defaultValue?: string | undefined;
  readonly onValueChange?: ((value: string) => void) | undefined;
  readonly onChange?: ComponentProps<"input">["onChange"];
  readonly type?: TextFieldType | undefined;
  readonly size?: TextFieldSize | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLInputElement> | undefined;
  readonly "aria-label"?: never;
  readonly "aria-labelledby"?: never;
}
declare function TextField(props: TextFieldProps): ReactNode;
export { TextField, type TextFieldProps, type TextFieldType };

// @lynstack/gom-react/textarea
import { Textarea, TextareaProps } from "./textarea.js";
import { textareaRecipe } from "@lynstack/gom-core/textarea";
export { Textarea, type TextareaProps, textareaRecipe };

// ./textarea
import { ComponentProps, ReactNode, Ref } from "react";
interface TextareaProps extends Omit<ComponentProps<"textarea">, "aria-invalid" | "aria-label" | "aria-labelledby" | "children" | "className" | "defaultValue" | "value"> {
  readonly label: ReactNode;
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode | undefined;
  readonly error?: ReactNode | undefined;
  readonly "aria-describedby"?: string | undefined;
  readonly value?: string | undefined;
  readonly defaultValue?: string | undefined;
  readonly onValueChange?: ((value: string) => void) | undefined;
  readonly onChange?: ComponentProps<"textarea">["onChange"];
  readonly rows?: number | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLTextAreaElement> | undefined;
  readonly "aria-label"?: never;
  readonly "aria-labelledby"?: never;
}
declare function Textarea(props: TextareaProps): ReactNode;
export { Textarea, type TextareaProps };

// @lynstack/gom-react/toast
import { Toaster, ToasterProps } from "./toast.js";
import { dismissToast, toast } from "./toast-calls.js";
import { ToastAction, ToastOptions, ToasterPlacement } from "./toast-options.js";
import { ToastVariant, toastRecipe } from "@lynstack/gom-core/toast";
export { type ToastAction, type ToastOptions, type ToastVariant, Toaster, type ToasterPlacement, type ToasterProps, dismissToast, toast, toastRecipe };

// ./toast
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
import { ToasterPlacement } from "./toast-options.js";
interface ToasterProps extends DataAttributes {
  readonly label: string;
  readonly closeLabel: string;
  readonly clearLabel: string;
  readonly placement?: ToasterPlacement | undefined;
  readonly className?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function Toaster(props: ToasterProps): ReactNode;
export { Toaster, type ToasterProps };

// ./toast-calls
import { ToastOptions } from "./toast-options.js";
declare function toast(options: ToastOptions): string;
declare function dismissToast(id?: string): void;
export { dismissToast, toast };

// ./toast-options
import { ReactNode } from "react";
import { ToastVariant } from "@lynstack/gom-core/toast";
interface ToastAction {
  readonly label: ReactNode;
  readonly onClick: () => void;
}
interface ToastOptions {
  readonly title: ReactNode;
  readonly description?: ReactNode | undefined;
  readonly variant?: ToastVariant | undefined;
  readonly action?: ToastAction | undefined;
  readonly id?: string | undefined;
}
type ToasterPlacement = "auto" | "bottom";
export type { ToastAction, ToastOptions, ToasterPlacement };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/toggle-button
import { ToggleButton, ToggleButtonBaseProps, ToggleButtonLabelProps, ToggleButtonProps } from "./toggle-button.js";
import { ToggleButtonSize, toggleButtonRecipe } from "@lynstack/gom-core/toggle-button";
export { ToggleButton, type ToggleButtonBaseProps, type ToggleButtonLabelProps, type ToggleButtonProps, type ToggleButtonSize, toggleButtonRecipe };

// ./toggle-button
import { ComponentProps, ReactNode } from "react";
import { ToggleButtonSize } from "@lynstack/gom-core/toggle-button";
interface ToggleButtonBaseProps extends Omit<ComponentProps<"button">, "aria-label" | "aria-labelledby" | "aria-pressed" | "children" | "onClick" | "title" | "type"> {
  readonly label: string;
  readonly icon?: ReactNode | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly shortcut?: readonly string[] | undefined;
  readonly pressed: boolean;
  readonly onPressedChange: (pressed: boolean) => void;
  readonly size?: ToggleButtonSize | undefined;
  readonly busy?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly className?: string | undefined;
}
type ToggleButtonLabelProps = {
  readonly labelHidden?: false | undefined;
  readonly shortcut?: undefined;
} | {
  readonly icon: ReactNode;
  readonly labelHidden: true;
  readonly shortcut?: readonly string[] | undefined;
};
type ToggleButtonProps = ToggleButtonBaseProps & ToggleButtonLabelProps;
declare function ToggleButton(props: ToggleButtonProps): ReactNode;
export { ToggleButton, type ToggleButtonBaseProps, type ToggleButtonLabelProps, type ToggleButtonProps };

// @lynstack/gom-react/toolbar
import { Toolbar, ToolbarProps } from "./toolbar.js";
import { ToolbarSeparator, ToolbarSeparatorProps } from "./toolbar-separator.js";
import { ToolbarOverflow, toolbarRecipe } from "@lynstack/gom-core/toolbar";
export { Toolbar, type ToolbarOverflow, type ToolbarProps, ToolbarSeparator, type ToolbarSeparatorProps, toolbarRecipe };

// ./toolbar
import { ReactNode, Ref } from "react";
import { ToolbarOverflow } from "@lynstack/gom-core/toolbar";
import { DataAttributes } from "../shared/data-attributes.js";
interface ToolbarProps extends DataAttributes {
  readonly label: string;
  readonly children: ReactNode;
  readonly overflow?: ToolbarOverflow | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function Toolbar(props: ToolbarProps): ReactNode;
export { Toolbar, type ToolbarProps };

// ./toolbar-separator
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface ToolbarSeparatorProps extends DataAttributes {
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLHRElement> | undefined;
}
declare function ToolbarSeparator(props: ToolbarSeparatorProps): ReactNode;
export { ToolbarSeparator, type ToolbarSeparatorProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/tooltip
import { Tooltip, TooltipProps } from "./tooltip.js";
import { tooltipRecipe } from "@lynstack/gom-core/tooltip";
export { Tooltip, type TooltipProps, tooltipRecipe };

// ./tooltip
import { ReactElement, ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
interface TooltipProps extends DataAttributes {
  readonly content: ReactNode;
  readonly children: Readonly<ReactElement>;
  readonly side?: "bottom" | "end" | "start" | "top" | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
declare function Tooltip(props: TooltipProps): ReactNode;
export { Tooltip, type TooltipProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };

// @lynstack/gom-react/virtual-data-table
import { VirtualDataTable } from "./virtual-data-table.js";
import { VirtualDataTableBaseProps, VirtualDataTableProps, VirtualDataTableWords } from "./virtual-data-table-props.js";
export { VirtualDataTable, type VirtualDataTableBaseProps, type VirtualDataTableProps, type VirtualDataTableWords };

// ./virtual-data-table
import { VirtualDataTableProps } from "./virtual-data-table-props.js";
import { ReactNode } from "react";
declare function VirtualDataTable<Row, Filters extends object = object>(props: VirtualDataTableProps<Row, Filters>): ReactNode;
export { VirtualDataTable };

// ./virtual-data-table-props
import { DataTableSharedWords } from "../data-table/data-table-words.js";
import { DataTableArrangeProps, DataTableSelectProps, DataTableSharedProps } from "../data-table/data-table-props.js";
import "../data-table/data-table.entry.js";
interface VirtualDataTableWords extends DataTableSharedWords {
  readonly total: (rowCount: number | undefined) => string;
  readonly loadingMore: string;
  readonly moreFailed: string;
}
interface VirtualDataTableBaseProps<Row, Filters extends object> extends DataTableSharedProps<Row, Filters> {
  readonly more: "end" | "failed" | "loading" | "ready";
  readonly onMore: () => void;
  readonly words: VirtualDataTableWords;
}
type VirtualDataTableProps<Row, Filters extends object = object> = VirtualDataTableBaseProps<Row, Filters> & DataTableArrangeProps & DataTableSelectProps<Filters>;
export type { VirtualDataTableBaseProps, VirtualDataTableProps, VirtualDataTableWords };

// ./../data-table/data-table-words
import { DataTableSide } from "@lynstack/gom-core/data-table";
interface DataTableRange {
  readonly from: number;
  readonly to: number;
  readonly rowCount: number | undefined;
}
interface DataTableSharedWords {
  readonly search: string;
  readonly searchPlaceholder?: string | undefined;
  readonly sort: string;
  readonly columns: string;
  readonly resetColumns: string;
  readonly columnMenu: (column: string) => string;
  readonly pin: string;
  readonly pinStart: string;
  readonly pinEnd: string;
  readonly pinNone: string;
  readonly wider: string;
  readonly narrower: string;
  readonly fit: string;
  readonly hide: string;
  readonly columnPinned: (column: string, side: DataTableSide | undefined) => string;
  readonly columnWidth: (column: string, width: number) => string;
  readonly actions: string;
  readonly rowActions: (row: string) => string;
  readonly selectRow: (row: string) => string;
  readonly selectPage: string;
  readonly selectAll: (rowCount: number | undefined) => string;
  readonly selected: (count: number, elsewhere: number) => string;
  readonly selectedAll: (count: number | undefined, rowCount: number | undefined) => string;
  readonly selection: string;
  readonly clear: string;
  readonly failed: string;
  readonly retry: string;
  readonly noRows: string;
}
interface DataTableWords extends DataTableSharedWords {
  readonly range: (range: DataTableRange) => string;
  readonly pages: (table: string) => string;
  readonly page: (page: number) => string;
  readonly previous: string;
  readonly next: string;
  readonly pageSizes: string;
  readonly pageSize: (rows: number) => string;
  readonly pageGone: string;
  readonly lastPage: string;
}
export type { DataTableRange, DataTableSharedWords, DataTableWords };

// ./../data-table/data-table-props
import { DataTableColumn as DataTableColumn$1, DataTableLayout, DataTableNarrow, DataTableQuery, DataTableSelection, DataTableSize } from "@lynstack/gom-core/data-table";
import { DataTableWords } from "./data-table-words.js";
import { ReactNode, Ref } from "react";
import { DataAttributes } from "../shared/data-attributes.js";
type DataTableColumn<Row> = DataTableColumn$1<Row, ReactNode>;
interface DataTableSharedProps<Row, Filters extends object> extends DataAttributes {
  readonly label: string;
  readonly columns: readonly DataTableColumn<Row>[];
  readonly rowId: (row: Row) => string;
  readonly rowName: (row: Row) => string;
  readonly query: DataTableQuery<Filters>;
  readonly onQueryChange: (query: DataTableQuery<Filters>) => void;
  readonly rows: readonly Row[] | undefined;
  readonly rowCount?: number | undefined;
  readonly busy?: boolean | undefined;
  readonly error?: ReactNode | undefined;
  readonly onRetry?: (() => void) | undefined;
  readonly selected?: DataTableSelection<Filters> | undefined;
  readonly onSelectedChange?: ((selected: DataTableSelection<Filters>) => void) | undefined;
  readonly selectAll?: "matching" | "page" | undefined;
  readonly bulkActions?: ((selection: DataTableSelection<Filters>, count: number | undefined) => ReactNode) | undefined;
  readonly layout?: DataTableLayout | undefined;
  readonly onLayoutChange?: ((layout: DataTableLayout) => void) | undefined;
  readonly toolbar?: ReactNode | undefined;
  readonly rowActions?: ((row: Row) => ReactNode) | undefined;
  readonly empty: ReactNode;
  readonly narrow?: DataTableNarrow | undefined;
  readonly size?: DataTableSize | undefined;
  readonly className?: string | undefined;
  readonly id?: string | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}
type DataTableSelectProps<Filters extends object> = {
  readonly bulkActions?: undefined;
  readonly onSelectedChange?: undefined;
  readonly selected?: undefined;
} | {
  readonly onSelectedChange: (selected: DataTableSelection<Filters>) => void;
  readonly selected: DataTableSelection<Filters>;
};
type DataTableArrangeProps = {
  readonly layout: DataTableLayout;
  readonly onLayoutChange: (layout: DataTableLayout) => void;
} | {
  readonly onLayoutChange?: undefined;
};
interface DataTableCursors {
  readonly next?: string | undefined;
  readonly previous?: string | undefined;
}
interface DataTableBaseProps<Row, Filters extends object> extends DataTableSharedProps<Row, Filters> {
  readonly pages?: DataTableCursors | undefined;
  readonly pageSizes?: readonly number[] | undefined;
  readonly words: DataTableWords;
}
type DataTablePagesProps = {
  readonly pages: DataTableCursors;
} | {
  readonly rowCount: number | undefined;
};
type DataTableProps<Row, Filters extends object = object> = DataTableBaseProps<Row, Filters> & DataTableArrangeProps & DataTablePagesProps & DataTableSelectProps<Filters>;
export type { DataTableArrangeProps, DataTableBaseProps, DataTableColumn, DataTableCursors, DataTablePagesProps, DataTableProps, DataTableSelectProps, DataTableSharedProps };

// ./../shared/data-attributes
type DataAttributes = Readonly<Record<`data-${string}`, boolean | number | string | undefined>>;
export type { DataAttributes };
