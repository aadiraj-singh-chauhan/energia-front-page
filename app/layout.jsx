import "./globals.css";
import Navbar from "./components/navbar";

export const metadata = {
  title: "Energia",
  description: "Energia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main>
          {children}
        </main>
      </body>
    </html>
  );
}