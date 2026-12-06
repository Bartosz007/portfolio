import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import PrivacyPolicy from './pages/policies/PrivacyPolicy';
import CookiesPolicy from './pages/policies/CookiesPolicy';
import LegalNotice from './pages/policies/LegalNotice';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Login from './pages/admin-pages/Login';
import Admin from './pages/admin-pages/Admin';
import PageMetadata from './components/PageMetadata';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="size-full">
      <PageMetadata />
      <Navigation />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export const router = createBrowserRouter([
  { path: '/', element: <Layout><Home /></Layout> },
  { path: '/blog', element: <Layout><Blog /></Layout> },
  { path: '/blog/:id', element: <Layout> <BlogPost /></Layout> },
  { path: '/projects', element: <Layout><Projects /></Layout> },
  { path: '/projects/:id', element: <Layout><ProjectDetail /></Layout> },
  { path: '/privacy', element: <Layout><PrivacyPolicy /></Layout> },
  { path: '/cookies', element: <Layout><CookiesPolicy /></Layout> },
  { path: '/legal', element: <Layout><LegalNotice /></Layout> },
  { path: '/login', element: <Login /> },
  { path: '/admin', element: <Admin /> },
]);

