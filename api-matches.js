// api/matches.js - Vercel Serverless Function
// Coloca este archivo en: /api/matches.js en tu proyecto

import axios from 'axios';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // OPCIÓN 1: Usar API pública (recomendado)
    // Ejemplo con football-data.org (necesitas API key gratuita)
    
    // const API_KEY = process.env.FOOTBALL_DATA_API_KEY;
    // const response = await axios.get(
    //   'https://api.football-data.org/v4/competitions/WC/matches',
    //   { headers: { 'X-Auth-Token': API_KEY } }
    // );
    // return res.status(200).json(response.data);

    // OPCIÓN 2: Scraping responsable (si implementas)
    // const matches = await scrapeFifaMatches();
    // return res.status(200).json({ matches });

    // OPCIÓN 3: Datos estáticos (para testing)
    const matches = [
      {
        id: 1,
        fecha: '2026-06-15',
        hora: '18:00',
        equipo1: 'Costa Rica',
        equipo2: 'España',
        grupo: 'E',
        estado: 'Próximo',
        estadio: 'AT&T Stadium',
        ciudad: 'Dallas',
        bandera1: '🇨🇷',
        bandera2: '🇪🇸',
        resultado: null,
      },
      {
        id: 2,
        fecha: '2026-06-20',
        hora: '20:00',
        equipo1: 'Costa Rica',
        equipo2: 'Alemania',
        grupo: 'E',
        estado: 'Próximo',
        estadio: 'MetLife Stadium',
        ciudad: 'Nueva Jersey',
        bandera1: '🇨🇷',
        bandera2: '🇩🇪',
        resultado: null,
      },
    ];

    res.status(200).json({ matches, source: 'test-data' });
  } catch (error) {
    console.error('Error en API:', error);
    res.status(500).json({ error: 'Error obteniendo datos de partidos' });
  }
}

// Función para scraping responsable (opcional)
// async function scrapeFifaMatches() {
//   const puppeteer = require('puppeteer');
//   const browser = await puppeteer.launch();
//   const page = await browser.newPage();
//   
//   // Agregar delay para no sobrecargar
//   await new Promise(r => setTimeout(r, 2000));
//   
//   await page.goto(
//     'https://www.fifa.com/es/tournaments/mens/worldcup/canadamexicousa2026/scores-fixtures?country=CR',
//     { waitUntil: 'networkidle2' }
//   );
//   
//   const matches = await page.evaluate(() => {
//     // Selector específico para FIFA.com
//     return document.querySelectorAll('[data-test="match"]');
//   });
//   
//   await browser.close();
//   return matches;
// }
