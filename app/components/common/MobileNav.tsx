"use client";

import React, { useState, useRef ,useEffect} from "react";
import { menuItems } from "./menuItems";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { gsap } from "gsap";
import { createPortal } from "react-dom";

import { useStore } from "@/app/store/productType";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import Link from "next/link"; 

// Shared timing for the drawer slide, overlay fade and icon morph.
// MENU_DURATION / MENU_EASE must match the drawer's duration-500 and
// ease-[cubic-bezier(0.45,0,0.55,1)] classes (power2.inOut).
const MENU_DURATION = 0.5;
const MENU_EASE = "power2.inOut";
const HAMBURGER_POINTS =
  "50,150 440,150 440,190 50,190 50,300 440,300 440,340 50,340";

const MobileNav = ({ inFlow = false }: { inFlow?: boolean }) => {
  const setType = useStore((state)=>state.setType)
  const setScrollToSection = useStore((state)=>state.setScrollToSection)
   const [services, setServices] = useState<{name:string,slug:string}[]>([]); 
  
    useEffect(()=>{
      const fetchServices = async() =>{
        try {
          const response = await fetch(`/api/admin/service`)
          const data = await response.json()
          setServices(data.data)
        } catch (error) {
          console.log(error)
        }
      }
      fetchServices()
    },[])
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false); // State for menu visibility

  // The overlay and drawer are portalled to <body>. The header animates with
  // transform/translate, which would otherwise make it the containing block for
  // these fixed elements (drawer collapses to header height and loses its background).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Lock page scroll while the menu is open so the page (and header) can't move behind it
  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, [menuOpen]);
  const pathRef = useRef(null);
  const actualPath =
    "456.851,0 245,212.564 33.149,0 0.708,32.337 212.669,245.004 0.708,457.678 33.149,490 245,277.443 456.851,490 489.292,457.678 277.331,245.004 489.292,32.337 ";

  // Start the close icon as the hamburger so the first open morphs too
  useEffect(() => {
    if (mounted && pathRef.current) {
      gsap.set(pathRef.current, { attr: { points: HAMBURGER_POINTS } });
    }
  }, [mounted]);

  // Icon morph runs alongside the drawer slide (same duration and easing)
  const morphIcon = (points: string) => {
    if (!pathRef.current) return;
    gsap.to(pathRef.current, {
      attr: { points },
      duration: MENU_DURATION,
      ease: MENU_EASE,
      overwrite: true,
    });
  };

  const handleClose = () => {
    morphIcon(HAMBURGER_POINTS);
    setMenuOpen(false);
  };

  const handleMenuOpen = () => {
    morphIcon(actualPath);
    setMenuOpen(true);
  };

  return (
    <div>
      {/* Navbar */}
      <nav className={`w-full bg-white text-white tanspheader py-4 z-10 lg:hidden shadow-xs ${inFlow ? "relative" : "absolute top-[-1px]"}`}>
        <div className="container flex items-center justify-between">
          <div className="logo-sec">
          <Link href="/" onClick={()=>{setScrollToSection('')}}> <Image
              src="/assets/img/logo.svg" 
            alt="Lighting Solutions Dubai"
            title="Microlights"
              className="h-[45px] w-auto"
              width={100}
              height={250}
            />
          </Link>
          </div>
          <div className="w-[30px] h-[30px]">
          <div
            className="cursor-pointer bg-white rounded-full top-6 absolute"
            onClick={handleMenuOpen}
          >
            <svg
              fill="#000000"
              height="30px"
              width="30px"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 490 490"
            >
              <polygon
                points="50,150 440,150 440,190 50,190 
                     50,300 440,300 440,340 50,340"
              />
            </svg>
          </div>
          </div>
        </div>
      </nav>

      {mounted && createPortal(
      <>
      {/* Overlay */}
      <div
        data-lenis-prevent
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-500 ease-[cubic-bezier(0.45,0,0.55,1)] ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleClose} // Clicking outside closes menu
      ></div>

      {/* Sliding Menu */}
      <div
        data-lenis-prevent
        className={`fixed top-0 right-0 z-[70] h-dvh w-[300px] max-w-full overflow-y-auto overscroll-contain bg-white shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.45,0,0.55,1)] lg:hidden
          ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="min-h-full px-6 pt-[30px] pb-[40px] flex flex-col relative">
          {/* Close Button */}
          <button
            className="absolute top-8 right-4 text-[25px] text-primary font-600"
            onClick={handleClose}
          >
            <svg
              fill="#000000"
              height="30px"
              width="30px"
              version="1.1"
              id="Capa_1"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 490 490"
              xmlSpace="preserve"
            >
              <polygon
                points="456.851,0 245,212.564 33.149,0 0.708,32.337 212.669,245.004 0.708,457.678 33.149,490 245,277.443 456.851,490 
                                    489.292,457.678 277.331,245.004 489.292,32.337 "
                ref={pathRef}
              />
            </svg>
          </button>

          {/* Logo */}
          <div className="text-left mb-[50px]">
            <Link href="/">
              <Image
                src="/assets/img/logo.svg"
                alt="Crest Logo"
                width={80}
                height={50}
                className="h-[50px] w-auto"
              />
            </Link>
          </div>

          {/* <svg fill="#000000" height="800px" width="800px" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 490">
                        <polygon points="50,150 440,150 440,190 50,190 
                     50,300 440,300 440,340 50,340" />
                    </svg> */}

          {/* Navigation Items */}
          <ul className="flex flex-col gap-4">
            {menuItems.map((item, index) =>
              item.children ? (
                <li key={index}>
                  <div
                    className="pb-2 flex justify-between items-center cursor-pointer"
                    onClick={() =>
                      setActiveDropdown(activeDropdown === index ? null : index)
                    }
                  >
                    <span className="font-semibold">{item.title}</span>
                    <ChevronDown
                      className={`transition-transform duration-300 ${
                        activeDropdown === index ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                  {/* Dropdown */}
                 

                     {activeDropdown === index && item.title == "Services" && services.map((service: {name:string,slug:string}, subIndex) => (
                                  <div key={subIndex}>
                                  <Link href={`/services/${service.slug}`} onClick={handleClose}>
                                      <div className="hover:bg-black/5 pl-3 pr-[80px] py-2 rounded-[8px] transition-transform duration-300 hover:scale-105 flex justify-between items-center">
                                        <p className="m-0 p-0 text-[16px]">
                                          {service.name}
                                        </p>
                                      </div>
                                    </Link>
                                  </div>  
                                  ))}
                                  {activeDropdown === index && item.title !== "Services" && item.children?.length ? (
                                      <div   className="py-1">
                                      {item.children.map((item, subIndex) => (
                                        <Link href={item.url} key={subIndex} onClick={() => {
                                          setType(item.title.split(" ")[0]);
                                          handleClose();
                                          if (item.title === "Our Testimonials") {
                                            setScrollToSection("testimonials");
                                          }
                                        }}>
                                          <div className="hover:bg-black/5 pl-3 pr-[80px] py-2 rounded-[8px] transition-transform duration-300 hover:scale-105 flex justify-between items-center">
                                            <p className="m-0 p-0 text-[16px]">
                                              {item.title}
                                            </p>
                                          </div>
                                        </Link>
                                      ))}
                                    </div>
                                  ) : null}
                </li>

                
              ) : (
                <li key={index} className="pb-2">
                  <Link
                    href={item.url}
                    onClick={handleClose}
                    className="font-semibold"
                  >
                    {item.title}
                  </Link>
                </li>
              )
            )}
            

            {/* Contact Link */}
            <li>
              <Link
                href="/contact-us"
                onClick={handleClose}
                className="font-semibold"
              >
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="mt-auto">
            <hr />
            <div className="flex space-x-4 mt-4">
              <Link href="https://www.facebook.com/MicrolightsGroup" target="_blank">
              <FaFacebookF className="cursor-pointer w-6 h-6 hover:text-primary transition-all duration-500" />
              </Link>
              <Link href="https://www.linkedin.com/company/microlights/" target="_blank">
              <FaLinkedinIn className="cursor-pointer w-6 h-6 hover:text-primary transition-all duration-500" />
              </Link>
              <Link href="https://www.instagram.com/microlightsgroup/" target="_blank">
              <FaInstagram className="cursor-pointer w-6 h-6 hover:text-primary transition-all duration-500" />
              </Link>
              {/* <FaYoutube className="cursor-pointer w-6 h-6 hover:text-primary transition-all duration-500" /> */}
            </div>
          </div>
        </div>
      </div>
      </>,
      document.body
      )}
    </div>
  );
};

export default MobileNav;
