import type { JSX } from "react";

const Itinerary = ({
  title,
  text,
  icon,
}: {
  title: string;
  text: string;
  icon: JSX.Element;
}) => {
  return (
    <div className="bg-white p-8 text-center shadow">
      <span className="flex justify-center text-6xl text-[#0054a6]">
        {icon}
      </span>
      <h4 className="text-xl font-medium text-[#333] uppercase">{title}</h4>
      <p className="text-sm text-[#555]">{text}</p>
    </div>
  );
};

export default Itinerary;

