/**
 * Whether the page at `pathname` is the one at `address`, or stands under
 * it, as `/teal/cases/button` stands under `/teal/cases`.
 */
function isAt(address: string, pathname: string | null): boolean {
  return pathname === address || (pathname ?? "").startsWith(`${address}/`);
}

export { isAt };
