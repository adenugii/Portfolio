import { ImageResponse } from "next/og";

export const alt = "Ade Nugroho — Front-End Engineer · INCURSION Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          padding: "56px 64px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Crisp Architectural Outer Frame */}
        <div
          style={{
            position: "absolute",
            inset: "20px",
            border: "2px solid rgba(246,246,246,0.22)",
            display: "flex",
          }}
        />

        {/* Decorative Twin-Orb Collision Geometry on Right */}
        <div
          style={{
            position: "absolute",
            right: "72px",
            top: "145px",
            width: "340px",
            height: "340px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Left Hollow Ring */}
          <div
            style={{
              position: "absolute",
              left: "12px",
              width: "210px",
              height: "210px",
              borderRadius: "9999px",
              border: "6px solid rgba(246,246,246,0.88)",
              display: "flex",
            }}
          />
          {/* Dark Eclipse Cutout */}
          <div
            style={{
              position: "absolute",
              right: "8px",
              width: "226px",
              height: "226px",
              borderRadius: "9999px",
              backgroundColor: "#090909",
              display: "flex",
            }}
          />
          {/* Right Solid Orb */}
          <div
            style={{
              position: "absolute",
              right: "16px",
              width: "210px",
              height: "210px",
              borderRadius: "9999px",
              backgroundColor: "#F6F6F6",
              display: "flex",
            }}
          />
        </div>

        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "18px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "rgba(246,246,246,0.7)",
            }}
          >
            <span>INCURSION PORTFOLIO</span>
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: "#F6F6F6",
              color: "#090909",
              padding: "8px 18px",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            ADENUGROHO.VERCEL.APP
          </div>
        </div>

        {/* Center Monumental Typography */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "700px",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontSize: "88px",
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>ADE</span>
            <span>NUGROHO</span>
          </div>

          <div
            style={{
              marginTop: "28px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                backgroundColor: "#F6F6F6",
                color: "#090909",
                padding: "10px 22px",
                fontSize: "20px",
                fontWeight: 800,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                display: "flex",
              }}
            >
              FRONT-END ENGINEER
            </div>
          </div>

          <div
            style={{
              marginTop: "22px",
              fontSize: "22px",
              lineHeight: 1.45,
              color: "rgba(246,246,246,0.75)",
              display: "flex",
            }}
          >
            Interactive WebGL Motion, GSAP Choreography &amp; Enterprise Server-Driven UI.
          </div>
        </div>

        {/* Bottom Architectural Hairline */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(246,246,246,0.22)",
            paddingTop: "20px",
            fontSize: "16px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "rgba(246,246,246,0.68)",
            zIndex: 2,
          }}
        >
          <span>EX-SUITMEDIA INTERN · UNIVERSITAS BRAWIJAYA 3.87</span>
          <span>3× NATIONAL AWARDEE</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
