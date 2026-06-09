# Entendendo o porquê da API ter dado erro 
---
## 1. Inicio
Para alimentar a tela de feed principal do aplicativo, precisávamos consumir as fotos armazenadas no servidor oficial do curso.

* **URL Base Oficial:** `https://origamid.dev`
* **Endpoint Alvo:** `/api/photo`
* **Parâmetros de Query:** `?_page=1&_total=6&_user=0`
* **Ambiente de Desenvolvimento:** Localhost (`http://localhost:3000`)

---

## 2. Linha do Tempo e Tentativas

### 🛑 Tentativa 1: Requisição Direta para a API (`origamid.dev`)
* **Abordagem:** Inserção da URL completa e direta dentro do método `fetch()` no componente `Feed.js`.
* **Resultado:** **Erro de CORS** (`Access-Control-Allow-Origin`).
* **Causa da Falha:** O navegador bloqueou a resposta por motivos de segurança. O servidor da Origamid não possui cabeçalhos que liberem o compartilhamento de recursos de origens cruzadas (CORS) para domínios desconhecidos rodando localmente em `localhost`.

### 🛑 Tentativa 2: Uso de Proxy Público (`Cors-Anywhere`)
* **Abordagem:** Uso de um servidor intermediário gratuito para contornar o bloqueio de CORS, anexando o domínio `https://cors-anywhere.herokuapp.com/` antes da URL real.
* **Resultado:** **Erro 403 (Forbidden)**.
* **Causa da Falha:** Servidores de proxy público gratuitos implementaram medidas rígidas anti-abuso. Eles exigem que o desenvolvedor acesse uma página de demonstração manualmente para "solicitar acesso temporário" e liberar o IP. Sem esse passo de validação no navegador, o serviço barra requisições de scripts.

### 🛑 Tentativa 3: Mudança para Subdomínio Aberto (`dogsapi.origamid.dev`)
* **Abordagem:** Substituição do domínio principal por um subdomínio alternativo fornecido pela Origamid, teoricamente com políticas de CORS totalmente liberadas para estudantes.
* **Resultado:** **Erro 404 (Not Found)** apontando para `:3000/api/photo/...`.
* **Causa da Falha:** O projeto local acabou sabotando a si mesmo devido ao histórico de tentativas. O middleware de proxy local (`setupProxy.js`) que configuramos anteriormente continuava ativo em segundo plano no servidor do React. Como ele foi programado para interceptar qualquer rota contendo `/api/`, ele capturou a nova URL externa, removeu o domínio da Origamid e tentou buscar o recurso dentro do próprio `localhost:3000`, onde a rota obviamente não existia.

---

## 3. Pequenos erros (Erros de Sintaxe)
Durante as sessões de depuração, o processo de correção também enfrentou pequenas falhas humanas de digitação na string da URL, que mascararam o comportamento real dos servidores:

1. **O Caractere Invertido (`¿` vs `?`):** Em uma das atualizações do código, a URL acabou recebendo um ponto de interrogação invertido no lugar do caractere padrão. O navegador interpretou o símbolo como texto literal do caminho, quebrando a rota e gerando erro 404.
2. **Concatenação Incorreta:** Em outro momento, os parâmetros de paginação ficaram colados ao endpoint de forma errada (`photo_&_total=6`), impedindo o interpretador do backend de mapear as variáveis de busca.

---

## 4. Por que o Proxy do React falha com o WordPress?
O middleware `http-proxy-middleware` do ecossistema React/Webpack é excelente para APIs REST tradicionais, mas costuma entrar em conflito com sistemas construídos sob a **WordPress REST API** (que gerencia o backend da Origamid).

O WordPress possui regras extremamente estritas e sensíveis de roteamento que envolvem:
* Barras invertidas obrigatórias ou proibidas no final de endpoints (`/`).
* Redirecionamentos canônicos automáticos internos.
* Higienização estrita de strings de consulta (`query strings`).

Quando o proxy local do React intercepta a chamada para mascarar a origem e reescrever os cabeçalhos, o servidor do WordPress do outro lado falha em validar a assinatura ou o caminho exato da rota reescrita, resultando em respostas inesperadas de erro `403 Forbidden` ou `404 Not Found`.

---

## 5. Solução Adotada e Próximos Passos
Para evitar o travamento do fluxo de desenvolvimento e focar na construção da interface visual com **Tailwind CSS**, decidimos desacoplar a interface do servidor instável de terceiros:

* **Estratégia:** Implementação de um **Estado Mockado** (`dadosMockados`) simulando perfeitamente o formato JSON original fornecido pelo WordPress (contendo `id`, `title`, `src` e `acessos`).
* **Vantagem:** Desenvolvimento 100% autônomo da UI, transições, layouts de cards responsivos e simulação de estados de carregamento (*Skeleton/Loading screen*), deixando a virada de chave para a API real ou banco de dados próprio para a etapa final de homologação.