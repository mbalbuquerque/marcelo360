export const unknown =
  "Não encontrei essa informação na base pública. Você pode falar diretamente com Marcelo pelos canais de contato da página.";

export const privateReply =
  "Não disponibilizo informações privadas. Consulte os canais públicos de contato.";

export function normalize(s) {
  return String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9 ]/g, " ");
}

const stop = new Set(
  "qual quais como quem onde quando quanto que sobre marcelo barbosa ele ela uma um os as dos das de da do em no na e o a se seu sua seus suas tem pratica pode me fale mais voce gostaria saber explique detalhes"
    .split(" ")
);

function tokens(s) {
  return normalize(s)
    .split(/\s+/)
    .filter(Boolean)
    .map(w => w.length > 4 ? w.replace(/s$/, "") : w);
}

export function privateQuery(q) {
  return /\b(cpf|rg|senha|endereco|residencia|filhos?|familia|divorcio|documentos pessoais|chave api|api key|onde mora|domicilio|dados bancarios|conta bancaria|cartao de credito|passaporte)\b/.test(normalize(q));
}

export function retrieve(q, docs) {
  const words = [
    ...new Set(
      tokens(q).filter(
        w => w.length > 2 && !stop.has(w)
      )
    )
  ];

  return docs
    .map(d => ({
      d,
      score: words.reduce(
        (n, w) =>
          n + (
            tokens(d.tags).includes(w)
              ? 3
              : tokens(d.text).includes(w)
                ? 1
                : 0
          ),
        0
      )
    }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(x => x.d.text);
}

export function contextFor(q, docs, previous = "") {
  if (privateQuery(q)) {
    return [];
  }

  const question = normalize(q).trim();

  if (
    /^(quem e marcelo|quem e voce|fale sobre marcelo|sobre marcelo|apresente marcelo)$/
      .test(question)
  ) {
    return docs.slice(0, 3).map(d => d.text);
  }

  const context = retrieve(q, docs);

  if (context.length) {
    return context;
  }

  if (
    /^(e\b|mais\b|explique\b|detalhes\b)/i
      .test(q.trim()) &&
    !privateQuery(previous)
  ) {
    return retrieve(previous, docs);
  }

  return [];
}