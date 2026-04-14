import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { GrLinkedinOption } from "react-icons/gr";

const Footer = () => {
  return (
    <footer className="border-t border-[#CCD2D5] bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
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
          <div>
            <h1 className="mb-4 text-2xl font-bold text-white">Links</h1>
            <div className="flex gap-8">
              <ul className="space-y-4 text-base text-white">
                <li>
                  <Link href="/register">Register</Link>
                </li>
                <li>
                  <Link href="">Terms and conditions</Link>
                </li>
                <li>
                  <Link href="">Privacy Policy</Link>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <h1 className="mb-4 text-2xl font-bold text-white">
              Follow us on socials
            </h1>
            <div className="flex items-center gap-4 text-white">
              <Link href="">
                <FaFacebookF />
              </Link>
              <Link href="">
                <FaInstagram />
              </Link>
              <Link href="">
                <GrLinkedinOption />
              </Link>
              <Link href="">
                <FaYoutube />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
