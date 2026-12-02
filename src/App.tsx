import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import { PageSpinner } from './components/ui/Spinner';

// Trang quản trị được tách riêng để khách xem website không phải tải mã của admin.
const LoginPage = lazy(() => import('./pages/admin/LoginPage'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const DashboardPage = lazy(() => import('./pages/admin/DashboardPage'));
const ProductInfoPage = lazy(() => import('./pages/admin/ProductInfoPage'));
const FeaturesAdminPage = lazy(() => import('./pages/admin/FeaturesAdminPage'));
const GalleryAdminPage = lazy(() => import('./pages/admin/GalleryAdminPage'));
const ProcessAdminPage = lazy(() => import('./pages/admin/ProcessAdminPage'));
const VideosAdminPage = lazy(() => import('./pages/admin/VideosAdminPage'));
const TeamAdminPage = lazy(() => import('./pages/admin/TeamAdminPage'));
const SettingsPage = lazy(() => import('./pages/admin/SettingsPage'));
const GroupInfoPage = lazy(() => import('./pages/admin/GroupInfoPage'));
const ActivitiesAdminPage = lazy(() => import('./pages/admin/ActivitiesAdminPage'));
const DocumentsAdminPage = lazy(() => import('./pages/admin/DocumentsAdminPage'));
const GroupPage = lazy(() => import('./pages/GroupPage'));
const MemberPage = lazy(() => import('./pages/MemberPage'));

export default function App() {
  return (
    <Suspense fallback={<PageSpinner />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/nhom" element={<GroupPage />} />
        <Route path="/thanh-vien/:id" element={<MemberPage />} />
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="product" element={<ProductInfoPage />} />
          <Route path="features" element={<FeaturesAdminPage />} />
          <Route path="gallery" element={<GalleryAdminPage />} />
          <Route path="process" element={<ProcessAdminPage />} />
          <Route path="videos" element={<VideosAdminPage />} />
          <Route path="team" element={<TeamAdminPage />} />
          <Route path="group" element={<GroupInfoPage />} />
          <Route path="activities" element={<ActivitiesAdminPage />} />
          <Route path="documents" element={<DocumentsAdminPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
