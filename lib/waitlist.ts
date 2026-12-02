export const GRASS_OPTIONS = [
  { value: "", label: "Not sure" },
  { value: "st-augustine", label: "St. Augustine" },
  { value: "bahia", label: "Bahia" },
  { value: "zoysia", label: "Zoysia" },
  { value: "bermuda", label: "Bermuda" },
  { value: "centipede", label: "Centipede" },
  { value: "tall-fescue", label: "Tall fescue" },
  { value: "kentucky-bluegrass", label: "Kentucky bluegrass" },
  { value: "other", label: "Something else" },
] as const;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const ZIP_RE = /^\d{5}$/;

/** Florida ZIP codes run from 32004 to 34997. */
export function isFloridaZip(zip: string): boolean {
  const n = Number(zip);
  return ZIP_RE.test(zip) && n >= 32004 && n <= 34997;
}

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xoedgodj";
