---
name: typescript-standards
description: Regras de tipagem estrita em TypeScript para funções, serviços e interfaces do projeto Feira & Cia.
---

# Padrões de Tipagem TypeScript

Sempre que escrever, refatorar ou revisar arquivos `.ts` ou `.tsx` neste repositório, aplique estas regras:

1. **Zero `any`:** Nunca utilize `any`. Caso um tipo seja desconhecido inicialmente, utilize `unknown` com validação adequada ou defina uma interface explícita.
2. **Importação de Tipos:** Utilize sempre `import { type NomeDoTipo } from '...'` ao importar apenas tipos ou interfaces.
3. **Fonte Única da Verdade:** Antes de declarar interfaces manualmente, verifique os tipos compartilhados do projeto e `apps/web/src/constants/theme.ts`. Reaproveite estruturas existentes usando utilitários como `Pick<...>`, `Omit<...>` ou `typeof`.
4. **Exportação de Contratos:** Sempre exporte as interfaces e tipos públicos (`export interface ...` / `export type ...`).
5. **Validação Obrigatória:** Após qualquer alteração de tipagem, valide com `npm run build` para garantir ausência de erros do compilador (`tsc`).