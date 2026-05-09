"use client";
import React from "react";

export default function WhatsAppCTA() {
  return (
    <>
      {/* ── Section CTA ── */}
      <section className="tf-sp-2 pt-0">
        <div className="container">
          <div
            className="wow fadeInUp"
            data-wow-delay="0s"
            style={{
              background: "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)",
              borderRadius: 16,
              padding: "48px 48px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 32,
            }}
          >
            {/* Left */}
            <div style={{ flex: 1, minWidth: 220 }}>
              <span style={{
                display: "inline-block",
                background: "rgba(37,211,102,0.15)",
                color: "#25d366",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                padding: "4px 12px",
                borderRadius: 20,
                marginBottom: 14,
              }}>
                <i className="icon-whatapp" style={{ marginRight: 5 }} />
                Live Support
              </span>
              <h3 style={{
                color: "#fff",
                fontWeight: 700,
                lineHeight: 1.3,
                marginBottom: 12,
                fontSize: "clamp(20px, 2.5vw, 28px)",
              }}>
                Need help choosing
                <br />the right device?
              </h3>
              <p style={{ color: "#94a3b8", fontSize: 14, maxWidth: 400, lineHeight: 1.6 }}>
                Chat with our product experts on WhatsApp — get instant advice on specs,
                pricing, PTA approval status, and availability.
              </p>
            </div>

            {/* Right: buttons stacked */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 220 }}>
              <a
                href="https://wa.me/923012300388?text=Hi%20Tech-501!%20I%20need%20help%20choosing%20a%20device."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  background: "#25d366",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 15,
                  padding: "14px 28px",
                  borderRadius: 8,
                  textDecoration: "none",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#1ebe5d")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#25d366")}
              >
                <i className="icon-whatapp" style={{ fontSize: 18 }} />
                Chat on WhatsApp
              </a>
              <a
                href="tel:03012300388"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  background: "transparent",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 15,
                  padding: "14px 28px",
                  borderRadius: 8,
                  textDecoration: "none",
                  border: "1.5px solid rgba(255,255,255,0.2)",
                  transition: "border-color 0.2s, background 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <i className="icon-phone" style={{ fontSize: 16 }} />
                0301-2300388
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Floating WhatsApp button ── */}
      <a
        href="https://wa.me/923012300388?text=Hi%20Tech-501!%20I%20need%20help%20choosing%20a%20device."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        style={{
          position: "fixed",
          bottom: 28,
          right: 28,
          zIndex: 9999,
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "#25d366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 20px rgba(37,211,102,0.45)",
          transition: "transform 0.2s, box-shadow 0.2s",
          textDecoration: "none",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.12)";
          e.currentTarget.style.boxShadow = "0 6px 28px rgba(37,211,102,0.65)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 20px rgba(37,211,102,0.45)";
        }}
      >
        <i className="icon-whatapp" style={{ fontSize: 26, color: "#fff" }} />
      </a>
    </>
  );
}
