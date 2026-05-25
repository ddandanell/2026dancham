import { Routes, Route, Outlet } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import Layout from './components/Layout'
import AdminLayout from './components/AdminLayout'
import ScrollToTop from './components/ScrollToTop'
import LoadingSpinner from './components/LoadingSpinner'
import Home from './pages/Home'

// Public pages
const About = lazy(() => import('./pages/About'))
const Membership = lazy(() => import('./pages/Membership'))
const Events = lazy(() => import('./pages/Events'))
const MemberDirectory = lazy(() => import('./pages/MemberDirectory'))
const Resources = lazy(() => import('./pages/Resources'))
const Advocacy = lazy(() => import('./pages/Advocacy'))
const Support = lazy(() => import('./pages/Support'))
const RegionalNetwork = lazy(() => import('./pages/RegionalNetwork'))
const News = lazy(() => import('./pages/News'))
const Contact = lazy(() => import('./pages/Contact'))
const Join = lazy(() => import('./pages/Join'))
const Gallery = lazy(() => import('./pages/Gallery'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Admin pages
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminNews = lazy(() => import('./pages/admin/AdminNews'))
const AdminEvents = lazy(() => import('./pages/admin/AdminEvents'))
const AdminMembers = lazy(() => import('./pages/admin/AdminMembers'))
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))
const AdminBoard = lazy(() => import('./pages/admin/AdminBoard'))

function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
}

function PublicLayout() {
  return (
    <Layout>
      <ScrollToTop />
      <Outlet />
    </Layout>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Admin routes — NO public Layout */}
      <Route path="/admin/login" element={<LazyPage><AdminLogin /></LazyPage>} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<LazyPage><AdminDashboard /></LazyPage>} />
        <Route path="news" element={<LazyPage><AdminNews /></LazyPage>} />
        <Route path="events" element={<LazyPage><AdminEvents /></LazyPage>} />
        <Route path="members" element={<LazyPage><AdminMembers /></LazyPage>} />
        <Route path="users" element={<LazyPage><AdminUsers /></LazyPage>} />
        <Route path="settings" element={<LazyPage><AdminSettings /></LazyPage>} />
        <Route path="board" element={<LazyPage><AdminBoard /></LazyPage>} />
      </Route>

      {/* Public routes — WITH public Layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<LazyPage><About /></LazyPage>} />
        <Route path="/membership" element={<LazyPage><Membership /></LazyPage>} />
        <Route path="/events" element={<LazyPage><Events /></LazyPage>} />
        <Route path="/members" element={<LazyPage><MemberDirectory /></LazyPage>} />
        <Route path="/resources" element={<LazyPage><Resources /></LazyPage>} />
        <Route path="/advocacy" element={<LazyPage><Advocacy /></LazyPage>} />
        <Route path="/support" element={<LazyPage><Support /></LazyPage>} />
        <Route path="/regional-network" element={<LazyPage><RegionalNetwork /></LazyPage>} />
        <Route path="/news" element={<LazyPage><News /></LazyPage>} />
        <Route path="/contact" element={<LazyPage><Contact /></LazyPage>} />
        <Route path="/join" element={<LazyPage><Join /></LazyPage>} />
        <Route path="/gallery" element={<LazyPage><Gallery /></LazyPage>} />
        <Route path="*" element={<LazyPage><NotFound /></LazyPage>} />
      </Route>
    </Routes>
  )
}
