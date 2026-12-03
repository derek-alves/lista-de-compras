import { useState } from 'react';
import { AppContainer } from './components/ui/AppContainer';
import { AppHeader } from './components/ui/AppHeader';
import { TabsNav, TAB, type TabId } from './components/ui/TabsNav';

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
            <p className="text-stone-700">Conteúdo da aba Lista</p>
          )}
          {activeTab === TAB.COMPRA && (
            <p className="text-stone-700">Conteúdo da aba Compra</p>
          )}
          {activeTab === TAB.PAINEL && (
            <p className="text-stone-700">Conteúdo da aba Painel</p>
          )}
        </main>
      </AppContainer>
    </div>
  );
}

export default App;