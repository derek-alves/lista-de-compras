interface CategoryHeaderProps {
  name: string;
  icon: string;
  colorVar: string;
}

export function CategoryHeader({ name, icon, colorVar }: CategoryHeaderProps) {
  return (
    <div
      style={{ borderLeftColor: colorVar }}
      className="flex items-center gap-2 border-l-[5px] pl-2.5 py-1 my-2"
    >
      <span aria-hidden="true" className="text-base leading-none">
        {icon}
      </span>
      <h2 className="font-serif text-[16px] font-bold text-ink leading-tight">
        {name}
      </h2>
    </div>
  );
}