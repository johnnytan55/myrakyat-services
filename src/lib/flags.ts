export type BugFlag =
  | "LABEL_AMBIGUITY"
  | "DATE_FORMAT"
  | "LOWCONTRAST_OTP"
  | "OTP_NO_CONTEXT"
  | "JARGON"
  | "UNTRANSLATED"
  | "TINY_TAPTARGET"
  | "OFFSCREEN_CTA";

export function getBugFlag(flag: BugFlag): boolean {
  return process.env[`NEXT_PUBLIC_BUG_${flag}`] === "on";
}

export function getAllFlags(): Record<BugFlag, boolean> {
  const flags: BugFlag[] = [
    "LABEL_AMBIGUITY",
    "DATE_FORMAT",
    "LOWCONTRAST_OTP",
    "OTP_NO_CONTEXT",
    "JARGON",
    "UNTRANSLATED",
    "TINY_TAPTARGET",
    "OFFSCREEN_CTA",
  ];
  return Object.fromEntries(
    flags.map((f) => [f, getBugFlag(f)])
  ) as Record<BugFlag, boolean>;
}
