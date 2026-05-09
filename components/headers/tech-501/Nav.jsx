"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home",       href: "/" },
  { label: "Shop",       href: "#" },
  { label: "About",      href: "#" },
  { label: "Contact",    href: "#" },
  { label: "FAQs",       href: "#" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <>
      {links.map(({ label, href }) => (
        <li
          key={href}
          className={`nav-item${pathname === href ? " active" : ""}`}
        >
          <Link href={href} className="item-link link body-md-2 fw-semibold">
            <span>{label}</span>
          </Link>
        </li>
      ))}
    </>
  );
}
