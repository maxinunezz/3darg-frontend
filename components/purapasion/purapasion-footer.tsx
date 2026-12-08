import Image from "next/image";
import Link from "next/link";
import type { BrandType } from "@/types/brands";
import { PP_CATEGORIES, ppQuoteHref, ppSocial } from "@/components/purapasion/purapasion-data";

export function PuraPasionFooter({ brand }: { brand: BrandType }) {
  const base = `/${brand.slug}`;
  const year = new Date().getFullYear();
  const social = ppSocial(brand);
  const hasSocial = social.instagram || social.tiktok || social.whatsapp;

  return (
    <footer className="pp-foot">
      <div className="pp-wrap">
        <div className="pp-foot-grid">
          <div className="pp-foot-brand">
            <Image src="/purapasion/logo.png" alt="Pura Pasión, para el hincha" width={120} height={106} style={{ height: 76, width: "auto" }} />
            <p className="pp-foot-about">Productos para hinchas, deportistas y campeones, hechos en impresión 3D.</p>
          </div>

          <nav className="pp-foot-col" aria-label="Catálogo">
            <h4>Catálogo</h4>
            {PP_CATEGORIES.map((c) => (
              <Link key={c.slug} href={`${base}/shop?category=${c.slug}`}>{c.title}</Link>
            ))}
          </nav>

          <nav className="pp-foot-col" aria-label="Ayuda">
            <h4>Ayuda</h4>
            <Link href={ppQuoteHref(brand)}>Pedidos personalizados</Link>
            <Link href={`${base}/legal/envios-y-devoluciones`}>Envíos</Link>
            <Link href={`${base}/legal/envios-y-devoluciones`}>Cambios y devoluciones</Link>
            <Link href={`/my-order?brand=${brand.slug}`}>Mi pedido</Link>
            <Link href={`${base}/contact`}>Contacto</Link>
            {/* Botón de arrepentimiento (Resolución 424/2020), igual que el resto de las marcas. */}
            <Link
              href={`${base}/contact?title=${encodeURIComponent("Derecho de arrepentimiento")}&body=${encodeURIComponent(
                "Quiero ejercer mi derecho de arrepentimiento sobre una compra ya realizada. Mi número de pedido es: ",
              )}`}
            >
              Botón de arrepentimiento
            </Link>
          </nav>

          {/* Las redes se cargan en el admin (Brand → Social links). Sin ninguna, la columna no aparece. */}
          {hasSocial && (
            <nav className="pp-foot-col" aria-label="Redes">
              <h4>Seguinos</h4>
              {social.instagram && <a href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
              {social.tiktok && <a href={social.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>}
              {social.whatsapp && <a href={social.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
            </nav>
          )}
        </div>

        <div className="pp-foot-bottom">
          <span>© {year} Pura Pasión · Grupo 3DARG. Todos los derechos reservados.</span>
          <span style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link href={`${base}/legal/terminos`}>Términos</Link>
            <Link href={`${base}/legal/privacidad`}>Privacidad</Link>
            <span>Hecho para el hincha.</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
