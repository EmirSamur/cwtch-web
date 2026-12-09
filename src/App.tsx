import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/Layout'
import { ToastProvider } from './components/Toast'
import { HomePage } from './pages/HomePage'
import { ListingsPage } from './pages/ListingsPage'
import { ListingDetailPage } from './pages/ListingDetailPage'
import { CreateListingPage } from './pages/CreateListingPage'
import { EditListingPage } from './pages/EditListingPage'
import { MyListingsPage } from './pages/MyListingsPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { NotFoundPage } from './pages/NotFoundPage'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/ilanlar', element: <ListingsPage /> }, // Listele
      { path: '/ilan/:id', element: <ListingDetailPage /> },
      { path: '/ilan-ver', element: <CreateListingPage /> }, // Ekle
      { path: '/ilan/:id/duzenle', element: <EditListingPage /> }, // Güncelle
      { path: '/ilanlarim', element: <MyListingsPage /> }, // Listele / Sil
      { path: '/favoriler', element: <FavoritesPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  )
}
