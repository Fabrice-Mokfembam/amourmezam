
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { HomePage } from './features/landing/pages/HomePage';
import { AboutPage } from './features/landing/pages/AboutPage';
import { ContactPage } from './features/landing/pages/ContactPage';
import { LoginPage } from './features/auth/pages/LoginPage';
import { RegisterPage } from './features/auth/pages/RegisterPage';
import { BookingPage } from './features/booking/pages/BookingPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <div>
        <Navigation />
        <HomePage />
      </div>
    ),
  },
  {
    path: '/about',
    element: (
      <div>
        <Navigation />
        <AboutPage />
      </div>
    ),
  },
  {
    path: '/contact',
    element: (
      <div>
        <Navigation />
        <ContactPage />
      </div>
    ),
  },
  {
    path: '/login',
    element: (
      <div>
        <Navigation />
        <LoginPage />
      </div>
    ),
  },
  {
    path: '/register',
    element: (
      <div>
        <Navigation />
        <RegisterPage />
      </div>
    ),
  },
  {
    path: '/booking',
    element: (
      <div>
        <Navigation />
        <BookingPage />
      </div>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
