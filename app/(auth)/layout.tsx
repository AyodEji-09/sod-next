// import Navbar from "@/components/layout/navbar";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* <Navbar /> */}
      <section className="h-screen md:grid md:grid-cols-2">
        <div className="h-full overflow-y-auto">
          <div className="mx-auto flex min-h-full w-full max-w-md items-center justify-center px-4 py-12 md:px-0">
            {children}
          </div>
        </div>

        <div className="relative hidden md:block">
          <Image
            src="/images/hero.jpg"
            alt="Sign-in"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>
    </>
  );
}
