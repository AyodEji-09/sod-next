import { type PropsWithChildren } from "react";

const ParallaxSection = ({
  backgroundImage,
  children,
  height = "h-[500px]",
}: PropsWithChildren<{ backgroundImage: string; height?: string }>) => {
  return (
    <section
      className={`relative ${height} bg-cover bg-center bg-no-repeat`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundAttachment: "fixed",
      }}
    >
      <div className="relative z-10 flex h-full items-center justify-center bg-black/50 px-6 text-white">
        {children}
      </div>
    </section>
  );
};

export default ParallaxSection;
