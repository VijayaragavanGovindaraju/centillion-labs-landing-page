import { c } from "@/lib/content";

export const MARKDOWN_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  "X-Robots-Tag": "all",
  "Cache-Control": "public, max-age=3600",
  Vary: "Accept",
} as const;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://centillion-plat.vercel.app";

export function generateCentillionMarkdown(): string {
  const pharmaLines = c.pharma.lines.map((line) => `- ${line}`).join("\n");
  const bfsiLines = c.bfsi.lines.map((line) => `- ${line}`).join("\n");

  const offeringsSection = c.offerings
    .map((item) => `### ${item.num} ${item.title}\n\n${item.body}`)
    .join("\n\n");

  const backbonePillars = c.backbone.pillars
    .map((pillar) => `- **${pillar.title}:** ${pillar.body}`)
    .join("\n");

  const greenBookLayers = c.greenBook.layers
    .map(
      (layer) =>
        `### Layer ${layer.code} · ${layer.name} (${layer.plane})\n\n${layer.summary}\n\n${layer.details}\n\n- **Components:** ${layer.components.join(", ")}`,
    )
    .join("\n\n");

  const greenBookModules = c.greenBook.modules
    .map(
      (mod) =>
        `- **${mod.name}** (${mod.tag} · ${mod.track}): ${mod.summary} ${mod.details}`,
    )
    .join("\n");

  const greenBookTracks = c.greenBook.tracks
    .map(
      (track) =>
        `- **Track ${track.code} — ${track.direction} (${track.title}):** ${track.summary} ${track.body} **Mapped Modules:** ${track.mappedModules.join(", ")}`,
    )
    .join("\n");

  const palantirPillars = c.palantirSection.pillars
    .map((pillar) => `- **${pillar.num}:** ${pillar.body}`)
    .join("\n");

  const trustGuarantees = c.trustStrip.map((item) => `- ${item}`).join("\n");

  const qualificationsSection = c.advisory.qualifications
    .map((item) => {
      if ("emphasis" in item && item.emphasis) {
        return `- **${item.label} — ${item.emphasis}** ${item.body}`;
      }
      return `- **${item.label}:** ${item.body}`;
    })
    .join("\n");

  const advisorySteps = c.advisory.steps
    .map((step) => `- **${step.num} ${step.title}:** ${step.body}`)
    .join("\n");

  return `---
title: ${c.metaTitle}
organization: ${c.brand}
url: ${SITE_URL}
domains: [Pharma, BFSI, Enterprise Ontology, Palantir Foundry, Palantir AIP]
agent_endpoints: ["/index.md", "/llms.txt", "/api/markdown"]
content_negotiation: "Accept: text/markdown"
---

# ${c.metaTitle}

*${c.heroMetaLeft}*

*${c.heroMetaRight}*

> ${c.heroSubtitle}

## ${c.palantirSection.title}

*${c.palantirSection.eyebrow}*

${c.palantirSection.body}

${palantirPillars}

### Enterprise Trust & Governance Guarantees

${trustGuarantees}

## Core Positioning

### ${c.missionTitle}

${c.missionBody}

## Industry Verticals

### ${c.pharma.eyebrow}

**${c.pharma.title}**

${pharmaLines}

### ${c.bfsi.eyebrow}

**${c.bfsi.title}**

${bfsiLines}

## ${c.offeringsTitle}

${c.offeringsLead}

${offeringsSection}

## Modern Data Platforms

### ${c.backbone.title}

*${c.backbone.eyebrow}*

${c.backbone.body}

${backbonePillars}

## Palantir Green Book Architecture Explorer

*${c.greenBook.eyebrow}*

### ${c.greenBook.title}

${c.greenBook.lead}

### 5-Layer Foundry Reference Stack

${greenBookLayers}

### Core Foundry Modules

${greenBookModules}

### Three Engineering Tracks

${greenBookTracks}

## Advisory & Delivery Blueprint

### ${c.advisory.title}

${c.advisory.subheadline}

${c.advisory.body}

${qualificationsSection}

### ${c.advisory.timingTitle}

${c.advisory.timingNote}

${advisorySteps}

## Contact & Engagement

### ${c.contact.title}

- **Email:** [${c.email}](mailto:${c.email})
- **Engagement:** ${c.contact.triggerLabel}
- **Agent Endpoints:** [\`/index.md\`](/index.md), [\`/llms.txt\`](/llms.txt), or request \`/\` with \`Accept: text/markdown\`
- **Legal:** ${c.legal}
`;
}

export function createMarkdownResponse(): Response {
  return new Response(generateCentillionMarkdown(), {
    status: 200,
    headers: MARKDOWN_HEADERS,
  });
}
