
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

import Navbar from "./components/layout/Navbar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-main",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={spaceGrotesk.variable}>

        <Navbar />
        
        {children}
      </body>
    </html>
  );
}
