// Configuración de Tailwind CSS para Tabalux S.A.S.
// Este archivo debe ser cargado después de Tailwind CDN

tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "on-primary-fixed-variant": "#003ea8",
                "surface-container-highest": "#e0e3e5",
                "on-error-container": "#93000a",
                "surface-variant": "#e0e3e5",
                "primary-fixed": "#dbe1ff",
                "tertiary-container": "#bc4800",
                "on-surface": "#191c1e",
                "on-primary-container": "#eeefff",
                "on-error": "#ffffff",
                "on-primary-fixed": "#00174b",
                "on-tertiary-fixed-variant": "#7d2d00",
                "tertiary-fixed-dim": "#ffb596",
                "surface-container-low": "#f2f4f6",
                "secondary-fixed": "#d3e4fe",
                "inverse-on-surface": "#eff1f3",
                "surface-container": "#eceef0",
                "primary-container": "#2563eb",
                "tertiary": "#943700",
                "outline": "#737686",
                "secondary-container": "#d0e1fb",
                "tertiary-fixed": "#ffdbcd",
                "primary-fixed-dim": "#b4c5ff",
                "outline-variant": "#c3c6d7",
                "inverse-surface": "#2d3133",
                "background": "#f7f9fb",
                "secondary": "#505f76",
                "surface-dim": "#d8dadc",
                "surface-tint": "#0053db",
                "on-tertiary": "#ffffff",
                "on-secondary-fixed": "#0b1c30",
                "on-background": "#191c1e",
                "on-tertiary-container": "#ffede6",
                "error": "#ba1a1a",
                "primary": "#004ac6",
                "surface-container-high": "#e6e8ea",
                "surface-bright": "#f7f9fb",
                "inverse-primary": "#b4c5ff",
                "on-secondary": "#ffffff",
                "surface-container-lowest": "#ffffff",
                "secondary-fixed-dim": "#b7c8e1",
                "error-container": "#ffdad6",
                "on-secondary-container": "#54647a",
                "on-secondary-fixed-variant": "#38485d",
                "on-surface-variant": "#434655",
                "on-primary": "#ffffff",
                "surface": "#f7f9fb",
                "on-tertiary-fixed": "#360f00"
            },
            borderRadius: {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
            },
            spacing: {
                "sm": "12px",
                "container-max": "1440px",
                "lg": "40px",
                "base": "8px",
                "gutter": "24px",
                "xs": "4px",
                "xl": "64px",
                "md": "24px",
                "sidebar-width": "280px"
            },
            fontFamily: {
                "headline-lg-mobile": ["Inter"],
                "display-lg": ["Inter"],
                "headline-sm": ["Inter"],
                "label-md": ["Inter"],
                "headline-lg": ["Inter"],
                "body-sm": ["Inter"],
                "headline-md": ["Inter"],
                "body-md": ["Inter"],
                "body-lg": ["Inter"],
                "label-sm": ["Inter"]
            },
            fontSize: {
                "headline-lg-mobile": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
                "display-lg": ["48px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "headline-sm": ["20px", { "lineHeight": "1.4", "fontWeight": "600" }],
                "label-md": ["14px", { "lineHeight": "1.2", "fontWeight": "500" }],
                "headline-lg": ["32px", { "lineHeight": "1.3", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                "body-sm": ["14px", { "lineHeight": "1.5", "fontWeight": "400" }],
                "headline-md": ["24px", { "lineHeight": "1.4", "fontWeight": "600" }],
                "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
                "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                "label-sm": ["12px", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "600" }]
            }
        }
    }
};

// Made with Bob
