import { Inter, Lato, Merriweather, Poppins, Roboto } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

/** Familias permitidas por el dominio, listas para usar en el sitio. */
export const FAMILIAS: Record<string, string> = {
  Inter: inter.style.fontFamily,
  Roboto: roboto.style.fontFamily,
  Poppins: poppins.style.fontFamily,
  Lato: lato.style.fontFamily,
  Merriweather: merriweather.style.fontFamily,
};

export const FAMILIA_POR_DEFECTO = FAMILIAS.Inter;
