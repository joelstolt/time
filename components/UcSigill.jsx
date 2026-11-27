/* eslint-disable @next/next/no-img-element */
// UC Sigill: officiell kodsträng ur UC:s instruktion "Sigill för hemsida" (beställt 2026-11-26).
// Bilden hämtas live från uc.se, så rätt nivå och datum visas automatiskt. Ändra inte länk,
// title eller bildkälla: UC:s villkor tillåter bara deras egen kod.

const ORG = "5590100722";
const TITLE = "Sigillet är utfärdat av UC AB. Klicka på bilden för information om UC:s Riskklasser.";

export default function UcSigill({ product = "psa", fontcolor = "b", height = 120 }) {
  return (
    <a
      href={`https://www.uc.se/risksigill2?showorg=${ORG}&language=swe`}
      title={TITLE}
      target="_blank"
      rel="noopener"
      style={{ display: "inline-block", lineHeight: 0 }}
    >
      <img
        src={`https://www.uc.se/ucsigill2/sigill?org=${ORG}&language=swe&product=${product}&fontcolor=${fontcolor}&type=svg`}
        alt="UC Sigill: högsta kreditvärdighet för Timeout Service AB"
        height={height}
        loading="lazy"
        style={{ border: 0, height, width: "auto" }}
      />
    </a>
  );
}
