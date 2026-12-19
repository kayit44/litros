import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import Navbar from "./components/Navbar";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";
import Dashboard        from "./pages/admin/Dashboard";
import Login            from "./pages/admin/Login";
import CakeDetail       from "./pages/CakeDetail";
import Collection from "./pages/Collection";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Story from "./pages/Story";
import { supabase }     from "./lib/supabase";

function LoadingScreen() {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--paper)", fontFamily: "'Jost', sans-serif",
      fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--accent)",
    }}>
      Yükleniyor...
    </div>
  );
}

function Loader({ onComplete }) {
  return (
    <Motion.div
      className="intro-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
      role="status"
      aria-label="Litros Cake House açılıyor"
    >
      <Motion.div
        className="intro-screen__logo"
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src="/images/logo.png" alt="Litros Cake House" />
      </Motion.div>
      <p className="intro-screen__tagline">El yapımı butik pastalar</p>
      <div className="intro-screen__track" aria-hidden="true">
        <Motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={onComplete}
        />
      </div>
    </Motion.div>
  );
}

function HomeRoute() {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader key="intro" onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      <Home />
    </>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ((pathname === "/pastalar" || pathname.startsWith("/pastalar/")) && sessionStorage.getItem("galleryScrollPending")) return;
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function PublicLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">İçeriğe geç</a>
      <Navbar />
      <Outlet />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

// ── Admin rotası: session yoksa /admin/giris'e yönlendir ─────
function AdminRoute() {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => { await supabase.auth.signOut(); };

  if (session === undefined) return <LoadingScreen />;
  if (!session) return <Navigate to="/admin/giris" replace />;
  return <Dashboard onLogout={handleLogout} />;
}

// ── Giriş rotası: zaten giriş yapıldıysa /admin'e yönlendir ─
function AdminLoginRoute() {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  if (session === undefined) return <LoadingScreen />;
  if (session) return <Navigate to="/admin" replace />;
  return <Login onLogin={() => {}} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/pastalar/:categoryId" element={<Collection />} />
          <Route path="/pastalar" element={<Collection />} />
          <Route path="/hikayemiz" element={<Story />} />
          <Route path="/siparis" element={<Navigate to="/#siparis" replace />} />
          <Route path="/iletisim" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/pasta/:id" element={<CakeDetail />} />
        <Route path="/admin"       element={<AdminRoute />} />
        <Route path="/admin/giris" element={<AdminLoginRoute />} />
      </Routes>
    </BrowserRouter>
  );
}
