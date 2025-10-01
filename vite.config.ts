import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
			registerType: 'autoUpdate',
			manifest: {
				name: 'Mi App PWA',
				short_name: 'MiApp',
				start_url: '/',
				display: 'standalone',
				background_color: '#ffffff',
				theme_color: '#317EFB',
				icons: [
					{
						src: 'icons/FICNusTX0AEhJgq.png',
						sizes: '310x306',
						type: 'image/png'
					},
					{
						src: 'icons/sansWink.jpg',
						sizes: '225x225',
						type: 'image/jpeg'
					}
				]
			}
		})
  ],
})
