export interface FloatBarProps {
  count: number;
  onClear: () => void;
  onStart: () => void;
  className?: string;
}

export function FloatBar({
  count,
  onClear,
  onStart,
  className = '',
}: FloatBarProps) {
  if (count <= 0) {
    return null;
  }

  const label =
    count === 1 ? '1 item selecionado' : `${count} itens selecionados`;

  return (
    <div
      role="region"
      aria-label="Itens selecionados"
      className={`fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[520px] items-center justify-between gap-3 bg-accent px-4 py-3.5 text-paper shadow-lg ${className}`.trim()}
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onClear}
          className="cursor-pointer bg-transparent text-sm font-medium text-paper/80 underline transition-colors hover:text-paper"
        >
          limpar
        </button>
        <span className="text-sm font-medium">{label}</span>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="cursor-pointer rounded-lg bg-paper px-4 py-2 text-sm font-bold text-accent transition-opacity hover:opacity-95"
      >
        Iniciar compra →
      </button>
    </div>
  );
}
