import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import type { ProductType } from "@/types/product";
import type { BrandType } from "@/types/brands";
import { ProductCard } from "@/components/product-card";
import { PP_CATEGORIES, ppConfig, ppQuoteHref, ppSocial } from "@/components/purapasion/purapasion-data";

// Home de Pura Pasión, pasada a código desde la maqueta «Pura Pasión — Branding
// y web» (dic 2026). Los textos principales salen de Brand.page_config (se
// editan en el admin); lo que no esté cargado usa el texto por defecto de acá.
// Fotos en public/purapasion/, recortadas de la maqueta.

const DEFAULT_STEPS = [
  { title: "Elegís o nos contás tu idea", desc: "Un producto del catálogo o algo a medida: tu club, tu torneo, tu nombre." },
  { title: "Lo diseñamos e imprimimos en 3D", desc: "Con los colores exactos que querés. Demora estimada: 48 a 72 hs." },
  { title: "Te llega a tu casa", desc: "Envíos a todo el país por Correo Argentino. Pagás con Mercado Pago o transferencia." },
];

export function PuraPasionHome({ brand, allProducts }: { brand: BrandType; allProducts: ProductType[] }) {
  const base = `/${brand.slug}`;
  const cfg = ppConfig(brand);
  const social = ppSocial(brand);
  const steps = cfg.steps?.length ? cfg.steps : DEFAULT_STEPS;
  const products = allProducts.slice(0, 8);
  const navidad = PP_CATEGORIES.find((c) => c.slug === "purapasion-navidad")!;

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="pp-hero">
        <div className="pp-wrap pp-hero-grid">
          <div>
            <p className="pp-eyebrow">{cfg.hero_eyebrow ?? "Hinchas · Deportistas · Campeones"}</p>
            <h1 className="pp-h pp-h1">{cfg.hero_title ?? "La pasión, hecha objeto"}</h1>
            <p className="pp-lead">
              {cfg.hero_subtitle ??
                "Chops, figuras, copas y réplicas de trofeos impresos en 3D con los colores de tu club. Para la vitrina, la mesa del asado o el podio del torneo."}
            </p>
            <div className="pp-hero-ctas">
              <Link href={`${base}/shop`} className="pp-btn pp-btn-cancha">
                Ver catálogo <ArrowRight size={16} strokeWidth={2.4} />
              </Link>
              <Link href={ppQuoteHref(brand)} className="pp-btn pp-btn-ghost">Pedí tu copa</Link>
            </div>
          </div>

          <div className="pp-hero-media">
            <div className="pp-tile pp-tile-tall">
              <Image src="/purapasion/hero-chop-gorila.jpg" alt="Chop gorila hincha con campera de Boca, impreso en 3D" fill priority sizes="(max-width: 860px) 50vw, 25vw" />
              <span className="pp-tile-badge"><Layers size={12} strokeWidth={2.6} /> Hecho en impresión 3D</span>
            </div>
            <div className="pp-tile">
              <Image src="/purapasion/hero-jarra.jpg" alt="Jarra camiseta de Boca impresa en 3D" fill sizes="(max-width: 860px) 50vw, 25vw" />
            </div>
            <div className="pp-tile">
              <Image src="/purapasion/hero-copa.jpg" alt="Réplica de copa con base de Belgrano campeón" fill sizes="(max-width: 860px) 50vw, 25vw" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Cuatro mundos ────────────────────────────────────────────── */}
      <section className="pp-worlds pp-section">
        <div className="pp-wrap">
          <div className="pp-head">
            <h2 className="pp-h pp-h2">Cuatro mundos, una pasión</h2>
            <Link href={`${base}/shop`} className="pp-more">Ver todo el catálogo →</Link>
          </div>
          <div className="pp-worlds-grid">
            {PP_CATEGORIES.filter((c) => c.slug !== "purapasion-navidad").map((c) => (
              <Link key={c.slug} href={`${base}/shop?category=${c.slug}`} className="pp-world">
                <div className="pp-world-img">
                  {c.image ? (
                    <Image src={c.image} alt="" fill sizes="(max-width: 520px) 100vw, (max-width: 960px) 50vw, 25vw" />
                  ) : (
                    // Sin foto todavía: fondo rayado + el símbolo, hasta cargar una foto real.
                    <div className="pp-world-placeholder">
                      <Image src="/purapasion/simbolo-blanco.png" alt="" width={64} height={64} style={{ opacity: 0.18 }} />
                    </div>
                  )}
                </div>
                <div className="pp-world-body">
                  <div className="pp-world-title">
                    <h3 className="pp-h3">{c.title}</h3>
                    <ArrowRight size={18} strokeWidth={2.4} />
                  </div>
                  <p>{c.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Catálogo: aparece solo cuando haya productos cargados ────── */}
      {products.length > 0 && (
        <section className="pp-light pp-section">
          <div className="pp-wrap">
            <div className="pp-head">
              <div>
                <p className="pp-eyebrow" style={{ marginBottom: 10 }}>Catálogo</p>
                <h2 className="pp-h pp-h2">Lo que se lleva la hinchada</h2>
              </div>
              <Link href={`${base}/shop`} className="pp-more">Ver todos los productos</Link>
            </div>
            <div className="pp-chips">
              <Link href={`${base}/shop`} className="pp-chip on">Todos</Link>
              {PP_CATEGORIES.map((c) => (
                <Link key={c.slug} href={`${base}/shop?category=${c.slug}`} className="pp-chip">{c.navLabel}</Link>
              ))}
            </div>
            <div className="pp-products">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} brandSlug={brand.slug} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Edición limitada: Navidad ────────────────────────────────── */}
      <section className="pp-section pp-ed">
        <div className="pp-wrap pp-ed-grid">
          <div className="pp-ed-media">
            <div className="pp-tile">
              <Image src="/purapasion/navidad-1.jpg" alt="Figuras navideñas con los colores de Belgrano" fill sizes="(max-width: 860px) 50vw, 25vw" />
            </div>
            <div className="pp-tile">
              <Image src="/purapasion/navidad-grande.jpg" alt="Papá Noel, muñeco de nieve y pingüino celestes impresos en 3D" fill sizes="(max-width: 860px) 50vw, 25vw" />
            </div>
          </div>
          <div>
            <p className="pp-eyebrow">Edición limitada</p>
            <h2 className="pp-h pp-h2">Una Navidad con los colores de tu club</h2>
            <p className="pp-lead">
              Seis figuras para el arbolito o la mesa navideña: Papá Noel, muñeco de nieve, pingüino, galletita,
              arbolito y una figura más, todas vestidas como tu equipo.
            </p>
            <div className="pp-tags">
              <span className="pp-tag">6 figuras</span>
              <span className="pp-tag">Hecho en impresión 3D</span>
              <span className="pp-tag">Elegís tu club</span>
            </div>
            <Link href={`${base}/shop?category=${navidad.slug}`} className="pp-btn pp-btn-cancha">Encargar mi set</Link>
          </div>
        </div>
      </section>

      {/* ── Banda verde: premiá a tu torneo ──────────────────────────── */}
      <section className="pp-band">
        <div className="pp-wrap pp-band-in">
          <div>
            <h2 className="pp-h pp-h2">Premiá a tu torneo</h2>
            <p>
              Copas, medallas y trofeos personalizados para ligas, escuelitas, empresas y torneos amateur. Contanos
              cuántos necesitás y con qué diseño, y te pasamos presupuesto.
            </p>
            <div className="pp-band-ctas">
              <Link href={ppQuoteHref(brand)} className="pp-btn pp-btn-noche">Pedir presupuesto</Link>
              {social.whatsapp && (
                <a href={social.whatsapp} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-line-noche">
                  Escribinos por WhatsApp
                </a>
              )}
            </div>
          </div>
          <Image src="/purapasion/simbolo-blanco.png" alt="" width={200} height={200} className="pp-band-symbol" />
        </div>
      </section>

      {/* ── Así lo hacemos ───────────────────────────────────────────── */}
      <section className="pp-section">
        <div className="pp-wrap">
          <h2 className="pp-h pp-h2" style={{ marginBottom: 28 }}>Así lo hacemos</h2>
          <div className="pp-steps">
            {steps.map((s, i) => (
              <div key={s.title} className="pp-step">
                <div className="pp-step-n">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="pp-h3" style={{ fontSize: 18 }}>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sumate a la hinchada: aparece cuando haya alguna red cargada ── */}
      {(social.instagram || social.tiktok || social.whatsapp) && (
        <section style={{ paddingBottom: 88 }}>
          <div className="pp-wrap">
            <div className="pp-join">
              <div>
                <h2 className="pp-h pp-h2" style={{ fontSize: 28 }}>{cfg.newsletter_title ?? "Sumate a la hinchada"}</h2>
                <p>{cfg.newsletter_subtitle ?? "Lanzamientos, ediciones limitadas y novedades antes que nadie."}</p>
              </div>
              <div className="pp-join-ctas">
                {social.instagram && (
                  <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-cancha">Seguinos en Instagram</a>
                )}
                {social.tiktok && (
                  <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-ghost">TikTok</a>
                )}
                {social.whatsapp && (
                  <a href={social.whatsapp} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-ghost">WhatsApp</a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
