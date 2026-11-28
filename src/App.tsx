import { lazy, Suspense, useState } from 'react';
import { HomeView } from './components/HomeView';
import { Navbar, type ActiveTab } from './components/Navbar';

const ChaptersView = lazy(() =>
  import('./components/ChaptersView').then((m) => ({ default: m.ChaptersView }))
);
const TrueFalseView = lazy(() =>
  import('./components/TrueFalseView').then((m) => ({ default: m.TrueFalseView }))
);
const EssaysView = lazy(() =>
  import('./components/EssaysView').then((m) => ({ default: m.EssaysView }))
);
const DefinitionsLawsView = lazy(() =>
  import('./components/DefinitionsLawsView').then((m) => ({
    default: m.DefinitionsLawsView,
  }))
);
const ExamPaperView = lazy(() =>
  import('./components/ExamPaperView').then((m) => ({ default: m.ExamPaperView }))
);

function ViewSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="جاري التحميل">
      <div className="h-36 rounded-3xl bg-sky-100/80 border border-sky-200/70" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-44 rounded-2xl bg-white/80 border border-sky-100" />
        <div className="h-44 rounded-2xl bg-white/80 border border-sky-100" />
      </div>
    </div>
  );
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapter = (chapterId: number) => {
    setSelectedChapterId(chapterId);
    setActiveTab('chapters');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 sm:py-8">
        {activeTab === 'home' && (
          <HomeView
            onOpenChapter={handleOpenChapter}
            onSelectTab={handleSelectTab}
          />
        )}

        <Suspense fallback={<ViewSkeleton />}>
          {activeTab === 'chapters' && (
            <ChaptersView
              selectedChapterId={selectedChapterId}
              onSelectChapter={setSelectedChapterId}
            />
          )}

          {activeTab === 'truefalse' && <TrueFalseView />}

          {activeTab === 'essays' && <EssaysView />}

          {activeTab === 'laws' && <DefinitionsLawsView />}

          {activeTab === 'exam' && <ExamPaperView />}
        </Suspense>
      </main>

      <footer className="no-print mt-12 border-t border-sky-200/80 bg-white/80 py-6">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 text-xs font-semibold text-sky-900/80">
          <div>
            منصة المراجعة والامتحانات — محاضرات المستشار أ.د. عثمان سلمان العبودي
          </div>
          <div>
            المعهد العالي لإعداد وتأهيل القادة • الدبلوم العالي المهني في القيادة الرقمية
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
