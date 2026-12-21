import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { Sidebar } from './components/Layout/Sidebar';
import { AuthModal } from './components/Auth/AuthModal';
import { RoadmapView } from './components/Roadmap/RoadmapView';
import { LearnView } from './components/Learn/LearnView';
import { ExamView } from './components/Exam/ExamView';
import { CheatSheetView } from './components/CheatSheet/CheatSheetView';

const ToastStack: React.FC = () => {
  const { toasts } = useApp();
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-16 lg:bottom-5 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="px-3.5 py-2 rounded-lg bg-[var(--text-primary)] text-[var(--bg-page)] text-xs font-medium shadow-lg ui-fade-in"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
};

const MainShell: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Sidebar />
      <main className="flex-1 min-w-0 px-4 py-5 sm:px-6 lg:px-7 lg:py-6 pb-24 lg:pb-10">
        <div className={`mx-auto ${activeTab === 'learn' ? 'max-w-[1680px]' : 'max-w-[1440px]'}`}>
          {activeTab === 'roadmap' && <RoadmapView />}
          {activeTab === 'learn' && <LearnView />}
          {activeTab === 'exam' && <ExamView />}
          {activeTab === 'cheatsheet' && <CheatSheetView />}
        </div>
      </main>
      <AuthModal />
      <ToastStack />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AuthProvider>
        <MainShell />
      </AuthProvider>
    </AppProvider>
  );
};

export default App;
