import { resolve } from "node:path";
import { defineConfig, type Connect, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

const staticRoutes: Record<string, string> = {
  "/creator-studio": "/creator-studio/index.html",
  "/creator-studio/": "/creator-studio/index.html",
  "/creator-studio/privacidade": "/creator-studio/privacidade/index.html",
  "/creator-studio/privacidade/": "/creator-studio/privacidade/index.html",
};

function multiPageStaticRoutes(): Plugin {
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    if (req.url) {
      const [pathname, query] = req.url.split("?");
      const target = pathname ? staticRoutes[pathname] : undefined;
      if (target) {
        req.url = query ? `${target}?${query}` : target;
      }
    }
    next();
  };

  return {
    name: "multi-page-static-routes",
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(), multiPageStaticRoutes()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        creatorStudio: resolve(__dirname, "creator-studio/index.html"),
        creatorStudioPrivacidade: resolve(
          __dirname,
          "creator-studio/privacidade/index.html"
        ),
      },
    },
  },
});
