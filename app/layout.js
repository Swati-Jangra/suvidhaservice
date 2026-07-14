import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Suvidaha Services & Engineers | Construction, Interiors & Engineering",
  description:
    "Premium construction, civil engineering, interior design, electrical services, renovation, and ready-to-move homes."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
