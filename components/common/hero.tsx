import Image from "next/image";

const Hero = ({
  title,
  tit,
  subtitle,
  color = "#000",
  bg = "hero.jpg",
  link,
  variant = "main",
}: {
  title: string;
  subtitle?: string;
  tit?: string;
  link?: string;
  bg?: string;
  color?: string;
  variant?: "main" | "sub";
}) => {
  return (
    <>
      {variant === "main" && (
        <div className="relative flex min-h-screen items-center justify-center">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={link || `/images/${bg}`}
              alt="background"
              fill
              className="h-full w-full object-cover"
            />
          </div>
          <div
            className={`absolute inset-0 opacity-70`}
            style={{ backgroundColor: color }}
          ></div>
          <div className="relative container mx-auto space-y-4 px-4 text-center">
            <h1 className="mx-auto max-w-2xl text-4xl leading-16 font-bold text-white uppercase md:text-5xl">
              {tit}
              <span className="font-black">
                <br />
                {title}
              </span>
            </h1>
            {subtitle && (
              <p className="mx-auto max-w-2xl text-lg text-white">{subtitle}</p>
            )}
          </div>
        </div>
      )}
      {variant === "sub" && (
        <div className="relative flex min-h-screen items-center justify-center">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={link || `/images/${bg}`}
              alt="background"
              fill
              className="h-full w-full object-cover"
            />
          </div>
          <div
            className={`absolute inset-0 opacity-70`}
            style={{ backgroundColor: color }}
          ></div>
          <div className="relative container mx-auto space-y-4 px-4 text-center">
            <h1 className="mx-auto max-w-2xl text-4xl leading-16 font-bold text-white uppercase">
              {title}
            </h1>
            {subtitle && (
              <p className="mx-auto max-w-2xl text-lg text-white">{subtitle}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
};
export default Hero;
