// src/app/layout.js
import { Montserrat } from "next/font/google";
import "./globals.css";

// Importa Montserrat desde Google Fonts
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"], // Agrega los pesos que necesites
});

export const metadata = {
  title: {  default: 'Rodrigo Guzzanti',
  template: '%s | Rodrigo Guzzanti',
},
  description: "Photography portfolio by Rodrigo Guzzanti",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        {children}
      </body>
    </html>
  );
}
