import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Vehiql",
  description: "Find your dream car",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.className}`}>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Toaster richColors position="top-center"/>
          <footer className="bg-blue-50 py-12 ">
            <div className="container mx-auto p-4 text-center text-gray-600">
              Made by Suryansh Sharma 
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
