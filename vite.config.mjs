import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
	plugins: [react()],
	server: { port: 3000 },
	preview: { port: 3000 },
	// gh-pages deploys this folder (see the "deploy" script)
	build: { outDir: "build" },
	test: {
		environment: "jsdom",
		globals: true,
		setupFiles: "./src/setupTests.js",
		css: false,
	},
});
