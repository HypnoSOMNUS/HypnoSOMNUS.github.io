import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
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
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HubPage />} />
              <Route path="/vlsi" element={<CourseOverviewPage />} />
              <Route path="/vlsi/chapter/:chapterId" element={<ChapterPage />} />
              <Route path="/vlsi/labs" element={<LabsGalleryPage />} />
              <Route path="/vlsi/formulas" element={<FormulaSheetPage />} />
              <Route path="/vlsi/flashcards" element={<FlashcardsPage />} />
              <Route path="/vlsi/exam" element={<ExamSimulatorPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-5 px-4 text-center text-xs text-[var(--text-muted)] font-mono-tech">
            SOMNUS STUDIO · Interactive Final Exam Review Platform · VLSI Ready · Built for HypnoSOMNUS.github.io
          </footer>
        </div>
      </HashRouter>
    </StudyProvider>
  );
};

export default App;
