import { ImageResponse } from "next/og";

// Metadata exported so Next.js adds the right <meta> tags automatically.
export const alt =
  "khriztianmoreno — AI Fullstack Engineer · GDE · AWS Community Builder";

export const size = { width: 1200, height: 630 };

export const contentType = "image/png";

const TAGS = ["#MVP Microsoft", "#GDE Google", "#AWS Builder", "#MedellinJS"];

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0c0f16",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          fontFamily: "ui-monospace, monospace",
          overflow: "hidden",
        }}
      >
        {/* ── Title bar ───────────────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "20px 32px",
            background: "#11151e",
            borderBottom: "1px solid #232a38",
          }}
        >
          {/* Traffic lights */}
          <div style={{ display: "flex", gap: "8px" }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "#fb7185",
              }}
            />
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "#fbbf24",
              }}
            />
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "#a3e635",
              }}
            />
          </div>
          {/* Tab label */}
          <div
            style={{
              margin: "0 auto",
              color: "#5b6470",
              fontSize: 16,
              letterSpacing: "0.05em",
            }}
          >
            khriztianmoreno.dev — zsh
          </div>
        </div>

        {/* ── Terminal body ────────────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            padding: "52px 64px 44px",
            gap: "0",
          }}
        >
          {/* whoami prompt */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "28px",
            }}
          >
            <span style={{ color: "#a3e635", fontSize: 26 }}>❯</span>
            <span style={{ color: "#7dd3fc", fontSize: 26 }}>whoami</span>
          </div>

          {/* Name */}
          <div
            style={{
              display: "flex",
              marginLeft: "38px",
              marginBottom: "12px",
            }}
          >
            <span
              style={{
                color: "#e2e8f0",
                fontSize: 72,
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Cristian Moreno
            </span>
          </div>

          {/* Job title */}
          <div
            style={{
              display: "flex",
              marginLeft: "38px",
              marginBottom: "36px",
            }}
          >
            <span
              style={{
                color: "#7dd3fc",
                fontSize: 30,
                letterSpacing: "0.01em",
              }}
            >
              AI Fullstack Engineer
            </span>
          </div>

          {/* Award chips */}
          <div
            style={{
              display: "flex",
              gap: "14px",
              marginLeft: "38px",
              flexWrap: "wrap",
            }}
          >
            {TAGS.map((tag) => (
              <div
                key={tag}
                style={{
                  background: "#161b27",
                  border: "1px solid #283041",
                  borderRadius: 8,
                  padding: "9px 18px",
                  color: "#a3e635",
                  fontSize: 20,
                  letterSpacing: "0.02em",
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          {/* Bottom URL prompt */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginTop: "auto",
            }}
          >
            <span style={{ color: "#a3e635", fontSize: 22 }}>❯</span>
            <span style={{ color: "#5b6470", fontSize: 22 }}>
              khriztianmoreno.dev
            </span>
            <div
              style={{
                width: 12,
                height: 22,
                background: "#7dd3fc",
                marginLeft: 2,
                opacity: 0.9,
              }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
