import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function Accueil() {
  return (
    <section id="accueil" className="w-full px-6 py-16 md:px-8 md:py-24">
      <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:justify-between">
        <div className="flex max-w-xl flex-col items-start gap-5">
          <Reveal direction="left" delay={0}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-principal-fonce">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-principal"
                />
                Disponible pour de nouveaux projets
              </span>
              <span className="text-sm text-secondaire">Limoges, France</span>
            </div>
          </Reveal>

          <Reveal direction="left" delay={100}>
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Grâce de Dieu PAMBE TCHEPNOU
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="max-w-[60rem] text-base leading-relaxed text-secondaire md:text-lg">
              Étudiante en Master Architecture et Développement Logiciel,
              3iL Ingénieurs, Limoges.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <p className="text-lg text-secondaire">
              Je conçois des applications web fiables et évolutives, de
              l&apos;analyse du besoin à la mise en production.
            </p>
          </Reveal>

          <Reveal delay={400}>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projets"
                className="inline-flex min-h-11 items-center rounded-xl bg-principal px-6 py-3 font-semibold text-white hover:bg-principal-fonce"
              >
                Voir mes projets
              </a>
              <a
                href="/cv-grace-pambe.pdf"
                download
                className="inline-flex min-h-11 items-center rounded-xl border-2 border-principal px-6 py-3 font-semibold text-principal-fonce hover:bg-indigo-50"
              >
                Télécharger mon CV
              </a>
            </div>
          </Reveal>

          <Reveal delay={500}>
            <ul className="flex items-center gap-3">
              <li>
                <a
                  href="https://github.com/TchepnouGrace6"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (s'ouvre dans un nouvel onglet)"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-surface text-encre hover:bg-indigo-50"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/TON-PROFIL"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (s'ouvre dans un nouvel onglet)"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-surface text-encre hover:bg-indigo-50"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal direction="right" delay={300} className="shrink-0">
          <div className="relative mb-6 mr-6 md:mb-6 md:mr-16 lg:mr-32 xl:mr-56">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 bg-nuit md:translate-x-6 md:translate-y-6"
            />
            <Image
              src="/grace.jpg"
              alt="Portrait de Grâce Pambe"
              width={600}
              height={600}
              priority
              className="relative aspect-square h-64 w-64 object-cover md:h-150 md:w-100"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}