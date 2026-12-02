
import Accueil from "@/components/sections/Accueil";

export default function Home() {
  return (
    <>
      <section>
        <Accueil />
   <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-nuit/15 blur-3xl"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-10 [background-image:radial-gradient(#0b1a4a_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-fond"
  />
    </section>

      <section id="projets" className="mx-auto min-h-[80vh] max-w-5xl px-6 py-16">
        <h2 className="text-3xl font-bold">Projets</h2>
      </section>

      <section id="parcours" className="mx-auto min-h-[80vh] max-w-5xl px-6 py-16">
        <h2 className="text-3xl font-bold">Mon parcours</h2>
      </section>

      <section id="contact" className="mx-auto min-h-[80vh] max-w-5xl px-6 py-16">
        <h2 className="text-3xl font-bold">Contact</h2>
      </section>
    </>
  );
}