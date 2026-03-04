export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatIndianNumber(num: number): string {
  if (num >= 10000000) {
    return (num / 10000000).toFixed(1).replace(/\.0$/, "") + " Cr";
  }
  if (num >= 100000) {
    return (num / 100000).toFixed(1).replace(/\.0$/, "") + " Lakh";
  }
  return num.toLocaleString("en-IN");
}
