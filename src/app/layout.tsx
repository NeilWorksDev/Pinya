import "./globals.css";
import Header from "../components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: "Pinya",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-slate-50">
          <header>
            <Header />
          </header>
          <main>{children}</main>
        </nav>
        <Footer />
      </body>
    </html>
  );
}
