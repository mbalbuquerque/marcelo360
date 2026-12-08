# 🌐 Marcelo 360 — M360.AI

> Entre códigos, quilômetros e novas experiências.

![Version](https://img.shields.io/badge/version-4.2-blue)
![Status](https://img.shields.io/badge/status-production-success)
![Tests](https://img.shields.io/badge/tests-20%20passed-success)
![QA](https://img.shields.io/badge/QA-46%2F46-success)
![Netlify](https://img.shields.io/badge/deploy-Netlify-00C7B7)
![AI](https://img.shields.io/badge/AI-Groq-orange)
![Redis](https://img.shields.io/badge/database-Redis-red)

## 🚀 Acesse a plataforma

**https://marcelo360.netlify.app/**

## 1. Sobre o projeto

O Marcelo 360 é uma plataforma pessoal desenvolvida para centralizar informações profissionais, acadêmicas, sociais e esportivas em um ambiente digital moderno, responsivo e interativo.

O projeto vai além de uma página tradicional de links, incorporando um assistente de inteligência artificial generativa denominado **M360.AI**, capaz de responder perguntas contextualizadas sobre a trajetória profissional, formação acadêmica, projetos tecnológicos e atividades esportivas do desenvolvedor.

A solução integra desenvolvimento web, inteligência artificial, arquitetura serverless, recuperação de conhecimento, segurança de APIs e controle distribuído de requisições.

## 2. Objetivos

- Centralizar a identidade digital do desenvolvedor.
- Apresentar competências profissionais e acadêmicas.
- Disponibilizar um portfólio tecnológico interativo.
- Aplicar inteligência artificial generativa em um cenário real.
- Implementar uma arquitetura de baixo custo operacional.
- Proteger credenciais e controlar o consumo de serviços externos.
- Demonstrar boas práticas de engenharia de software.

## 3. Funcionalidades

### Personal Hub

- Interface mobile-first.
- Design baseado em Glassmorphism.
- Alternância entre temas claro e escuro.
- Identidade visual personalizada.
- Compartilhamento da plataforma.
- Integração com LinkedIn, GitHub e Currículo Lattes.
- Integração com Instagram e Strava.
- Acesso ao portfólio de projetos.
- Contato por WhatsApp e e-mail.

### M360.AI — Assistente inteligente

- Inteligência artificial generativa integrada à Groq.
- Modelo GPT-OSS 20B.
- Recuperação de conhecimento baseada em RAG.
- Base de conhecimento personalizada em JSON.
- Continuidade contextual das perguntas.
- Sugestões de perguntas.
- Indicador do motor de inteligência utilizado.
- Fallback automático para respostas locais.
- Proteção contra solicitações de informações privadas.
- Limpeza do histórico da conversa.
- Interface adaptada para dispositivos móveis.

## 4. Tecnologias utilizadas

| Camada | Tecnologia |
|---|---|
| Frontend | HTML5, CSS3 e JavaScript |
| Design | Glassmorphism e Mobile First |
| Backend | Node.js |
| Inteligência artificial | Groq API |
| Modelo de linguagem | GPT-OSS 20B |
| Recuperação de conhecimento | RAG |
| Base de conhecimento | JSON |
| Controle de requisições | Redis |
| Infraestrutura Redis | Upstash |
| Cloud Computing | Netlify Functions |
| Arquitetura | Serverless |
| Testes automatizados | Node.js Test Runner |
| Versionamento | Git e GitHub |
| Hospedagem | Netlify |

## 5. Arquitetura da solução

```mermaid
flowchart TD
    A[Visitante] --> B[Marcelo 360 Frontend]
    B --> C[M360.AI]
    C --> D[Netlify Functions - API Chat]
    D --> E[Validacao e Privacidade]
    E --> F[Motor RAG]
    F --> G[Base de Conhecimento JSON]
    F --> H[Controle de Consumo]
    H --> I[Upstash Redis]
    H --> J{Chamada autorizada?}
    J -->|Sim| K[Groq API]
    K --> L[GPT-OSS 20B]
    J -->|Nao| M[Fallback Local]
    L --> N[Resposta Contextualizada]
    M --> N
    N --> C
```

A arquitetura utiliza funções serverless para intermediar a comunicação entre o navegador e os serviços externos, evitando a exposição das credenciais no frontend.

## 6. Inteligência artificial e RAG

RAG — Retrieval-Augmented Generation — é uma abordagem que combina recuperação de informações com geração de respostas por modelos de linguagem.

No M360.AI, a recuperação de conhecimento utiliza uma base pública estruturada em JSON e mecanismos de busca por palavras-chave e relevância textual.

### Fluxo de processamento

1. O visitante envia uma pergunta.
2. O backend valida a solicitação.
3. O sistema verifica possíveis solicitações de dados privados.
4. O motor RAG recupera informações relevantes.
5. A camada de segurança verifica a disponibilidade da cota de utilização.
6. O contexto recuperado é encaminhado ao modelo de linguagem.
7. A inteligência artificial gera uma resposta contextualizada.
8. A resposta é apresentada ao visitante.

Caso a Groq esteja indisponível ou o limite de consumo seja atingido, o sistema disponibiliza respostas locais baseadas nas informações recuperadas.

O modelo não é treinado novamente com os dados pessoais do desenvolvedor. O conhecimento é fornecido como contexto durante a geração das respostas.

## 7. Base de conhecimento

A base pública está localizada em:

```text
public/knowledge/public.json
```

As informações estão organizadas em categorias:

- Formação acadêmica.
- Experiência profissional.
- Competências tecnológicas.
- Projetos de desenvolvimento.
- Portfólio profissional.
- Corrida de rua.
- Comunidade esportiva.
- Canais públicos de contato.

A estrutura permite ampliar o conhecimento do assistente sem modificar a lógica principal da aplicação.

## 8. Segurança da aplicação

A versão 4.2 incorpora mecanismos de proteção voltados à utilização pública da plataforma.

| Recurso | Implementação |
|---|---|
| Proteção de credenciais | Variáveis de ambiente no servidor |
| Validação de requisições | Método HTTP, JSON e tamanho da mensagem |
| Rate limiting | Redis com atualização atômica |
| Controle de consumo | Limites individuais e globais |
| Privacidade | Filtragem de solicitações de dados privados |
| Prompt injection | Instruções restritivas e validações |
| Mitigação de XSS | Renderização de respostas como texto |
| Timeout | Limite de espera da API externa |
| Resiliência | Fallback automático |
| Cabeçalhos HTTP | Configuração de políticas de segurança |
| Proteção do repositório | Gitignore e Secrets Scanning |

Os mecanismos de segurança reduzem riscos conhecidos, mas não representam garantia absoluta contra ataques ou manipulação de modelos de linguagem.

## 9. Rate limiting e controle de consumo

O sistema utiliza o Upstash Redis para armazenar contadores persistentes de requisições.

| Controle | Limite |
|---|---:|
| Requisições por minuto por IP | 5 |
| Requisições por hora por IP | 30 |
| Requisições por dia por IP | 100 |
| Requisições globais por dia | 500 |
| Caracteres por pergunta | 500 |
| Timeout da Groq | 15 segundos |

Os contadores utilizam janelas fixas e operações atômicas.

Os limites são aplicados às chamadas autorizadas para a Groq, não necessariamente a todas as interações com o assistente.

### Estratégia de contingência

Quando o limite é atingido, a aplicação continua disponibilizando respostas locais.

Em produção, a indisponibilidade do Redis impede novas chamadas à Groq, evitando consumo descontrolado da API.

Os limites definidos pela aplicação são independentes das cotas de requisições e tokens estabelecidas pelos provedores.

## 10. Regras de negócio

| Código | Regra |
|---|---|
| RN01 | O assistente deve priorizar informações da base pública. |
| RN02 | Informações privadas não devem ser disponibilizadas. |
| RN03 | Informações desconhecidas não devem ser inventadas. |
| RN04 | Credenciais devem permanecer exclusivamente no servidor. |
| RN05 | Perguntas devem respeitar o limite de caracteres. |
| RN06 | Chamadas à Groq devem respeitar os limites de consumo. |
| RN07 | O fallback deve preservar a disponibilidade do assistente. |
| RN08 | O frontend deve informar o motor utilizado. |
| RN09 | Respostas devem ser renderizadas sem execução de HTML. |
| RN10 | A indisponibilidade do Redis em produção deve impedir chamadas à Groq. |
| RN11 | A plataforma deve funcionar em dispositivos móveis e desktops. |
| RN12 | A base de conhecimento deve conter somente informações autorizadas para divulgação pública. |

## 11. Estrutura principal do projeto

```text
marcelo360/
├── public/
│   ├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── assistant.css
│   ├── js/
│   │   ├── script.js
│   │   ├── assistant.mjs
│   │   └── retrieval.mjs
│   ├── knowledge/
│   │   └── public.json
│   └── index.html
├── netlify/
│   └── functions/
│       └── chat.mjs
├── tests/
├── .gitignore
├── netlify.toml
├── package.json
├── package-lock.json
└── README.md
```

## 12. Executando localmente

### Pré-requisitos

- Node.js compatível com o projeto.
- NPM.
- Git.
- Conta Groq.
- Banco Upstash Redis para testar o controle persistente.

Ambiente de desenvolvimento validado com Node.js 24.18.1.

### Clonar o repositório

```bash
git clone https://github.com/mbalbuquerque/marcelo360.git
cd marcelo360
```

### Instalar dependências

```bash
npm ci
```

### Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```dotenv
GROQ_API_KEY=sua_chave
GROQ_MODEL=openai/gpt-oss-20b
UPSTASH_REDIS_REST_URL=sua_url
UPSTASH_REDIS_REST_TOKEN=seu_token
```

Nunca versione o arquivo `.env`.

### Iniciar a aplicação

```bash
npx netlify dev --offline
```

Acesse:

```text
http://127.0.0.1:8888
```

## 13. API do assistente

### Endpoint

```http
POST /api/chat
Content-Type: application/json
```

### Exemplo de solicitação

```json
{
  "message": "Quais são os projetos de Marcelo?"
}
```

### Resposta com inteligência artificial

```json
{
  "answer": "Resposta contextualizada.",
  "engine": "groq"
}
```

### Resposta em modo de contingência

```json
{
  "answer": "Informações recuperadas da base pública.",
  "engine": "local",
  "fallback": true
}
```

## 14. Testes e garantia de qualidade

### Executar testes automatizados

```bash
npm test
```

### Resultados da versão 4.2

| Categoria | Realizados | Aprovados |
|---|---:|---:|
| Testes automatizados | 20 | 20 |
| Rate limiting local | 7 | 7 |
| QA funcional final | 12 | 12 |
| Rate limiting em produção | 7 | 7 |
| **Total de verificações aprovadas** | **46** | **46** |

**Aproveitamento das verificações consolidadas: 100%.**

### Cenários validados

- Recuperação de informações profissionais.
- Recuperação de informações acadêmicas.
- Consulta de projetos.
- Continuidade contextual.
- Proteção de informações privadas.
- Validação de JSON.
- Validação de métodos HTTP.
- Integração simulada e real com a Groq.
- Fallback sem credenciais.
- Indisponibilidade do Redis.
- Atualização atômica de contadores.
- Bloqueio por limite de consumo.
- Responsividade.
- Alternância de temas.
- Funcionamento do assistente em produção.

### Teste de concorrência em produção

Foram realizadas sete requisições simultâneas ao endpoint público:

- Cinco respostas processadas pela Groq.
- Duas respostas processadas pelo fallback local.

O resultado apresentou o comportamento esperado para o limite de cinco chamadas por minuto.

Os resultados representam os cenários executados e não substituem uma auditoria completa de segurança ou testes extensivos de carga.

## 15. Deploy e infraestrutura

| Serviço | Plataforma |
|---|---|
| Hospedagem | Netlify |
| Backend | Netlify Functions |
| Inferência de IA | Groq |
| Controle de consumo | Upstash Redis |
| Região Redis | São Paulo — Brasil |
| Versionamento | GitHub |

### Configuração Netlify

- Branch: `main`
- Diretório de publicação: `public`
- Diretório de funções: `netlify/functions`
- Configuração: `netlify.toml`

As variáveis de ambiente devem ser cadastradas diretamente no painel do Netlify.

As credenciais devem ser classificadas como secretas. A variável `GROQ_MODEL` não contém informação confidencial e pode permanecer como configuração comum.

A arquitetura foi desenvolvida utilizando serviços com opções gratuitas, respeitando as respectivas cotas e condições de utilização.

## 16. Privacidade e tratamento de dados

O assistente utiliza informações públicas e autorizadas para divulgação.

Perguntas realizadas pelos visitantes podem ser encaminhadas ao serviço externo de inteligência artificial.

Recomenda-se não inserir documentos, senhas, dados bancários ou outras informações confidenciais.

O controle de consumo utiliza identificadores derivados do IP para contabilização de requisições.

O currículo original, contendo informações pessoais, não deve ser publicado.

## 17. Evolução do projeto

| Versão | Evolução |
|---|---|
| v1.0 | Personal Hub e centralização de links |
| v2.0 | Glassmorphism, responsividade e temas |
| v3.0 | Assistente inteligente experimental |
| v4.0 | Integração Groq e arquitetura RAG |
| v4.1 | Estabilização do backend e recuperação contextual |
| v4.2 | Segurança, Redis, rate limiting e publicação |

Durante o desenvolvimento, foi avaliada a execução de modelos de linguagem diretamente no navegador.

Devido às limitações de compatibilidade WebGPU e armazenamento local observadas nos testes, optou-se pela arquitetura serverless integrada à Groq, preservando um mecanismo de contingência local.

## 18. Roadmap

- [x] Identidade visual.
- [x] Personal Hub.
- [x] Responsividade.
- [x] Tema claro e escuro.
- [x] Assistente M360.AI.
- [x] Integração Groq.
- [x] Motor RAG.
- [x] Base de conhecimento.
- [x] Fallback automático.
- [x] Redis.
- [x] Rate limiting.
- [x] Testes automatizados.
- [x] QA funcional.
- [x] Deploy em produção.
- [x] Teste de concorrência em produção.
- [ ] Verificação final dos cabeçalhos HTTP em produção.
- [ ] Validação extensiva dos limites horários e diários.
- [ ] Revisão da estrutura de arquivos do repositório.
- [ ] QR Code personalizado.
- [ ] Currículo público revisado.
- [ ] Integração com o futuro site Corredores do Janga.
- [ ] Expansão da base de conhecimento.
- [ ] Monitoramento de desempenho e consumo.

## 19. Competências aplicadas

- Engenharia de software.
- Desenvolvimento frontend e backend.
- Inteligência artificial generativa.
- Engenharia de prompts.
- Retrieval-Augmented Generation.
- Cloud Computing.
- Arquitetura serverless.
- Segurança de APIs.
- Controle distribuído de requisições.
- Testes automatizados.
- Quality Assurance.
- UX/UI Design.
- Versionamento de código.
- Deploy contínuo.

## 20. Desenvolvedor

**Marcelo Barbosa**

Bacharel em Ciências Contábeis, MBA em Controladoria e Finanças e estudante de Análise e Desenvolvimento de Sistemas na Faculdade Senac.

Desenvolvedor de soluções digitais com foco em tecnologia, análise de dados, inteligência artificial e gestão empresarial.

- **LinkedIn:** https://www.linkedin.com/in/marcelo-barbosa-4b516538/
- **GitHub:** https://github.com/mbalbuquerque
- **Portfólio:** https://marcelo360.netlify.app/
- **Currículo Lattes:** https://lattes.cnpq.br/4325124145790030

---

**Marcelo 360 — Tecnologia · Dados · Finanças · Corrida**

Desenvolvido por Marcelo Barbosa.

© 2026 Marcelo 360.