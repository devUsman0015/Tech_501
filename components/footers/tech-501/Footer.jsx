"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";

export default function Footer({ fullWidth = false }) {
  const [success, setSuccess] = useState(true);
  const [showMessage, setShowMessage] = useState(false);

  const handleShowMessage = () => {
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2000);
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    try {
      const response = await axios.post(
        "https://express-brevomail.vercel.app/api/contacts",
        { email },
      );
      if ([200, 201].includes(response.status)) {
        e.target.reset();
        setSuccess(true);
        handleShowMessage();
      } else {
        setSuccess(false);
        handleShowMessage();
      }
    } catch (error) {
      console.error("Error:", error.response?.data || "An error occurred");
      setSuccess(false);
      handleShowMessage();
      e.target.reset();
    }
  };

  useEffect(() => {
    const headings = document.querySelectorAll(".footer-heading-mobile");
    const toggleOpen = (event) => {
      const parent = event.target.closest(".footer-col-block");
      const content = parent.querySelector(".tf-collapse-content");
      if (parent.classList.contains("open")) {
        parent.classList.remove("open");
        content.style.height = "0px";
      } else {
        parent.classList.add("open");
        content.style.height = content.scrollHeight + 10 + "px";
      }
    };
    headings.forEach((h) => h.addEventListener("click", toggleOpen));
    return () =>
      headings.forEach((h) => h.removeEventListener("click", toggleOpen));
  }, []);

  return (
    <footer className="tf-footer">
      {/* ── Top body: logo + links ── */}
      <div className="ft-body-wrap">
        <div className="ft-body-inner">
          <div className={`container${fullWidth ? "-full" : ""}`}>
            <div className="ft-inner flex-wrap flex-xl-nowrap">
              {/* Logo + payment methods */}
              <div className="ft-logo">
                <Link href="/" className="logo-site">
                  <Image
                    alt="Tech-501"
                    src="/images/logo/tech-501-logo.png"
                    width={90}
                    height={110}
                    style={{ width: "auto", height: 80 }}
                  />
                </Link>
                <div className="method-payment">
                  <p>We accept:</p>
                  <ul className="method-list">
                    <li>
                      <Image
                        alt="Cash on Delivery"
                        src="/images/payment/visa.svg"
                        width={50}
                        height={50}
                      />
                    </li>
                    <li>
                      <Image
                        alt="JazzCash"
                        src="/images/payment/paypal.svg"
                        width={50}
                        height={50}
                      />
                    </li>
                    <li>
                      <Image
                        alt="Easypaisa"
                        src="/images/payment/discover.svg"
                        width={50}
                        height={50}
                      />
                    </li>
                    <li>
                      <Image
                        alt="Bank Transfer"
                        src="/images/payment/master.svg"
                        width={50}
                        height={50}
                      />
                    </li>
                  </ul>
                </div>
              </div>

              {/* Footer link columns */}
              <ul className="ft-link-wrap w-100 tf-grid-layout md-col-2 lg-col-4">
                {/* Get Help */}
                <li className="footer-col-block">
                  <h6 className="ft-heading footer-heading-mobile fw-semibold">
                    Get Help
                  </h6>
                  <div className="tf-collapse-content">
                    <ul className="ft-menu-list">
                      <li>
                        <Link href="#" className="link">
                          Delivery Information
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Sale Terms &amp; Conditions
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Returns &amp; Refunds
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Privacy Policy
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Shopping FAQs
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>

                {/* Popular Categories */}
                <li className="footer-col-block">
                  <h6 className="ft-heading footer-heading-mobile fw-semibold">
                    Popular Categories
                  </h6>
                  <div className="tf-collapse-content">
                    <ul className="ft-menu-list">
                      <li>
                        <Link href="#" className="link">
                          Mobile Phones
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Tablets &amp; iPads
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Smartwatches
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Earbuds &amp; Headphones
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Chargers &amp; Power Banks
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Cases &amp; Accessories
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          PTA Approved Devices
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>

                {/* Customer Care */}
                <li className="footer-col-block">
                  <h6 className="ft-heading footer-heading-mobile fw-semibold">
                    Customer Care
                  </h6>
                  <div className="tf-collapse-content">
                    <ul className="ft-menu-list">
                      <li>
                        <Link href="#" className="link">
                          My Account
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Track Your Order
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Customer Service
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Returns &amp; Exchange
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          FAQs
                        </Link>
                      </li>
                      <li>
                        <Link href="#" className="link">
                          Product Support
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>

                {/* Contact */}
                <li className="footer-col-block type-sp-2">
                  <h6 className="ft-heading footer-heading-mobile fw-semibold">
                    Contact Us
                  </h6>
                  <div className="tf-collapse-content">
                    <ul className="ft-menu-list ft-contact-list">
                      <li>
                        <span className="icon">
                          <i className="icon-location" />
                        </span>
                        <a href="#" className="link">
                          Karachi, Pakistan — Pakistan-wide Delivery
                        </a>
                      </li>
                      <li>
                        <span className="icon">
                          <i className="icon-phone" />
                        </span>
                        <a href="tel:0301 2300388">
                          <span className="text-primary">0301 2300388</span>
                        </a>
                      </li>
                      <li>
                        <span className="icon">
                          <i className="icon-whatapp" />
                        </span>
                        <a
                          href="https://wa.me/0301 2300388"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="text-primary">WhatsApp Us</span>
                        </a>
                      </li>
                      <li>
                        <span className="icon">
                          <i className="icon-direction" />
                        </span>
                        <a href="mailto:support@tech-501.pk">
                          <span className="text-primary">
                            support@tech-501.pk
                          </span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ── Newsletter bar ── */}
        <div
          className="ft-body-center"
          style={{ background: "#C41230" }}
        >
          <div className={`container${fullWidth ? "-full" : ""}`}>
            <div className="ft-center justify-content-xxl-between">
              <p className="notice justify-content-xxl-between">
                <span className="main-title fw-semibold" style={{ color: "#fff" }}>
                  <i className="icon-direction" style={{ fontSize: 20, marginRight: 8, opacity: 0.9 }} />
                  Get 10% Off Your First Order
                </span>
                <span className="body-text-3" style={{ color: "#fff" }}>
                  Subscribe for new arrivals, flash deals &amp; exclusive offers
                </span>
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendEmail(e);
                }}
                className="form-newsletter"
              >
                <div
                  className={`tfSubscribeMsg footer-sub-element ${showMessage ? "active" : ""}`}
                >
                  {success ? (
                    <p style={{ color: "#d4f5e2" }}>You have successfully subscribed.</p>
                  ) : (
                    <p style={{ color: "#ffe0de" }}>Something went wrong. Try again.</p>
                  )}
                </div>
                <div className="subscribe-content">
                  <fieldset className="email">
                    <input
                      type="email"
                      name="email"
                      className="subscribe-email type-fs-2"
                      placeholder="Enter your email address"
                      tabIndex={0}
                      aria-required="true"
                      required=""
                      style={{ background: "rgba(255,255,255,0.95)", border: "none" }}
                    />
                  </fieldset>
                  <div className="button-submit">
                    <button
                      className="subscribe-button tf-btn btn-large"
                      type="submit"
                      style={{
                        background: "#fff",
                        color: "#C41230",
                        border: "none",
                        transition: "background 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f0f0")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
                    >
                      <span className="body-md-2 fw-semibold" style={{ color: "#C41230" }}>Subscribe</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="ft-body-bottom">
          <div className={`container${fullWidth ? "-full" : ""}`}>
            <div className="ft-bottom">
              <ul className="social-list">
                <li>
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <i className="icon-facebook" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <i className="icon-instagram" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                  >
                    <i className="icon-x" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                  >
                    <i className="icon-whatapp" />
                  </a>
                </li>
              </ul>
              <ul className="ft-menu-list-2 body-text-3">
                <li>
                  <Link
                    href="#"
                    className="title-sidebar link fw-bold"
                  >
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="title-sidebar link fw-bold"
                  >
                    Best Sellers
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="title-sidebar link fw-bold"
                  >
                    PTA Approved
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="title-sidebar link fw-bold"
                  >
                    Flash Deals
                  </Link>
                </li>
                <li>
                  <Link href="#" className="title-sidebar link fw-bold">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="title-sidebar link fw-bold"
                  >
                    <i className="icon-fire" /> Up to 50% OFF
                  </Link>
                </li>
              </ul>
              <p className="nocopy caption text-center">
                <span className="fw-medium">Tech-501.</span> © 2025. All rights
                reserved — Pakistan&apos;s trusted electronics store.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
