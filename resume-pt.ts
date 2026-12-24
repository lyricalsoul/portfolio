import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  BorderStyle, Numbering, LevelFormat, convertInchesToTwip, ExternalHyperlink,
  PositionalTab, PositionalTabAlignment, PositionalTabLeader, PositionalTabRelativeTo,
} from "docx"
import { writeFileSync } from "fs"

const NAME_SIZE = 32; // 16pt
const HEADER_SIZE = 18; // 9pt
const SECTION_SIZE = 20; // 10pt
const BODY_SIZE = 19; // 9.5pt
const FONT = "Calibri";

const PAGE_WIDTH = 12240, MARGIN_LEFT = 620, MARGIN_RIGHT = 620;
const PAGE_CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT; // twips

const sectionHeading = (text) =>
  new Paragraph({
    spacing: { before: 140, after: 60 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "444444", space: 1 } },
    children: [
      new TextRun({ text: text.toUpperCase(), bold: true, size: SECTION_SIZE, font: FONT, color: "1a1a1a" }),
    ],
  });

const jobHeader = (title, dates, place: string | undefined = undefined) =>
  new Paragraph({
    spacing: { before: 80, after: 10 },
    tabStops: [{ type: "right", position: PAGE_CONTENT_WIDTH }],
    children: [
      new TextRun({ text: title, bold: true, size: BODY_SIZE, font: FONT }),
      new TextRun({ text: `\t${dates}`, size: BODY_SIZE, font: FONT }),
    ],
  });

const subLine = (text) =>
  new Paragraph({
    spacing: { after: 20 },
    children: [new TextRun({ text, italics: true, size: BODY_SIZE, font: FONT, color: "333333" })],
  });

const bullet = (text) =>
  new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 20 },
    children: [new TextRun({ text, size: BODY_SIZE, font: FONT })],
  });

const bulletRich = (runs) =>
  new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 20 },
    children: runs,
  });

const b = (text) => new TextRun({ text, bold: true, size: BODY_SIZE, font: FONT });
const t = (text) => new TextRun({ text, size: BODY_SIZE, font: FONT });


const palantir = false

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "\u2022",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: convertInchesToTwip(0.22), hanging: convertInchesToTwip(0.14) } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: PAGE_WIDTH, height: 15840 },
          margin: { top: 400, bottom: 400, left: MARGIN_LEFT, right: MARGIN_RIGHT },
        },
      },
      children: [
        // Header
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 40 },
          children: [new TextRun({ text: "Renan Martins", bold: true, size: NAME_SIZE, font: FONT })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 160 },
          children: [
            new TextRun({ text: "martinsrenanr@icloud.com  ·  Brunswick, ME ·  ", size: HEADER_SIZE, font: FONT, color: "333333" }),
            new ExternalHyperlink({
              link: "https://github.com/lyricalsoul",
              children: [new TextRun({ text: "github.com/lyricalsoul", size: HEADER_SIZE, font: FONT, style: "Hyperlink" })],
            }),
            new TextRun({ text: "  ·  ", size: HEADER_SIZE, font: FONT, color: "333333" }),
            new ExternalHyperlink({
              link: "https://lyricalsoul.io",
              children: [new TextRun({ text: "lyricalsoul.io", size: HEADER_SIZE, font: FONT, style: "Hyperlink" })],
            }),
            new TextRun({ text: "  ·  ", size: HEADER_SIZE, font: FONT, color: "333333" }),
            new ExternalHyperlink({
              link: "https://www.linkedin.com/in/martinsrrenan/",
              children: [new TextRun({ text: "linkedin.com/in/martinsrrenan", size: HEADER_SIZE, font: FONT, style: "Hyperlink" })],
            }),
          ],
        }),

        // EDUCATION
        sectionHeading("Formação"),
        jobHeader("Bowdoin College - Bacharelado em Ciência da Computação e Música (dupla graduação, em andamento)", "Ago 2025 – Mai 2029"),
        subLine("Brunswick, ME"),
        bullet("Monitor (Learning Assistant) de CSCI 2101 - Estruturas de Dados I"),
        bullet("Membro do Bowdoin Emergency Med. Club; participei da conferência de EMT das faculdades do Maine no Colby College; certificado AHA Heartsaver em RCP/DEA"),
        bullet("Secretário da Brazilian Student Association; participei do BRASA Summit Americas 2026 na UPenn"),
        bullet("Desenvolvi o Omnisong, um modelo de IA que gera música para Omnichord usando um transformer baseado em GPT treinado com dados harmônicos (PyTorch)"),

        // EXPERIENCE
        sectionHeading("Experiência"),

        jobHeader("Líder Técnico, Digital Corps - Bowdoin IT", "Jan 2026 – Presente"),
        subLine("Brunswick, ME"),
        bullet("Lidero e treino uma equipe de técnicos que presta suporte de TI em todo o campus para funcionários, professores e estudantes; Apple Certified Support Technician (ACST)."),
        bullet("Gerencio dispositivos macOS/iPadOS via Jamf Pro, a frota Windows via Intune e identidade/acesso via Okta; superviso a integração de estudantes-funcionários, os fluxos de reparo e o controle de inventário de tecnologia."),
        bullet("Desenvolvi o Concierge, um app em SwiftUI integrado à API do TeamDynamix para abrir reparos automaticamente, receber dispositivos reparados e mais."),

        jobHeader("Engenheiro de Software Júnior, Tarken", "Jan – Ago 2025"),
        subLine("Belo Horizonte, MG, BR (Remoto)"),
        bullet("Redesenhei o sistema legado de comunicação via WhatsApp, reduzindo tempos de resposta e eliminando falhas recorrentes de confiabilidade (migração para a API oficial da Meta via Twilio)"),
        bullet("Construí um agente de suporte baseado em LLM usado pelo Suporte ao Cliente (com Mastra) e pipelines de dados internos (n8n) que alimentam dashboards de CSAT/tempo de resposta usados pela gestão"),
        bullet("Gerenciei a infraestrutura AWS (EC2, S3, CloudWatch, Route 53) e a configuração de proxy reverso / systemd dos serviços de produção da equipe de suporte ao cliente"),

        jobHeader("Fundador e Desenvolvedor Solo, lyricalsoul.io (Independente)", "Out 2023 – Presente"),
        subLine("Ariquemes, RO, BR"),
        bullet("Desenvolvi o Gira\u00ea, um jogo de cartas colecionáveis para Telegram que chegou a 20.000 usuários ativos e 75.000 visitantes únicos mensais no pico; projetei o backend para suportar ~6M de comandos/semana e 157M de requisições/mês"),
        bullet("Projetei um pipeline de geração de imagens em tempo real (renderizador próprio baseado em Skia, em Rust, usando bindings do Skia) e um sistema de trocas atômicas multi-ativos em uma arquitetura de microsserviços stateless"),
        bullet("Relancei o Gira\u00ea em julho de 2026 como plataforma open-source implantada com Docker Swarm (ingestão Discord/Telegram desacoplada, filas BullMQ, mini app com tRPC); alcançou 2.600+ usuários e 100 mil+ ações registradas em duas semanas após o relançamento, depois de dois anos de hiato"),
        //bullet("Built Gira\u00ea Radio, a self-hosted internet radio stack (Icecast, Liquidsoap, Librespot) streaming to Discord, Telegram, and web listeners"),

        jobHeader("Desenvolvedor Líder, Musicorum", "Jan 2022 – Presente"),
        subLine("Remoto"),
        bullet("Desenvolvi o Lastgram, um bot de Telegram com milhares de usuários ativos que exibe colagens, faixas em reprodução e mais usando a API do Last.fm"),
        bullet("Desenvolvi o Ditto, um motor gráfico 2D de alto desempenho que usa bindings em Rust para a API do Skia, adotado em produção em todo o Musicorum"),
        bullet("Desenvolvi o Epistolares, um proxy em Swift/Vapor que normaliza e faz cache da API do Last.fm para todo o ecossistema Musicorum"),

        // PROJECTS
        sectionHeading("Projetos Selecionados"),

        jobHeader("Scrobblrr \u2014 Swift, SwiftUI, MusicKit, Vapor", "Jul 2026 \u2013 Presente"),
        bullet("Um scrobbler do Last.fm para o Apple Music. Compatível com iOS e macOS e publicado na App Store. Suporta presença \"Tocando agora\" entre dispositivos (iPhone \u2194 Mac) com transmissão unificada para o Discord Rich Presence"),
        bullet("Correção determinística de tags baseada no catálogo do Apple Music no iOS; correção com Foundation Models/IA no macOS (onde a API de catálogo do MusicKit não está disponível)"),

        ...(palantir ?
            [
                jobHeader("Security Research \u2014 Rust, Java, Ghidra", "2026 \u2013 Presente"),
                bullet("Pesquisa independente de vulnerabilidades (HackerOne) e engenharia reversa; documentei publicamente em lyricalsoul.io uma análise ao vivo de malware (C2 via Discord, payloads ofuscados com XOR) e uma dissecação do sistema de fingerprinting do Red Star OS 3 (Angae)"),
            ]
            :
        [
            jobHeader("WBOR Tools \u2014 TypeScript, Go, Discord.js, AzuraCast API, Spotify API", "2025 \u2013 Presente"),
            bullet("Bot de Discord para a rádio estudantil do Bowdoin: áudio ao vivo, integração de \"tocando agora\", grade de programação em tempo real; rate limiter em Go como proxy reverso protegendo o proxy da API do AzuraCast"),
        ]),

        // SKILLS
        sectionHeading("Habilidades"),
        bulletRich([b("Linguagens de Programação: "), t("TypeScript, Swift, Python, Go, Rust, Kotlin, Elixir")]),
        bulletRich([b("Idiomas: "), t("Português (nativo), Inglês (C2, TOEFL 115/120), Espanhol (B2, conversacional), Francês (B1)")]),
        bulletRich([b("Backend e Infraestrutura: "), t("Node.js, Bun, Vapor, tRPC, REST/WebSockets, BullMQ, Docker & Docker Swarm, PostgreSQL, Redis, MongoDB")]),
        bulletRich([b("Plataformas Apple: "), t("SwiftUI, MusicKit, Xcode, Foundation Models")]),
        bulletRich([b("IA / ML: "), t("PyTorch, MLX, LM Studio, integração com APIs de LLM, engenharia de prompts, Slurm, Claude")]),
        bulletRich([b("Outras Tecnologias: "), t("AWS (EC2, S3, CloudWatch, Route 53), Linux (RHEL, Debian, Arch), Icecast/Liquidsoap, Git, CI/CD, n8n")]),
        bulletRich([b("Interesses: "), t("Sistemas Distribuídos, Arquitetura de Computadores, Harpa, Intelligent Dance Music, Trilhas, Viagens")])
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  writeFileSync("./static/resume-pt.docx", buf);
});