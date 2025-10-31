import type { Config } from "tailwindcss";
import sharedConfig from "../../packages/shared/tailwind.config";

const config: Config = {
  ...sharedConfig,
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    // Include shared package styles
    "../../packages/shared/src/**/*.{js,ts,jsx,tsx}",
  ],
};

export default config;
