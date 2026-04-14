import Image from "next/image";
import { IoCopyOutline } from "react-icons/io5";

const CourseCard = ({
  lessons,
  title,
  img = "/images/course.avif",
}: {
  lessons: number;
  title: string;
  img?: string;
}) => {
  return (
    <div className="relative mx-auto flex h-62.5 w-full max-w-2xl flex-col justify-between">
      <div className="absolute inset-0 z-10 overflow-hidden bg-linear-to-t from-black to-transparent"></div>
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={img}
          fill
          alt="Course"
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
