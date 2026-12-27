import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { Discography } from './pages/Discography';
import { Event } from './pages/Event';
import { Goods } from './pages/Goods';
import { Home } from './pages/Home';
import { Info } from './pages/Info';
import { Member } from './pages/Member';
import { NotFound } from './pages/NotFound';
import { ReleaseDetail } from './pages/ReleaseDetail';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/info" element={<Info />} />
          <Route path="/discography" element={<Discography />} />
          <Route path="/discography/:slug" element={<ReleaseDetail />} />
          <Route path="/event" element={<Event />} />
          <Route path="/member" element={<Member />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/goods" element={<Goods />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
