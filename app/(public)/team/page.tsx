import Hero from "@/components/common/hero";
import TeamCard from "@/components/common/team-card";
import team from "@/data/team";

export default function Team() {
  return (
    <div>
      <Hero
        color="#392779cc"
        title="Our team"
        variant="sub"
        link="/images/team-bg.avif"
      />
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <TeamCard
              key={member.id}
              name={member.name}
              title={member.title}
              description={member.desc}
              img={member.img}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
