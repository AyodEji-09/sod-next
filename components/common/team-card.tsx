import Image from "next/image";

const TeamCard = ({
  title,
  description,
  img,
  name,
}: {
  name: string;
  title: string;
  description: string;
  img: string;
}) => {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-300">
      <div className="img relative h-87.5 overflow-hidden">
        <Image
          src={`/images/${img}`}
          className="h-full w-full object-cover object-top"
          fill
          alt="team"
        />
      </div>
      <div className="content space-y-4 p-4">
        <div>
          <h2 className="text-xl font-bold capitalize">{name}</h2>
          <h2 className="text-md pt-2 text-sm font-bold capitalize">{title}</h2>
        </div>
        <p className="text-sm text-gray-800">{description}</p>
      </div>
    </div>
  );
};

export default TeamCard;
