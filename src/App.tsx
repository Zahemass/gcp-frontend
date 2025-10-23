import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Footer from './components/Layout/Footer';
import HomePage from './pages/HomePage';
import CaseDetailPage from './pages/CaseDetailPage';
import SearchPage from './pages/SearchPage';
import DocumentsPage from './pages/DocumentsPage';
import AnalysisPage from './pages/AnalysisPage';
import TimelinePage from './pages/TimelinePage';
import GraphPage from './pages/GraphPage';
import AnnotationPage from './pages/AnnotationPage';
import AnalyticsPage from './pages/AnalyticsPage';
import DashboardPage from './pages/DashboardPage';
import { CaseProvider } from './context/CaseContext';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <CaseProvider>
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <div className="container-fluid">
            <div className="row">
              <aside className="col-12 col-md-3 col-lg-2 border-end px-0">
                <Sidebar />
              </aside>

              <main className="col-12 col-md-9 col-lg-10 py-3">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/cases/:caseId" element={<CaseDetailPage />} />
                  <Route path="/search" element={<SearchPage />} />
                 <Route path="/documents" element={<DocumentsPage />} />
<Route path="/documents/:caseId" element={<DocumentsPage />} />

                  <Route path="/analysis" element={<AnalysisPage />} />

                  {/* ✅ Week 2 routes */}
                  <Route path="/timeline" element={<TimelinePage />} />
                  <Route path="/graph" element={<GraphPage />} />
                  <Route path="/annotation" element={<AnnotationPage />} />
                  <Route path="/analytics" element={<AnalyticsPage />} />
                  <Route path="/dashboard" element={<DashboardPage />} />

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
          </div>
          <Footer />
        </div>
      </CaseProvider>
    </BrowserRouter>
  );
};

export default App;
