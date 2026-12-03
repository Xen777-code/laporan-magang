import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import HomePage from './pages/HomePage'

// Halaman selain beranda dimuat saat dibutuhkan agar bundle awal lebih ringan.
const CompanyPage = lazy(() => import('./pages/CompanyPage'))
const DailyActivityPage = lazy(() => import('./pages/DailyActivityPage'))
const DocumentationPage = lazy(() => import('./pages/DocumentationPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const EditorPage = lazy(() => import('./pages/EditorPage'))
const JournalEditorPage = lazy(() => import('./pages/JournalEditorPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="perusahaan" element={<CompanyPage />} />
        <Route path="aktivitas" element={<DailyActivityPage />} />
        <Route path="dokumentasi" element={<DocumentationPage />} />
        <Route path="tentang" element={<AboutPage />} />
        <Route path="form-anggota" element={<EditorPage />} />
        <Route path="form-jurnal" element={<JournalEditorPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
