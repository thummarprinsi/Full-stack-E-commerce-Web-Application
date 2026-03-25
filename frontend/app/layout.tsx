import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";




const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata : Metadata = {
  title: "StyleHub - Your Ultimate Fashion Destination",
  description: "A high-end digital storefront built with Next.js and Node.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
       
          
          
        {children}
       <Toaster
  position="top-right"
  reverseOrder={false}
  gutter={8}
  toastOptions={{
    // ગ્લોબલ સ્ટાઈલ
    duration: 3000,
    style: {
      background: "#1a1a1a", // Dark background
      color: "#fff",         // White text
      height: "70px",
      width: "330px",
      borderRadius: "12px",
      fontSize: "18px",
      padding: "30px 30px",
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
    },

    // Success Toast માટે અલગ કલર
    success: {
      iconTheme: {
        primary: "#10b981", // Green color
        secondary: "#fff",
      },
      style: {
        borderLeft: "4px solid #10b981",
      },
    },

    // Error Toast માટે અલગ કલર
    error: {
      iconTheme: {
        primary: "#ef4444", // Red color
        secondary: "#fff",
      },
      style: {
        borderLeft: "4px solid #ef4444",
      },
    },
  }}
/>
        
        
      </body>
    </html>
  );
}
