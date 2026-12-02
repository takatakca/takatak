import { Montserrat } from "next/font/google";
import Script from 'next/script';
import "./globals.css";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import { AppProvider } from "./context/AppContext";
import ClientNavbar from "./ClientNavbar";

// BRAND.md: Montserrat for headings and body.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "GROUPE TAKATAK — Digital Solutions. Real Results.",
  description: "Websites, hosting, domains, marketing, CRM and AI tools from Montréal. Your business stronger online.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Performance optimizations for Upmind */}
        <link rel="preconnect" href="https://embed.upmind.app" />
        <link rel="dns-prefetch" href="https://embed.upmind.app" />
        <link rel="preconnect" href="https://widgets.upmind.app" />
        <link rel="dns-prefetch" href="https://widgets.upmind.app" />
        
      </head>
      <body
        className={`bg-gradient-to-b from-[#060D1F] to-[#0B1B3D] min-h-screen text-white hicontainer ${montserrat.className} antialiased`}
      >
         <Script
          type="module"
          src="https://embed.upmind.app/upm-widget.js"
          strategy="afterInteractive"
        />

        <Script
          src="https://widgets.upmind.app/dac/upm-dac.min.js"
          strategy="afterInteractive"
        />

        {/* GTM Script (HEAD) */}
        <Script id="gtm-head" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),
              dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-NFPKM3FZ');
          `}
        </Script>
        <AppProvider>
        <div className="container">
          <div>
            <ClientNavbar />
            <main> {children} </main>
          </div>
          <Footer />
        </div>
        </AppProvider>
      </body>
    </html>
  );
}
