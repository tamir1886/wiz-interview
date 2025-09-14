import "./globals.css";
import "./fonts.css";
import TopNav from "../components/TopNav"
import AuthActions from "@/components/AuthActions";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body className="bg-page text-ink font-sans antialiased">
        <header className="h-16 flex items-center">
          <div className="mx-auto w-full max-w  mt-4 mr-8 ml-8 flex items-center justify-between">
            <div className="h-10 w-[242px]" aria-label="Logo">
              <img src="/logo.svg" alt="Logo" className="h-8 w-auto" />
            </div>
            <TopNav />
            <AuthActions />
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
