"use client";
import React from "react";

const trustItems = [
  {
    icon: "icon-check-3",
    title: "PTA Approved Devices",
    desc: "All phones & tablets are officially PTA approved — no hidden import taxes",
  },
  {
    icon: "icon-shield",
    title: "100% Genuine Products",
    desc: "Every product is brand-new, sealed, and sourced from authorized distributors",
  },
  {
    icon: "icon-delivery",
    title: "Pakistan-wide Delivery",
    desc: "Fast delivery to all cities — Karachi, Lahore, Islamabad & beyond",
  },
  {
    icon: "icon-payment",
    title: "Secure Payments",
    desc: "Pay via COD, JazzCash, Easypaisa, Bank Transfer or Debit/Credit Card",
  },
  {
    icon: "icon-reliable",
    title: "Warranty Support",
    desc: "Official brand warranty on all devices — hassle-free claims & support",
  },
];

export default function TrustSection() {
  return (
    <section className="tf-sp-2 pt-0">
      <div className="container">
        {/* Section heading */}
        <div className="flat-title wow fadeInUp" data-wow-delay="0s">
          <h5 className="fw-semibold">Why Shop at Tech-501?</h5>
          <p className="body-text-3 text-main-2">
            Pakistan&apos;s trusted electronics store
          </p>
        </div>

        {/* Trust grid */}
        <div
          className="wow fadeInUp"
          data-wow-delay="0.1s"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: 20,
          }}
        >
          {trustItems.map((item, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                border: "1px solid #f0f0f0",
                borderRadius: 12,
                padding: "28px 20px",
                textAlign: "center",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                transition: "box-shadow 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "rgba(192,57,43,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <i className={`${item.icon}`} style={{ fontSize: 24, color: "#c0392b" }} />
              </div>
              <p className="body-text fw-semibold" style={{ marginBottom: 6 }}>
                {item.title}
              </p>
              <p className="body-text-3 text-main-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
