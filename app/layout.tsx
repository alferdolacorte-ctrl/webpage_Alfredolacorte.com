// app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alfredo La Corte – Impact Producer & Filmmaker",
  description:
    "Impact producer, communication strategist & filmmaker working at the intersection of narrative, technology, and social impact.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-zinc-900 antialiased`}>
        <div className="min-h-screen flex">
          {/* Left Sidebar - Sticky */}
          <aside className="w-64 lg:w-80 border-r border-zinc-200 flex-shrink-0">
            <div className="sticky top-0 h-screen overflow-y-auto">
              <div className="p-6 lg:p-8 space-y-6">
                <h1 className="text-xl font-medium tracking-tight">
                  Alfredo La Corte
                </h1>
                
                <div className="space-y-4 text-sm text-zinc-700 leading-relaxed">
                  <p>
                    Alfredo is a Venezuelan–Italian impact producer, communication strategist and filmmaker based between Caracas and Barcelona.
                  </p>
                  <p>
                    His work spans documentary, impact campaigns, research-driven media, and experimental moving image.
                  </p>
                  <p>
                    He is the co-founder of Cota Mil Producciones, a studio focused on impact-driven documentary and hybrid-format films.
                  </p>
                  <p>
                    Alfredo also develops interactive research projects exploring war communication, propaganda, archives and trauma in the digital age.
                  </p>
                </div>

                <nav className="space-y-2 pt-4">
                  <a
                    href="mailto:alfredo@alfredolacorte.com"
                    className="block text-sm font-bold underline hover:text-zinc-900 transition"
                  >
                    Email
                  </a>
                  <a
                    href="https://www.instagram.com/alfredolacorte/"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-sm font-bold underline hover:text-zinc-900 transition"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://substacfromalfredo.substack.com/?utm_campaign=profile_chips"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-sm font-bold underline hover:text-zinc-900 transition"
                  >
                    Substack
                  </a>
                  <a
                    href="https://cotamilprod.com"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-sm font-bold underline hover:text-zinc-900 transition"
                  >
                    Cota Mil
                  </a>
                </nav>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {children}
            <footer className="border-t border-zinc-200 mt-24">
              <div className="max-w-4xl mx-auto px-6 py-8 text-xs text-zinc-500">
                <span>© {new Date().getFullYear()} Alfredo La Corte</span>
              </div>
            </footer>
          </main>
        </div>
      </body>
    </html>
  );
}

