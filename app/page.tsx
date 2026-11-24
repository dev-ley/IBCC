
"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

const WHATSAPP_LINK =
  "https://wa.me/5521979539971?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20a%20Igreja%20Batista%20Central%20em%20Cer%C3%A2mica.";

const INSTAGRAM_LINK = "https://www.instagram.com/ibc_ceramica/";

const YOUTUBE_LINK = "https://www.youtube.com/@ibcceramica/videos";

const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=Estrada+Velha+de+Sao+Jose+593+Ponto+Chic+Nova+Iguacu+RJ";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Nossa Igreja", href: "#igreja" },
  { label: "Em que Cremos", href: "/em-que-cremos" },
  { label: "Pregações", href: "#pregacoes" },
  { label: "Estudos", href: "#estudos" },
  { label: "Comunidade", href: "#comunidade" },
];

const sermons = [
  {
    title: "A mão da providência divina",
    reference: "Atos 18.1-17",
    preacher: "Pr. Filipe Rodrigues",
    videoId: "LUQVGAFHw0k",
    category: "Exposição bíblica",
  },
  {
    title: "Duas criações, duas naturezas",
    reference: "João 1.1-3",
    preacher: "Pr. Thiago Andrade",
    videoId: "SOdfR6TLeb8",
    category: "Exposição bíblica",
  },
  {
    title: "Por que tanto tumulto no caminho?",
    reference: "Atos 19.23-41",
    preacher: "Pr. Filipe Rodrigues",
    videoId: "uX3kOz7cmiM",
    category: "Exposição bíblica",
  },
];

const articles = [
  {
    category: "Doutrina",
    title: "Por que somos uma igreja de convicção reformada?",
    text: "Conheça as convicções bíblicas que orientam nossa compreensão da fé cristã.",
    href: "#fe",
  },
  {
    category: "Escrituras",
    title: "A importância da Palavra de Deus na vida da igreja",
    text: "A centralidade das Escrituras na adoração, no ensino e na vida cotidiana.",
    href: "#igreja",
  },
  {
    category: "Vida cristã",
    title: "O significado de viver para a glória de Deus",
    text: "Uma reflexão sobre nossa vocação como cristãos em todas as áreas da vida.",
    href: "#comunidade",
  },
];

function handleUnderConstruction(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();

  window.alert(
    "Esta página está em construção. Em breve teremos novidades!"
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f6f0] text-[#302923]">
      {/* CABEÇALHO */}
      <header className="border-b border-[#ded7c9] bg-[#f8f6f0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="#inicio" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center border border-[#a58b65] text-[#512d32]">
              <span className="font-serif text-2xl">✝</span>
            </div>

            <div>
              <p className="font-serif text-lg font-semibold leading-tight text-[#512d32]">
                Igreja Batista
              </p>
              <p className="text-xs tracking-[0.16em] text-[#71675c]">
                CENTRAL EM CERÂMICA
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-[#514940] transition-colors hover:text-[#512d32]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#visite"
            className="hidden border border-[#512d32] px-5 py-3 text-sm font-medium text-[#512d32] transition-colors hover:bg-[#512d32] hover:text-white md:inline-block"
          >
            Faça-nos uma visita
          </Link>

          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none border border-[#ded7c9] px-4 py-2 text-sm text-[#512d32]">
              Menu ☰
            </summary>

            <nav className="absolute right-0 top-12 z-50 flex w-60 flex-col border border-[#ded7c9] bg-[#f8f6f0] p-3 shadow-lg">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="border-b border-[#e8e1d5] px-3 py-3 text-sm hover:bg-[#eee8dc]"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="#visite"
                className="px-3 py-3 text-sm font-semibold text-[#512d32]"
              >
                Faça-nos uma visita
              </Link>
            </nav>
          </details>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="border-b border-[#ded7c9]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#a58b65]" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8b7556]">
                Igreja Batista de convicção reformada
              </p>
            </div>

            <h1 className="max-w-2xl font-serif text-4xl leading-[1.2] text-[#382025] sm:text-5xl lg:text-6xl">
              Uma igreja firmada nas Escrituras, centrada em Cristo e
              comprometida com o Evangelho.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#71675c]">
              Reunidos pela graça de Deus, vivemos para conhecer, proclamar e
              glorificar a Jesus Cristo, tendo a Palavra de Deus como fundamento
              da nossa fé e prática.
            </p>

            <div className="mt-9 border-l-2 border-[#a58b65] py-1 pl-5">
              <p className="font-serif text-lg italic leading-8 text-[#514940]">
                "Nós pregamos a Cristo crucificado."
              </p>
              <p className="mt-2 text-xs font-semibold tracking-[0.18em] text-[#8b7556]">
                1 CORÍNTIOS 1:23
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#igreja"
                className="bg-[#512d32] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#382025]"
              >
                Conheça nossa igreja
              </Link>

              <Link
                href="/em-que-cremos"
                className="border border-[#b9ad9a] px-7 py-4 text-sm font-medium text-[#512d32] transition-colors hover:border-[#512d32]"
              >
                Descubra em que cremos
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -bottom-5 -left-5 hidden h-full w-full border border-[#b9a78b] lg:block" />

            <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e0d3]">
              <img
                src="https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=1200&q=85"
                alt="Interior de uma igreja tradicional"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-[#382025]/10" />

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#211b18]/80 to-transparent p-8 pt-24">
                <p className="font-serif text-2xl italic text-white">
                  Soli Deo Gloria
                </p>
                <p className="mt-2 text-xs tracking-[0.2em] text-white/80">
                  SOMENTE A DEUS A GLÓRIA
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APRESENTAÇÃO */}
      <section id="igreja" className="bg-[#eee9df]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7556]">
              Quem somos
            </p>

            <h2 className="mt-5 font-serif text-3xl leading-tight text-[#382025] sm:text-4xl">
              Uma comunidade reunida em torno de Cristo e de sua Palavra.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#71675c]">
            <p>
              Somos a Igreja Batista Central em Cerâmica, uma igreja batista
              de convicção reformada que busca viver de acordo com os
              ensinamentos das Escrituras Sagradas.
            </p>

            <p>
              Cremos que a igreja pertence a Cristo e que sua missão deve
              estar fundamentada na verdade do Evangelho. Desejamos crescer
              juntos no conhecimento de Deus, na comunhão entre os irmãos
              e no compromisso de anunciar as boas-novas de Jesus Cristo.
            </p>

            <p className="font-serif italic text-[#512d32]">
              Nós pregamos a Cristo crucificado.
            </p>

            <Link
              href="/em-que-cremos"
              className="inline-flex items-center gap-3 border-b border-[#a58b65] pb-2 text-sm font-semibold text-[#512d32] hover:text-[#8b7556]"
            >
              Conheça nossas convicções <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CONFISSÃO DE FÉ */}
      <section id="fe" className="bg-[#382025] text-[#f8f6f0]">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c5ad84]">
            Nossa declaração doutrinária
          </p>

          <h2 className="mt-6 font-serif text-3xl leading-tight sm:text-5xl">
            Confissão de Fé Batista de 1689
          </h2>

          <div className="mx-auto my-8 h-px w-20 bg-[#a58b65]" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-[#e0d5c9]">
            Nossa fé está fundamentada nas Escrituras Sagradas. Como batistas
            de convicção reformada, reconhecemos na Confissão de Fé Batista de
            1689 uma exposição histórica e fiel das doutrinas bíblicas que
            professamos.
          </p>

          <p className="mt-5 font-serif text-lg italic text-[#c5ad84]">
            Sola Scriptura. Solus Christus. Sola Gratia. Sola Fide. Soli Deo
            Gloria.
          </p>

          <Link
            href="/em-que-cremos"
            className="mt-10 inline-block border border-[#c5ad84] px-7 py-4 text-sm font-medium text-[#f8f6f0] transition-colors hover:bg-[#f8f6f0] hover:text-[#382025]"
          >
            Leia em que cremos
          </Link>
        </div>
      </section>

      {/* PREGAÇÕES */}
      <section
        id="pregacoes"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7556]">
              Alimentando a fé
            </p>

            <h2 className="mt-4 font-serif text-3xl text-[#382025] sm:text-4xl">
              Pregações e mensagens
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-[#71675c]">
              O ensino fiel da Palavra de Deus é essencial para a edificação
              da igreja e o crescimento na graça de Cristo.
            </p>
          </div>

          <a
            href={YOUTUBE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[#512d32] hover:text-[#8b7556]"
          >
            Todas as pregações →
          </a>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {sermons.map((sermon) => (
            <a
              key={sermon.videoId}
              href={`https://www.youtube.com/watch?v=${sermon.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-[#ded7c9] bg-[#fbfaf6] transition-all duration-300 hover:-translate-y-1 hover:border-[#b9a78b] hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#e9e1d5]">
                <img
                  src={`https://img.youtube.com/vi/${sermon.videoId}/hqdefault.jpg`}
                  alt={`Capa da pregação: ${sermon.title}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-[#211b18]/0 transition-colors group-hover:bg-[#211b18]/20">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#512d32]/90 text-white shadow-lg transition-transform group-hover:scale-110">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-1 h-6 w-6"
                      aria-hidden="true"
                    >
                      <path d="M8 5.5v13l10-6.5z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8b7556]">
                  {sermon.category}
                </p>

                <h3 className="mt-4 font-serif text-xl leading-snug text-[#382025] transition-colors group-hover:text-[#76504c]">
                  {sermon.title}
                </h3>

                <p className="mt-3 text-sm font-medium text-[#71675c]">
                  {sermon.reference}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#e5ded2] pt-4">
                  <p className="text-xs text-[#8b7556]">
                    {sermon.preacher}
                  </p>

                  <span className="text-sm text-[#512d32]">
                    Assistir →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ESCOLA BÍBLICA */}
      <section className="bg-[#eee9df]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div className="order-2 overflow-hidden lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=85"
              alt="Bíblia aberta para estudo"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7556]">
              Formação cristã
            </p>

            <h2 className="mt-5 font-serif text-3xl leading-tight text-[#382025] sm:text-4xl">
              Crescendo juntos no conhecimento da Palavra.
            </h2>

            <p className="mt-6 leading-8 text-[#71675c]">
              A Escola Bíblica Dominical é um espaço dedicado ao ensino
              sistemático das Escrituras, ao aprendizado da sã doutrina e ao
              amadurecimento da fé cristã.
            </p>

            <p className="mt-4 leading-8 text-[#71675c]">
              Nossos encontros acontecem todos os domingos, às 9h. Será uma
              alegria receber você e sua família para estudar conosco.
            </p>

            <Link
              href="#"
              onClick={handleUnderConstruction}
              className="mt-8 inline-block bg-[#512d32] px-7 py-4 text-sm font-medium text-white hover:bg-[#382025]"
            >
              Conheça nossa escola bíblica
            </Link>
          </div>
        </div>
      </section>

      {/* ARTIGOS E ESTUDOS */}
      <section
        id="estudos"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7556]">
              Leitura e reflexão
            </p>

            <h2 className="mt-4 font-serif text-3xl text-[#382025] sm:text-4xl">
              Artigos e estudos
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-[#71675c]">
              Conteúdos para aprofundar o conhecimento bíblico e fortalecer
              nossa caminhada cristã.
            </p>
          </div>

          <a
            href="#"
            onClick={handleUnderConstruction}
            className="text-sm font-semibold text-[#512d32] hover:text-[#8b7556]"
          >
            Ver todos os artigos →
          </a>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.title}
              className="border-t-2 border-[#a58b65] pt-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8b7556]">
                {article.category}
              </p>

              <h3 className="mt-4 font-serif text-2xl leading-snug text-[#382025]">
                {article.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#71675c]">
                {article.text}
              </p>

              <Link
                href="#"
                onClick={handleUnderConstruction}
                className="mt-6 inline-block text-sm font-semibold text-[#512d32] hover:text-[#8b7556]"
              >
                Continuar lendo →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* COMUNIDADE */}
      <section id="comunidade" className="bg-[#382025] text-[#f8f6f0]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c5ad84]">
              Vida em comunidade
            </p>

            <h2 className="mt-5 font-serif text-3xl sm:text-4xl">
              A fé também é vivida em comunhão.
            </h2>

            <p className="mt-5 leading-8 text-[#e0d5c9]">
              Somos chamados a caminhar juntos, servindo uns aos outros,
              crescendo em amor e perseverando na comunhão dos santos.
            </p>
          </div>

          <div className="mt-14 grid gap-px bg-[#6c5150] sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Cultos",
                text: "Domingos às 10h e 19h15. Quartas-feiras às 20h.",
                href: "#visite",
                construction: false,
              },
              {
                number: "02",
                title: "Escola Bíblica",
                text: "Participe dos nossos encontros aos domingos, às 9h.",
                href: "#",
                construction: true,
              },
              {
                number: "03",
                title: "Instagram",
                text: "Acompanhe as notícias, publicações e atividades da igreja.",
                href: INSTAGRAM_LINK,
                construction: false,
              },
              {
                number: "04",
                title: "Fale conosco",
                text: "Entre em contato conosco pelo WhatsApp.",
                href: WHATSAPP_LINK,
                construction: false,
              },
            ].map((item) => (
              <Link
                key={item.number}
                href={item.href}
                onClick={
                  item.construction ? handleUnderConstruction : undefined
                }
                target={
                  item.href.startsWith("http") ? "_blank" : undefined
                }
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="bg-[#382025] p-8 transition-colors hover:bg-[#492a30]"
              >
                <p className="font-serif text-sm text-[#c5ad84]">
                  {item.number}
                </p>

                <h3 className="mt-7 font-serif text-xl">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-[#d0c2b7]">
                  {item.text}
                </p>

                <p className="mt-7 text-sm text-[#c5ad84]">
                  Saiba mais →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* VISITE-NOS */}
      <section id="visite" className="bg-[#eee9df]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7556]">
              Será uma alegria receber você
            </p>

            <h2 className="mt-5 font-serif text-3xl leading-tight text-[#382025] sm:text-4xl">
              Venha nos conhecer.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-[#71675c]">
              Gostaríamos de receber você e sua família para juntos adorarmos
              a Deus, ouvirmos sua Palavra e desfrutarmos da comunhão cristã.
            </p>

            <div className="mt-8 space-y-5 border-l-2 border-[#a58b65] py-1 pl-5">
              <div>
                <p className="font-serif text-lg text-[#382025]">
                  Domingos
                </p>
                <p className="mt-1 text-sm text-[#71675c]">
                  Escola Bíblica Dominical: 9h
                </p>
                <p className="text-sm text-[#71675c]">
                  Cultos: 10h e 19h15
                </p>
              </div>

              <div>
                <p className="font-serif text-lg text-[#382025]">
                  Quartas-feiras
                </p>
                <p className="mt-1 text-sm text-[#71675c]">
                  Culto: 20h
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#512d32] px-7 py-4 text-sm font-medium text-white hover:bg-[#382025]"
              >
                Fale conosco pelo WhatsApp
              </Link>

              <Link
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#b9ad9a] px-7 py-4 text-sm font-medium text-[#512d32] hover:border-[#512d32]"
              >
                Como chegar
              </Link>
            </div>
          </div>

          <div className="flex min-h-72 flex-col justify-center border border-[#d5cbbb] bg-[#f8f6f0] p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7556]">
              Nossa igreja
            </p>

            <h3 className="mt-5 font-serif text-2xl text-[#382025]">
              Igreja Batista Central em Cerâmica
            </h3>

            <p className="mt-5 leading-7 text-[#71675c]">
              Estrada Velha de São José, 593
              <br />
              Ponto Chic
              <br />
              Nova Iguaçu – RJ
            </p>

            <div className="mt-7 border-t border-[#ded7c9] pt-6">
              <p className="text-sm text-[#71675c]">
                WhatsApp: (21) 97953-9971
              </p>

              <Link
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-[#512d32] hover:text-[#8b7556]"
              >
                Instagram: @ibc_ceramica →
              </Link>
            </div>

            <div className="mt-7 border-t border-[#ded7c9] pt-6">
              <p className="font-serif italic text-[#512d32]">
                "Porque dele, e por meio dele, e para ele são todas as coisas."
              </p>
              <p className="mt-2 text-xs tracking-[0.15em] text-[#8b7556]">
                ROMANOS 11:36
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#292522] text-[#e8e0d5]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center border border-[#a58b65]">
                  <span className="font-serif text-2xl text-[#c5ad84]">
                    ✝
                  </span>
                </div>

                <div>
                  <p className="font-serif text-lg text-white">
                    Igreja Batista
                  </p>
                  <p className="text-xs tracking-[0.16em] text-[#c5ad84]">
                    CENTRAL EM CERÂMICA
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#b9aea2]">
                Nós pregamos a Cristo crucificado. Uma igreja firmada nas
                Escrituras, centrada em Cristo e comprometida com o Evangelho.
              </p>

              <Link
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm text-[#c5ad84] hover:text-white"
              >
                Instagram @ibc_ceramica →
              </Link>
            </div>

            <div>
              <h3 className="font-serif text-lg text-white">Navegação</h3>

              <div className="mt-5 flex flex-col gap-3 text-sm text-[#b9aea2]">
                {navigation.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="hover:text-[#c5ad84]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg text-white">Nossa fé</h3>

              <div className="mt-5 flex flex-col gap-3 text-sm text-[#b9aea2]">
                <Link
                  href="/em-que-cremos"
                  className="hover:text-[#c5ad84]"
                >
                  Confissão de Fé de 1689
                </Link>

                <Link
                  href="#"
                  onClick={handleUnderConstruction}
                  className="hover:text-[#c5ad84]"
                >
                  Pregações
                </Link>

                <Link
                  href="#"
                  onClick={handleUnderConstruction}
                  className="hover:text-[#c5ad84]"
                >
                  Artigos e estudos
                </Link>

                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c5ad84]"
                >
                  Contato
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#51443d] pt-7 text-xs text-[#a99d91] md:flex-row">
            <p>
              © Igreja Batista Central em Cerâmica. Todos os direitos
              reservados.
            </p>

            <p className="font-serif italic text-[#c5ad84]">
              Soli Deo Gloria
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
