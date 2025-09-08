const ANIMAIS = {
  Rex:  { tipo: 'cão',   prefs: ['RATO', 'BOLA'] },
  Mimi: { tipo: 'gato',  prefs: ['BOLA', 'LASER'] },
  Fofo: { tipo: 'gato',  prefs: ['BOLA', 'RATO', 'LASER'] },
  Zero: { tipo: 'gato',  prefs: ['RATO', 'BOLA'] },
  Bola: { tipo: 'cão',   prefs: ['CAIXA', 'NOVELO'] },
  Bebe: { tipo: 'cão',   prefs: ['LASER', 'RATO', 'BOLA'] },
  Loco: { tipo: 'jabuti',prefs: ['SKATE', 'RATO'] },
};

const BRINQUEDOS_VALIDOS = new Set(['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']);

function parseCsv(str) {
  if (typeof str !== 'string') return [];
  return str.split(',').map(s => s.trim()).filter(s => s.length > 0);
}

function hasDuplicates(arr) {
  const set = new Set();
  for (const x of arr) {
    if (set.has(x)) return true;
    set.add(x);
  }
  return false;
}

function validaBrinquedos(lista) {
  if (hasDuplicates(lista)) return false;
  return lista.every(b => BRINQUEDOS_VALIDOS.has(b));
}

function validaAnimais(lista) {
  if (hasDuplicates(lista)) return false;
  return lista.every(a => Object.prototype.hasOwnProperty.call(ANIMAIS, a));
}

function isSubsequence(need, have) {
  let i = 0;
  for (let j = 0; j < have.length && i < need.length; j++) {
    if (have[j] === need[i]) i++;
  }
  return i === need.length;
}

class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const p1 = parseCsv(brinquedosPessoa1);
    const p2 = parseCsv(brinquedosPessoa2);
    const ordem = parseCsv(ordemAnimais);

    if (!validaBrinquedos(p1) || !validaBrinquedos(p2)) {
      return { erro: 'Brinquedo inválido' };
    }

    if (!validaAnimais(ordem)) {
      return { erro: 'Animal inválido' };
    }

    const destinoPorAnimal = new Map();
    let countP1 = 0;
    let countP2 = 0;

    for (const nome of ordem) {
      const info = ANIMAIS[nome];
      const isLoco = nome === 'Loco';

      const capP1 = countP1 < 3;
      const capP2 = countP2 < 3;

      let elegivelP1 = false;
      let elegivelP2 = false;

      if (isLoco) {
        elegivelP1 = capP1 && countP1 >= 1;
        elegivelP2 = capP2 && countP2 >= 1;
      } else {
        const need = info.prefs;
        elegivelP1 = capP1 && isSubsequence(need, p1);
        elegivelP2 = capP2 && isSubsequence(need, p2);
      }

      let destino = 'abrigo';
      if (elegivelP1 && elegivelP2) {
        destino = 'abrigo'; 
      } else if (elegivelP1) {
        destino = 'pessoa 1';
        countP1++;
      } else if (elegivelP2) {
        destino = 'pessoa 2';
        countP2++;
      }

      destinoPorAnimal.set(nome, destino);
    }

    const lista = Array.from(destinoPorAnimal.keys())
      .sort((a, b) => a.localeCompare(b))
      .map(nome => {
        const destino = destinoPorAnimal.get(nome);
        if (destino === 'pessoa 1') return `${nome} - pessoa 1`;
        if (destino === 'pessoa 2') return `${nome} - pessoa 2`;
        return `${nome} - abrigo`;
      });

    return { lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
