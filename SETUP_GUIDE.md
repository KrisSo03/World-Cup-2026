# 🏆 App Mundial 2026 - Guía de Setup

## 📋 Resumen
App React con datos de partidos del Mundial 2026, enfocada en Costa Rica. Desplegada gratuitamente en Vercel con código en GitHub.

## 🚀 Inicio Rápido (10 minutos)

### 1. Crear repo en GitHub
```bash
# Opción A: Desde GitHub.com
# - Crea nuevo repo "mundial-2026-app"
# - Inicializa con README.md
# - Clona en tu máquina

# Opción B: Desde terminal
git clone https://github.com/TU_USUARIO/mundial-2026-app.git
cd mundial-2026-app
```

### 2. Estructura de carpetas
```
mundial-2026-app/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── api/
│   └── matches.js          # ← Vercel serverless function
├── vercel.json
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

### 3. Instalar dependencias
```bash
npm create vite@latest . -- --template react
npm install lucide-react axios
```

### 4. Archivos necesarios

**package.json:**
```json
{
  "name": "mundial-2026-app",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "latest",
    "axios": "latest"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.3.9",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.24"
  }
}
```

**vercel.json:**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "env": {
    "FOOTBALL_DATA_API_KEY": "@football_data_key"
  }
}
```

**tailwind.config.js:**
```js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 5. Pujar a GitHub
```bash
git add .
git commit -m "feat: init mundial app"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/mundial-2026-app.git
git push -u origin main
```

### 6. Deployar en Vercel
**Opción A: Import desde Vercel (más fácil)**
1. Ve a https://vercel.com/dashboard
2. Click en "Add New..." → "Project"
3. Selecciona tu repo de GitHub
4. Vercel detectará automáticamente que es Vite + React
5. Click "Deploy" ✅

**Opción B: CLI (si ya usas Vercel)**
```bash
npm i -g vercel
vercel
# Sigue las prompts
```

---

## 📊 Opciones de Datos

### A. API Pública Football-Data.org (RECOMENDADO)
**Ventajas:**
- ✅ Legal y gratuito
- ✅ Datos en tiempo real
- ✅ 10 llamadas/minuto
- ✅ Sin scraping

**Setup:**
1. Regístrate en https://www.football-data.org/client/register
2. Copia tu API Key
3. En Vercel Dashboard → Settings → Environment Variables
4. Agrega: `FOOTBALL_DATA_API_KEY=tu_key_aqui`
5. Modifica `/api/matches.js` descomentando la sección OPCIÓN 1

**Código:**
```javascript
const API_KEY = process.env.FOOTBALL_DATA_API_KEY;
const response = await axios.get(
  'https://api.football-data.org/v4/competitions/WC/matches',
  { headers: { 'X-Auth-Token': API_KEY } }
);
```

### B. Scraping Responsable (si implementas)
**Importante: Sé ético**
- Respetar `robots.txt` de FIFA.com
- Rate limiting: máximo 1 request cada 5 segundos
- User-Agent apropiado
- Cachear datos (no hacer scrape en cada request)

**Librerías útiles:**
```bash
npm install puppeteer cheerio axios
```

**Ejemplo con Cheerio (más ligero que Puppeteer):**
```javascript
import axios from 'axios';
import * as cheerio from 'cheerio';

async function scrapeFifaMatches() {
  const url = 'https://www.fifa.com/es/tournaments/mens/worldcup/canadamexicousa2026/scores-fixtures?country=CR';
  
  const response = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (educational-purposes)'
    }
  });
  
  const $ = cheerio.load(response.data);
  const matches = [];
  
  // Adapta selectores según estructura actual de FIFA.com
  $('[data-test="match-item"]').each((i, el) => {
    matches.push({
      equipo1: $(el).find('[data-test="home-team"]').text(),
      equipo2: $(el).find('[data-test="away-team"]').text(),
      fecha: $(el).find('[data-test="match-date"]').text(),
      // ... más campos
    });
  });
  
  return matches;
}
```

### C. Datos Estáticos (para testing)
Ya viene en el proyecto - perfecto para desarrollo local.

---

## 🔧 Desarrollo Local

```bash
# Terminal 1: Frontend
npm run dev
# Abre http://localhost:5173

# Terminal 2: Backend (opcional, para probar localmente)
vercel dev
# Accede a http://localhost:3000/api/matches
```

---

## 📱 Características Implementadas

- ✅ Filtro por "Todos" y "Costa Rica"
- ✅ Diseño responsive (móvil + desktop)
- ✅ Tarjetas destacadas para partidos de CR
- ✅ Información completa: fecha, hora, estadio, ciudad
- ✅ Estadísticas en tiempo real
- ✅ Loading state y manejo de errores

## 🎨 Personalización

**Cambiar colores:**
Edita el `vercel.json` para agregar variables CSS:
```json
{
  "env": {
    "PRIMARY_COLOR": "@primary_color"
  }
}
```

**Agregar más datos:**
En `api/matches.js`, expande el objeto de cada partido con:
- `resultado`: { goles1, goles2 }
- `arbitro`: string
- `asistencia`: number
- `highlights`: URL video
- `predicciones`: odds, probabilidades

---

## 🌐 URLs Gratuitas para Hosting

| Servicio | Frontend | Backend | Costo |
|----------|----------|---------|-------|
| **Vercel** | ✅ | ✅ (Functions) | Gratis |
| **GitHub Pages** | ✅ | ❌ | Gratis |
| **Netlify** | ✅ | ✅ | Gratis |
| **Render** | ✅ | ✅ | Gratis (con limitaciones) |

**Recomendación:** Vercel es mejor para este caso (serverless functions + Next.js/Vite).

---

## 📚 Recursos Útiles

- [Vercel Docs](https://vercel.com/docs)
- [Football-Data API](https://www.football-data.org/documentation/quickstart)
- [Vite + React](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/)

---

## ⚠️ Notas Legales

- **FIFA.com**: Sus términos de servicio prohíben scraping. Usar API pública es la opción legal.
- **Datos deportivos**: Protegidos por derechos, pero datos públicos (fecha, equipos) suelen ser OK.
- **Rate limiting**: Siempre respetar los límites de la API.

---

## 🤝 Próximos Pasos

1. **Implementar notificaciones:**
   - Avisos cuando Costa Rica juega
   - Push notifications (PWA)

2. **Agregar análisis:**
   - Historial de Costa Rica en mundiales
   - Estadísticas vs equipos rivales
   - Predicciones basadas en datos

3. **Social features:**
   - Compartir predicciones
   - Reacciones en tiempo real
   - Rankings de pronósticos entre usuarios

4. **Monetización (opcional):**
   - Google AdSense
   - Patrocinios
   - Premium features (predicciones AI, análisis avanzado)

---

## 📞 Troubleshooting

**Error: "Cannot find module 'lucide-react'"**
```bash
npm install lucide-react
npm run build
```

**Deploy fallido en Vercel**
- Verifica que `package.json` tenga todas las dependencias
- Comprueba logs en Vercel Dashboard → Deployments

**API lenta**
- Implementa caching: `Cache-Control: max-age=3600`
- Usa CDN de Vercel automáticamente

---

Creado con ❤️ para Costa Rica ⚽🏆
