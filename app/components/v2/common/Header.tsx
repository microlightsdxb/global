"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Menu, MenuItem } from "./navbar-menu";
import { menuItems } from "./menuItems";
import MobileNav from "./MobileNav";
import BoxButton from "./BoxButton";
import { useStore } from "@/app/store/productType";

type MenuItemType = {
  title: string;
  url: string;
  children?: { title: string; url: string }[];
};

const Header = () => {
  const [active, setActive] = useState<string | null>(null);
  const setScrollToSection = useStore((state) => state.setScrollToSection);
  // Hide on scroll down, show on scroll up
  const [hidden, setHidden] = useState(false);

  // Entrance starts on mount, in the same pass as the hero title's motion
  const [entered, setEntered] = useState(false);
  useEffect(() => setEntered(true), []);

  useEffect(() => {
    const TOP_ZONE = 80;
    const MIN_DELTA = 6;
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      if (y <= TOP_ZONE) {
        setHidden(false);
      } else if (Math.abs(delta) >= MIN_DELTA) {
        setHidden(delta > 0);
      }

      if (Math.abs(delta) >= MIN_DELTA || y <= TOP_ZONE) lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHidden = hidden && !active;

  return (
    <header
      // Translate only while hidden — a transform would break MobileNav's fixed drawer
      className={`${entered ? "v2-header-in" : "v2-header-pre"} lg:py-[22px] fixed top-0 w-full z-50 bg-white shadow-xs transition-[translate] duration-500 ease-in-out ${
        isHidden ? "-translate-y-full" : ""
      }`}
    >
      <MobileNav />
      <div className="container-fluid left-spacing pr-[47px] lg:flex items-center justify-between gap-20 hidden">
        {/* Logo */}
        <div className="logo-sec">
          <Link href="/" onClick={()=>{setScrollToSection('')}}>
          <Image
            src="/assets/img/logo.svg"
            alt="Lighting Solutions Dubai"
            title="Microlights" 
            width={220}
            height={58}
            className="pointer-events-none w-[clamp(180px,calc(180px+(100vw-1024px)*40/896),220px)] h-auto"
          />
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-[60px]">
          <Menu setActive={setActive}>
            {menuItems.map((menuItem: MenuItemType, index) =>
              menuItem.title === "Industries" ? (
                <MenuItem
                  key={index}
                  setActive={setActive}
                  active={active}
                  url="/v2/industry"
                  item={menuItem.title}
                  nomenu
                />
              ) : (
                <span key={index} className="text-nav !mb-0 text-black">
                  {menuItem.title}
                </span>
              ),
            )}
          </Menu>

          {/* Contact */}
          <BoxButton href="/v2/contact" label="Contact" tone="dark" />
        </div>
      </div>
    </header>
  );
};

export default Header;
