import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Services from './pages/public/Services';
import Universities from './pages/public/Universities';
import UniversityDetail from './pages/public/UniversityDetail';
import Contact from './pages/public/Contact';
import FAQ from './pages/public/FAQ';
import SmartRecommendation from './pages/public/SmartRecommendation';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import ManageUniversities from './pages/admin/ManageUniversities';
import ManageTestimonials from './pages/admin/ManageTestimonials';
import ManageCarousel from './pages/admin/ManageCarousel';
import ViewInquiries from './pages/admin/ViewInquiries';
import ViewNewsletter from './pages/admin/ViewNewsletter';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: { background: '#1F2937', color: '#fff', borderRadius: '12px', fontSize: '14px' },
            success: { iconTheme: { primary: '#10B981', secondary: '#fff' } },
            error: { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
          }}
        />
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/universities" element={<Universities />} />
            <Route path="/recommend-smart" element={<SmartRecommendation />} />
            <Route path="/universities/:id" element={<UniversityDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
          </Route>

          {/* Admin Login (no layout) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Protected Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="universities" element={<ManageUniversities />} />
            <Route path="testimonials" element={<ManageTestimonials />} />
            <Route path="carousel" element={<ManageCarousel />} />
            <Route path="inquiries" element={<ViewInquiries />} />
            <Route path="newsletter" element={<ViewNewsletter />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
