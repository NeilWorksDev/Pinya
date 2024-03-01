// layout.tsxzx
import "./globals.css";
import Header from "../components/header";
import Footer from "@/components/footer";

// ... (Rest of metadata remains the same)

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          {" "}
          {/* Wrapper for layout */}
          <nav>
            <Header />
          </nav>
          <main className="content-area">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
