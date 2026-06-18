import React, { useState } from 'react';

export default function SidebarRanking({ ranking, usuarioLogado, onLogin, onCadastrarNovoAmigo }) {
  const [modoCadastro, setModoCadastro] = useState(false);
  const [form, setForm] = useState({ nome: '', senha: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nome || form.senha.length !== 4) {
      alert('Preencha um nome válido e uma senha de 4 dígitos.');
      return;
    }
    if (modoCadastro) {
      onCadastrarNovoAmigo(form.nome, form.senha);
      setModoCadastro(false);
    } else {
      onLogin(form.nome, form.senha);
    }
    setForm({ nome: '', senha: '' });
  };

  return (
    <section className="w-full md:w-[28%] flex flex-col gap-4">
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-bold text-gray-700 mb-4 border-b pb-2 flex items-center justify-between">
          <span className="flex items-center gap-2">📊 Ranking Geral</span>
        </h2>
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
          {ranking.map((amigo, index) => {
            const isMe = amigo.nome === usuarioLogado?.nome;
            const medalhas = ['🥇', '🥈', '🥉'];
            return (
              <div key={amigo.nome} className={`flex justify-between items-center p-2.5 rounded-md ${isMe ? 'bg-yellow-50 border border-yellow-300' : 'bg-gray-50'}`}>
                <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
                  <span className="w-6 font-bold text-gray-400 text-sm">{index < 3 ? medalhas[index] : `${index + 1}°`}</span>
                  <span className={`text-sm ${isMe ? 'font-bold text-yellow-900' : 'font-medium text-gray-700'}`}>{amigo.nome} {isMe && '(Você)'}</span>
                </div>
                <span className="font-extrabold text-green-700 text-sm">{amigo.pontos} pts</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gray-100 p-4 rounded-lg border border-gray-200">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">{modoCadastro ? '➕ Novo Amigo' : '🔄 Alternar Usuário'}</h3>
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <input type="text" placeholder="Nome" required className="w-full text-xs rounded border-gray-300 p-2 outline-none" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
          <input type="password" maxLength={4} placeholder="Senha" required className="w-full text-xs rounded border-gray-300 p-2 text-center outline-none" value={form.senha} onChange={(e) => setForm({ ...form, senha: e.target.value.replace(/\D/g, '') })} />
          <div className="flex gap-2 pt-1">
            <button type="submit" className="flex-1 text-xs bg-gray-700 text-white font-medium py-1.5 rounded hover:bg-gray-800 transition">{modoCadastro ? 'Cadastrar' : 'Entrar'}</button>
            <button type="button" className="text-xs text-green-700 hover:underline font-medium" onClick={() => setModoCadastro(!modoCadastro)}>{modoCadastro ? 'Login' : 'Novo Cadastro'}</button>
          </div>
        </form>
      </div>
    </section>
  );
}