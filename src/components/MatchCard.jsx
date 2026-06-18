import React, { useState, useEffect } from 'react';

export default function MatchCard({ jogo, palpiteExistente, onSalvarPalpite }) {
  const [golsM, setGolsM] = useState('');
  const [golsV, setGolsV] = useState('');

  useEffect(() => {
    if (palpiteExistente) {
      setGolsM(palpiteExistente.golsMandante);
      setGolsV(palpiteExistente.golsVisitante);
    } else {
      setGolsM(''); 
      setGolsV('');
    }
  }, [palpiteExistente, jogo.id]);

  const dataJogo = new Date(jogo.dataHora);
  const dataAtual = new Date();
  const jogoBloqueado = dataAtual >= dataJogo;

  const handleSalvar = () => {
    if (golsM === '' || golsV === '') {
      return alert('Preencha os placares antes de salvar.');
    }
    onSalvarPalpite(jogo.id, golsM, golsV);
  };

  return (
    <div className={`p-4 rounded-lg border ${jogoBloqueado ? 'bg-gray-50 opacity-80' : 'bg-white hover:shadow-md'}`}>
      <div className="flex justify-between items-center mb-3 text-xs text-gray-500">
        <span className="bg-gray-100 px-2 py-0.5 rounded font-semibold">{jogo.fase}</span>
        <span className={jogoBloqueado ? 'text-red-500 font-bold' : ''}>
          {jogoBloqueado ? '🔒 Encerrado' : 'Disponível'}
        </span>
      </div>
      
      <div className="flex items-center justify-between gap-2">
        {/* Mandante */}
        <div className="flex-1 flex items-center justify-end gap-2">
          <span className="text-sm font-semibold text-gray-700">{jogo.mandante}</span>
          <span>{jogo.flagMandante}</span>
        </div>

        {/* Placares */}
        <div className="flex items-center gap-1.5 bg-gray-100 p-1.5 rounded-md">
          <input 
            type="text" 
            maxLength={2} 
            disabled={jogoBloqueado} 
            value={golsM} 
            onChange={(e) => setGolsM(e.target.value.replace(/\D/g, ''))} 
            className="w-10 h-9 text-center font-bold border rounded outline-none" 
          />
          <span className="text-xs font-bold text-gray-400">X</span>
          <input 
            type="text" 
            maxLength={2} 
            disabled={jogoBloqueado} 
            value={golsV} 
            onChange={(e) => setGolsV(e.target.value.replace(/\D/g, ''))} 
            className="w-10 h-9 text-center font-bold border rounded outline-none" 
          />
        </div>

        {/* Visitante (Linha corrigida aqui) */}
        <div className="flex-1 flex items-center justify-start gap-2">
          <span>{jogo.flagVisitante}</span>
          <span className="text-sm font-semibold text-gray-700">{jogo.visitante}</span>
        </div>
      </div>

      {!jogoBloqueado && (
        <div className="mt-3 flex justify-end">
          <button 
            onClick={handleSalvar} 
            className="text-xs bg-green-600 text-white font-semibold py-1 px-3 rounded hover:bg-green-700 transition"
          >
            Salvar
          </button>
        </div>
      )}
    </div>
  );
}