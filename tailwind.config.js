/** @type {import('tailwindcss').Config} */
module.exports = {
content: [
"./src/**/*.{js,jsx,ts,tsx}",
],
theme: {
extend: {
colors: {
primary: "#2563eb",   // blue-600
secondary: "#0f172a", // slate-900
accent: "#06b6d4",    // cyan-500
},
fontFamily: {
sans: ["Inter", "system-ui", "sans-serif"],
},
boxShadow: {
glow: "0 0 15px rgba(37, 99, 235, 0.5)",
},
animation: {
fade: "fadeIn 0.4s ease-in-out",
float: "float 3s ease-in-out infinite",
},
keyframes: {
fadeIn: {
"0%": { opacity: "0", transform: "translateY(8px)" },
"100%": { opacity: "1", transform: "translateY(0)" },
},
float: {
"0%, 100%": { transform: "translateY(0)" },
"50%": { transform: "translateY(-6px)" },
},
},
},
},
plugins: [],
};
