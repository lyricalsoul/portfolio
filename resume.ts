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
        sectionHeading("Education"),
        jobHeader("Bowdoin College - B.A., Computer Science & Music (double major, in progress)", "Aug 2025 – May 2029"),
        subLine("Brunswick, ME"),
        bullet("Learning Assistant for CSCI 2101 - Data Structures I"),
        bullet("Member, Bowdoin Emergency Med. Club; attended Maine College EMT conference at Colby College; AHA Heartsaver CPR/AED certified"),
        bullet("Secretary, Brazilian Student Association; attended BRASA Summit Americas 2026 @ UPenn"),
        bullet("Built Omnisong, an AI model that generates Omnichord music using a GPT-based transformer trained on harmonic data (PyTorch)"),

        // EXPERIENCE
        sectionHeading("Experience"),

        jobHeader("Tech Lead, Digital Corps - Bowdoin IT", "Jan 2026 – Present"),
        subLine("Brunswick, ME"),
        bullet("Lead & trained a team of technicians providing IT support across campus for staff, faculty, and students; Apple Certified Support Technician (ACST)."),
        bullet("Managed macOS/iPadOS devices via Jamf Pro, Windows fleet via Intune, and identity/access through Okta; oversee student worker onboarding, repair workflows, and tech inventory management."),
        bullet("Developed Concierge, a SwiftUI app integrating the TeamDynamix's API to automatically start repairs, receive repaired devices, and more."),

        jobHeader("Junior Software Engineer, Tarken", "Jan – Aug 2025"),
        subLine("Belo Horizonte, MG, BR (Remote)"),
        bullet("Redesigned the legacy WhatsApp communication system, cutting response times and eliminating recurring reliability failures (migrated to official Meta API via Twilio)"),
        bullet("Built an LLM-powered support agent used by Customer Support (using Mastra) and internal data pipelines (n8n) feeding CSAT/response-time dashboards used by management"),
        bullet("Managed AWS infrastructure (EC2, S3, CloudWatch, Route 53) and reverse proxy / systemd configuration across production services for the customer support team"),

        jobHeader("Founder & Solo Developer, lyricalsoul.io (Independent)", "Oct 2023 – Present"),
        subLine("Ariquemes, RO, BR"),
        bullet("Built Gira\u00ea, a Telegram collectible card game that reached 20,000 active users and 75,000 unique monthly visitors at peak; architected the backend to handle ~6M commands/week and 157M monthly requests"),
        bullet("Engineered a real-time image generation pipeline (custom Skia-based renderer in Rust, using Skia bindings) and a multi-asset atomic trade system within a stateless microservice architecture"),
        bullet("Relaunched Gira\u00ea in July 2026 as an open-source, Docker Swarm-deployed platform (decoupled Discord/Telegram ingestion, BullMQ job queues, tRPC mini app); grew to 2,600+ users and 100K+ recorded actions within two weeks of relaunch after a two-year hiatus"),
        //bullet("Built Gira\u00ea Radio, a self-hosted internet radio stack (Icecast, Liquidsoap, Librespot) streaming to Discord, Telegram, and web listeners"),

        jobHeader("Lead Developer, Musicorum", "Jan 2022 – Present"),
        subLine("Remote"),
        bullet("Built Lastgram, a Telegram bot with thousands of active users that shows collages, currently playing tracks and more with the Last.fm API"),
        bullet("Built Ditto, a high-performance 2D graphics engine using Rust bindings to the Skia API, adopted in production across Musicorum"),
        bullet("Built Epistolares, a Swift/Vapor proxy that normalizes and caches the Last.fm API for the entire Musicorum ecosystem"),

        // PROJECTS
        sectionHeading("Selected Projects"),

        jobHeader("Scrobblrr \u2014 Swift, SwiftUI, MusicKit, Vapor", "Jul 2026 \u2013 Present"),
        bullet("A Last.fm scrobbler for Apple Music. Compatible with iOS and macOS and published to the App Store. Supports cross-device Now Playing presence (iPhone \u2194 Mac) with unified Discord Rich Presence broadcast"),
        bullet("Deterministic Apple Music catalog-based tag correction on iOS; Foundation Models/AI-powered correction on macOS (where MusicKit's catalog API isn't available)"),

        ...(palantir ?
            [
                jobHeader("Security Research \u2014 Rust, Java, Ghidra", "2026 \u2013 Present"),
                bullet("Independent vulnerability research (HackerOne) and reverse engineering; publicly documented a live malware analysis (Discord C2, XOR-obfuscated payloads) and a dissection on Red Star OS 3's fingerprinting system (Angae) on lyricalsoul.io"),
            ]
            :
        [
            jobHeader("WBOR Tools \u2014 TypeScript, Go, Discord.js, AzuraCast API, Spotify API", "2025 \u2013 Present"),
            bullet("Discord bot for Bowdoin's student-run radio station: live audio, now-playing integration, real-time show schedules; Go reverse-proxy rate limiter protecting the AzuraCast API proxy"),
        ]),

        // SKILLS
        sectionHeading("Skills"),
        bulletRich([b("Programming Languages: "), t("TypeScript, Swift, Python, Go, Rust, Kotlin, Elixir")]),
        bulletRich([b("Languages: "), t("Portuguese (native), English (C2, TOEFL 115/120), Spanish (B2, conversational), French (B1)")]),
        bulletRich([b("Backend & Infra: "), t("Node.js, Bun, Vapor, tRPC, REST/WebSockets, BullMQ, Docker & Docker Swarm, PostgreSQL, Redis, MongoDB")]),
        bulletRich([b("Apple Platforms: "), t("SwiftUI, MusicKit, Xcode, Foundation Models")]),
        bulletRich([b("AI / ML: "), t("PyTorch, MLX, LM Studio, LLM API integration, prompt engineering, Slurm, Claude")]),
        bulletRich([b("Other Technologies: "), t("AWS (EC2, S3, CloudWatch, Route 53), Linux (RHEL, Debian, Arch), Icecast/Liquidsoap, Git, CI/CD, n8n")]),
        bulletRich([b("Interests: "), t("Distributed Systems, Computer Architecture, Harp, Intelligent Dance Music, Hiking, Travel")])
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  writeFileSync("./public/resume.docx", buf);
});
