import React, { useState } from 'react';
import { CheckCircle2, Info, Trophy } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { TOPICS } from './data/topicsData';
import { Sidebar } from './components/Layout/Sidebar';
import { AuthModal } from './components/Auth/AuthModal';
import { CelebrationBurst } from './components/CelebrationBurst';
import { SplashIntro } from './components/SplashIntro';
import { RoadmapView } from './components/Roadmap/RoadmapView';
import { LearnView } from './components/Learn/LearnView';
import { ExamView } from './components/Exam/ExamView';
import { CheatSheetView } from './components/CheatSheet/CheatSheetView';

const ToastStack: React.FC = () => {
  const { toasts } = useApp();
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-16 lg:bottom-5 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => {
        const isPositive = t.tone === 'positive';
        const isMilestone = t.message.includes('Hoàn thành') || t.message.includes('nắm vững');
        return (
          <div
            key={t.id}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-2 border ui-toast ${
              isPositive
                ? 'bg-[var(--bg-card)] text-[var(--text-primary)] border-[color-mix(in_srgb,var(--positive)_40%,transparent)]'
                : 'bg-[var(--bg-card)] text-[var(--text-primary)] border-[var(--border-strong)]'
            }`}
            style={{ boxShadow: 'var(--shadow-float)' }}
          >
            {isMilestone ? (
              <Trophy className="w-3.5 h-3.5 text-[var(--warning)] shrink-0" />
            ) : isPositive ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--positive)] shrink-0" />
            ) : (
              <Info className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
            )}
            <span>{t.message}</span>
          </div>
        );
      })}
    </div>
  );
};

const MainShell: React.FC = () => {
  const { activeTab, state } = useApp();
  const [shellEntered, setShellEntered] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const doneTopicsCount = TOPICS.filter((t) => state.doneTopics[t.id]).length;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Sidebar />
      <main
        className={`flex-1 min-w-0 px-4 py-5 sm:px-6 lg:px-7 lg:py-6 pb-24 lg:pb-10 ${
          shellEntered ? 'ui-shell-enter' : ''
        }`}
      >
        <div
          key={activeTab}
          className={`mx-auto ui-fade-in ${
            activeTab === 'learn' ? 'max-w-[1680px]' : 'max-w-[1440px]'
          }`}
        >
          {activeTab === 'roadmap' && <RoadmapView />}
          {activeTab === 'learn' && <LearnView />}
          {activeTab === 'exam' && <ExamView />}
          {activeTab === 'cheatsheet' && <CheatSheetView />}
        </div>
      </main>
      <AuthModal />
      <ToastStack />
      <CelebrationBurst />
      {!splashDone && (
        <SplashIntro
          doneTopicsCount={doneTopicsCount}
          totalTopics={TOPICS.length}
          xp={state.xp}
          onLeaving={() => setShellEntered(true)}
          onDone={() => {
            setShellEntered(true);
            setSplashDone(true);
          }}
        />
      )}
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
