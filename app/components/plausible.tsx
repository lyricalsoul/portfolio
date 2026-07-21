import Script from "next/script";

export function Plausible() {
  return (
    <Script
      defer
      src="https://analytics.lyricalsoul.io/script.js"
      data-website-id="a0dee1d4-bbc6-4fb9-8ca5-d5164da516fd"
    />
  );
}
