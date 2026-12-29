import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { CalendarPage } from './pages/CalendarPage'
import { DayPage } from './pages/DayPage'
import { VocabPage } from './pages/VocabPage'
import { ProgressPage } from './pages/ProgressPage'
import { ExamPage } from './pages/ExamPage'
import { SettingsPage } from './pages/SettingsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/calendario" element={<CalendarPage />} />
        <Route path="/dia/:date" element={<DayPage />} />
        <Route path="/vocabulario" element={<VocabPage />} />
        <Route path="/progreso" element={<ProgressPage />} />
        <Route path="/examen" element={<ExamPage />} />
        <Route path="/ajustes" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}
