import React from "react";
import Link from "next/link";
import Image from "next/image";
import CountdownTimer from "@/components/common/Countdown";

export default function Hero() {
  return (
    <section
      className="has-bg-img"
      style={{ backgroundImage: "url(/images/hero-bg-banner.jpg)" }}
    >
      <div className="container">
        <div className="banner-countdown hover-img flex-xl-nowrap">
          <a href="#" className="img-style image overflow-visible">
            <Image
              src="/images/hero-img-02.png"
              alt="Latest Flagship Smartphones"
              className="lazyload"
              width={0}
              height={0}
              style={{ width: "550px", height: "auto" }}
            />
          </a>
          <div className="content">
            <div className="box-title text-center">
              <p
                className="fw-3 letter-sp-s1 price-text text-uppercase"
                style={{ color: "#C41230" }}
              >
                New Arrival
              </p>
              <h1 className="lh-xl-71 fw-bold" style={{ color: "#1a1a2e" }}>
                Latest Flagship Phones
              </h1>
              <p className="h4 lh-xl-22" style={{ color: "#444" }}>
                PTA Approved · Genuine Warranty
              </p>
            </div>
            <div className="">
              <div className="countdown-box-2">
                <div
                  className="js-countdown"
                  data-timer={102738}
                  data-labels="Days,Hours,Mins,Secs"
                >
                  <CountdownTimer style={2} />
                </div>
              </div>
            </div>
            <div className="bottom text-center">
              <p className="box-price">
                <span className="price-text fw-3" style={{ color: "#C41230" }}>
                  Starting at
                </span>{" "}
                <br />
                <span
                  className="price h1 fw-semibold"
                  style={{ color: "#1a1a2e" }}
                >
                  PKR 45,999
                </span>
              </p>
              <div className="box-btn">
                <Link
                  href="#"
                  className="tf-btn d-inline-flex hover-link-icon btn-large-4"
                  style={{ background: "#C41230" }}
                >
                  <i className="icon-circle-chevron-right link-icon text-white" />
                  <span className="price-text lh-xl-24 fw-semibold text-white">
                    Shop Now
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
