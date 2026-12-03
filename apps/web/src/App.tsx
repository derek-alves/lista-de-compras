import { useState } from 'react';
import { AppContainer } from './components/ui/AppContainer';
import { AppHeader } from './components/ui/AppHeader';
import { TabsNav, TAB, type TabId } from './components/ui/TabsNav';
import { CategoryHeader } from './components/ui/CategoryHeader';
import { CATEGORIES_THEME } from './constants/theme';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>(TAB.LISTA);

  return (
    <div className="min-h-screen bg-paper-dark">
      <AppContainer>
        <AppHeader>
          <TabsNav activeTab={activeTab} onTabChange={setActiveTab} />
        </AppHeader>

        <main className="flex-1 p-4">
          {activeTab === TAB.LISTA && (
            <div className="space-y-2">
              {Object.values(CATEGORIES_THEME).map((cat) => (
                <CategoryHeader
                  key={cat.name}
                  name={cat.name}
                  icon={cat.icon}
                  colorVar={cat.colorVar}
                />
              ))}
            </div>
          )}
          {activeTab === TAB.COMPRA && (
            <p className="text-ink-soft">Conteúdo da aba Compra</p>
          )}
          {activeTab === TAB.PAINEL && (
            <p className="text-ink-soft">Conteúdo da aba Painel</p>
          )}
        </main>
      </AppContainer>
    </div>
  );
}

export default App;