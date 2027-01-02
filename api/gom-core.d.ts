// @lynstack/gom-core/accordion
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type AccordionPart = "root" | "item" | "itemTrigger" | "icon" | "title" | "detail" | "itemIndicator" | "itemContent" | "body" | "switchRow";
type AccordionVariant = "plain" | "card";
type AccordionItemVariant = "neutral" | "destructive";
interface AccordionRecipeProps {
  readonly variant?: AccordionVariant | undefined;
  readonly itemVariant?: AccordionItemVariant | undefined;
  readonly detailed?: boolean | undefined;
  readonly classNames?: SlotClasses<AccordionPart> | undefined;
}
declare const accordionRecipe: SlotRecipe<AccordionPart, AccordionRecipeProps>;
export { type AccordionItemVariant, type AccordionPart, type AccordionRecipeProps, type AccordionVariant, accordionRecipe };

// @lynstack/gom-core/announce
type Politeness = "assertive" | "polite";
declare function mountAnnouncer(): void;
declare function announce(words: string, politeness?: Politeness): void;
export { type Politeness, announce, mountAnnouncer };

// @lynstack/gom-core/avatar
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type AvatarSize = "sm" | "md" | "lg";
type AvatarIdentity = 1 | 2 | 3 | 4 | 5;
type AvatarPart = "root" | "fallback" | "image" | "mark";
interface AvatarRecipeProps {
  readonly identity?: AvatarIdentity | "none" | undefined;
  readonly size?: AvatarSize | undefined;
  readonly classNames?: SlotClasses<AvatarPart> | undefined;
}
declare const avatarRecipe: SlotRecipe<AvatarPart, AvatarRecipeProps>;
export { type AvatarIdentity, type AvatarPart, type AvatarRecipeProps, type AvatarSize, avatarRecipe };

// @lynstack/gom-core/avatar-group
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { AvatarSize } from "../avatar/avatar.js";
type AvatarGroupPart = "root" | "label" | "item" | "rest";
interface AvatarGroupRecipeProps {
  readonly size?: AvatarSize | undefined;
  readonly classNames?: SlotClasses<AvatarGroupPart> | undefined;
}
declare const avatarGroupRecipe: SlotRecipe<AvatarGroupPart, AvatarGroupRecipeProps>;
export { type AvatarGroupPart, type AvatarGroupRecipeProps, avatarGroupRecipe };

// ./../avatar/avatar
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type AvatarSize = "sm" | "md" | "lg";
type AvatarIdentity = 1 | 2 | 3 | 4 | 5;
type AvatarPart = "root" | "fallback" | "image" | "mark";
interface AvatarRecipeProps {
  readonly identity?: AvatarIdentity | "none" | undefined;
  readonly size?: AvatarSize | undefined;
  readonly classNames?: SlotClasses<AvatarPart> | undefined;
}
declare const avatarRecipe: SlotRecipe<AvatarPart, AvatarRecipeProps>;
export { type AvatarIdentity, type AvatarPart, type AvatarRecipeProps, type AvatarSize, avatarRecipe };

// @lynstack/gom-core/badge
import { Recipe } from "@lynstack/class-recipe";
type BadgeVariant = "neutral" | "primary" | "success" | "warning" | "destructive";
interface BadgeRecipeProps {
  readonly variant?: BadgeVariant | undefined;
  readonly outlined?: boolean | undefined;
  readonly className?: string | undefined;
}
declare const badgeRecipe: Recipe<BadgeRecipeProps>;
export { type BadgeRecipeProps, type BadgeVariant, badgeRecipe };

// @lynstack/gom-core/banner
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type BannerVariant = "neutral" | "success" | "warning" | "destructive";
type BannerLayout = "box" | "strip";
type BannerPart = "root" | "indicator" | "body" | "words" | "title" | "message" | "action" | "closeTrigger" | "icon";
interface BannerRecipeProps {
  readonly variant?: BannerVariant | undefined;
  readonly layout?: BannerLayout | undefined;
  readonly classNames?: SlotClasses<BannerPart> | undefined;
}
declare const bannerRecipe: SlotRecipe<BannerPart, BannerRecipeProps>;
export { type BannerLayout, type BannerPart, type BannerRecipeProps, type BannerVariant, bannerRecipe };

// @lynstack/gom-core/breadcrumb
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type BreadcrumbPart = "root" | "list" | "item" | "separator" | "link" | "current";
type BreadcrumbPlace = "current" | "narrow" | "parent" | "wide";
interface BreadcrumbRecipeProps {
  readonly place?: BreadcrumbPlace | undefined;
  readonly lead?: boolean | undefined;
  readonly classNames?: SlotClasses<BreadcrumbPart> | undefined;
}
declare const breadcrumbRecipe: SlotRecipe<BreadcrumbPart, BreadcrumbRecipeProps>;
export { type BreadcrumbPart, type BreadcrumbPlace, type BreadcrumbRecipeProps, breadcrumbRecipe };

// @lynstack/gom-core/button
import { Recipe } from "@lynstack/class-recipe";
type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive" | "destructive-ghost" | "destructive-outline" | "link" | "active" | "success" | "warning";
type ButtonSize = "xs" | "sm" | "compact" | "md" | "lg";
interface ButtonRecipeProps {
  readonly variant?: ButtonVariant | undefined;
  readonly size?: ButtonSize | undefined;
  readonly className?: string | undefined;
}
declare const buttonRecipe: Recipe<ButtonRecipeProps>;
export { type ButtonRecipeProps, type ButtonSize, type ButtonVariant, buttonRecipe };

// @lynstack/gom-core/card
import { Recipe } from "@lynstack/class-recipe";
type CardVariant = "plain" | "field";
type CardPadding = "none" | "sm" | "md";
interface CardRecipeProps {
  readonly variant?: CardVariant | undefined;
  readonly padding?: CardPadding | undefined;
  readonly className?: string | undefined;
}
declare const cardRecipe: Recipe<CardRecipeProps>;
export { type CardPadding, type CardRecipeProps, type CardVariant, cardRecipe };

// @lynstack/gom-core/checkbox
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type CheckboxGroupPart = "root" | "text" | "label" | "helperText" | "list" | "errorText";
interface CheckboxGroupRecipeProps {
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<CheckboxGroupPart> | undefined;
}
type CheckboxGroupRecipe = SlotRecipe<CheckboxGroupPart, CheckboxGroupRecipeProps>;
declare const checkboxGroupRecipe: CheckboxGroupRecipe;
type CheckboxPart = "root" | "hiddenInput" | "control" | "indicator" | "text" | "label" | "helperText" | "errorText";
interface CheckboxRecipeProps {
  readonly indeterminate?: boolean | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<CheckboxPart> | undefined;
}
declare const checkboxRecipe: SlotRecipe<CheckboxPart, CheckboxRecipeProps>;
export { type CheckboxGroupPart, type CheckboxGroupRecipeProps, type CheckboxPart, type CheckboxRecipeProps, checkboxGroupRecipe, checkboxRecipe };

// @lynstack/gom-core/clipboard
declare function copyText(text: Promise<string> | string): Promise<boolean>;
export { copyText };

// @lynstack/gom-core/color
declare function inSrgbGamut(color: string): boolean;
declare function alphaOf(color: string): number;
declare function over(color: string, surface: string, alpha?: number): string;
declare function isColor(color: string): boolean;
declare function sameColor(one: string, other: string): boolean;
declare function contrast(one: string, other: string): number;
export { alphaOf, contrast, inSrgbGamut, isColor, over, sameColor };

// @lynstack/gom-core/combobox
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { FieldSize } from "../field-parts-65c55e24.js";
type ComboboxPart = "root" | "text" | "label" | "helperText" | "control" | "inputArea" | "chipGroup" | "chip" | "chipText" | "chipDeleteTrigger" | "chipDeleteIcon" | "input" | "actions" | "clearTrigger" | "clearIcon" | "trigger" | "indicator" | "positioner" | "content" | "itemGroup" | "itemGroupLabel" | "item" | "itemIcon" | "itemContent" | "itemText" | "itemMatch" | "itemDescription" | "itemIndicator" | "empty" | "errorText";
type ComboboxSize = FieldSize;
interface ComboboxRecipeProps {
  readonly size?: ComboboxSize | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly multiple?: boolean | undefined;
  readonly classNames?: SlotClasses<ComboboxPart> | undefined;
}
declare const comboboxRecipe: SlotRecipe<ComboboxPart, ComboboxRecipeProps>;
export { type ComboboxPart, type ComboboxRecipeProps, type ComboboxSize, comboboxRecipe };

// ./../field-parts-65c55e24
type FieldSize = "compact" | "md";
export type { FieldSize };

// @lynstack/gom-core/command-palette
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type CommandPalettePart = "backdrop" | "positioner" | "content" | "root" | "control" | "icon" | "input" | "closeTrigger" | "body" | "itemGroup" | "itemGroupLabel" | "item" | "itemIcon" | "itemContent" | "itemText" | "itemMatch" | "itemDescription" | "itemShortcut" | "empty" | "footer";
interface CommandPaletteRecipeProps {
  readonly classNames?: SlotClasses<CommandPalettePart> | undefined;
}
type CommandPaletteRecipe = SlotRecipe<CommandPalettePart, CommandPaletteRecipeProps>;
declare const commandPaletteRecipe: CommandPaletteRecipe;
export { type CommandPalettePart, type CommandPaletteRecipeProps, commandPaletteRecipe };

// @lynstack/gom-core/copy-button
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type CopyButtonPart = "content" | "indicator";
type CopyButtonSize = "xs" | "sm" | "compact" | "md" | "lg";
interface CopyButtonRecipeProps {
  readonly size?: CopyButtonSize | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<CopyButtonPart> | undefined;
}
type CopyButtonRecipe = SlotRecipe<CopyButtonPart, CopyButtonRecipeProps>;
declare const copyButtonRecipe: CopyButtonRecipe;
export { type CopyButtonPart, type CopyButtonRecipeProps, type CopyButtonSize, copyButtonRecipe };

// @lynstack/gom-core/data-table
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type DataTablePart = "root" | "toolbar" | "search" | "narrowSort" | "columnsText" | "count" | "columnsReset" | "banner" | "frame" | "busyLine" | "viewport" | "table" | "header" | "body" | "head" | "headContent" | "sortTrigger" | "headText" | "sortIcon" | "columnTrigger" | "resizeHandle" | "row" | "cell" | "check" | "hiddenInput" | "bone" | "filler" | "noticeCell" | "notice" | "noticeTitle" | "spacer" | "more" | "footer" | "range" | "rangeBusy" | "pageSize" | "pages" | "cursorPages" | "selection" | "selectionText" | "selectionPage" | "selectionActions";
type DataTableValue = string | number | null | undefined;
type DataTableDirection = "ascending" | "descending";
type DataTableSide = "end" | "start";
interface DataTableColumnSort {
  readonly ascending: string;
  readonly descending: string;
  readonly first?: DataTableDirection | undefined;
}
interface DataTableColumn<Row, Cell = unknown> {
  readonly id: string;
  readonly header: string;
  readonly value: (row: Row) => DataTableValue;
  readonly cell?: ((row: Row) => Cell) | undefined;
  readonly numeric?: boolean | undefined;
  readonly width?: number | undefined;
  readonly pin?: DataTableSide | undefined;
  readonly sort?: DataTableColumnSort | undefined;
  readonly searchable?: boolean | undefined;
  readonly filter?: ((row: Row, value: never) => boolean) | undefined;
  readonly narrow?: DataTableNarrowPlace | undefined;
}
type DataTableNarrowPlace = "aside" | "detail" | "meta" | "title";
interface DataTablePins {
  readonly start: readonly string[];
  readonly end: readonly string[];
}
interface DataTableLayout {
  readonly hidden?: readonly string[] | undefined;
  readonly widths?: Readonly<Record<string, number>> | undefined;
  readonly pinned?: DataTablePins | undefined;
}
type LaidColumn = Pick<DataTableColumn<never>, "id" | "narrow" | "pin" | "width">;
interface PlacedColumn {
  readonly index: number;
  readonly side?: DataTableSide | undefined;
  readonly offset?: string | undefined;
  readonly edge: boolean;
}
type PinRoom = Readonly<Record<DataTableSide, number>>;
type Beside = Readonly<Record<DataTableSide, number>>;
declare const MEASURES: {
  readonly actions: 56;
  readonly leastScroll: 240;
  readonly narrow: 640;
  readonly narrowest: 80;
  readonly select: 48;
  readonly step: 40;
  readonly widest: 800;
  readonly width: 150;
};
declare const ROOMY: PinRoom;
declare function widthWithin(width: number): number;
declare function widthOf(column: LaidColumn, layout: DataTableLayout): number;
declare function pinsOf(columns: readonly LaidColumn[], layout: DataTableLayout): DataTablePins;
declare function withPin(columns: readonly LaidColumn[], layout: DataTableLayout, pin: {
  readonly id: string;
  readonly side: DataTableSide | undefined;
}): DataTableLayout;
declare function isHidden(layout: DataTableLayout, id: string): boolean;
declare function widthProperty(index: number): string;
declare function sumOf(first: number, indexes: readonly number[]): string;
declare function placeColumns(columns: readonly LaidColumn[], layout: DataTableLayout, around: {
  readonly beside: Beside;
  readonly room: PinRoom;
}): readonly PlacedColumn[];
declare function pinRoomIn(width: number, columns: readonly LaidColumn[], layout: DataTableLayout): PinRoom;
interface DataTableSort {
  readonly column: string;
  readonly direction: DataTableDirection;
}
interface DataTableQuery<Filters extends object = object> {
  readonly search: string;
  readonly filters: Filters;
  readonly sort?: DataTableSort | undefined;
  readonly page: number;
  readonly pageSize: number;
  readonly cursor?: string | undefined;
}
type DataTableMatch<Filters extends object = object> = Pick<DataTableQuery<Filters>, "filters" | "search">;
type DataTableQueryChange<Filters extends object> = Partial<Pick<DataTableQuery<Filters>, "filters" | "search" | "sort">>;
declare function sameMatch(one: DataTableMatch, other: DataTableMatch): boolean;
declare function changeQuery<Filters extends object>(query: DataTableQuery<Filters>, change: DataTableQueryChange<Filters>): DataTableQuery<Filters>;
declare function firstRowOf(query: DataTableQuery): number;
declare function withPageSize<Filters extends object>(query: DataTableQuery<Filters>, pageSize: number, byCursor: boolean): DataTableQuery<Filters>;
interface DataTableSelectedRows {
  readonly kind: "rows";
  readonly ids: readonly string[];
}
interface DataTableSelectedMatching<Filters extends object> {
  readonly kind: "matching";
  readonly match: DataTableMatch<Filters>;
  readonly except: readonly string[];
}
type DataTableSelection<Filters extends object = object> = DataTableSelectedMatching<Filters> | DataTableSelectedRows;
declare const NOTHING_SELECTED: DataTableSelectedRows;
declare function selectionUnder<Filters extends object>(selection: DataTableSelection<Filters>, match: DataTableMatch<Filters>): DataTableSelection<Filters>;
declare function selectRows<Filters extends object>(selection: DataTableSelection<Filters>, ids: readonly string[], selected: boolean): DataTableSelection<Filters>;
declare function selectMatching<Filters extends object>(match: DataTableMatch<Filters>): DataTableSelectedMatching<Filters>;
declare function countSelected(selection: DataTableSelection, rowCount: number | undefined): number | undefined;
declare function selectedIn(selection: DataTableSelection): (id: string) => boolean;
declare function idsBetween(ids: readonly string[], from: string | undefined, to: string): readonly string[];
interface DataTableAnswer<Row> {
  readonly rows: readonly Row[];
  readonly rowCount: number;
}
declare function queryRows<Row, Filters extends object>(rows: readonly Row[], columns: readonly DataTableColumn<Row>[], query: DataTableQuery<Filters>): DataTableAnswer<Row>;
interface DataTableSelected<Row, Filters extends object> {
  readonly columns: readonly DataTableColumn<Row>[];
  readonly rowId: (row: Row) => string;
  readonly selection: DataTableSelection<Filters>;
}
declare function selectedRows<Row, Filters extends object>(rows: readonly Row[], selected: DataTableSelected<Row, Filters>): readonly Row[];
declare const FILLER = "--filler";
declare function widthsOnPage(table: Element, columns: readonly PlacedColumn[]): ReadonlyMap<number, number>;
declare function fittedWidth(table: Element, index: number): number;
interface Resized {
  readonly columns: readonly PlacedColumn[];
  readonly column: PlacedColumn;
}
interface ResizeDrag {
  readonly move: (by: number) => void;
  readonly stop: () => number;
}
declare function startResize(table: Element, resized: Resized): ResizeDrag;
declare function watchSides(viewport: Element): () => void;
type DataTableSize = "sm" | "md";
type DataTableNarrow = "list" | "scroll";
interface DataTableRecipeProps {
  readonly size?: DataTableSize | undefined;
  readonly narrow?: DataTableNarrow | undefined;
  readonly virtual?: boolean | undefined;
  readonly classNames?: SlotClasses<DataTablePart> | undefined;
}
declare const dataTableRecipe: SlotRecipe<DataTablePart, DataTableRecipeProps>;
export { type DataTableAnswer, type DataTableColumn, type DataTableColumnSort, type DataTableDirection, type DataTableLayout, type DataTableMatch, type DataTableNarrow, type DataTableNarrowPlace, type DataTablePart, type DataTablePins, type DataTableQuery, type DataTableQueryChange, type DataTableRecipeProps, type DataTableSelected, type DataTableSelectedMatching, type DataTableSelectedRows, type DataTableSelection, type DataTableSide, type DataTableSize, type DataTableSort, type DataTableValue, FILLER, MEASURES, NOTHING_SELECTED, type PinRoom, type PlacedColumn, ROOMY, type ResizeDrag, type Resized, changeQuery, countSelected, dataTableRecipe, firstRowOf, fittedWidth, idsBetween, isHidden, pinRoomIn, pinsOf, placeColumns, queryRows, sameMatch, selectMatching, selectRows, selectedIn, selectedRows, selectionUnder, startResize, sumOf, watchSides, widthOf, widthProperty, widthWithin, widthsOnPage, withPageSize, withPin };

// @lynstack/gom-core/dialog
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type DialogPart = "backdrop" | "positioner" | "content" | "header" | "heading" | "title" | "description" | "closeTrigger" | "icon" | "body" | "footer";
type DialogSize = "sm" | "md" | "lg";
interface DialogRecipeProps {
  readonly size?: DialogSize | undefined;
  readonly classNames?: SlotClasses<DialogPart> | undefined;
}
declare const dialogRecipe: SlotRecipe<DialogPart, DialogRecipeProps>;
export { type DialogPart, type DialogRecipeProps, type DialogSize, dialogRecipe };

// @lynstack/gom-core/file-drop
interface FileRules {
  readonly accept?: string | undefined;
  readonly maxSize?: number | undefined;
  readonly multiple?: boolean | undefined;
}
type RejectedFileReason = "count" | "folder" | "size" | "type";
interface RejectedFile {
  readonly file: Readonly<File>;
  readonly reason: RejectedFileReason;
}
interface FileHandlers {
  readonly onFilesSelect: (files: readonly Readonly<File>[]) => void;
  readonly onFilesReject: (files: readonly RejectedFile[]) => void;
}
interface OfferedFile {
  readonly file: Readonly<File>;
  readonly folder: boolean;
}
declare function tellFiles(offered: readonly OfferedFile[], options: FileHandlers & FileRules): void;
interface FileDropOptions extends FileHandlers, FileRules {
  readonly onDraggingChange?: ((dragging: boolean) => void) | undefined;
  readonly takePrevented?: boolean | undefined;
}
interface DraggedItem {
  readonly getAsFile: () => Readonly<File> | null;
  readonly kind: string;
  readonly webkitGetAsEntry: () => {
    readonly isDirectory: boolean;
    readonly name: string;
  } | null;
}
interface Listed<Item> {
  readonly [Symbol.iterator]: () => Iterator<Item>;
}
interface Carried {
  readonly dropEffect: string;
  readonly files: Listed<Readonly<File>>;
  readonly items?: Listed<DraggedItem> | undefined;
  readonly types: readonly string[];
}
interface Drag {
  readonly composedPath: () => readonly unknown[];
  readonly dataTransfer: Carried | null;
  readonly defaultPrevented: boolean;
  readonly preventDefault: () => void;
  readonly target: unknown;
}
type DragTold = "dragenter" | "dragleave" | "dragover" | "drop";
interface DragTeller {
  readonly addEventListener: (type: DragTold, tell: (event: Drag) => void, options: {
    readonly signal: Readonly<AbortSignal>;
  }) => void;
}
interface DropTarget extends DragTeller {
  readonly ownerDocument: DragTeller;
}
declare function takeDroppedFiles(element: DropTarget, options: FileDropOptions): () => void;
export { type DropTarget, type FileDropOptions, type FileHandlers, type FileRules, type OfferedFile, type RejectedFile, type RejectedFileReason, takeDroppedFiles, tellFiles };

// @lynstack/gom-core/file-upload
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type FileUploadPart = "root" | "label" | "dropzone" | "hiddenInput" | "edge" | "icon" | "arrow" | "text" | "trigger" | "dropText" | "helperText" | "errorText" | "itemGroup" | "item" | "itemPreview" | "itemContent" | "itemName" | "itemNameStart" | "itemNameEnd" | "itemText" | "itemIndicator" | "itemDetail" | "itemErrorText" | "itemActions";
type FileUploadSize = "sm" | "md";
interface FileUploadRecipeProps {
  readonly size?: FileUploadSize | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly invalid?: boolean | undefined;
  readonly failed?: boolean | undefined;
  readonly classNames?: SlotClasses<FileUploadPart> | undefined;
}
declare const fileUploadRecipe: SlotRecipe<FileUploadPart, FileUploadRecipeProps>;
export { type FileUploadPart, type FileUploadRecipeProps, type FileUploadSize, fileUploadRecipe };

// @lynstack/gom-core/focus
interface Focusable {
  readonly focus: (options: {
    readonly preventScroll: boolean;
  }) => void;
  readonly ownerDocument: {
    readonly activeElement: {
      readonly isConnected: boolean;
    } | null | undefined;
    readonly body: unknown;
    readonly documentElement: unknown;
  };
}
declare function takeLostFocus(element: Focusable): boolean;
export { type Focusable, takeLostFocus };

// @lynstack/gom-core/icon-button
import { Recipe } from "@lynstack/class-recipe";
type IconButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive" | "active" | "success" | "warning";
type IconButtonSize = "xs" | "sm" | "compact" | "md" | "lg";
interface IconButtonRecipeProps {
  readonly variant?: IconButtonVariant | undefined;
  readonly size?: IconButtonSize | undefined;
  readonly className?: string | undefined;
}
declare const iconButtonRecipe: Recipe<IconButtonRecipeProps>;
export { type IconButtonRecipeProps, type IconButtonSize, type IconButtonVariant, iconButtonRecipe };

// @lynstack/gom-core/kbd
import { Recipe } from "@lynstack/class-recipe";
interface KbdRecipeProps {
  readonly className?: string | undefined;
}
declare const kbdRecipe: Recipe<KbdRecipeProps>;
declare const kbdGroupRecipe: Recipe<KbdRecipeProps>;
export { type KbdRecipeProps, kbdGroupRecipe, kbdRecipe };

// @lynstack/gom-core/menu
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type MenuPart = "positioner" | "content" | "itemGroupLabel" | "item" | "itemIndicator" | "indicator" | "shortcut" | "separator";
type MenuItemVariant = "neutral" | "destructive";
interface MenuRecipeProps {
  readonly variant?: MenuItemVariant | undefined;
  readonly classNames?: SlotClasses<MenuPart> | undefined;
}
declare const menuRecipe: SlotRecipe<MenuPart, MenuRecipeProps>;
export { type MenuItemVariant, type MenuPart, type MenuRecipeProps, menuRecipe };

// @lynstack/gom-core/number-field
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { FieldSize } from "../field-parts-65c55e24.js";
type NumberProblem = "decimals" | "max" | "min" | "not-a-number";
interface NumberRules {
  readonly locale: string;
  readonly maxDecimals: number;
  readonly min?: number | undefined;
  readonly max?: number | undefined;
  readonly affixes?: readonly (string | undefined)[] | undefined;
}
interface NumberRead {
  readonly problem?: NumberProblem | undefined;
  readonly value?: number | undefined;
}
declare function readNumber(text: string, rules: NumberRules): NumberRead;
declare function writeNumber(value: number | undefined, rules: Pick<NumberRules, "locale" | "maxDecimals">): string;
declare function plainNumber(value: number | undefined): string;
interface StepRules extends Pick<NumberRules, "max" | "maxDecimals" | "min"> {
  readonly step: number;
}
declare function stepNumber(value: number | undefined, by: number, rules: StepRules): number;
declare function isAtEnd(value: number | undefined, by: number, rules: Pick<StepRules, "max" | "min">): boolean;
interface RepeatingPress {
  readonly click: (event: {
    readonly detail: number;
  }) => void;
  readonly start: (event: {
    readonly button: number;
  }) => void;
  readonly stop: () => void;
}
declare function repeatPress(act: () => boolean): RepeatingPress;
type NumberFieldPart = "root" | "text" | "label" | "helperText" | "control" | "icon" | "prefix" | "input" | "suffix" | "actions" | "decrementTrigger" | "incrementTrigger" | "errorText";
type NumberFieldSize = FieldSize;
interface NumberFieldRecipeProps {
  readonly size?: NumberFieldSize | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<NumberFieldPart> | undefined;
}
type NumberFieldRecipe = SlotRecipe<NumberFieldPart, NumberFieldRecipeProps>;
declare const numberFieldRecipe: NumberFieldRecipe;
export { type NumberFieldPart, type NumberFieldRecipeProps, type NumberFieldSize, type NumberProblem, type NumberRead, type NumberRules, type RepeatingPress, type StepRules, isAtEnd, numberFieldRecipe, plainNumber, readNumber, repeatPress, stepNumber, writeNumber };

// ./../field-parts-65c55e24
type FieldSize = "compact" | "md";
export type { FieldSize };

// @lynstack/gom-core/pagination
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type PageSlot = number | "gap-before" | "gap-after";
declare function pageWithin(page: number, pageCount: number): number;
declare function pageSlots(page: number, pageCount: number): readonly PageSlot[];
type PaginationPart = "root" | "body" | "prevTrigger" | "list" | "item" | "ellipsis" | "status" | "total" | "nextTrigger";
type PaginationSize = "sm" | "md";
interface PaginationRecipeProps {
  readonly size?: PaginationSize | undefined;
  readonly few?: boolean | undefined;
  readonly classNames?: SlotClasses<PaginationPart> | undefined;
}
declare const paginationRecipe: SlotRecipe<PaginationPart, PaginationRecipeProps>;
export { type PageSlot, type PaginationPart, type PaginationRecipeProps, type PaginationSize, pageSlots, pageWithin, paginationRecipe };

// @lynstack/gom-core/password-field
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type PasswordFieldPart = "root" | "text" | "label" | "helperText" | "control" | "input" | "visibilityTrigger" | "indicator" | "errorText";
interface PasswordFieldRecipeProps {
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<PasswordFieldPart> | undefined;
}
type PasswordFieldRecipe = SlotRecipe<PasswordFieldPart, PasswordFieldRecipeProps>;
declare const passwordFieldRecipe: PasswordFieldRecipe;
export { type PasswordFieldPart, type PasswordFieldRecipeProps, passwordFieldRecipe };

// @lynstack/gom-core/popover
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type PopoverPart = "positioner" | "content" | "arrow" | "arrowTip" | "heading" | "title" | "description" | "body";
type PopoverSize = "sm" | "md" | "lg" | "fit";
type PopoverPadding = "none" | "md";
interface PopoverRecipeProps {
  readonly size?: PopoverSize | undefined;
  readonly padding?: PopoverPadding | undefined;
  readonly classNames?: SlotClasses<PopoverPart> | undefined;
}
declare const popoverRecipe: SlotRecipe<PopoverPart, PopoverRecipeProps>;
export { type PopoverPadding, type PopoverPart, type PopoverRecipeProps, type PopoverSize, popoverRecipe };

// @lynstack/gom-core/progress-bar
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type ProgressBarPart = "root" | "range" | "progress";
type ProgressBarVariant = "primary" | "neutral";
interface ProgressBarRecipeProps {
  readonly variant?: ProgressBarVariant | undefined;
  readonly classNames?: SlotClasses<ProgressBarPart> | undefined;
}
type ProgressBarRecipe = SlotRecipe<ProgressBarPart, ProgressBarRecipeProps>;
declare const progressBarRecipe: ProgressBarRecipe;
export { type ProgressBarPart, type ProgressBarRecipeProps, type ProgressBarVariant, progressBarRecipe };

// @lynstack/gom-core/qr-code
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type QrCodePart = "root" | "frame" | "pattern";
type QrCodeSize = "sm" | "md";
interface QrCodeRecipeProps {
  readonly size?: QrCodeSize | undefined;
  readonly classNames?: SlotClasses<QrCodePart> | undefined;
}
type QrCodeRecipe = SlotRecipe<QrCodePart, QrCodeRecipeProps>;
declare const qrCodeRecipe: QrCodeRecipe;
export { type QrCodePart, type QrCodeRecipeProps, type QrCodeSize, qrCodeRecipe };

// @lynstack/gom-core/radio-group
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type RadioGroupPart = "root" | "text" | "label" | "helperText" | "list" | "item" | "itemHiddenInput" | "itemControl" | "indicator" | "itemContent" | "itemText" | "itemDescription" | "errorText";
type RadioGroupVariant = "list" | "card";
type RadioGroupOrientation = "vertical" | "horizontal";
interface RadioGroupRecipeProps {
  readonly variant?: RadioGroupVariant | undefined;
  readonly orientation?: RadioGroupOrientation | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<RadioGroupPart> | undefined;
}
declare const radioGroupRecipe: SlotRecipe<RadioGroupPart, RadioGroupRecipeProps>;
export { type RadioGroupOrientation, type RadioGroupPart, type RadioGroupRecipeProps, type RadioGroupVariant, radioGroupRecipe };

// @lynstack/gom-core/roving-focus
declare function roveFocus(row: Element): () => void;
export { roveFocus };

// @lynstack/gom-core/scroll
interface Scroller {
  readonly clientHeight: number;
  readonly scrollHeight: number;
  readonly clientWidth?: number;
  readonly scrollWidth?: number;
  readonly querySelectorAll: (selectors: string) => {
    readonly length: number;
  };
}
declare function scrollsUnreached(element: Scroller): boolean;
declare function tabStopsOf(element: Element): readonly Element[];
export { type Scroller, scrollsUnreached, tabStopsOf };

// @lynstack/gom-core/search-field
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { FieldSize } from "../field-parts-65c55e24.js";
type SearchFieldPart = "root" | "icon" | "input" | "spinner";
type SearchFieldSize = FieldSize;
interface SearchFieldRecipeProps {
  readonly size?: SearchFieldSize | undefined;
  readonly classNames?: SlotClasses<SearchFieldPart> | undefined;
}
type SearchFieldRecipe = SlotRecipe<SearchFieldPart, SearchFieldRecipeProps>;
declare const searchFieldRecipe: SearchFieldRecipe;
export { type SearchFieldPart, type SearchFieldRecipeProps, type SearchFieldSize, searchFieldRecipe };

// ./../field-parts-65c55e24
type FieldSize = "compact" | "md";
export type { FieldSize };

// @lynstack/gom-core/segmented-control
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type SegmentedControlPart = "root" | "text" | "label" | "list" | "item" | "itemHiddenInput" | "itemText";
type SegmentedControlSize = "sm" | "compact" | "md";
type SegmentedControlVariant = "outline" | "muted";
interface SegmentedControlRecipeProps {
  readonly size?: SegmentedControlSize | undefined;
  readonly variant?: SegmentedControlVariant | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<SegmentedControlPart> | undefined;
}
type SegmentedControlRecipe = SlotRecipe<SegmentedControlPart, SegmentedControlRecipeProps>;
declare const segmentedControlRecipe: SegmentedControlRecipe;
export { type SegmentedControlPart, type SegmentedControlRecipeProps, type SegmentedControlSize, type SegmentedControlVariant, segmentedControlRecipe };

// @lynstack/gom-core/select
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { FieldSize } from "../field-parts-65c55e24.js";
type SelectPart = "root" | "text" | "label" | "helperText" | "trigger" | "valueText" | "indicator" | "positioner" | "content" | "itemGroup" | "itemGroupLabel" | "item" | "itemText" | "itemIndicator" | "errorText";
type SelectSize = FieldSize;
interface SelectRecipeProps {
  readonly size?: SelectSize | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<SelectPart> | undefined;
}
declare const selectRecipe: SlotRecipe<SelectPart, SelectRecipeProps>;
export { type SelectPart, type SelectRecipeProps, type SelectSize, selectRecipe };

// ./../field-parts-65c55e24
type FieldSize = "compact" | "md";
export type { FieldSize };

// @lynstack/gom-core/sheet
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type SheetPart = "backdrop" | "positioner" | "content" | "grabber" | "grabberIndicator" | "header" | "heading" | "title" | "description" | "closeTrigger" | "icon" | "body" | "footer";
interface SheetRecipeProps {
  readonly classNames?: SlotClasses<SheetPart> | undefined;
}
declare const sheetRecipe: SlotRecipe<SheetPart, SheetRecipeProps>;
export { type SheetPart, type SheetRecipeProps, sheetRecipe };

// @lynstack/gom-core/sidebar
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type SidebarPart = "root" | "header" | "headerIcon" | "headerText" | "body" | "collapse" | "footer" | "itemGroup" | "itemGroupLabel" | "separator" | "list" | "item" | "submenu" | "triggerItem" | "icon" | "itemText" | "count" | "mark" | "itemIndicator" | "itemContent" | "itemBody" | "popoverLabel" | "popoverBody";
interface SidebarRecipeProps {
  readonly collapsed?: boolean | undefined;
  readonly sheet?: boolean | undefined;
  readonly nested?: boolean | undefined;
  readonly classNames?: SlotClasses<SidebarPart> | undefined;
}
declare const sidebarRecipe: SlotRecipe<SidebarPart, SidebarRecipeProps>;
export { type SidebarPart, type SidebarRecipeProps, sidebarRecipe };

// @lynstack/gom-core/skeleton
import { Recipe } from "@lynstack/class-recipe";
type SkeletonShape = "line" | "box" | "pill";
type SkeletonSize = "none" | "sm" | "md" | "lg";
interface LineRecipeProps {
  readonly shape?: "line" | undefined;
  readonly size?: "none" | undefined;
  readonly className?: string | undefined;
}
interface BlockRecipeProps {
  readonly shape: "box" | "pill";
  readonly size?: SkeletonSize | undefined;
  readonly className?: string | undefined;
}
type SkeletonRecipeProps = LineRecipeProps | BlockRecipeProps;
declare const skeletonRecipe: Recipe<SkeletonRecipeProps>;
export { type SkeletonRecipeProps, type SkeletonShape, type SkeletonSize, skeletonRecipe };

// @lynstack/gom-core/slider
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type SliderPart = "root" | "text" | "label" | "valueText" | "helperText" | "control" | "track" | "range" | "rail" | "thumb" | "hiddenInput";
interface SliderRecipeProps {
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<SliderPart> | undefined;
}
declare const sliderRecipe: SlotRecipe<SliderPart, SliderRecipeProps>;
export { type SliderPart, type SliderRecipeProps, sliderRecipe };

// @lynstack/gom-core/spinner
import { Recipe } from "@lynstack/class-recipe";
type SpinnerSize = "sm" | "md" | "lg";
interface SpinnerRecipeProps {
  readonly size?: SpinnerSize | undefined;
  readonly className?: string | undefined;
}
declare const spinnerRecipe: Recipe<SpinnerRecipeProps>;
export { type SpinnerRecipeProps, type SpinnerSize, spinnerRecipe };

// @lynstack/gom-core/split-button
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type SplitButtonPart = "actionTrigger" | "indicator" | "root" | "trigger";
type SplitButtonVariant = "outline" | "primary" | "secondary";
type SplitButtonSize = "compact" | "md" | "sm";
interface SplitButtonRecipeProps {
  readonly variant?: SplitButtonVariant | undefined;
  readonly size?: SplitButtonSize | undefined;
  readonly classNames?: SlotClasses<SplitButtonPart> | undefined;
}
type SplitButtonRecipe = SlotRecipe<SplitButtonPart, SplitButtonRecipeProps>;
declare const splitButtonRecipe: SplitButtonRecipe;
export { type SplitButtonPart, type SplitButtonRecipeProps, type SplitButtonSize, type SplitButtonVariant, splitButtonRecipe };

// @lynstack/gom-core/status-screen
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type StatusScreenVariant = "neutral" | "primary" | "destructive";
type StatusScreenPart = "root" | "indicator" | "title" | "description" | "action" | "body";
interface StatusScreenRecipeProps {
  readonly variant?: StatusScreenVariant | undefined;
  readonly classNames?: SlotClasses<StatusScreenPart> | undefined;
}
type StatusScreenRecipe = SlotRecipe<StatusScreenPart, StatusScreenRecipeProps>;
declare const statusScreenRecipe: StatusScreenRecipe;
export { type StatusScreenPart, type StatusScreenRecipeProps, type StatusScreenVariant, statusScreenRecipe };

// @lynstack/gom-core/switch
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type SwitchPart = "root" | "text" | "label" | "helperText" | "hiddenInput" | "control" | "thumb";
interface SwitchRecipeProps {
  readonly classNames?: SlotClasses<SwitchPart> | undefined;
}
declare const switchRecipe: SlotRecipe<SwitchPart, SwitchRecipeProps>;
export { type SwitchPart, type SwitchRecipeProps, switchRecipe };

// @lynstack/gom-core/table
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type TablePart = "root" | "table" | "caption" | "label" | "header" | "body" | "footer" | "head" | "cell";
type TableVariant = "plain" | "card";
type TableSize = "sm" | "md";
interface TableRecipeProps {
  readonly variant?: TableVariant | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly ofRow?: boolean | undefined;
  readonly numeric?: boolean | undefined;
  readonly classNames?: SlotClasses<TablePart> | undefined;
}
declare const tableRecipe: SlotRecipe<TablePart, TableRecipeProps>;
export { type TablePart, type TableRecipeProps, type TableSize, type TableVariant, tableRecipe };

// @lynstack/gom-core/tabs
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type TabsPart = "root" | "list" | "trigger" | "indicator" | "content";
type TabsOrientation = "horizontal" | "vertical";
interface TabsRecipeProps {
  readonly orientation?: TabsOrientation | undefined;
  readonly classNames?: SlotClasses<TabsPart> | undefined;
}
declare const tabsRecipe: SlotRecipe<TabsPart, TabsRecipeProps>;
export { type TabsOrientation, type TabsPart, type TabsRecipeProps, tabsRecipe };

// @lynstack/gom-core/text-field
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { FieldSize } from "../field-parts-65c55e24.js";
type TextFieldPart = "root" | "text" | "label" | "helperText" | "control" | "icon" | "prefix" | "input" | "suffix" | "actions" | "errorText";
type TextFieldSize = FieldSize;
interface TextFieldRecipeProps {
  readonly size?: TextFieldSize | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly affixed?: boolean | undefined;
  readonly classNames?: SlotClasses<TextFieldPart> | undefined;
}
declare const textFieldRecipe: SlotRecipe<TextFieldPart, TextFieldRecipeProps>;
export { type TextFieldPart, type TextFieldRecipeProps, type TextFieldSize, textFieldRecipe };

// ./../field-parts-65c55e24
type FieldSize = "compact" | "md";
export type { FieldSize };

// @lynstack/gom-core/text-match
declare function withoutMarks(text: string): string;
interface LabelPart {
  readonly at: number;
  readonly matched: boolean;
  readonly text: string;
}
declare function searched(text: string): string;
declare function wordsOf(query: string): readonly string[];
interface Place {
  readonly at: number;
  readonly starts: boolean;
}
declare function placeOf(word: string, text: string): Place;
type Answer = "absent" | "inside" | "start";
declare function answerOf(text: string, words: readonly string[]): Answer;
declare function partsOf(label: string, query: string): readonly LabelPart[];
export { type Answer, type LabelPart, type Place, answerOf, partsOf, placeOf, searched, withoutMarks, wordsOf };

// @lynstack/gom-core/textarea
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type TextareaPart = "root" | "text" | "label" | "helperText" | "textarea" | "errorText";
interface TextareaRecipeProps {
  readonly labelHidden?: boolean | undefined;
  readonly classNames?: SlotClasses<TextareaPart> | undefined;
}
declare const textareaRecipe: SlotRecipe<TextareaPart, TextareaRecipeProps>;
export { type TextareaPart, type TextareaRecipeProps, textareaRecipe };

// @lynstack/gom-core/toast
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type ToastPart = "group" | "root" | "mark" | "body" | "words" | "title" | "description" | "actionTrigger" | "closeTrigger" | "icon" | "clearTrigger";
type ToastVariant = "neutral" | "success" | "warning" | "destructive";
interface ToastRecipeProps {
  readonly variant?: ToastVariant | undefined;
  readonly classNames?: SlotClasses<ToastPart> | undefined;
}
declare const toastRecipe: SlotRecipe<ToastPart, ToastRecipeProps>;
export { type ToastPart, type ToastRecipeProps, type ToastVariant, toastRecipe };

// @lynstack/gom-core/toggle-button
import { Recipe } from "@lynstack/class-recipe";
type ToggleButtonSize = "xs" | "sm" | "compact" | "md";
interface ToggleButtonRecipeProps {
  readonly size?: ToggleButtonSize | undefined;
  readonly labelHidden?: boolean | undefined;
  readonly className?: string | undefined;
}
declare const toggleButtonRecipe: Recipe<ToggleButtonRecipeProps>;
export { type ToggleButtonRecipeProps, type ToggleButtonSize, toggleButtonRecipe };

// @lynstack/gom-core/toolbar
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type ToolbarPart = "root" | "separator";
type ToolbarOverflow = "scroll" | "wrap";
interface ToolbarRecipeProps {
  readonly overflow?: ToolbarOverflow | undefined;
  readonly classNames?: SlotClasses<ToolbarPart> | undefined;
}
declare const toolbarRecipe: SlotRecipe<ToolbarPart, ToolbarRecipeProps>;
export { type ToolbarOverflow, type ToolbarPart, type ToolbarRecipeProps, toolbarRecipe };

// @lynstack/gom-core/tooltip
import { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
type TooltipPart = "positioner" | "content" | "arrow" | "arrowTip";
interface TooltipRecipeProps {
  readonly classNames?: SlotClasses<TooltipPart> | undefined;
}
declare const tooltipRecipe: SlotRecipe<TooltipPart, TooltipRecipeProps>;
export { type TooltipPart, type TooltipRecipeProps, tooltipRecipe };
