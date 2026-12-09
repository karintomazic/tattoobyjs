"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/#o-meni", label: "O meni" },
  { href: "/#nasveti", label: "Nasveti" },
  { href: "/#dodatni-napotki", label: "Dodatni napotki" },
  { href: "/#darilni-boni", label: "Darilni boni" },
  { href: "/#pogosta-vprasanja", label: "Pogosta vprašanja" },
  { href: "/#merch", label: "Merch" },
  { href: "/#kontakt", label: "Kontakt" },
];

const navLinks2 = [
  { href: "/nega", label: "Nega" },
  { href: "/kreme-za-nego", label: "Kreme za nego" },
  { href: "/portfolio", label: "Portfolio" },
];

const MOBILE_MENU_ID = "mobile-menu";

function DesktopNav() {
  return (
    <div className="hidden lg:flex gap-4 xl:gap-x-6 items-center">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm/6 font-semibold text-gray-900 border-transparent hover:border-brand transition-colors border-b-[2.5px]"
        >
          {link.label}
        </Link>
      ))}
      <div className="h-8 w-px bg-gray-300 mx-4" />

      {navLinks2.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm/6 font-semibold text-gray-900 border-transparent hover:border-brand transition-colors border-b-[2.5px]"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * The mobile menu is a native <dialog>. Opened with showModal(), the
 * browser does the hard accessibility work for us: focus moves into the
 * menu, Tab can't reach the page behind it, screen readers only read the
 * menu, and Escape closes it.
 */
function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open or close the dialog when isOpen changes
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      id={MOBILE_MENU_ID}
      aria-label="Meni"
      // Escape closes the menu. We handle it ourselves (instead of leaving
      // it to the browser) so it goes through the same onClose as the
      // close button, and so tests can press Escape too.
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      // Safety net: if the browser closes the dialog any other way
      onClose={onClose}
      // A click on the dialog itself (not on its content) is a click on
      // the backdrop, outside the menu panel
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="lg:hidden fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-white p-0 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 backdrop:bg-transparent"
    >
      <div className="min-h-full px-8 py-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="-m-1.5 p-1.5" onClick={onClose}>
            <span className="sr-only">Tattoo studio by JS – domov</span>
            <img className="h-24 w-auto" src="/logo.svg" alt="" />
          </Link>
          <button
            type="button"
            className="-m-2.5 rounded-md p-2.5 text-gray-700"
            onClick={onClose}
          >
            <span className="sr-only">Zapri meni</span>
            <svg
              className="w-[50px] h-[50px] size-6 lg:size-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              aria-hidden="true"
              data-slot="icon"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="mt-6 flow-root">
          <div className="-my-6 divide-y divide-gray-500/10">
            <div className="space-y-2 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="-mx-3 block rounded-lg px-3 py-2 text-[1.5rem] font-semibold text-gray-900 hover:bg-gray-100"
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              ))}
              <div className="w-full p-0 m-0 mb-4 mt-4 h-px bg-gray-300" />

              {navLinks2.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="-mx-3 block rounded-lg px-3 py-2 text-[1.5rem] font-semibold text-gray-900 hover:bg-gray-100"
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setIsOpen(false);
    openButtonRef.current?.focus();
  };

  // The menu is hidden on wide screens (lg:hidden). If the window gets
  // wider while it's open, close it: otherwise the page would stay
  // blocked by a menu nobody can see.
  useEffect(() => {
    if (!isOpen) return;
    const wideScreen = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (wideScreen.matches) setIsOpen(false);
    };
    wideScreen.addEventListener("change", handleChange);
    return () => wideScreen.removeEventListener("change", handleChange);
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY === 0);
    };
    // passive: tells the browser we never block scrolling, so it stays smooth
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run on mount in case page is not at top
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <a
        href="#vsebina"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-gray-900 focus:shadow-lg"
      >
        Preskoči na vsebino
      </a>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
          !isAtTop ? "shadow-md" : ""
        }`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between ${
            !isAtTop ? "p-4 px-8" : "p-8 lg:px-8"
          }`}
          aria-label="Glavna navigacija"
        >
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Tattoo studio by JS – domov</span>
            <img
              className={`w-auto transition-height duration-200 ${
                !isAtTop ? "h-14" : "h-24"
              }`}
              src="/logo.svg"
              alt=""
            />
          </Link>
          <div className="flex lg:hidden">
            <button
              ref={openButtonRef}
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-[#000]"
              onClick={() => setIsOpen(true)}
              aria-expanded={isOpen}
              aria-controls={MOBILE_MENU_ID}
            >
              <span className="sr-only">Odpri meni</span>
              <svg
                className={`size-6 lg:size-6 ${
                  !isAtTop ? "w-[25px] h-[25px]" : "w-[50px] h-[50px]"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
                data-slot="icon"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>
          <DesktopNav />
        </nav>
        <MobileNav isOpen={isOpen} onClose={closeMenu} />
      </header>
    </>
  );
}
