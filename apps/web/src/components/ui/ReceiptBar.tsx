import { formatBRL } from '../../constants/theme';

export interface ReceiptBarProps {
  total: number;
  onFinish: () => void;
  disabled?: boolean;
  className?: string;
}

export function ReceiptBar({
  total,
  onFinish,
  disabled = false,
  className = '',
}: ReceiptBarProps) {
  const isDisabled = disabled || total <= 0;

  return (
    <div
      role="region"
      aria-label="Resumo da compra"
      className={`receipt-torn fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[520px] bg-awning px-5 pt-5 pb-4 text-paper ${className}`.trim()}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-paper/75">
          Total da compra
        </span>
        <span className="font-mono text-2xl font-bold text-paper">
          {formatBRL(total)}
        </span>
      </div>

      <button
        type="button"
        onClick={onFinish}
        disabled={isDisabled}
        className="mt-3 w-full cursor-pointer rounded-lg bg-accent py-3 text-sm font-bold text-paper transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Finalizar compra
      </button>
    </div>
  );
}
