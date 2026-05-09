"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home",    href: "/" },
  { label: "Shop",    href: "#" },
  { label: "About",   href: "#" },
  { label: "Contact", href: "#" },
  { label: "FAQs",    href: "#" },
];

const categories = [
  {
    label: "Mobile Phones",
    href: "/shop-default",
    sub: ["Android Phones", "iPhones", "Budget Phones", "Flagship Phones"],
  },
  {
    label: "Tablets",
    href: "/shop-default",
    sub: ["Android Tablets", "iPads", "Budget Tablets", "Premium Tablets"],
  },
  {
    label: "Smartwatches",
    href: "/shop-default",
    sub: ["Fitness Watches", "Premium Smartwatches", "Android Compatible", "Apple Compatible"],
  },
  {
    label: "Accessories",
    href: "/shop-default",
    sub: ["Earbuds & Headphones", "Chargers & Power Banks", "Cases & Covers", "Cables & Adapters", "Bluetooth Speakers"],
  },
];

export default function MobileMenu() {
  const pathname = usePathname();

  return (
    <div className="offcanvas offcanvas-start canvas-mb" id="mobileMenu">
      <span className="icon-close btn-close-mb link" data-bs-dismiss="offcanvas" />

      {/* Logo */}
      <div className="logo-site">
        <Link href="/">
          <Image
            alt="Tech-501"
            src="/images/logo/tech-501-logo.png"
            width={80}
            height={80}
            style={{ height: 40, width: "auto" }}
          />
        </Link>
      </div>

      <div className="mb-canvas-content">
        <div className="mb-body">
          <div className="flat-animate-tab">

            {/* Tab nav */}
            <div className="flat-title-tab-nav-mobile">
              <ul className="menu-tab-line" role="tablist">
                <li className="nav-tab-item" role="presentation">
                  <a href="#mb-main-menu" className="tab-link link fw-semibold active" data-bs-toggle="tab">
                    Menu
                  </a>
                </li>
                <li className="br-line type-vertical bg-line h23" />
                <li className="nav-tab-item" role="presentation">
                  <a href="#mb-categories" className="tab-link link fw-semibold" data-bs-toggle="tab">
                    Categories
                  </a>
                </li>
              </ul>
            </div>

            <div className="tab-content">

              {/* ── Menu tab ── */}
              <div className="tab-pane active show" id="mb-main-menu" role="tabpanel">
                <div className="mb-content-top">

                  {/* Search */}
                  <form action="#" className="form-search">
                    <fieldset>
                      <input
                        type="text"
                        placeholder="Search phones, tablets, accessories..."
                        name="text"
                        tabIndex={2}
                        defaultValue=""
                        aria-required="true"
                        required=""
                      />
                    </fieldset>
                    <button type="submit" className="button-submit">
                      <i className="icon-search" />
                    </button>
                  </form>

                  {/* Nav links — flat, no dropdowns to match desktop simplicity */}
                  <ul className="nav-ul-mb" id="wrapper-menu-navigation">
                    {navLinks.map(({ label, href }) => (
                      <li key={href} className={`nav-mb-item${pathname === href ? " active" : ""}`}>
                        <Link href={href} className="mb-menu-link" data-bs-dismiss="offcanvas">
                          <span>{label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact info */}
                <div className="mb-other-content">
                  <ul className="mb-info">
                    <li>
                      <p>
                        Location:{" "}
                        <span className="fw-medium">Karachi, Pakistan</span>
                      </p>
                    </li>
                    <li>
                      <p>
                        Phone:{" "}
                        <a href="tel:03012300388">
                          <span className="fw-medium">0301-2300388</span>
                        </a>
                      </p>
                    </li>
                    <li>
                      <p>
                        WhatsApp:{" "}
                        <a href="https://wa.me/923012300388" target="_blank" rel="noopener noreferrer">
                          <span className="fw-medium">0301-2300388</span>
                        </a>
                      </p>
                    </li>
                    <li>
                      <p>
                        Email:{" "}
                        <a href="mailto:support@tech-501.pk">
                          <span className="fw-medium">support@tech-501.pk</span>
                        </a>
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* ── Categories tab ── */}
              <div className="tab-pane" id="mb-categories" role="tabpanel">
                <div className="mb-content-top">
                  <ul className="nav-ul-mb">
                    {categories.map((cat, i) => (
                      <li key={i} className="nav-mb-item">
                        <a
                          href={`#mb-cat-${i}`}
                          className="collapsed mb-menu-link"
                          data-bs-toggle="collapse"
                          aria-expanded="false"
                          aria-controls={`mb-cat-${i}`}
                        >
                          <span>{cat.label}</span>
                          <span className="btn-open-sub" />
                        </a>
                        <div id={`mb-cat-${i}`} className="collapse">
                          <ul className="sub-nav-menu">
                            {cat.sub.map((sub, j) => (
                              <li key={j}>
                                <Link href="#" className="sub-nav-link" data-bs-dismiss="offcanvas">
                                  {sub}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom: Pakistan delivery badge */}
        <div className="mb-bottom">
          <div className="d-flex align-items-center gap-2" style={{ fontSize: "13px", color: "#555" }}>
            <i className="icon-delivery" style={{ color: "#c0392b" }} />
            <span>Pakistan-wide Delivery · Cash on Delivery Available</span>
          </div>
        </div>
      </div>
    </div>
  );
}
