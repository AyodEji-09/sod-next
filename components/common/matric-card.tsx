import type { JSX } from "react";

const MatricCard = ({
  title,
  text,
  icon,
}: {
  title: string;
  text: string;
  icon: JSX.Element;
}) => {
  return (
    <div className="flex min-w-[150px] flex-col items-center gap-1 text-center">
      <span className="text-2xl text-white">{icon}</span>
      <p className="text-lg font-semibold text-[#FFC107]">{title}</p>
      <p className="text-sm text-white">{text}</p>
    </div>
  );
};

export default MatricCard;

