import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

export default function MundialCR() {
  const [matches, setMatches] = useState([]);
  const [filtro, setFiltro] = useState('todos');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      setCargando(true);
      // Opción 1: API pública (reemplaza con tu API real)
      // const response = await fetch('/api/matches');
      
      // Por ahora, datos de ejemplo
      const mockData = {
        matches: [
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
          },
          {
            id: 3,
            fecha: '2026-06-25',
            hora: '16:00',
            equipo1: 'Japón',
            equipo2: 'Costa Rica',
            grupo: 'E',
            estado: 'Próximo',
            estadio: 'SoFi Stadium',
            ciudad: 'Los Ángeles',
            bandera1: '🇯🇵',
            bandera2: '🇨🇷',
          },
        ],
      };
      
      setMatches(mockData.matches);
      setError(null);
    } catch (err) {
      setError('Error cargando datos: ' + err.message);
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  const matchesConCR = matches.filter(m => 
    m.equipo1 === 'Costa Rica' || m.equipo2 === 'Costa Rica'
  );

  const filtrados = filtro === 'cr' ? matchesConCR : matches;

  if (cargando) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-800 flex items-center justify-center">
        <div className="text-white text-2xl">Cargando partidos...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-green-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-green-700 text-white py-6 shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">🏆 Mundial 2026</h1>
          <p className="text-blue-100">Partidos de Costa Rica | Canadá, México, USA</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Filtros */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setFiltro('todos')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              filtro === 'todos'
                ? 'bg-white text-blue-900'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Todos los partidos ({matches.length})
          </button>
          <button
            onClick={() => setFiltro('cr')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              filtro === 'cr'
                ? 'bg-white text-blue-900'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Costa Rica ({matchesConCR.length})
          </button>
        </div>

        {/* Tarjetas de partidos */}
        <div className="grid gap-6">
          {filtrados.map((match) => {
            const esCR = match.equipo1 === 'Costa Rica' || match.equipo2 === 'Costa Rica';
            return (
              <div
                key={match.id}
                className={`rounded-xl shadow-lg overflow-hidden transition transform hover:scale-102 ${
                  esCR
                    ? 'bg-gradient-to-r from-yellow-50 to-white border-4 border-yellow-300'
                    : 'bg-white border-l-4 border-blue-500'
                }`}
              >
                <div className="p-6">
                  {/* Información del partido */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-blue-600" />
                      <span className="font-semibold text-gray-700">
                        {new Date(match.fecha).toLocaleDateString('es-CR', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                      Grupo {match.grupo}
                    </span>
                  </div>

                  {/* Equipos */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex-1 text-center">
                      <div className="text-5xl mb-2">{match.bandera1}</div>
                      <p className="font-bold text-xl text-gray-800">{match.equipo1}</p>
                    </div>
                    
                    <div className="px-6 py-4 bg-gray-100 rounded-lg">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Clock size={16} className="text-gray-600" />
                        <span className="font-bold text-gray-700">{match.hora}</span>
                      </div>
                      <p className="text-sm text-gray-600 font-semibold">
                        {match.estado}
                      </p>
                    </div>

                    <div className="flex-1 text-center">
                      <div className="text-5xl mb-2">{match.bandera2}</div>
                      <p className="font-bold text-xl text-gray-800">{match.equipo2}</p>
                    </div>
                  </div>

                  {/* Estadio */}
                  <div className="flex items-center gap-2 text-gray-600 border-t pt-4">
                    <MapPin size={18} className="text-red-500" />
                    <span className="font-semibold">{match.estadio}</span>
                    <span className="text-gray-500">•</span>
                    <span>{match.ciudad}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur text-white p-6 rounded-lg">
            <Users size={32} className="mb-2" />
            <p className="text-3xl font-bold">{matches.length}</p>
            <p className="text-blue-100">Total de partidos</p>
          </div>
          <div className="bg-white/10 backdrop-blur text-white p-6 rounded-lg">
            <Calendar size={32} className="mb-2" />
            <p className="text-3xl font-bold">{matchesConCR.length}</p>
            <p className="text-blue-100">Partidos de CR</p>
          </div>
          <div className="bg-white/10 backdrop-blur text-white p-6 rounded-lg">
            <MapPin size={32} className="mb-2" />
            <p className="text-3xl font-bold">12</p>
            <p className="text-blue-100">Estadios</p>
          </div>
        </div>
      </div>

      {/* Footer con info de desarrollo */}
      <div className="bg-blue-900/50 text-white/70 text-center py-4 mt-12 text-sm">
        <p>Desarrollado con React + Vercel | Datos actualizables desde API</p>
      </div>
    </div>
  );
}
