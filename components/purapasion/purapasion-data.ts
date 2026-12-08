import type { BrandType } from "@/types/brands";

// Las 5 categorías de Pura Pasión. Los slugs tienen que coincidir con los que
// crea la migración `brands/0011_crear_pura_pasion.py` del backend.
export const PP_CATEGORIES = [
  {
    slug: "purapasion-hinchas",
    navLabel: "Hinchas",
    title: "Para el hincha",
    desc: "Chops, jarras, figuras y llaveros con los colores de tu club.",
    image: "/purapasion/hero-jarra.jpg",
    highlight: false,
  },
  {
    slug: "purapasion-deportistas",
    navLabel: "Deportistas",
    title: "Para deportistas",
    desc: "Colgadores de medallas, pizarras tácticas y organizadores.",
    image: null,
    highlight: false,
  },
  {
    slug: "purapasion-copas-y-premiaciones",
    navLabel: "Copas y premiaciones",
    title: "Copas y premiaciones",
    desc: "Trofeos y medallas a medida para ligas, escuelitas y torneos.",
    image: null,
    highlight: false,
  },
  {
    slug: "purapasion-replicas",
    navLabel: "Réplicas",
    title: "Réplicas de trofeos",
    desc: "Copas a escala para festejar cada título en casa.",
    image: "/purapasion/hero-copa.jpg",
    highlight: false,
  },
  {
    slug: "purapasion-navidad",
    navLabel: "Navidad",
    title: "Navidad",
    desc: "Figuras navideñas con los colores de tu equipo.",
    image: "/purapasion/navidad-1.jpg",
    highlight: true,
  },
] as const;

export type PuraPasionConfig = {
  announcement?: string;
  hero_eyebrow?: string;
  hero_title?: string;
  hero_subtitle?: string;
  production_time?: string;
  steps?: { title: string; desc: string }[];
  newsletter_title?: string;
  newsletter_subtitle?: string;
};

export function ppConfig(brand: BrandType): PuraPasionConfig {
  return (brand.page_config ?? {}) as PuraPasionConfig;
}

/**
 * Redes de la marca, desde `Brand.social_links` (se cargan en el admin).
 * Vacías = no se muestran. `whatsapp` acepta un link completo
 * (https://wa.me/549351...) o solo el número; en ese caso se arma el link.
 */
export function ppSocial(brand: BrandType) {
  const s = brand.social_links ?? {};
  const clean = (v?: string) => (v ?? "").trim();
  let whatsapp = clean(s.whatsapp);
  if (whatsapp && !/^https?:\/\//.test(whatsapp)) {
    const digits = whatsapp.replace(/\D/g, "");
    whatsapp = digits ? `https://wa.me/${digits}` : "";
  }
  return { instagram: clean(s.instagram), tiktok: clean(s.tiktok), whatsapp };
}

export function ppQuoteHref(brand: BrandType) {
  return `/${brand.slug}/contact?title=${encodeURIComponent("Presupuesto de copas y trofeos")}&body=${encodeURIComponent(
    "Hola! Quiero pedir presupuesto para mi torneo. Cantidad aproximada: ___. Diseño / club / fecha: ___.",
  )}`;
}
