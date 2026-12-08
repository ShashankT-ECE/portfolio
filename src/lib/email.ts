// Email links open a new Gmail message addressed to me, in a new tab.
// Returns "" when no address is set, so the link or button hides itself.
export function emailHref(address: string): string {
  return address ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}` : '';
}
