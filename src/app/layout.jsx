import 'swiper/css';
import 'swiper/css/pagination';
import '../../public/styles/globals.css';

export default function RootLayout({ children }) {
  return (
    <html className="h-full bg-white">
      <body className="h-full bg-white">{children}</body>
    </html>
  );
}
