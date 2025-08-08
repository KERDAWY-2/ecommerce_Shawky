// app/layout.tsx (or your layout file)
import Footer from "@/components/Footer";
import Sidebar from "@/components/ui/shared/SideBar";
import Header from "@/components/ui/shared/Header";
import { ChatSupportButton } from "@/components/WhatsAppBtn";
import MobileBottomNav from "@/components/ui/shared/SideBar/MobileBottomNav/MobileBottomNav";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-screen">
      {/* Desktop Layout - md and above */}
      <div className="hidden md:grid grid-cols-[1fr_60px] grid-rows-[auto_1fr_auto] min-h-screen gap-1.5">
        {/* Desktop Sidebar - Only visible on md+ */}
        <div className="col-start-2 row-span-3 sticky top-0 h-screen p-1">
          <Sidebar />
        </div>

        {/* Header */}
        <div className="col-start-1 row-start-1 sticky top-0 bg-white z-50">
          <Header />
        </div>

        {/* Main Content */}
        <main className="col-start-1 row-start-2 wrapper">{children}</main>

        {/* Footer */}
        <div className="col-start-1 row-start-3">
          <Footer />
        </div>
      </div>

      {/* Mobile/Tablet Layout - md and below */}
      <div className="md:hidden flex flex-col min-h-screen">
        {/* Header - Full width */}
        <div className="sticky top-0 bg-white z-50">
          <Header />
        </div>

        {/* Main Content - Flexible height with bottom padding for nav */}
        <main className="flex-1 wrapper py-4 pb-20">{children}</main>

        {/* Footer - Full width */}
        <div className="mt-auto">
          <Footer />
        </div>
      </div>

      {/* Mobile Bottom Navigation - Only visible on mobile/tablet */}
      <MobileBottomNav />

      {/* ChatSupportButton positioned absolutely within the relative container */}
      <ChatSupportButton />
    </div>
  );
}
