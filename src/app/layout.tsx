import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "ML Systems | Production Machine Learning Infrastructure Platform",
  description: "Engineering the infrastructure behind intelligent systems. High-throughput Triton inference, zero-copy feature stores, and automated statistical drift observability.",
  keywords: ["MLOps", "Machine Learning Systems", "Triton Inference Server", "Feature Store", "Model Registry", "Drift Detection", "PSI Metrics"],
  authors: [{ name: "ML Systems Engineering Team" }],
  openGraph: {
    title: "ML Systems - Machine Learning Infrastructure Platform",
    description: "Engineering the infrastructure behind intelligent systems.",
    url: "https://mlsystems.io",
    siteName: "ML Systems",
    type: "website",
  },
};

import { ToastProvider } from "@/components/ui/Toast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        <ToastProvider>
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
