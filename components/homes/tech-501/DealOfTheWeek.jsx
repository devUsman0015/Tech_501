"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import CountdownTimer from "@/components/common/Countdown";

export default function DealOfTheWeek() {
  return (
    <section className="tf-sp-2">
      <div className="container">
        {/* Section heading */}
        <div className="flat-title wow fadeInUp" data-wow-delay="0s">
          <h5 className="fw-semibold">
            <i className="icon-fire" style={{ color: "#c0392b", marginRight: 8 }} />
            Deal of the Week
          </h5>
          <p className="body-text-3 text-main-2">Limited time offer — grab it before it&apos;s gone</p>
        </div>

        {/* Deal card */}
        <div
          className="wow fadeInUp"
          data-wow-delay="0.1s"
          style={{
            background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 55%, #0f3460 100%)",
            borderRadius: 16,
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
            minHeight: 340,
          }}
        >
          {/* Left: product image */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px 24px",
              position: "relative",
            }}
          >
            {/* Glow effect behind image */}
            <div style={{
              position: "absolute",
              width: 260,
              height: 260,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(99,179,237,0.15) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />
            <Image
              src="/images/item/phone.png"
              alt="Samsung Galaxy S24 — Deal of the Week"
              width={280}
              height={320}
              style={{ width: "auto", height: "clamp(220px, 28vw, 300px)", objectFit: "contain", position: "relative", zIndex: 1 }}
              className="lazyload"
            />
          </div>

          {/* Right: content */}
          <div style={{ padding: "40px 40px 40px 16px" }}>
            {/* Flash Sale badge */}
            <span style={{
              display: "inline-block",
              background: "#c0392b",
              color: "#fff",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: 4,
              marginBottom: 16,
            }}>
              Flash Sale
            </span>

            <p style={{ color: "#a0aec0", fontSize: 13, marginBottom: 4 }}>Samsung</p>
            <h3 style={{
              color: "#fff",
              fontWeight: 700,
              lineHeight: 1.25,
              marginBottom: 6,
              fontSize: "clamp(18px, 2.5vw, 26px)",
            }}>
              Samsung Galaxy S24
            </h3>
            <p style={{ color: "#63b3ed", fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
              256GB · PTA Approved · 1-Year Warranty
            </p>
            <p style={{ color: "#718096", fontSize: 13, marginBottom: 20 }}>
              6.2&quot; AMOLED · Snapdragon 8 Gen 3 · 50MP Camera
            </p>

            {/* Price row */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
              <span style={{ fontSize: "clamp(20px, 2.5vw, 28px)", fontWeight: 700, color: "#fff" }}>
                PKR 189,999
              </span>
              <span style={{ fontSize: 14, color: "#718096", textDecoration: "line-through" }}>
                PKR 219,999
              </span>
              <span style={{
                background: "#c0392b",
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: 4,
              }}>
                14% OFF
              </span>
            </div>

            {/* Countdown */}
            <div style={{ marginBottom: 28 }}>
              <p style={{ color: "#a0aec0", fontSize: 11, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>
                Offer ends in:
              </p>
              <div className="countdown-box-2">
                <div className="js-countdown" data-timer={86400} data-labels="Days,Hours,Mins,Secs">
                  <CountdownTimer style={2} />
                </div>
              </div>
            </div>

            {/* CTA button — full width, contained */}
            <Link
              href="/shop-default"
              className="tf-btn btn-large hover-shine"
              style={{
                background: "#c0392b",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                width: "100%",
                maxWidth: 280,
                borderRadius: 8,
              }}
            >
              <i className="icon-cart" />
              <span className="fw-semibold">Order Now — COD Available</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
