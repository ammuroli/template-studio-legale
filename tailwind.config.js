/* Config di build Tailwind (compilazione statica per la produzione).
   Non serve a runtime: genera assets/tailwind.css. */
module.exports = {
  // footer.js inietta markup con classi Tailwind: va scansionato anche lui,
  // altrimenti la build perde le classi usate solo nel footer.
  content: ["./*.html", "./assets/footer.js"],
  darkMode: "class",
  // Classi aggiunte via JS (non presenti nel markup): vanno preservate.
  safelist: ["shadow-md", "shadow-sm"],
  theme: {
    extend: {
      colors: {
        "surface-bright": "#fbf9f8",
        "surface-dim": "#dcd9d9",
        "surface-container-lowest": "#ffffff",
        "tertiary-fixed-dim": "#c5c7c8",
        "surface-container-high": "#eae8e7",
        "surface-variant": "#e4e2e1",
        "primary-fixed-dim": "#a7c8ff",
        "on-error-container": "#93000a",
        "on-secondary-fixed-variant": "#5d4201",
        "secondary": "#775a19",
        "outline": "#737780",
        "primary-fixed": "#d5e3ff",
        "on-error": "#ffffff",
        "on-tertiary": "#ffffff",
        "error": "#ba1a1a",
        "surface": "#fbf9f8",
        "surface-container-low": "#f6f3f2",
        "on-secondary-fixed": "#261900",
        "inverse-surface": "#303030",
        "on-primary-fixed-variant": "#1f477b",
        "on-secondary-container": "#785a1a",
        "on-primary-container": "#799dd6",
        "on-tertiary-fixed": "#191c1d",
        "secondary-fixed-dim": "#e9c176",
        "surface-tint": "#3a5f94",
        "tertiary-container": "#313435",
        "inverse-on-surface": "#f3f0f0",
        "outline-variant": "#c3c6d1",
        "tertiary-fixed": "#e1e3e4",
        "secondary-container": "#fed488",
        "on-tertiary-container": "#9a9c9d",
        "primary-container": "#003366",
        "surface-container": "#f0eded",
        "tertiary": "#1c1f20",
        "background": "#fbf9f8",
        "inverse-primary": "#a7c8ff",
        "on-background": "#1b1c1c",
        "on-surface-variant": "#43474f",
        "on-secondary": "#ffffff",
        "error-container": "#ffdad6",
        "surface-container-highest": "#e4e2e1",
        "on-primary-fixed": "#001b3c",
        "on-primary": "#ffffff",
        "on-surface": "#1b1c1c",
        "primary": "#001e40",
        "secondary-fixed": "#ffdea5",
        "on-tertiary-fixed-variant": "#454748"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "container-max": "1280px",
        "margin-mobile": "20px",
        "gutter": "24px",
        "unit": "8px",
        "margin-desktop": "64px"
      },
      fontFamily: {
        "label-md": ["Inter"],
        "headline-md": ["Playfair Display"],
        "headline-lg": ["Playfair Display"],
        "title-lg": ["Inter"],
        "display-lg": ["Playfair Display"],
        "body-md": ["Inter"],
        "headline-lg-mobile": ["Playfair Display"],
        "body-lg": ["Inter"],
        "label-sm": ["Inter"]
      },
      fontSize: {
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "500" }],
        "headline-md": ["32px", { lineHeight: "40px", fontWeight: "600" }],
        "headline-lg": ["40px", { lineHeight: "48px", fontWeight: "700" }],
        "title-lg": ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "display-lg": ["60px", { lineHeight: "72px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "headline-lg-mobile": ["32px", { lineHeight: "40px", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "600" }]
      }
    }
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries")
  ]
};
