
import "./globals.css";
import Header from "./components/Header";



export const metadata = {
  title: "Coworking",
  description: "Test task",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ua"
    >
      <body className="min-h-full flex flex-col">
        <Header/>
        <main>{children}</main>
      </body>
    </html>
  );
}
