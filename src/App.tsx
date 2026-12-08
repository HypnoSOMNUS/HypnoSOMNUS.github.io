import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { AnalogUnlockModal } from './components/AnalogLockGate';
import { HubPage } from './pages/HubPage';
import { CourseOverviewPage } from './pages/CourseOverviewPage';
import { ChapterPage } from './pages/ChapterPage';
import { LabsGalleryPage } from './pages/LabsGalleryPage';
import { FormulaSheetPage } from './pages/FormulaSheetPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { ExamSimulatorPage } from './pages/ExamSimulatorPage';

export const App: React.FC = () => {
  return (
    <StudyProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <CommandPalette />
          <AnalogUnlockModal />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HubPage />} />
              <Route path="/:courseId" element={<CourseOverviewPage />} />
              <Route path="/:courseId/chapter/:chapterId" element={<ChapterPage />} />
              <Route path="/:courseId/labs" element={<LabsGalleryPage />} />
              <Route path="/:courseId/formulas" element={<FormulaSheetPage />} />
              <Route path="/:courseId/flashcards" element={<FlashcardsPage />} />
              <Route path="/:courseId/exam" element={<ExamSimulatorPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-5 px-4 text-center text-xs text-[var(--text-muted)] font-mono-tech">
            SOMNUS STUDIO · Interactive Final Exam Review Platform · VLSI &amp; DIP Active · HypnoSOMNUS.github.io
          </footer>
        </div>
      </HashRouter>
    </StudyProvider>
  );
};

export default App;
