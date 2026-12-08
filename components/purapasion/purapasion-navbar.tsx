"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, User, Menu, X, Truck, FileText } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import type { BrandType } from "@/types/brands";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { PP_CATEGORIES } from "@/components/purapasion/purapasion-data";

export function PuraPasionNavbar({ brand }: { brand: BrandType }) {
  return (
    <Suspense fallback={<NavbarInner brand={brand} category={null} />}>
      <NavbarWithCategory brand={brand} />
    </Suspense>
  );
}

// `useSearchParams()` exige <Suspense>; se aísla acá para que el resto del
// navbar no dependa de eso (solo sirve para marcar el link activo).
function NavbarWithCategory({ brand }: { brand: BrandType }) {
  const category = useSearchParams().get("category");
  return <NavbarInner brand={brand} category={category} />;
}

function NavbarInner({ brand, category }: { brand: BrandType; category: string | null }) {
  const pathname = usePathname();
  const { count } = useCart();
  const { isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const base = `/${brand.slug}`;
  const announcement = (brand.page_config as { announcement?: string } | undefined)?.announcement;

  // El navbar vive en el layout compartido de [brand]/ y no se vuelve a montar
  // al navegar: el menú mobile se cierra al tocar un link o afuera.
  useEffect(() => {
    if (!mobileOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMobileOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [mobileOpen]);

  const onShop = pathname === `${base}/shop`;
  const links = PP_CATEGORIES.map((c) => ({
    href: `${base}/shop?category=${c.slug}`,
    label: c.navLabel,
    highlight: c.highlight,
    active: onShop && category === c.slug,
  }));

  return (
    <>
      {announcement && <div className="pp-announce">{announcement}</div>}
      <nav ref={navRef} className="pp-nav" aria-label="Principal">
        <div className="pp-wrap pp-nav-in">
          <Link href={base} className="pp-brand" aria-label="Pura Pasión, inicio">
            <Image src="/purapasion/simbolo.png" alt="" width={34} height={34} priority />
            <span className="pp-brand-name">Pura Pasión</span>
          </Link>

          <div className="pp-nav-links">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={[l.active ? "on" : "", l.highlight ? "pp-hl" : ""].join(" ").trim() || undefined}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Link
              href={isAuthenticated ? `${base}/profile` : `${base}/auth/login`}
              className="pp-icon-btn"
              aria-label={isAuthenticated ? "Mi cuenta" : "Ingresar"}
            >
              <User size={19} strokeWidth={1.9} />
            </Link>
            <Link href={`/my-order?brand=${brand.slug}`} className="pp-icon-btn hidden sm:inline-flex" aria-label="Mi pedido">
              <Truck size={19} strokeWidth={1.9} />
            </Link>
            {/* Carrito y compra no requieren cuenta — el checkout acepta invitado. */}
            <Link href={`${base}/cart`} className="pp-icon-btn" aria-label={`Carrito, ${count} productos`}>
              <ShoppingCart size={19} strokeWidth={1.9} />
              {count > 0 && <span className="pp-badge">{count > 9 ? "9+" : count}</span>}
            </Link>
            <button
              type="button"
              className="pp-icon-btn pp-nav-toggle"
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="pp-nav-mobile">
            <Link href={`${base}/shop`} onClick={() => setMobileOpen(false)}>Todo el catálogo</Link>
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className={l.highlight ? "pp-hl" : undefined}>
                {l.label}
              </Link>
            ))}
            <Link href={`/my-order?brand=${brand.slug}`} onClick={() => setMobileOpen(false)}>
              <Truck size={16} /> Mi pedido
            </Link>
            <Link href={`/my-order?brand=${brand.slug}&intent=receipt`} onClick={() => setMobileOpen(false)}>
              <FileText size={16} /> Subir comprobante
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
