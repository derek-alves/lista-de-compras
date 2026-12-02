export const TAB = {
  LISTA: 'lista',
  COMPRA: 'compra',
  PAINEL: 'painel',
} as const;

export type TabId = (typeof TAB)[keyof typeof TAB];

interface TabsNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string }[] = [
  { id: TAB.LISTA, label: 'Lista' },
  { id: TAB.COMPRA, label: 'Compra' },
  { id: TAB.PAINEL, label: 'Painel' },
];

export function TabsNav({ activeTab, onTabChange }: TabsNavProps) {
  return (
    <nav aria-label="Navegação principal" className="flex items-end px-3 pt-1 gap-1.5">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 py-2.5 px-3 text-sm rounded-t-lg transition-colors duration-150 ${
              isActive
                ? 'bg-paper text-awning font-bold'
                : 'bg-awning-light text-paper/80 font-medium hover:opacity-90 hover:text-paper'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}