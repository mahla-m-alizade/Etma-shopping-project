import { AuthProvider } from '@/context/authContext';
import { NotificationProvider } from '@/context/notificationContext';
import 'swiper/css';
import 'swiper/css/pagination';
import '../../public/styles/globals.css';
import { iranSansX } from './fonts';

export default function RootLayout({ children }) {
  return (
    <html lang="fa" className="h-full bg-white">
      <body className={` ${iranSansX.variable} h-full bg-white`}>
        <NotificationProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}
