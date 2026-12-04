import { type CategoryTheme } from '../../constants/theme';

export interface CategoryHeaderProps
  extends Pick<CategoryTheme, 'name' | 'icon' | 'colorVar'> {
  className?: string;
}

export function CategoryHeader({
  name,
  icon,
  colorVar,
  className = '',
}: CategoryHeaderProps) {
  return (
    <div
      style={{ borderLeftColor: colorVar }}
      className={`flex items-center gap-2 border-l-[5px] pl-2.5 py-1 ${className}`.trim()}
    >
      <span aria-hidden="true" className="text-base leading-none">
        {icon}
      </span>
      <h2 className="font-serif text-base font-bold text-ink leading-tight">
        {name}
      </h2>
    </div>
  );
}