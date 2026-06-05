import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  const isProd = process.env.NODE_ENV === 'production';

  // Sincronización con time.cloudflare.com sin problemas de CORS
  app.get('/api/time', async (req, res) => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const response = await fetch('https://www.cloudflare.com/cdn-cgi/trace', {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      const text = await response.text();
      const tsLine = text.split('\n').find(l => l.startsWith('ts='));
      if (tsLine) {
        const floatTs = parseFloat(tsLine.split('=')[1]);
        if (!isNaN(floatTs)) {
          const timestampMs = Math.floor(floatTs * 1000);
          return res.json({
            success: true,
            source: 'time.cloudflare.com',
            time: timestampMs,
            formatted: new Date(timestampMs).toISOString()
          });
        }
      }
    } catch (e) {
      console.warn('Falla de conexión con Cloudflare, usando hora del servidor local:', e);
    }
    return res.json({
      success: true,
      source: 'server_fallback',
      time: Date.now(),
      formatted: new Date().toISOString()
    });
  });

  // Integración de Vite middleware
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server fully functional and running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
