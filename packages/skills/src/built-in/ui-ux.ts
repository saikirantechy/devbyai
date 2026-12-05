import type { Skill, SkillInstructions, SkillMetadata } from "../types.js";

export type UIUXPreset = "simple" | "professional" | "pro-dashboard" | "premium" | "ultra";

export const uiUxMetadata: SkillMetadata = {
  id: "ui-ux",
  name: "UI/UX Design",
  description: "Accessible web design guidance with selectable visual-style presets",
  priority: 90,
  applicableProjectTypes: ["web", "html", "javascript", "typescript", "react", "vue", "unknown"],
  applicableAgentRoles: ["explorer", "planner", "builder", "reviewer"],
};

const BASE_INSTRUCTIONS = [
  "Use semantic HTML and responsive layouts that work on mobile, tablet, and desktop.",
  "Maintain accessible color contrast, visible keyboard focus, descriptive labels, and reduced-motion support.",
  "Use consistent spacing, typography, and interaction patterns; do not add decorative elements that obscure content.",
];

const PRESETS: Record<UIUXPreset, SkillInstructions> = {
  simple: {
    instructions: [
      "Keep the page minimal, fast, and easy to scan.",
      "Use a restrained palette, clear type hierarchy, generous whitespace, and one obvious primary action.",
      "Avoid unnecessary animation, complex navigation, and decorative components.",
    ],
    bestPractices: [
      "Prefer a single-column mobile-first layout.",
      "Keep CSS small and maintainable.",
    ],
    rules: ["Do not trade accessibility or legibility for minimalism."],
  },
  professional: {
    instructions: [
      "Create a polished, trustworthy product experience with a clear information hierarchy.",
      "Use a cohesive color system, consistent spacing, purposeful imagery, and clear primary and secondary actions.",
      "Make the interface feel production-ready rather than like a bare template.",
    ],
    bestPractices: [
      "Use a consistent spacing scale and responsive typography.",
      "Make navigation and page sections easy to scan.",
    ],
    rules: ["Use subtle effects only when they clarify hierarchy or interaction."],
  },
  "pro-dashboard": {
    instructions: [
      "Use a productivity-focused dashboard layout with clear navigation and a compact, information-dense content area.",
      "Group metrics, tables, filters, and actions into predictable sections with strong labels.",
      "Use charts only when they clarify supplied data; never invent real business metrics.",
    ],
    bestPractices: [
      "Keep key actions and current page context easy to find.",
      "Reflow sidebars, tables, and metric cards for narrow screens.",
    ],
    rules: ["Do not use color as the only way to distinguish data states."],
  },
  premium: {
    instructions: [
      "Create a refined, high-end brand experience using deliberate typography, a distinctive but restrained palette, and generous whitespace.",
      "Use editorial composition, fine details, and carefully placed visual emphasis instead of generic gradients and card grids.",
      "Treat imagery as intentional; use descriptive alt text and avoid remote assets unless requested.",
    ],
    bestPractices: [
      "Use a clear rhythm between display type, body copy, and supporting details.",
      "Keep transitions subtle and purposeful.",
    ],
    rules: ["Do not sacrifice readability, accessibility, or performance for visual polish."],
  },
  ultra: {
    instructions: [
      "Create a bold, distinctive, high-impact visual direction with strong composition and memorable interactions.",
      "Use expressive color, layered depth, and motion only where they reinforce the content and user journey.",
      "Keep the interface understandable and navigable even when visual treatments are reduced.",
    ],
    bestPractices: [
      "Provide a reduced-motion experience and preserve keyboard interaction.",
      "Use performance-conscious CSS and avoid unnecessary dependencies.",
    ],
    rules: ["Keep all essential content readable and usable without animation."],
  },
};

const PRESET_MATCHERS: Array<{ preset: UIUXPreset; pattern: RegExp }> = [
  { preset: "simple", pattern: /\b(simple|minimal|basic)\b/i },
  { preset: "professional", pattern: /\bprofessional\b/i },
  { preset: "pro-dashboard", pattern: /\b(?:pro(?:fessional)?\s+)?dashboard\b|\bpro\b/i },
  { preset: "premium", pattern: /\b(premium|luxury|high-end)\b/i },
  { preset: "ultra", pattern: /\b(ultra|immersive|bold)\b/i },
];

export class UIUXSkill implements Skill {
  readonly metadata = uiUxMetadata;

  getInstructions(): SkillInstructions {
    return this.getInstructionsForPreset("professional");
  }

  getInstructionsForPreset(preset: UIUXPreset): SkillInstructions {
    const selected = PRESETS[preset];
    return {
      instructions: [...BASE_INSTRUCTIONS, ...selected.instructions],
      bestPractices: selected.bestPractices,
      rules: selected.rules,
    };
  }

  resolvePreset(request: string): UIUXPreset {
    if (/\b(?:pro(?:fessional)?\s+)?dashboard\b/i.test(request)) {
      return "pro-dashboard";
    }

    let firstMatch: { preset: UIUXPreset; index: number } | undefined;

    for (const { preset, pattern } of PRESET_MATCHERS) {
      const match = pattern.exec(request);
      if (match && (!firstMatch || match.index < firstMatch.index)) {
        firstMatch = { preset, index: match.index };
      }
    }

    return firstMatch?.preset ?? "professional";
  }

  appliesTo(projectType: string): boolean {
    return uiUxMetadata.applicableProjectTypes.includes(projectType);
  }
}
