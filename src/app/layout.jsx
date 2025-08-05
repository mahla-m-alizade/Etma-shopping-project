import { AuthProvider } from '@/context/authContext';
import { NotificationProvider } from '@/context/notificationContext';
import { PersistentStateProvider } from '@/hooks/usePersistentState';
import 'swiper/css';
import 'swiper/css/pagination';
import '../../public/styles/globals.css';
import ClientProviders from './ClientProviders';
import { iranSansX } from './fonts';

export default function RootLayout({ children }) {
  return (
    <html lang="fa" className="h-full bg-white">
      <body className={` ${iranSansX.variable} h-full bg-white`}>
        <NotificationProvider>
          <AuthProvider>
            <PersistentStateProvider>
              <ClientProviders>
                {children}
              </ClientProviders>
            </PersistentStateProvider>
          </AuthProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}
