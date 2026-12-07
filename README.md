# Marcelo 360 — M360.AI v4.2
Página pessoal mobile-first com tema claro/escuro, links profissionais e assistente RAG.

## Desenvolvimento
`npm ci`, `npm test`, `npx netlify dev --offline`. Configure `.env` local com GROQ_API_KEY e GROQ_MODEL=openai/gpt-oss-20b. Nunca versione credenciais.

## Produção
Importe o GitHub no Netlify; publicação `public`, funções `netlify/functions` conforme netlify.toml. Configure GROQ_API_KEY, GROQ_MODEL, UPSTASH_REDIS_REST_URL e UPSTASH_REDIS_REST_TOKEN nas variáveis do servidor. Sem Redis em produção, a IA usa fallback local. Contadores atômicos de janelas fixas: 5/min, 30/h, 100/dia por IP e 500/dia global, apenas para chamadas Groq. Limites de tokens e do provedor são independentes.

## Privacidade
Base pública em public/knowledge/public.json. Perguntas podem ser enviadas à Groq; não envie dados privados. Não publique o currículo original. Respostas são renderizadas como texto, não HTML.

## Pendências
Validar Redis real, CSP e navegador após deploy; QR Code, currículo público e site Corredores do Janga pendentes.
