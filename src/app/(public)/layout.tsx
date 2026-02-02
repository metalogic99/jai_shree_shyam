import Footer from "@/components/public/Footer";
import Navbar from "@/components/public/Navbar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="">{children}</main>

      <Footer />
      {/* <Toaster position="top-right" /> */}
    </div>
  );
}
