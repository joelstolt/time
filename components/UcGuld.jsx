import UcSigill from "@/components/UcSigill";

export default function UcGuld() {
  return (
    <section style={{ background: "var(--color-bg)" }}>
      <div
        className="container"
        style={{
          padding: "32px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "clamp(20px, 4vw, 40px)",
          flexWrap: "wrap",
          textAlign: "left",
        }}
      >
        <UcSigill product="psa" fontcolor="b" height={130} />
        <div style={{ maxWidth: 520 }}>
          <p style={{ fontSize: "clamp(17px, 2vw, 20px)", fontWeight: 700, color: "var(--color-heading)", lineHeight: 1.4, margin: 0 }}>
            Timeout Service AB har tilldelats UC Guld 2026, högsta kreditvärdighet enligt UC.
          </p>
          <p style={{ fontSize: 15, color: "var(--color-body)", lineHeight: 1.6, marginTop: 8, marginBottom: 0 }}>
            Ett ekonomiskt stabilt och seriöst företag att anlita, för både hem och företag.
          </p>
        </div>
      </div>
    </section>
  );
}
