import { AuthProvider } from '@/context/authContext';
import 'swiper/css';
import 'swiper/css/pagination';
import '../../public/styles/globals.css';

export default function RootLayout({ children }) {
  return (
    <AuthProvider>
      <html className="h-full bg-white">
        <body className="h-full bg-white">{children}</body>
      </html>
    </AuthProvider>
  );
}
