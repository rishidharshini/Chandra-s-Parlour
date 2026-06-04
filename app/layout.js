import Script from 'next/script';
import './globals.css';

export const metadata = {
  title: "Velvet Bloom Beauty | Luxury Parlour",
  description: "Luxury beauty treatments tailored just for you at Chandra's Parlour.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,600;1,400&family=Raleway:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body data-bs-spy="scroll" data-bs-target="#mainNav" data-bs-offset="80" tabIndex={0}>
        {children}
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" crossOrigin="anonymous" strategy="afterInteractive" />
      </body>
    </html>
  );
}
