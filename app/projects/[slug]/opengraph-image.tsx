import { ImageResponse } from "next/og";
import { PROJECTS } from "@/lib/content";

export const alt = "Case Study Dossier — Ade Nugroho";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  const title = project?.title ?? "Case Study";
  const id = project?.id ?? "01";
  const total = String(PROJECTS.length).padStart(2, "0");
  const context = project?.clientOrContext ?? "Ade Nugroho";
  const category = project?.category ?? "Front-End Engineering";
  const summary =
    project?.summary ??
    "Engineering case study by Ade Nugroho — Front-End Engineer.";
  const award = project?.award;
  const metrics = project?.metrics.slice(0, 3) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090909",
          color: "#F6F6F6",
          padding: "54px 64px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Architectural Frame */}
        <div
          style={{
            position: "absolute",
            inset: "20px",
            border: "2px solid rgba(246,246,246,0.24)",
            display: "flex",
          }}
        />

        {/* Top Dossier Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(246,246,246,0.22)",
            paddingBottom: "20px",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "18px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(246,246,246,0.7)",
            }}
          >
            <span>
              DOSSIER {id} / {total}
            </span>
            <span>·</span>
            <span>{category}</span>
          </div>

          {award ? (
            <div
              style={{
                display: "flex",
                backgroundColor: "#F6F6F6",
                color: "#090909",
                padding: "8px 18px",
                fontSize: "15px",
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {award}
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                border: "1px solid rgba(246,246,246,0.35)",
                padding: "8px 18px",
                fontSize: "15px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(246,246,246,0.8)",
              }}
            >
              {context}
            </div>
          )}
        </div>

        {/* Center Title & Summary */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontSize: title.length > 20 ? "64px" : "78px",
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            {title}
          </div>

          <div
            style={{
              marginTop: "22px",
              fontSize: "22px",
              lineHeight: 1.45,
              color: "rgba(246,246,246,0.76)",
              maxWidth: "960px",
              display: "flex",
            }}
          >
            {summary}
          </div>
        </div>

        {/* Bottom Metrics + Identity Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(246,246,246,0.22)",
            paddingTop: "22px",
            zIndex: 2,
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            {metrics.map((m) => (
              <div
                key={m.label}
                style={{ display: "flex", flexDirection: "column" }}
              >
                <span
                  style={{
                    fontSize: "26px",
                    fontWeight: 800,
                    color: "#F6F6F6",
                  }}
                >
                  {m.value}
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "rgba(246,246,246,0.55)",
                    marginTop: "4px",
                  }}
                >
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(246,246,246,0.85)",
            }}
          >
            <span>ADE NUGROHO</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
