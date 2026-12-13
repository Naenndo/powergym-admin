import { readFile } from "node:fs/promises";
import path from "node:path";

export interface TemaSitio {
  color_primario: string;
  color_fondo: string;
  color_texto: string;
  color_acento: string;
  fuente: string;
}

export interface Sitio {
  tema: TemaSitio;
  textos: { titulo: string; subtitulo: string; pie: string };
  secciones: Record<string, boolean>;
}

/**
 * Configuración inicial. Debe coincidir con `datos.json` del agente:
 * el agente publica el bloque `sitio` completo en `public/sitio.json`.
 */
export const SITIO_POR_DEFECTO: Sitio = {
  tema: {
    color_primario: "#1E40AF",
    color_fondo: "#FFFFFF",
    color_texto: "#111827",
    color_acento: "#F59E0B",
    fuente: "Inter",
  },
  textos: {
    titulo: "PowerGym",
    subtitulo: "Entrena con propósito, alcanza tu mejor versión.",
    pie: "© 2026 PowerGym. Todos los derechos reservados.",
  },
  secciones: { hero: true, galeria: true, contacto: true, precios: false },
};

/**
 * Lee `public/sitio.json` en tiempo de build. Cada commit del agente
 * dispara un redespliegue en Vercel, así que la página se regenera.
 */
export async function leerSitio(): Promise<Sitio> {
  try {
    const texto = await readFile(
      path.join(process.cwd(), "public", "sitio.json"),
      "utf-8"
    );
    const crudo = JSON.parse(texto.replace(/^\uFEFF/, "")) as Partial<Sitio>;
    return {
      tema: { ...SITIO_POR_DEFECTO.tema, ...crudo.tema },
      textos: { ...SITIO_POR_DEFECTO.textos, ...crudo.textos },
      secciones: { ...SITIO_POR_DEFECTO.secciones, ...crudo.secciones },
    };
  } catch {
    return SITIO_POR_DEFECTO;
  }
}
