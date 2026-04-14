"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import Image from "next/image";

const routes = [
  { id: 1, name: "Home", url: "/" },
  { id: 3, name: "Team", url: "/team" },
  { id: 4, name: "Login", url: "/login" },
];

const Nav = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const closeDrawer = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="z-50 bg-linear-to-r from-cyan-500 to-blue-500">
        <nav className="mx-auto max-w-6xl px-4 py-2 text-white">
          <div className="flex items-center justify-between gap-2">
            <div className="logo">
              <Link href={"/"}>
                <div className="flex items-center">
                  <Image
                    src="/images/logo.png"
                    alt="logo"
                    width={64}
                    height={64}
                    className="h-16 w-auto"
                  />
                  <Image
                    src="/images/rcg.png"
                    alt="rcg"
                    width={64}
                    height={64}
                    className="h-16 w-auto"
                  />
                </div>
              </Link>
            </div>
            <div className="md:hidden">
              <button onClick={toggleDrawer}>
                <Menu size={32} color="#fff" />
              </button>
            </div>
            <div className="menu hidden items-center gap-6 md:flex">
              {routes.map((route) => (
                <Link key={route.id} href={route.url} className="">
                  {route.name}
                </Link>
              ))}
              <div>
                <button
                  className="h-10 min-w-37.5 cursor-pointer rounded-full bg-[#FFC107] px-4 text-xs font-medium text-[#333] transition-colors hover:bg-[#e0a800]"
                  onClick={() => router.push("/register")}
                >
                  Register
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Drawer */}
          {open && (
            <div
              className="fixed inset-0 z-50 bg-black/50 md:hidden"
              onClick={closeDrawer}
            >
              <div
                className="flex h-full w-62.5 flex-col bg-white p-4 text-black shadow-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="logo mb-6">
                  <Link href={"/"} onClick={closeDrawer}>
                    <div className="flex items-center">
                      <Image
                        src="/images/logo.png"
                        alt="logo"
                        width={48}
                        height={48}
                        className="h-12 w-auto"
                      />
                      <Image
                        src="/images/rcg.png"
                        alt="rcg"
                        width={48}
                        height={48}
                        className="h-12 w-auto"
                      />
                    </div>
                  </Link>
                </div>
                <ul className="flex flex-col gap-2">
                  {routes.map((route) => (
                    <li key={route.id}>
                      <Link
                        href={route.url}
                        className="block rounded-md p-2 hover:bg-gray-100"
                        onClick={closeDrawer}
                      >
                        {route.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </nav>
      </div>
    </>
  );
};

export default Nav;
