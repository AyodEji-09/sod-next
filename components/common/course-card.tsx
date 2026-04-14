import { IoCopyOutline } from "react-icons/io5";

const CourseCard = ({
  lessons,
  title,
  img,
}: {
  lessons: number;
  title: string;
  img?: string;
}) => {
  return (
    <div className="relative mx-auto flex h-[250px] w-full max-w-2xl flex-col justify-between">
      <div className="absolute inset-0 z-10 overflow-hidden bg-gradient-to-t from-black to-transparent"></div>
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={
            img ||
            "https://images.unsplash.com/photo-1612115958726-9af4b6bd28d1?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          }
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div></div>
      <div className="relative z-20 w-full p-4 text-left text-white">
        <p className="flex gap-2 text-sm">
          <span>
            <IoCopyOutline />
          </span>
          {lessons} Lessons
        </p>
        <h4 className="text-xl font-semibold uppercase">{title}</h4>
      </div>
    </div>
  );
};

export default CourseCard;
