# 🏆 App Mundial 2026 - Costa Rica Edition

Una app React moderna para seguir todos los partidos del Mundial 2026 con enfoque en **Costa Rica**, desplegada gratis en **Vercel** con código en **GitHub**.

![Vercel](https://img.shields.io/badge/Hosted%20on-Vercel-black?style=flat-square)
![React](https://img.shields.io/badge/Built%20with-React%2018-61DAFB?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🎯 Características

- 🇨🇷 **Filtro Costa Rica**: Ve solo los partidos donde juega CR
- 📱 **Responsive**: Se adapta a móvil, tablet y desktop
- ⚡ **Rápido**: Cachea datos para no hacer requests innecesarios
- 🎨 **Bonito**: Diseño moderno con Tailwind CSS
- 🔄 **Actualizable**: Conecta fácilmente a diferentes fuentes de datos
- 🆓 **100% Gratis**: Vercel + GitHub = $0 / mes

---

## 📊 Stack Tecnológico

| Capa | Tecnología | Costo |
|------|-----------|-------|
| **Frontend** | React 18 + Vite | Gratis |
| **UI/Styling** | Tailwind CSS | Gratis |
| **Icons** | Lucide React | Gratis |
| **Backend** | Vercel Functions | Gratis |
| **Hosting** | Vercel | Gratis |
| **Código** | GitHub | Gratis |
| **Base de datos** | JSON o API external | Gratis |

---

## 🚀 Quickstart (5 min)

### 1️⃣ Clonar / Inicializar

```bash
# Opción A: Clonar template (si existe)
git clone https://github.com/tu-usuario/mundial-2026-app.git
cd mundial-2026-app

# Opción B: Crear desde cero
npm create vite@latest mundial-2026 -- --template react
cd mundial-2026
npm install lucide-react axios tailwindcss
```

### 2️⃣ Estructura local

```
mundial-2026/
├── src/
│   ├── App.jsx           ← Componente principal
│   ├── main.jsx
│   └── index.css
├── api/
│   └── matches.js        ← Serverless function
├── package.json
├── vite.config.js
├── vercel.json           ← Config Vercel
└── tailwind.config.js
```

### 3️⃣ Instalar dependencias

```bash
npm install
```

### 4️⃣ Correr localmente

```bash
npm run dev
```

Abre http://localhost:5173 ✅

### 5️⃣ Deployar

**Opción A: Vercel Web (super fácil)**
1. Sube tu código a GitHub
2. Ve a https://vercel.com/dashboard
3. Click "Add New Project"
4. Selecciona tu repo
5. Click "Deploy" 🚀

**Opción B: Vercel CLI**
```bash
npm i -g vercel
vercel
```

---

## 🔌 Fuentes de Datos (Elige una)

### ✅ RECOMENDADO: Football-Data.org API

**Ventajas:**
- Legal y explícitamente permitido
- Gratis hasta 10 req/min
- Datos confiables y actualizados
- Perfecto para 2026

**Setup:**
```bash
# 1. Registrarse en https://www.football-data.org/client/register
# 2. Copiar API key
# 3. En Vercel Dashboard:
#    Settings → Environment Variables
#    FOOTBALL_DATA_API_KEY = tu_key_aqui

# 4. En tu código (api/matches.js):
```

```javascript
const API_KEY = process.env.FOOTBALL_DATA_API_KEY;

async function handler(req, res) {
  const response = await fetch(
    'https://api.football-data.org/v4/competitions/WC/matches',
    { headers: { 'X-Auth-Token': API_KEY } }
  );
  const data = await response.json();
  res.json(data);
}
```

### ⚠️ ALTERNATIVA: Scraping Responsable

Si quieres scraping de FIFA.com:
- Ver archivo `scraper-responsable.js` en este repo
- Usar **caching** para no sobrecargar servidores
- Respetar **rate limiting** (1 req c/5 segundos)
- Implementar **Retry-After** headers
- Revisar `robots.txt` de FIFA

⚠️ **Riesgo legal**: FIFA.com prohibe scraping en términos de servicio. USA BAJO TU RIESGO.

### 📦 TESTEO: Datos Estáticos

Archivo incluye datos mock de ejemplo. Perfecto para desarrollo.

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────┐
│      React App (Frontend)           │
│   (Vite + Tailwind + Lucide)        │
└──────────────┬──────────────────────┘
               │ fetch()
               ↓
┌──────────────────────────────────────┐
│   Vercel Serverless Functions        │
│      (/api/matches.js)               │
└──────────────┬───────────────────────┘
               │
        ┌──────┴──────┬──────────┐
        ↓             ↓          ↓
   Football-Data  Scraper    Mock Data
     API.org      (Cheerio)   (Testing)
```

---

## 📱 Componentes Principales

### `<MundialCR />`
Componente raíz con:
- Estado de partidos
- Filtros (Todos / Costa Rica)
- Layout responsive

### Tarjeta de Partido
Muestra por partido:
- Banderas de equipos
- Fecha, hora, grupo
- Estadio y ciudad
- Estado del partido

### Estadísticas
Cards con:
- Total de partidos
- Partidos de CR
- Número de estadios

---

## 🎨 Personalización

### Cambiar colores

En `mundial-app.jsx`:
```jsx
// Header
className="bg-gradient-to-r from-blue-900 to-green-700"

// Primario (tarjetas)
className="border-4 border-yellow-300"

// Secundario (botones)
className="bg-blue-600"
```

### Agregar más datos a cada partido

```javascript
{
  id: 1,
  fecha: '2026-06-15',
  hora: '18:00',
  equipo1: 'Costa Rica',
  equipo2: 'España',
  // AGREGAR:
  resultado: { goles1: null, goles2: null },
  arbitro: 'Pierluigi Collina',
  asistencia: 65000,
  televisa: 'Telemundo',
  probabilidades: { cr: 0.25, empate: 0.35, rival: 0.40 },
  destacados: 'https://youtube.com/...',
}
```

### Agregar más filtros

```jsx
const filtrados = matches.filter(m => {
  if (filtro === 'cr') return m.equipo1 === 'Costa Rica' || m.equipo2 === 'Costa Rica';
  if (filtro === 'grupo-e') return m.grupo === 'E';
  if (filtro === 'proximos') return new Date(m.fecha) > new Date();
  return true;
});
```

---

## 🧪 Testing Local

```bash
# 1. Instalar dependencias
npm install

# 2. Correr dev server
npm run dev

# 3. En otra terminal, probar API local (si tienes node)
node -e "const api = require('./api/matches.js'); api.default({}, {json: console.log})"

# 4. Build para producción
npm run build

# 5. Preview del build
npm run preview
```

---

## 📋 Próximos Pasos

- [ ] Conectar Football-Data API real
- [ ] Agregar notificaciones push (PWA)
- [ ] Historial y estadísticas de CR
- [ ] Predicciones con ML (Vercel Edge Functions)
- [ ] Compartir predicciones en redes
- [ ] Tabla de posiciones en tiempo real
- [ ] Resumen de goles e incidencias
- [ ] App móvil nativa (React Native)

---

## 🐛 Troubleshooting

| Problema | Solución |
|----------|----------|
| `Cannot find module` | `npm install` + `npm run dev` |
| Deploy falla | Verifica `vercel.json` y `package.json` |
| API lenta | Implementa caching, usa `Cache-Control` headers |
| FIFA me bloquea | Respeta rate limit (1 req/5seg), cachea datos |
| Node modules pesados | Usa `npm ci` en Vercel (más eficiente) |

---

## 📚 Recursos

- [Vercel Docs](https://vercel.com/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Football-Data.org](https://www.football-data.org)
- [Vite Guide](https://vitejs.dev/guide/)

---

## 📞 Soporte

- ¿Problemas con Vercel? → https://vercel.com/support
- ¿Issues con React? → https://react.dev/community
- ¿API Football-Data? → https://www.football-data.org/documentation

---

## 📄 Licencia

MIT - Libre para usar, modificar y distribuir.

---

## ⚖️ Nota Legal

- ✅ Datos públicos de partidos suelen ser OK para uso educativo
- ⚠️ FIFA.com específicamente prohíbe scraping en sus términos
- 🔐 Si usas Football-Data, respeta sus términos (gratis para educación)
- 🤐 NO distribuyas datos de forma que compitas con fuentes oficiales

---

## 🙌 Créditos

Hecho con ❤️ para Costa Rica 🇨🇷 ⚽

Si te resulta útil, ¡comparte! 🚀

---

**Última actualización:** Junio 2026
**Estado:** Active Development ✅
