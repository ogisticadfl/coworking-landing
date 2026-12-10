import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Coworking",
  description: "Test task",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ua">
      <body className="min-h-full">
        <Header />
        <main id='main'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
