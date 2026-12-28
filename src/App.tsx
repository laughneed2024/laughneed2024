import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { Activity } from './pages/Activity';
import { ActivityDetail } from './pages/ActivityDetail';
import { Contact } from './pages/Contact';
import { Discography } from './pages/Discography';
import { Home } from './pages/Home';
import { Member } from './pages/Member';
import { Note } from './pages/Note';
import { NotFound } from './pages/NotFound';
import { ReleaseDetail } from './pages/ReleaseDetail';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discography" element={<Discography />} />
          <Route path="/discography/:slug" element={<ReleaseDetail />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/activity/:id" element={<ActivityDetail />} />
          <Route path="/member" element={<Member />} />
          <Route path="/note" element={<Note />} />
          <Route path="/contact" element={<Contact />} />
          {/* 旧URLからのリダイレクト互換 */}
          <Route path="/info" element={<Navigate to="/activity" replace />} />
          <Route path="/event" element={<Navigate to="/activity" replace />} />
          <Route path="/blog" element={<Navigate to="/note" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
