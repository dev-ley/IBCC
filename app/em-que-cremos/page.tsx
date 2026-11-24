
import Link from "next/link";

const beliefs = [
  {
    number: "01",
    title: "As Escrituras Sagradas",
    subtitle: "Nossa única regra de fé e prática",
    verses: "2 Timóteo 3:16–17; 2 Pedro 1:20–21; Salmos 119:105",
    paragraphs: [
      "Cremos que a Bíblia Sagrada, composta pelo Antigo e pelo Novo Testamento, é a Palavra de Deus, divinamente inspirada, verdadeira e inteiramente digna de confiança.",
      "As Escrituras são a autoridade suprema para nossa fé, doutrina e prática. Nenhuma tradição, experiência ou autoridade humana está acima daquilo que Deus revelou em sua Palavra.",
      "Por isso, buscamos submeter nossa vida individual e comunitária ao ensino das Escrituras, procurando conhecer, obedecer e proclamar a verdade de Deus.",
    ],
  },
  {
    number: "02",
    title: "O Deus Triúno",
    subtitle: "Um só Deus, eternamente existente em três pessoas",
    verses: "Deuteronômio 6:4; Mateus 28:19; 2 Coríntios 13:13",
    paragraphs: [
      "Cremos em um único Deus, vivo e verdadeiro, eterno, infinito, soberano, santo, justo, misericordioso e perfeito em todos os seus atributos.",
      "Esse único Deus subsiste eternamente em três pessoas distintas: o Pai, o Filho e o Espírito Santo. As três pessoas são igualmente Deus, possuem a mesma essência divina e são dignas da mesma adoração e glória.",
      "Deus é o Criador, Sustentador e Senhor de todas as coisas. Tudo existe por sua vontade e para a manifestação de sua glória.",
    ],
  },
  {
    number: "03",
    title: "A Criação e a Providência",
    subtitle: "Deus governa soberanamente todas as coisas",
    verses: "Gênesis 1:1; Salmos 103:19; Colossenses 1:16–17",
    paragraphs: [
      "Cremos que Deus criou todas as coisas do nada, segundo sua perfeita sabedoria e vontade. Toda a criação depende dele e existe para a sua glória.",
      "Cremos também que Deus sustenta, governa e dirige todas as coisas por sua providência, de maneira santa, sábia e soberana.",
      "Nada acontece fora do conhecimento e do governo de Deus. Sua soberania, entretanto, não elimina a responsabilidade moral das criaturas.",
    ],
  },
  {
    number: "04",
    title: "A Humanidade e o Pecado",
    subtitle: "Criados à imagem de Deus, caídos em Adão",
    verses: "Gênesis 1:26–27; Romanos 3:23; Romanos 5:12",
    paragraphs: [
      "Cremos que Deus criou o ser humano à sua imagem e semelhança, homem e mulher, com dignidade, responsabilidade e propósito diante do Criador.",
      "Por meio da desobediência de Adão, o pecado entrou no mundo, trazendo condenação e morte. Toda a humanidade, descendente de Adão, encontra-se caída em pecado e incapaz de alcançar a salvação por seus próprios méritos.",
      "O pecado afeta toda a existência humana e nos torna dependentes da graça de Deus para a reconciliação com ele.",
    ],
  },
  {
    number: "05",
    title: "Jesus Cristo",
    subtitle: "O único Mediador entre Deus e os homens",
    verses: "João 1:1–14; Colossenses 1:15–20; 1 Timóteo 2:5",
    paragraphs: [
      "Cremos que Jesus Cristo é o Filho eterno de Deus, verdadeiro Deus e verdadeiro homem. Foi concebido pelo Espírito Santo, nasceu da virgem Maria e viveu uma vida perfeitamente santa e sem pecado.",
      "Cremos que sua morte na cruz foi um sacrifício substitutivo e suficiente pelos pecados de seu povo. Ele suportou a condenação que merecíamos, reconciliando-nos com Deus.",
      "Cremos que Cristo ressuscitou corporalmente ao terceiro dia, ascendeu aos céus e está assentado à direita do Pai, intercedendo por seu povo. Ele é o único Salvador e Mediador entre Deus e os homens.",
    ],
  },
  {
    number: "06",
    title: "A Salvação pela Graça",
    subtitle: "Salvos pela graça, mediante a fé em Cristo",
    verses: "Efésios 2:8–10; Romanos 3:24–26; Tito 3:4–7",
    paragraphs: [
      "Cremos que a salvação é inteiramente uma obra da graça de Deus, fundamentada na obra perfeita de Jesus Cristo e não em méritos ou esforços humanos.",
      "Deus, em sua graça, chama eficazmente pecadores à salvação, concede-lhes novo nascimento e os conduz ao arrependimento e à fé em Jesus Cristo.",
      "Somos justificados somente pela fé, não porque a fé seja um mérito, mas porque recebemos, por meio dela, a justiça de Cristo. A salvação também envolve adoção, santificação e a esperança da glorificação.",
      "As boas obras não são a causa da nossa salvação, mas seu fruto necessário na vida daqueles que foram alcançados pela graça de Deus.",
    ],
  },
  {
    number: "07",
    title: "O Espírito Santo",
    subtitle: "Aquele que regenera, habita e santifica o povo de Deus",
    verses: "João 14:16–17; João 16:13–14; Romanos 8:9–14",
    paragraphs: [
      "Cremos que o Espírito Santo é Deus, a terceira pessoa da Trindade, que aplica aos eleitos os benefícios da obra de Cristo.",
      "É o Espírito quem convence do pecado, regenera o coração, concede fé, habita nos cristãos e os capacita a viver em santidade.",
      "Ele conduz a igreja à verdade das Escrituras e concede dons para a edificação do corpo de Cristo, sempre para a glória de Deus.",
    ],
  },
  {
    number: "08",
    title: "A Igreja",
    subtitle: "O povo de Deus, corpo de Cristo",
    verses: "Mateus 16:18; Atos 2:42–47; Efésios 2:19–22",
    paragraphs: [
      "Cremos que a igreja é a comunidade daqueles que foram chamados por Deus, redimidos por Cristo e unidos pelo Espírito Santo.",
      "Cristo é o cabeça da igreja. Ela existe para adorar a Deus, proclamar o Evangelho, ensinar as Escrituras, exercer comunhão, servir ao próximo e fazer discípulos.",
      "Reconhecemos a importância da igreja local, na qual os cristãos se reúnem regularmente para a adoração, o ensino da Palavra, a oração, a comunhão e a prática das ordenanças instituídas por Cristo.",
    ],
  },
  {
    number: "09",
    title: "O Batismo e a Ceia do Senhor",
    subtitle: "As ordenanças instituídas por Jesus Cristo",
    verses: "Mateus 28:19–20; Romanos 6:3–4; 1 Coríntios 11:23–26",
    paragraphs: [
      "Cremos que Cristo instituiu duas ordenanças para sua igreja: o batismo e a Ceia do Senhor.",
      "O batismo é destinado àqueles que professam arrependimento e fé em Jesus Cristo. É realizado mediante imersão em água, simbolizando a união do cristão com Cristo em sua morte, sepultamento e ressurreição.",
      "A Ceia do Senhor é uma ordenança na qual a igreja, reunida, recorda e anuncia a morte de Cristo até que ele venha. O pão e o cálice representam seu corpo e seu sangue, sendo recebidos com fé pelos participantes.",
      "Essas ordenanças não são meios de conquistar a salvação, mas expressões de obediência e sinais da graça de Deus para seu povo.",
    ],
  },
  {
    number: "10",
    title: "A Vida Cristã",
    subtitle: "Vivendo para a glória de Deus",
    verses: "Romanos 12:1–2; Gálatas 5:22–25; 1 Pedro 1:15–16",
    paragraphs: [
      "Cremos que aqueles que foram salvos por Cristo são chamados a viver uma vida de santidade, amor, obediência e serviço.",
      "A vida cristã é marcada pelo crescimento contínuo na graça, pela transformação da mente segundo a Palavra de Deus e pela dependência do Espírito Santo.",
      "Somos chamados a amar a Deus acima de todas as coisas, amar o próximo, servir uns aos outros e testemunhar fielmente o Evangelho em todas as áreas da vida.",
    ],
  },
  {
    number: "11",
    title: "A Segunda Vinda de Cristo",
    subtitle: "Nossa esperança está no retorno glorioso do Senhor",
    verses: "Mateus 24:30–31; Atos 1:11; 1 Tessalonicenses 4:16–17",
    paragraphs: [
      "Cremos que Jesus Cristo voltará pessoalmente, visivelmente e em glória, no tempo determinado pelo Pai.",
      "Aguardamos a ressurreição dos mortos e o juízo final, quando todos comparecerão diante de Deus. Os salvos desfrutarão da vida eterna na presença do Senhor, enquanto os que permanecerem em seus pecados enfrentarão a justa condenação.",
      "Cremos na consumação do Reino de Deus, em novos céus e nova terra, onde habitará a justiça e o povo redimido viverá eternamente na presença de Deus.",
    ],
  },
];

export default function EmQueCremos() {
  return (
    <main className="min-h-screen bg-[#f8f6f0] text-[#302923]">
      {/* CABEÇALHO */}
      <header className="border-b border-[#ded7c9] bg-[#f8f6f0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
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
            <Link href="/" className="text-sm text-[#514940] hover:text-[#512d32]">
              Início
            </Link>
            <Link href="/#igreja" className="text-sm text-[#514940] hover:text-[#512d32]">
              Nossa Igreja
            </Link>
            <Link href="/em-que-cremos" className="text-sm font-semibold text-[#512d32]">
              Em que Cremos
            </Link>
            <Link href="/#pregacoes" className="text-sm text-[#514940] hover:text-[#512d32]">
              Pregações
            </Link>
            <Link href="/#estudos" className="text-sm text-[#514940] hover:text-[#512d32]">
              Estudos
            </Link>
          </nav>

          <Link
            href="/#visite"
            className="hidden border border-[#512d32] px-5 py-3 text-sm font-medium text-[#512d32] transition-colors hover:bg-[#512d32] hover:text-white md:inline-block"
          >
            Faça-nos uma visita
          </Link>

          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none border border-[#ded7c9] px-4 py-2 text-sm text-[#512d32]">
              Menu ☰
            </summary>

            <nav className="absolute right-0 top-12 z-50 flex w-60 flex-col border border-[#ded7c9] bg-[#f8f6f0] p-3 shadow-lg">
              <Link href="/" className="border-b border-[#e8e1d5] px-3 py-3 text-sm">
                Início
              </Link>
              <Link href="/#igreja" className="border-b border-[#e8e1d5] px-3 py-3 text-sm">
                Nossa Igreja
              </Link>
              <Link href="/em-que-cremos" className="border-b border-[#e8e1d5] px-3 py-3 text-sm font-semibold text-[#512d32]">
                Em que Cremos
              </Link>
              <Link href="/#pregacoes" className="border-b border-[#e8e1d5] px-3 py-3 text-sm">
                Pregações
              </Link>
              <Link href="/#estudos" className="border-b border-[#e8e1d5] px-3 py-3 text-sm">
                Estudos
              </Link>
              <Link href="/#visite" className="px-3 py-3 text-sm">
                Faça-nos uma visita
              </Link>
            </nav>
          </details>
        </div>
      </header>

      {/* INTRODUÇÃO */}
      <section className="border-b border-[#ded7c9]">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:py-28">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#a58b65]" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8b7556]">
              Nossa declaração de fé
            </p>
            <span className="h-px w-10 bg-[#a58b65]" />
          </div>

          <h1 className="font-serif text-4xl leading-tight text-[#382025] sm:text-5xl lg:text-6xl">
            Em que cremos
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-[#71675c]">
            Nossa fé está fundamentada na Palavra de Deus. Cremos que as
            Escrituras Sagradas são a autoridade suprema para a igreja e que
            toda a nossa doutrina e prática devem estar submetidas à sua
            verdade.
          </p>

          <div className="mx-auto mt-10 max-w-2xl border-y border-[#ded7c9] py-7">
            <p className="font-serif text-2xl italic leading-relaxed text-[#512d32]">
              "Porque decidi nada saber entre vós, senão a Jesus Cristo e
              este crucificado."
            </p>
            <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-[#8b7556]">
              1 CORÍNTIOS 2:2
            </p>
          </div>
        </div>
      </section>

      {/* DECLARAÇÃO DOUTRINÁRIA */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[280px_1fr] lg:px-10 lg:py-24">
        {/* ÍNDICE */}
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7556]">
            Nesta página
          </p>

          <h2 className="mt-4 font-serif text-2xl text-[#382025]">
            Nossas convicções
          </h2>

          <nav className="mt-7 flex flex-col border-l border-[#d8cbbb]">
            {beliefs.map((belief) => (
              <a
                key={belief.number}
                href={`#crenca-${belief.number}`}
                className="group flex items-center gap-3 py-2 pl-4 text-sm text-[#71675c] transition-colors hover:text-[#512d32]"
              >
                <span className="font-serif text-xs text-[#a58b65]">
                  {belief.number}
                </span>
                <span>{belief.title}</span>
              </a>
            ))}
          </nav>

          <div className="mt-10 border border-[#ded7c9] bg-[#eee9df] p-6">
            <p className="font-serif text-lg text-[#382025]">
              Nossa referência histórica
            </p>
            <p className="mt-3 text-sm leading-7 text-[#71675c]">
              Confissão de Fé Batista de 1689, uma exposição histórica das
              doutrinas da fé batista reformada.
            </p>
          </div>
        </aside>

        {/* CONTEÚDO */}
        <div>
          <div className="mb-14 border-b border-[#ded7c9] pb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7556]">
              Fundamento da nossa fé
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#382025] sm:text-4xl">
              A Palavra de Deus orienta tudo o que cremos e praticamos.
            </h2>

            <p className="mt-5 leading-8 text-[#71675c]">
              As declarações a seguir apresentam uma síntese das principais
              convicções doutrinárias que professamos. Elas não substituem
              as Escrituras, mas procuram expressar de maneira organizada
              aquilo que entendemos ser o ensino da Palavra de Deus.
            </p>
          </div>

          <div className="space-y-16">
            {beliefs.map((belief) => (
              <article
                key={belief.number}
                id={`crenca-${belief.number}`}
                className="scroll-mt-10"
              >
                <div className="flex items-start gap-5">
                  <span className="font-serif text-3xl text-[#a58b65]">
                    {belief.number}
                  </span>

                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8b7556]">
                      {belief.subtitle}
                    </p>

                    <h3 className="mt-2 font-serif text-2xl leading-tight text-[#382025] sm:text-3xl">
                      {belief.title}
                    </h3>
                  </div>
                </div>

                <div className="mt-7 space-y-5 border-l border-[#d8cbbb] pl-6 sm:ml-12 sm:pl-8">
                  {belief.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base leading-8 text-[#71675c]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  <div className="pt-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#a58b65]">
                      Referências bíblicas
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#514940]">
                      {belief.verses}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONFISSÃO DE 1689 */}
      <section className="bg-[#382025] text-[#f8f6f0]">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c5ad84]">
            Nossa herança confessional
          </p>

          <h2 className="mt-6 font-serif text-3xl leading-tight sm:text-5xl">
            Confissão de Fé Batista de 1689
          </h2>

          <div className="mx-auto my-8 h-px w-20 bg-[#a58b65]" />

          <p className="mx-auto max-w-3xl leading-8 text-[#e0d5c9]">
            A Confissão de Fé Batista de 1689 é um documento histórico que
            apresenta de maneira organizada as principais doutrinas
            professadas pelos batistas particulares. Ela expressa nossa
            herança teológica reformada e nos auxilia a apresentar nossas
            convicções de forma clara e sistemática.
          </p>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-[#e0d5c9]">
            Reconhecemos, contudo, que a autoridade final não pertence a
            qualquer documento histórico, mas exclusivamente à Palavra
            inspirada de Deus.
          </p>

          <p className="mt-10 font-serif text-xl italic text-[#c5ad84]">
            Sola Scriptura — Somente as Escrituras.
          </p>
        </div>
      </section>

      {/* ENCERRAMENTO */}
      <section className="bg-[#eee9df]">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7556]">
            Um convite
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight text-[#382025] sm:text-4xl">
            Venha conhecer nossa comunidade.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#71675c]">
            Se você deseja conhecer melhor nossa igreja, nossas convicções e
            nossa comunidade, será uma alegria recebê-lo em um de nossos
            encontros.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/#visite"
              className="bg-[#512d32] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#382025]"
            >
              Conheça nossos horários
            </Link>

            <Link
              href="/"
              className="border border-[#b9ad9a] px-7 py-4 text-sm font-medium text-[#512d32] transition-colors hover:border-[#512d32]"
            >
              Voltar ao início
            </Link>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#292522] text-[#e8e0d5]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#a58b65]">
                <span className="font-serif text-xl text-[#c5ad84]">✝</span>
              </div>

              <div>
                <p className="font-serif text-base text-white">
                  Igreja Batista Central em Cerâmica
                </p>
                <p className="text-xs tracking-[0.14em] text-[#c5ad84]">
                  NÓS PREGAMOS A CRISTO CRUCIFICADO
                </p>
              </div>
            </Link>

            <Link
              href="/"
              className="text-sm text-[#c5ad84] hover:text-white"
            >
              Voltar à página inicial →
            </Link>
          </div>

          <div className="mt-8 border-t border-[#51443d] pt-6 text-xs text-[#a99d91]">
            ©  Igreja Batista Central em Cerâmica.
            Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </main>
  );
}
