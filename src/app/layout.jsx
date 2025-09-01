import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Mendelsson Dias",
  description: "Portfólio de Mendelsson Dias",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body className={inter.className}>

        <Header />
        {children}
        <Footer />
        </body>
    </html>
  );
}
