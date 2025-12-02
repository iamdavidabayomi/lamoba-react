
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { RatesPage } from './pages/RatesPage';
import { QuotePage } from './pages/QuotePage';
import { MovingTipsPage } from './pages/MovingTipsPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { PromoBanner } from './components/PromoBanner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
export function App() {
  return <BrowserRouter>
    <PromoBanner />
    <Header />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/rates" element={<RatesPage />} />
      <Route path="/quote" element={<QuotePage />} />
      <Route path="/moving-tips" element={<MovingTipsPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:id" element={<BlogPostPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
    </Routes>
    <Footer />
  </BrowserRouter>;
}