module.exports = {
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        cds: {
          background: "var(--cds-color-background)",
          surface: "var(--cds-color-surface)",
          "surface-subtle": "var(--cds-color-surface-subtle)",
          "surface-elevated": "var(--cds-color-surface-elevated)",
          "text-primary": "var(--cds-color-text-primary)",
          "text-secondary": "var(--cds-color-text-secondary)",
          "text-muted": "var(--cds-color-text-muted)",
          border: "var(--cds-color-border)",
          divider: "var(--cds-color-divider)",
          "primary-action": "var(--cds-color-primary-action)",
          "secondary-action": "var(--cds-color-secondary-action)",
          focus: "var(--cds-color-focus)",
          success: "var(--cds-color-success)",
          warning: "var(--cds-color-warning)",
          error: "var(--cds-color-error)",
          information: "var(--cds-color-information)",
          correspondence: "var(--cds-color-correspondence)",
          evidence: "var(--cds-color-evidence)",
          learning: "var(--cds-color-learning)",
          memory: "var(--cds-color-memory)",
          governance: "var(--cds-color-governance)",
          drift: "var(--cds-color-drift)"
        }
      },
      fontFamily: {
        cds: ["Inter", "Source Sans 3", "Aptos", "system-ui", "sans-serif"],
        "cds-editorial": ["Source Serif 4", "Charter", "Georgia", "serif"],
        "cds-mono": ["IBM Plex Mono", "SFMono-Regular", "Consolas", "monospace"]
      },
      borderRadius: {
        "cds-sm": "var(--cds-radius-sm)",
        "cds-md": "var(--cds-radius-md)",
        "cds-lg": "var(--cds-radius-lg)"
      },
      transitionDuration: {
        "cds-fast": "var(--cds-duration-fast)",
        "cds-base": "var(--cds-duration-base)",
        "cds-slow": "var(--cds-duration-slow)"
      }
    }
  }
};

