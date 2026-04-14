import Nav from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Nav />
      <div className="w-full flex-1">{children}</div>
      <Footer />
    </div>
  );
}
