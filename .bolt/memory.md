# Project memory

## Product intent & audience

- Site institucional da Igreja Presbiteriana Central em Vilar dos Teles (Vite + React), em português. Público: membros e visitantes que buscam localização, cultos e informações da igreja.
- Páginas conhecidas: "Página Inicial" e "Quero Visitar" (esta última com foco em informações de localização/visita).

## Brand personality & voice

- Acolhedor e informativo, tom comunitário de igreja (inferido do contexto).

## Visual design & UX direction

- Mapas embutidos seguem padrão: `<iframe>` do Google Maps com `width="100%"`, bordas arredondadas, `loading="lazy"` e botão de tela cheia.

## Decisions, constraints & rationale

- Ambiente não roda dev server nem navegador de longa duração; validar via build de produção + testes.
- npm falha em resolver peer dependencies; resolvido com `.npmrc` com `legacy-peer-deps=true` (necessário para o `npm install` automático do Bolt).
- `vite.config.ts` e `package.json` estão corretos; Bolt injeta port/host automaticamente — não configurar manualmente.
- Baseline verde: build de produção passa; 23 testes passando.
- Mapas: busca por texto do Google não resolve de forma confiável dentro de iframe; substituída por embed padrão com coordenadas exatas da igreja (lat -22.7734395, lng -43.3632182), sem chave de API. Link externo "Abrir no Google Maps" atualizado para a URL exata fornecida pelo usuário (link do Google Maps da igreja).

## Open questions & assumptions

- Confirmar que os mapas carregam na pré-visualização após a correção dos iframes.
- Demais páginas, identidade visual (cores/tipografia) e branding ainda não inferidos.