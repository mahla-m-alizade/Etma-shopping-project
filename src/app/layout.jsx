import 'swiper/css';
import 'swiper/css/pagination';
import '../../public/styles/globals.css';
import { AuthProvider } from '@/context/authContext';
import { iranSansX } from './fonts';




export default function RootLayout({ children }) {



  return (
    <AuthProvider >
      <html lang="fa" className="h-full bg-white" >
        <body className={` ${iranSansX.variable} h-full bg-white overflow-y-scroll`}>{children}</body>
      </html>
    </AuthProvider>

  );
}
