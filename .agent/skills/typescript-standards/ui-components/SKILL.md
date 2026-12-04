---
name: ui-components
description: Padrões de estilo, design tokens e estrutura de componentes visuais (UI Kit) do projeto Feira & Cia.
---

# Padrões de Componentes UI (`apps/web/src/components/ui/`)

Sempre que criar ou editar componentes visuais no frontend, siga estritamente estas regras:

1. **Design Tokens (`apps/web/src/index.css`):**
   - Nunca use cores hexadecimais arbitrárias (ex: `bg-[#2d4a22]`) ou paletas genéricas do Tailwind (ex: `text-stone-700`).
   - Utilize sempre os tokens oficiais definidos no `@theme`: `bg-paper`, `bg-paper-dark`, `bg-awning`, `bg-awning-light`, `text-ink`, `text-ink-soft` e `border-line`.
   - Use escalas padrão do Tailwind (ex: `text-base` em vez de `text-[16px]`).
2. **Flexibilidade e Isolamento:**
   - Todo componente visual reutilizável deve aceitar `className?: string` para permitir extensão de estilo pelo componente pai.
   - Não coloque margens externas (`my-2`, `mt-4`) na raiz de componentes reutilizáveis; deixe o layout pai controlar o espaçamento.
3. **Limpeza de Teste:**
   - Antes de concluir a tarefa, remova qualquer código temporário de preview/teste adicionado ao `App.tsx`.