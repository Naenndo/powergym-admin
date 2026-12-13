import Link from "next/link";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { FAMILIAS, FAMILIA_POR_DEFECTO } from "@/lib/fuentes";
import { leerSitio } from "@/lib/sitio";

export const metadata: Metadata = {
  title: "PowerGym — Entrena con propósito",
  description:
    "Gimnasio con musculación, cardio y clases grupales. Conoce planes, instalaciones y horarios.",
};

const planes = [
  {
    nombre: "Básico",
    precio: "$299",
    periodo: "al mes",
    destacado: false,
    beneficios: [
      "Acceso al área de musculación",
      "Casillero por visita",
      "Horario de 6:00 a 14:00",
    ],
  },
  {
    nombre: "Pro",
    precio: "$499",
    periodo: "al mes",
    destacado: true,
    beneficios: [
      "Acceso total a instalaciones",
      "Clases grupales ilimitadas",
      "Horario extendido 5:00 a 23:00",
      "1 asesoría nutricional",
    ],
  },
  {
    nombre: "Elite",
    precio: "$799",
    periodo: "al mes",
    destacado: false,
    beneficios: [
      "Todo lo del plan Pro",
      "Entrenador personal 4 veces/mes",
      "Acceso a área VIP y spa",
      "Invitado gratis cada semana",
    ],
  },
];

const servicios = [
  {
    titulo: "Musculación",
    texto:
      "Equipamiento de fuerza de última generación y zonas de peso libre para todos los niveles.",
    icono: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-7"
      >
        <path d="m6.5 6.5 11 11" />
        <path d="m21 21-1-1" />
        <path d="m3 3 1 1" />
        <path d="m18 22 4-4" />
        <path d="m2 6 4-4" />
        <path d="m3 10 7-7" />
        <path d="m14 21 7-7" />
      </svg>
    ),
  },
  {
    titulo: "Cardio",
    texto:
      "Caminadoras, elípticas y bicicletas con monitoreo de rendimiento para entrenar a tu ritmo.",
    icono: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-7"
      >
        <path d="M3 12h4l2-7 4 14 2-7h6" />
      </svg>
    ),
  },
  {
    titulo: "Clases grupales",
    texto:
      "Funcional, spinning, yoga y boxeo. Sesiones guiadas por entrenadores certificados.",
    icono: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-7"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export default async function Home() {
  const { tema, textos, secciones } = await leerSitio();
  const familia = FAMILIAS[tema.fuente] ?? FAMILIA_POR_DEFECTO;

  const estilo: CSSProperties = {
    ["--color-primario" as string]: tema.color_primario,
    ["--color-fondo" as string]: tema.color_fondo,
    ["--color-texto" as string]: tema.color_texto,
    ["--color-acento" as string]: tema.color_acento,
    fontFamily: familia,
  };

  const bordeSuave = {
    borderColor:
      "color-mix(in srgb, var(--color-primario) 18%, transparent)",
  };

  return (
    <div
      style={estilo}
      className="min-h-screen bg-[var(--color-fondo)] text-[var(--color-texto)]"
    >
      {/* Navegación */}
      <header
        className="sticky top-0 z-30 border-b bg-[var(--color-fondo)]/90 backdrop-blur"
        style={bordeSuave}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span
              className="flex size-10 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: "var(--color-primario)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
              >
                <path d="m6.5 6.5 11 11" />
                <path d="m21 21-1-1" />
                <path d="m3 3 1 1" />
                <path d="m18 22 4-4" />
                <path d="m2 6 4-4" />
                <path d="m3 10 7-7" />
                <path d="m14 21 7-7" />
              </svg>
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              Power<span style={{ color: "var(--color-primario)" }}>Gym</span>
            </span>
          </Link>

          <div className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#hero" className="hover:opacity-70">
              Inicio
            </a>
            {secciones.galeria && (
              <a href="#galeria" className="hover:opacity-70">
                Instalaciones
              </a>
            )}
            {secciones.precios && (
              <a href="#precios" className="hover:opacity-70">
                Planes
              </a>
            )}
            <a href="#contacto" className="hover:opacity-70">
              Contacto
            </a>
          </div>

          <Link
            href="/dashboard"
            className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--color-primario)" }}
          >
            Abrir panel →
          </Link>
        </nav>
      </header>

      {/* Hero */}
      {secciones.hero && (
        <section id="hero" className="relative overflow-hidden px-6 py-20">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 20% 10%, color-mix(in srgb, var(--color-primario) 16%, transparent), transparent 70%), radial-gradient(45% 45% at 90% 20%, color-mix(in srgb, var(--color-acento) 18%, transparent), transparent 70%)",
            }}
          />
          <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--color-primario) 10%, transparent)",
                  color: "var(--color-primario)",
                }}
              >
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: "var(--color-acento)" }}
                />
                Bienvenido a PowerGym
              </span>
              <h1
                id="titulo"
                className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl"
              >
                {textos.titulo}
              </h1>
              <p
                id="subtitulo"
                className="mt-4 max-w-xl text-lg opacity-75"
              >
                {textos.subtitulo}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {secciones.precios ? (
                  <a
                    href="#precios"
                    className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "var(--color-primario)" }}
                  >
                    Ver planes
                  </a>
                ) : (
                  <a
                    href="#contacto"
                    className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "var(--color-primario)" }}
                  >
                    Agenda una visita
                  </a>
                )}
                {secciones.galeria && (
                  <a
                    href="#galeria"
                    className="rounded-xl border px-6 py-3 text-sm font-semibold transition-colors hover:opacity-80"
                    style={{
                      borderColor: "var(--color-primario)",
                      color: "var(--color-primario)",
                    }}
                  >
                    Conoce el gym
                  </a>
                )}
              </div>
            </div>

            <div
              className="grid w-full max-w-sm grid-cols-2 gap-3 rounded-3xl border p-4"
              style={bordeSuave}
            >
              {[
                ["+1,200", "socios activos"],
                ["35", "clases al mes"],
                ["6:00", "apertura"],
                ["24/7", "área VIP"],
              ].map(([dato, etiqueta]) => (
                <div
                  key={etiqueta}
                  className="rounded-2xl p-4"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--color-primario) 6%, transparent)",
                  }}
                >
                  <p
                    className="text-2xl font-extrabold"
                    style={{ color: "var(--color-primario)" }}
                  >
                    {dato}
                  </p>
                  <p className="text-xs opacity-70">{etiqueta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Galería / instalaciones */}
      {secciones.galeria && (
        <section id="galeria" className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10 max-w-2xl">
            <p
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-primario)" }}
            >
              Instalaciones
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Todo lo que necesitas para entrenar
            </h2>
            <p className="mt-3 opacity-70">
              Espacios diseñados para rendir: fuerza, cardio y clases grupales
              en un mismo lugar.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {servicios.map((s) => (
              <article
                key={s.titulo}
                className="rounded-2xl border p-6 transition-transform hover:-translate-y-1"
                style={bordeSuave}
              >
                <div
                  className="mb-4 flex size-12 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--color-primario) 12%, transparent)",
                    color: "var(--color-primario)",
                  }}
                >
                  {s.icono}
                </div>
                <h3 className="text-lg font-semibold">{s.titulo}</h3>
                <p className="mt-2 text-sm opacity-70">{s.texto}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Precios */}
      {secciones.precios && (
        <section
          id="precios"
          className="px-6 py-16"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--color-primario) 5%, transparent)",
          }}
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 max-w-2xl">
              <p
                className="text-sm font-semibold uppercase tracking-widest"
                style={{ color: "var(--color-primario)" }}
              >
                Planes
              </p>
              <h2 className="mt-2 text-3xl font-bold">
                Elige el plan que va contigo
              </h2>
              <p className="mt-3 opacity-70">
                Sin contratos forzosos. Cambia o cancela cuando quieras.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {planes.map((p) => (
                <article
                  key={p.nombre}
                  className="relative rounded-2xl border bg-[var(--color-fondo)] p-6"
                  style={
                    p.destacado
                      ? { borderColor: "var(--color-primario)", borderWidth: 2 }
                      : bordeSuave
                  }
                >
                  {p.destacado && (
                    <span
                      className="absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-semibold text-white"
                      style={{ backgroundColor: "var(--color-acento)" }}
                    >
                      Más popular
                    </span>
                  )}
                  <h3 className="text-lg font-semibold">{p.nombre}</h3>
                  <p className="mt-3">
                    <span className="text-4xl font-extrabold">{p.precio}</span>{" "}
                    <span className="text-sm opacity-60">{p.periodo}</span>
                  </p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {p.beneficios.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span
                          className="mt-0.5"
                          style={{ color: "var(--color-primario)" }}
                        >
                          ✓
                        </span>
                        <span className="opacity-80">{b}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contacto"
                    className="mt-6 block rounded-xl px-4 py-3 text-center text-sm font-semibold"
                    style={
                      p.destacado
                        ? {
                            backgroundColor: "var(--color-primario)",
                            color: "#fff",
                          }
                        : {
                            border: "1px solid var(--color-primario)",
                            color: "var(--color-primario)",
                          }
                    }
                  >
                    Quiero este plan
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contacto */}
      {secciones.contacto && (
        <section id="contacto" className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p
                className="text-sm font-semibold uppercase tracking-widest"
                style={{ color: "var(--color-primario)" }}
              >
                Contacto
              </p>
              <h2 className="mt-2 text-3xl font-bold">Ven a conocernos</h2>
              <p className="mt-3 opacity-70">
                Escríbenos o visítanos. Nuestro equipo te ayuda a elegir el plan
                ideal y te da un tour por las instalaciones.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <p className="flex items-center gap-3">
                  <span
                    className="flex size-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--color-primario) 12%, transparent)",
                      color: "var(--color-primario)",
                    }}
                  >
                    ✆
                  </span>
                  <span>
                    <span className="block font-semibold">Teléfono</span>
                    <span className="opacity-70">+52 644 123 4567</span>
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <span
                    className="flex size-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--color-primario) 12%, transparent)",
                      color: "var(--color-primario)",
                    }}
                  >
                    ✉
                  </span>
                  <span>
                    <span className="block font-semibold">Correo</span>
                    <span className="opacity-70">hola@powergym.com</span>
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <span
                    className="flex size-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--color-primario) 12%, transparent)",
                      color: "var(--color-primario)",
                    }}
                  >
                    ⌖
                  </span>
                  <span>
                    <span className="block font-semibold">Dirección</span>
                    <span className="opacity-70">
                      Av. Universidad 123, Col. Centro
                    </span>
                  </span>
                </p>
              </div>
            </div>

            <div
              className="rounded-3xl border p-8"
              style={bordeSuave}
            >
              <h3 className="text-xl font-bold">Horarios</h3>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  ["Lunes a viernes", "5:00 – 23:00"],
                  ["Sábado", "6:00 – 20:00"],
                  ["Domingo", "8:00 – 14:00"],
                  ["Área VIP", "24/7 con acceso"],
                ].map(([d, h]) => (
                  <div
                    key={d}
                    className="flex items-center justify-between border-b pb-2"
                    style={bordeSuave}
                  >
                    <dt className="opacity-70">{d}</dt>
                    <dd className="font-semibold">{h}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="mailto:hola@powergym.com"
                className="mt-6 block rounded-xl px-4 py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "var(--color-primario)" }}
              >
                Escríbenos
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Pie */}
      <footer
        id="pie"
        className="border-t px-6 py-8 text-center text-sm opacity-70"
        style={bordeSuave}
      >
        {textos.pie}
      </footer>
    </div>
  );
}
