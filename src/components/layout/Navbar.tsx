"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Início" },
    { href: "/sobre/", label: "A Empresa" },
    { href: "/servicos/", label: "Serviços" },
    { href: "/estetica-automotiva/", label: "Estética" },
    { href: "/vm-headlights/", label: "Lâmpadas LED" },
    { href: "/portfolio/", label: "Portfólio" },
    { href: "/contato/", label: "Contato" },
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-black/95 backdrop-blur-md border-b border-primary/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 sm:h-24">
            
            {/* Logo */}
            <Link href="/" className="relative h-12 sm:h-14 w-40 sm:w-44 block flex-shrink-0" onClick={() => setIsOpen(false)}>
              <Image
                src="/images/logo.png"
                alt="Pagani Custom Floripa Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-3 lg:gap-5 xl:gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs xl:text-sm font-heading font-semibold text-white/90 hover:text-primary transition-colors tracking-wider uppercase whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center flex-shrink-0">
              <a
                href="https://wa.me/554832495596"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-black font-heading font-bold text-xs xl:text-sm tracking-widest uppercase px-5 xl:px-6 py-2.5 xl:py-3 border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-300 whitespace-nowrap"
              >
                Agendar
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white hover:text-primary p-2"
              aria-label="Abrir menu"
            >
              {isOpen ? (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black lg:hidden flex flex-col items-center justify-center">
          <nav className="flex flex-col items-center gap-6 w-full px-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl sm:text-3xl font-heading font-black text-white uppercase tracking-tighter hover:text-primary transition-colors text-center"
              >
                {link.label}
              </Link>
            ))}

            <a
              href="https://wa.me/554832495596"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-4 w-full text-center bg-primary text-black font-heading font-bold text-base tracking-widest uppercase py-4"
            >
              Agendar Agora · WhatsApp
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
