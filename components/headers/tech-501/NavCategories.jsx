"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function NavCategories({ styleClass = "" }) {
  const [activeDropdown, setActiveDropdown] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={navRef} className={`nav-category-wrap ${styleClass}`}>
      <div
        onClick={() => setActiveDropdown((pre) => !pre)}
        className={`nav-title btn-active hover-gray ${
          activeDropdown ? "active" : ""
        }`}
      >
        <i className="icon-menu-dots fs-20" />
        <h6 className="title fw-semibold">All Categories</h6>
      </div>
      <nav
        className={`category-menu active-item ${
          activeDropdown ? "active" : ""
        }`}
      >
        <div className="menu-category-menu-container">
          <ul id="primary-menu" className="megamenu">
            <li className="menu-item">
              <Link href="#">
                <i className="icon-phone fs-20" />
                <span>Mobile Phones</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link href="#">
                <i className="icon-computer fs-20" />
                <span>Tablets</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link href="#">
                <i className="icon-jewelry fs-20" />
                <span>Smartwatches</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link href="#">
                <i className="icon-check-2 fs-20" />
                <span>Earbuds &amp; Headphones</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link href="#">
                <i className="icon-payment fs-20" />
                <span>Chargers &amp; Power Banks</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link href="#">
                <i className="icon-shield fs-20" />
                <span>Cases &amp; Screen Protectors</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link href="#">
                <i className="icon-delivery fs-20" />
                <span>Cables &amp; Adapters</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link href="#">
                <i className="icon-computer-wifi fs-20" />
                <span>Bluetooth Speakers</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link href="#">
                <i className="icon-best-seller fs-20" />
                <span>PTA Approved Devices</span>
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}
