import Script from "next/script";

export function Plausible() {
  return (
    <Script
      defer
      src="https://analytics.lyricalsoul.io/script.js"
      data-website-id="e45bc875-3290-4f15-9e47-cd08959324cd"
    />
  );
}
