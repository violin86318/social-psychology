import React, { useState } from 'react';
import { AppProvider, useAppContext } from './AppContext';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import TabNav from './components/TabNav';
import HomeView from './views/HomeView';
import GuideView from './views/GuideView';
import ReadingView from './views/ReadingView';
import DictionaryView from './views/DictionaryView';
import ExperimentView from './views/ExperimentView';
import CharacterView from './views/CharacterView';
import MindmapView from './views/MindmapView';
import ScenariosView from './views/ScenariosView';
import ToolsView from './views/ToolsView';

const MainContent = () => {
  const { currentTab } = useAppContext();

  // Simple view router mapped by currentTab state
  const renderView = () => {
    switch (currentTab) {
      case 'home': return <HomeView />;
      case 'guide': return <GuideView />;
      case 'reading': return <ReadingView />;
      case 'dictionary': return <DictionaryView />;
      case 'experiments': return <ExperimentView />;
      case 'characters': return <CharacterView />;
      case 'mindmap': return <MindmapView />;
      case 'scenarios': return <ScenariosView />;
      case 'tools': return <ToolsView />;
      default: return <HomeView />;
    }
  };

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto md:px-8 py-6 pb-24 min-h-[calc(100vh-8rem)]">
      <div className="bg-card shadow-sm border border-border sm:rounded-2xl overflow-hidden transition-colors duration-300">
        {renderView()}
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-sm text-secondary pb-8">
        <p>个人学习辅助工具 © 书籍版权归戴维·迈尔斯及出版方所有</p>
        <p className="mt-2 text-accent-purple/80 italic font-serif">"每读懂一个概念，你就比昨天更了解这个世界和你自己。"</p>
      </footer>
    </main>
  );
};

const AppContent = () => {
  const { currentTab } = useAppContext();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const showSidebar = currentTab === 'reading';

  return (
    <div className="min-h-screen flex flex-col w-full relative">
      <TopBar toggleSidebar={showSidebar ? toggleSidebar : undefined} />
      <TabNav />
      <div className={`flex flex-1 w-full mx-auto ${showSidebar ? 'max-w-screen-2xl' : 'max-w-5xl'}`}>
        {showSidebar && <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />}
        <MainContent />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
