import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function preloadHeroImagesPlugin() {
  return {
    name: 'preload-hero-images',
    transformIndexHtml(html, ctx) {
      if (ctx.bundle) {
        const assetNames = Object.keys(ctx.bundle);
        const roadHero = assetNames.find(
          (name) => name.includes('hero-road-bg-') && name.endsWith('.jpg')
        );
        const truckHero = assetNames.find(
          (name) => name.includes('hero-truck-cutout-') && name.endsWith('.png')
        );
        const tags = [];
        if (roadHero) {
          tags.push({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'image',
              href: `/${roadHero}`,
              fetchpriority: 'high',
            },
            injectTo: 'head',
          });
        }
        if (truckHero) {
          tags.push({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'image',
              href: `/${truckHero}`,
              fetchpriority: 'high',
            },
            injectTo: 'head',
          });
        }
        return tags;
      }

      return [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            href: '/src/assets/images/hero-road-bg.jpg',
            fetchpriority: 'high',
          },
          injectTo: 'head',
        },
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'image',
            href: '/src/assets/images/hero-truck-cutout.png',
            fetchpriority: 'high',
          },
          injectTo: 'head',
        },
      ];
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadHeroImagesPlugin()],
});
