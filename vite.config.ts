import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import { resolve } from "node:path";
import tsconfigPaths from "vite-tsconfig-paths"
import tailwindcss from "@tailwindcss/vite";


// https://vitejs.dev/config/
export default defineConfig({
  plugins: [TanStackRouterVite({ autoCodeSplitting: true, }), tailwindcss(), viteReact(), tsconfigPaths()],
  server:{
    // allowedHosts:["localhost","127.0.0.1", "partner.bst.test", "mu.bst.test", "admin.bst.test"],
    open:true,
    // allowedHosts:["localhost","127.0.0.1", "partner.bst.test", "mu.bst.test", "admin.bst.test"],    
    host:'0.0.0.0', 
  }, 
  resolve: {
    alias: {
      '~': resolve(__dirname, './src'),
    },
  }
});
  