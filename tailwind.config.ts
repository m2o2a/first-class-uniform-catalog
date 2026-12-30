import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B1224",       // deep tailored factory navy
        navy: "#0F1B35",      // elevated navy surface for glass layers
        paper: "#F7F5F0",     // warm woven off-white section background
        royal: "#16308C",     // primary brand blue (from logo)
        signal: "#D62828",    // brand red (from logo)
        gold: "#C9A24B",      // brushed tailor gold accent
        goldLight: "#E2C375", // high-contrast gold highlight on dark navy
        steel: "#4B5563",     // crisp muted body text on light bg (AA+)
        line: "#E2DFD7",      // hairline / stitch dividers
        mist: "#CBD3E1"       // crisp readable muted text on dark navy (AA+)
      },
      fontFamily: {
        arabic: ["Cairo", "sans-serif"],
        display: ["Cairo", "Space Grotesk", "sans-serif"],
        body: ["Cairo", "Inter", "sans-serif"]
      },
      backgroundImage: {
        "fabric-grid":
          "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)"
      },
      backgroundSize: {
        weave: "24px 24px"
      },
      letterSpacing: {
        widest2: "0.25em"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        marqueeRtl: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(50%)" }
        },
        reveal: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        marqueeRtl: "marqueeRtl 38s linear infinite",
        reveal: "reveal 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
