"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const BLEVER_URL = "https://app.blever.xyz/drops/angry-whales";
const OPENSEA_URL = "https://opensea.io/collection/angry-whales-465547014";
const MAGIC_EDEN_URL = "https://magiceden.io/collections/abstract/0x8Bb25A82e2f0230c2CFE3278CBc16a2C93685359";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) =>
    pathname === href ? "font-extrabold text-yellow-400" : "";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleNavClick = () => setOpen(false);

  return (
    <>
      {!open && (
        <button
          aria-label="Ouvrir le menu"
          className="aw-burger"
          onClick={() => setOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      )}

      <div
        className={`aw-backdrop ${open ? "open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      <aside
        className={`aw-menu ${open ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu Angry Whales"
      >
        <header>
          <h2>Angry Whales</h2>
          <button
            className="close"
            aria-label="Fermer le menu"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </header>

        <nav>
          <Link href="/" scroll={false} className={active("/")} onClick={handleNavClick}>
            Home
          </Link>
          <Link href="/about" scroll={false} className={active("/about")} onClick={handleNavClick}>
            About
          </Link>
          <Link href="/roadmap" scroll={false} className={active("/roadmap")} onClick={handleNavClick}>
            Roadmap
          </Link>

          <div
            style={{
              marginTop: 12,
              paddingTop: 10,
              borderTop: "1px dashed rgba(255,255,255,.12)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span className="aw-mint">Mint</span>

              <a
                href={BLEVER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-yellow-400 text-black px-3 py-1.5 rounded font-semibold hover:bg-yellow-300 transition"
                onClick={handleNavClick}
              >
                Mint on Blever
              </a>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
              <a
                href={OPENSEA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-yellow-400 transition"
                onClick={handleNavClick}
              >
                OpenSea
              </a>
              <a
                href={MAGIC_EDEN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-yellow-400 transition"
                onClick={handleNavClick}
              >
                Magic Eden
              </a>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}
