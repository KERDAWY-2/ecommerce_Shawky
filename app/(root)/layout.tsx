import Footer from "@/components/Footer";
import Header from "@/components/ui/shared/Header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="flex flex-col h-screen gap-5">
        <Header />
        <main className=" max-w-[100rem] wrapper flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}
