import 'swiper/css';
import 'swiper/css/pagination';
// import '../../public/styles/globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
