import React, { useState } from 'react';

export default function AdminPanel({ jogos, resultadosReais, onSalvarResultadoReal }) {
  const [expandido, setExpandido] = useState(false);
  const [valoresLocais, setValoresLocais] = useState({});

  const handleInputChange = (jogoId, campo, valor) => {
    setValoresLocais(prev => ({ ...prev, [jogoId]: { ...prev[jogoId], [campo]: valor.replace(/\D/g, '') } }));
  };

  const handleSalvar = (jogoId) => {
    const golsM = valoresLocais[jogoId]?.golsMandante ?? resultadosReais[jogoId]?.golsMandante ?? '';
    const golsV = valoresLocais[jogoId]?.golsVisitante ?? resultadosReais[jogoId]?.golsVisitante ?? '';
    if (golsM === '' || golsV === '') return alert('Defina os gols.');
    onSalvarResultadoReal(jogoId, { golsMandante: golsM, golsVisitante: golsV, finalizado: true });
  };

  return (
    <div className="mt-12 bg-gray-900 text-white rounded-lg p-4 border border-red-900/40">
      <div className="flex justify-between items-center border-b border-gray-800 pb-2 mb-4">
        <h2 className="text-sm font-mono font-bold text-red-400">🛠️ PAINEL ADMIN</h2>
        <button onClick={() => setExpandido(!expandido)} className="text-xs bg-gray-800 px-3 py-1 rounded">{expandido ? 'Ocultar' : 'Expandir'}</button>
      </div>
      {expandido && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jogos.map((jogo) => {
            const resReal = resultadosReais[jogo.id] || { golsMandante: '', golsVisitante: '', finalizado: false };
            return (
              <div key={jogo.id} className="p-3 bg-gray-800 rounded border border-gray-700 flex flex-col gap-2">
                <div className="flex justify-between gap-2 text-sm text-black">
                  <input type="text" maxLength={2} placeholder="M" onChange={(e) => handleInputChange(jogo.id, 'golsMandante', e.target.value)} className="w-8 h-7 text-center rounded" />
                  <span className="text-white text-xs">{jogo.mandante} x {jogo.visitante}</span>
                  <input type="text" maxLength={2} placeholder="V" onChange={(e) => handleInputChange(jogo.id, 'golsVisitante', e.target.value)} className="w-8 h-7 text-center rounded" />
                </div>
                <button onClick={() => handleSalvar(jogo.id)} className="text-xs bg-red-700 text-white py-1 rounded hover:bg-red-600 transition">Computar Resultado</button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}