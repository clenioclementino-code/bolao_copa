import React, { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import SidebarRanking from './components/SidebarRanking';
import MatchCard from './components/MatchCard';
import AdminPanel from './components/AdminPanel';
import { MOCK_JOGOS } from './data/mockJogos';
import { calcularRanking } from './utils/scoring';

export default function App() {
  const [usuarios, setUsuarios] = useLocalStorage('bolao_usuarios_lista', [
    { nome: 'Clenio', senha: '1234' },
    { nome: 'Gleice', senha: '1234' },
    { nome: 'Eloá', senha: '1234' }
  ]);
  
  const [usuarioLogado, setUsuarioLogado] = useLocalStorage('bolao_user_logado', null);
  const [palpites, setPalpites] = useLocalStorage('bolao_palpites', {});
  const [resultadosReais, setResultadosReais] = useLocalStorage('bolao_resultados_reais', {});

  const rankingAtualizado = calcularRanking(usuarios, palpites, resultadosReais);

  const handleLogin = (nome, senha) => {
    const user = usuarios.find(u => u.nome.toLowerCase() === nome.toLowerCase() && u.senha === senha);
    if (user) {
      setUsuarioLogado({ nome: user.nome });
    } else {
      alert('Usuário não encontrado ou senha incorreta!');
    }
  };

  const handleCadastro = (nome, senha) => {
    if (usuarios.some(u => u.nome.toLowerCase() === nome.toLowerCase())) {
      alert('Este nome já está cadastrado no bolão.');
      return;
    }
    setUsuarios([...usuarios, { nome, senha }]);
    setUsuarioLogado({ nome });
  };

  const handleSalvarPalpite = (jogoId, golsMandante, golsVisitante) => {
    setPalpites(prev => ({
      ...prev,
      [usuarioLogado.nome]: {
        ...(prev[usuarioLogado.nome] || {}),
        [jogoId]: { golsMandante, golsVisitante }
      }
    }));
  };

  const handleSalvarResultadoReal = (jogoId, dadosResultado) => {
    setResultadosReais(prev => ({
      ...prev,
      [jogoId]: dadosResultado
    }));
  };

  if (!usuarioLogado) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-2xl font-bold text-center mb-6 text-green-700">⚽ Bem-vindo ao Bolão</h1>
          <button 
            onClick={() => handleLogin('Clenio', '1234')}
            className="w-full py-2 bg-green-600 text-white rounded font-bold hover:bg-green-700 transition"
          >
            Entrar como Clenio (Teste Rápido)
          </button>
          <p className="text-xs text-gray-500 text-center mt-4">Ou use a barra lateral para alternar/cadastrar após logar.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-800">
      <header className="bg-green-700 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">🏆 Copa 2026 - Meu Bolão</h1>
        <button onClick={() => setUsuarioLogado(null)} className="text-xs bg-red-600 hover:bg-red-700 p-1.5 rounded transition">Sair</button>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col md:flex-row gap-6">
        <SidebarRanking 
          ranking={rankingAtualizado} 
          usuarioLogado={usuarioLogado} 
          onLogin={handleLogin}
          onCadastrarNovoAmigo={handleCadastro}
        />

        <section className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-bold text-gray-700 mb-4 border-b pb-2">⚽ Palpites da Rodada</h2>
          <div className="grid grid-cols-1 gap-4">
            {MOCK_JOGOS.map(jogo => (
              <MatchCard 
                key={jogo.id}
                jogo={jogo}
                palpiteExistente={palpites[usuarioLogado.nome]?.[jogo.id]}
                onSalvarPalpite={handleSalvarPalpite}
              />
            ))}
          </div>
          
          <AdminPanel 
            jogos={MOCK_JOGOS}
            resultadosReais={resultadosReais}
            onSalvarResultadoReal={handleSalvarResultadoReal}
          />
        </section>
      </main>
    </div>
  );
}