import 'swiper/css';
import 'swiper/css/pagination';
import '../../public/styles/globals.css';
import { iranSansX } from './fonts';
import { AuthProvider } from '@/context/authContext';
import { NotificationProvider } from '@/context/notificationContext';

export default function RootLayout({ children }) {
  return (
    <html lang="fa" className="h-full bg-white">
      <body
        className={` ${iranSansX.variable} h-full bg-white overflow-y-scroll`}
      >
        <NotificationProvider>
        <AuthProvider>
          <NotificationProvider>{children}</NotificationProvider>
        </AuthProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}
