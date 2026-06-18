export function calcularRanking(usuarios, palpites, resultadosReais) {
  const pontuacaoUsuarios = usuarios.reduce((acc, user) => {
    acc[user.nome] = 0;
    return acc;
  }, {});

  const jogosFinalizadosIds = Object.keys(resultadosReais).filter(
    (jogoId) => resultadosReais[jogoId]?.finalizado
  );

  jogosFinalizadosIds.forEach((jogoId) => {
    const resReal = resultadosReais[jogoId];
    const vencedorReal = resReal.golsMandante > resReal.golsVisitante 
      ? 'M' 
      : resReal.golsMandante < resReal.golsVisitante ? 'V' : 'E';

    const acertaramPlacarExato = [];

    usuarios.forEach((usuario) => {
      const palpite = palpites[usuario.nome]?.[jogoId];
      if (!palpite) return;

      const pGolsM = parseInt(palpite.golsMandante, 10);
      const pGolsV = parseInt(palpite.golsVisitante, 10);
      const rGolsM = parseInt(resReal.golsMandante, 10);
      const rGolsV = parseInt(resReal.golsVisitante, 10);

      if (pGolsM === rGolsM && pGolsV === rGolsV) {
        acertaramPlacarExato.push(usuario.nome);
      } else {
        const vencedorPalpite = pGolsM > pGolsV ? 'M' : pGolsM < pGolsV ? 'V' : 'E';
        if (vencedorPalpite === vencedorReal) {
          pontuacaoUsuarios[usuario.nome] += 1;
        }
      }
    });

    if (acertaramPlacarExato.length === 1) {
      pontuacaoUsuarios[acertaramPlacarExato[0]] += 4;
    } else if (acertaramPlacarExato.length >= 2) {
      acertaramPlacarExato.forEach((nomeUsuario) => {
        pontuacaoUsuarios[nomeUsuario] += 2;
      });
    }
  });

  return usuarios
    .map((user) => ({
      nome: user.nome,
      pontos: pontuacaoUsuarios[user.nome] || 0,
    }))
    .sort((a, b) => b.pontos - a.pontos);
}