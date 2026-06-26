// scraper.js - Scraper responsable para FIFA.com (EDUCATIVO)
// ⚠️ USA ESTO BAJO TU PROPIO RIESGO - FIFA.COM PROHÍBE SCRAPING EN SUS TÉRMINOS

// Opción 1: Scraper con Cheerio (recomendado - más ligero)
import axios from 'axios';
import * as cheerio from 'cheerio';
import fs from 'fs';

// CONFIGURACIÓN RESPONSABLE
const DELAY_MS = 5000; // 5 segundos entre requests
const CACHE_FILE = './cache/matches.json';
const CACHE_TTL = 3600000; // 1 hora

// Crear delay responsable
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Leer cache
function getFromCache() {
  try {
    const data = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
    const age = Date.now() - data.timestamp;
    
    if (age < CACHE_TTL) {
      console.log('✅ Usando datos en cache (fresco)');
      return data.matches;
    }
  } catch (e) {
    console.log('📝 Sin cache previo o expirado');
  }
  return null;
}

// Guardar en cache
function saveToCache(matches) {
  try {
    const dir = './cache';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    fs.writeFileSync(CACHE_FILE, JSON.stringify({
      timestamp: Date.now(),
      matches
    }, null, 2));
    console.log('💾 Datos guardados en cache');
  } catch (e) {
    console.error('Error guardando cache:', e);
  }
}

// SCRAPER RESPONSABLE
async function scrapeFifaMatches(countryCode = 'CR') {
  // 1. Verificar cache primero
  const cached = getFromCache();
  if (cached) return cached;

  console.log('🔄 Iniciando scrape (responsable)...');
  console.log(`⏱️ Esperando ${DELAY_MS}ms antes de request...`);
  
  // 2. Delay responsable
  await delay(DELAY_MS);

  try {
    const url = `https://www.fifa.com/es/tournaments/mens/worldcup/canadamexicousa2026/scores-fixtures?country=${countryCode}&wtw-filter=ALL`;
    
    // 3. Request con User-Agent apropiado
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; MundialApp/1.0; +https://tu-app.com)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'es-ES,es;q=0.9',
        'Accept-Encoding': 'gzip, deflate',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1'
      },
      timeout: 10000
    });

    const $ = cheerio.load(response.data);
    const matches = [];

    // 4. Parsear elementos (ADAPTAR SELECTORES SEGÚN FIFA.COM ACTUAL)
    // Nota: FIFA.com usa divs dinámicos, puede cambiar estructura
    
    // Alternativa A: Buscar por estructura de clases (más frágil)
    $('[data-testid*="match"]').each((index, element) => {
      try {
        const $el = $(element);
        
        // Extrae datos con selectores flexibles
        const home = $el.find('[data-testid*="home"]').text().trim();
        const away = $el.find('[data-testid*="away"]').text().trim();
        const date = $el.find('time').attr('datetime') || 
                    $el.find('[class*="date"]').text().trim();
        const stadium = $el.find('[class*="venue"]').text().trim();
        const time = $el.find('[class*="time"]').text().trim();

        if (home && away) {
          matches.push({
            id: `${Date.now()}-${index}`,
            fecha: date,
            hora: time,
            equipo1: home,
            equipo2: away,
            estadio: stadium,
            estado: 'Próximo',
            grupo: detectGroup(home, away),
          });
        }
      } catch (e) {
        console.warn(`⚠️ Error parseando elemento ${index}:`, e.message);
      }
    });

    console.log(`✅ Scrapeados ${matches.length} partidos`);

    // 5. Guardar en cache
    if (matches.length > 0) {
      saveToCache(matches);
    }

    return matches;

  } catch (error) {
    console.error('❌ Error en scrape:');
    console.error(`   Status: ${error.response?.status || 'N/A'}`);
    console.error(`   Message: ${error.message}`);
    
    // Si el error es 429 (Too Many Requests), respetar Retry-After
    if (error.response?.status === 429) {
      const retryAfter = error.response.headers['retry-after'] || DELAY_MS;
      console.log(`⏸️ FIFA nos pide esperar ${retryAfter}ms - respetando límites`);
      await delay(parseInt(retryAfter) * 1000);
    }

    return null;
  }
}

// Detector de grupo (helper)
function detectGroup(equipo1, equipo2) {
  const grupos = {
    'A': ['Marruecos', 'Uruguay', 'Canadá'],
    'B': ['Holanda', 'Senegal', 'Ecuador'],
    'C': ['Argentina', 'Perú', 'Paraquay'],
    'D': ['Francia', 'Australia', 'Dinamarca'],
    'E': ['España', 'Alemania', 'Japón', 'Costa Rica'],
    'F': ['Bélgica', 'Canadá', 'Marruecos', 'Croacia'],
    'G': ['Brasil', 'Suiza', 'Camerún', 'Serbia'],
    'H': ['Portugal', 'Uruguay', 'Ghana', 'Corea del Sur'],
  };

  for (const [grupo, equipos] of Object.entries(grupos)) {
    if (equipos.includes(equipo1) || equipos.includes(equipo2)) {
      return grupo;
    }
  }
  return 'X';
}

// OPCIÓN 2: Usando Puppeteer (para JS dinámico)
import puppeteer from 'puppeteer';

async function scrapeFifaWithPuppeteer(countryCode = 'CR') {
  const cached = getFromCache();
  if (cached) return cached;

  console.log('🌐 Iniciando Puppeteer para página dinámica...');
  
  let browser;
  try {
    browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'] // Para Vercel
    });

    const page = await browser.newPage();
    
    // Identificarse responsablemente
    await page.setUserAgent(
      'Mozilla/5.0 (compatible; MundialApp/1.0; +https://tu-app.com)'
    );

    // Esperar responsablemente
    await delay(DELAY_MS);

    await page.goto(
      `https://www.fifa.com/es/tournaments/mens/worldcup/canadamexicousa2026/scores-fixtures?country=${countryCode}`,
      { waitUntil: 'networkidle2', timeout: 30000 }
    );

    // Esperar a que carguen los partidos
    await page.waitForSelector('[data-testid*="match"]', { timeout: 10000 });

    // Extraer datos
    const matches = await page.evaluate(() => {
      const elements = document.querySelectorAll('[data-testid*="match"]');
      const data = [];

      elements.forEach((el, i) => {
        data.push({
          id: `${Date.now()}-${i}`,
          home: el.querySelector('[data-testid*="home"]')?.textContent.trim(),
          away: el.querySelector('[data-testid*="away"]')?.textContent.trim(),
          date: el.querySelector('time')?.datetime,
          stadium: el.querySelector('[class*="venue"]')?.textContent.trim(),
        });
      });

      return data;
    });

    console.log(`✅ Puppeteer extrajo ${matches.length} partidos`);
    saveToCache(matches);
    return matches;

  } catch (error) {
    console.error('❌ Error con Puppeteer:', error.message);
    return null;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// EXPORTAR PARA USO EN VERCEL
export async function getMatchesData(countryCode = 'CR') {
  // Prioridad: Cache → Cheerio (ligero) → Puppeteer (JS dinámico)
  
  try {
    return await scrapeFifaMatches(countryCode);
  } catch (e) {
    console.warn('Cheerio falló, intentando Puppeteer...');
    return await scrapeFifaWithPuppeteer(countryCode);
  }
}

// TEST: Ejecutar localmente
if (import.meta.url === `file://${process.argv[1]}`) {
  const matches = await scrapeFifaMatches('CR');
  console.log('\n📊 RESULTADO:');
  console.log(JSON.stringify(matches, null, 2));
}

// ⚠️ CONSIDERACIONES ÉTICAS:
// 1. ✅ Cache: No hitear FIFA cada request
// 2. ✅ Delay: Respetar ancho de banda del servidor
// 3. ✅ Robots.txt: Verificar qué permite https://www.fifa.com/robots.txt
// 4. ✅ User-Agent: Identificarse correctamente
// 5. ✅ Retry-After: Respetar headers HTTP
// 6. ✅ Términos: Revisar TOS de FIFA.com antes de usar
// 7. ✅ IP Blocking: Si te bloquean, parar inmediatamente

// 💡 MEJOR ALTERNATIVA: Usar API oficial de FIFA (si existe)
//    O Football-Data.org que tiene datos legales del 2026
