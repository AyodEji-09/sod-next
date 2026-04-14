import CourseCard from "@/components/common/course-card";
import Hero from "@/components/common/hero";
import Itinerary from "@/components/common/itinerary";
import MatricCard from "@/components/common/matric-card";
import ParallaxSection from "@/components/common/parallax-section";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { IoDiamondOutline, IoLogoReact } from "react-icons/io5";
import { RiProfileLine } from "react-icons/ri";
import { SlGraduation } from "react-icons/sl";
import { GoTrophy } from "react-icons/go";
import { FiTarget } from "react-icons/fi";

export default function Home() {
  return (
    <div>
      <Hero
        tit="Welcome to "
        title="The School of Disciples"
        subtitle="Our mission is to nurture and develop future leaders who are grounded in biblical truth, filled with the Holy Spirit, and committed to serving their communities with excellence and compassion."
      />
      <section className="bg-[#121921] p-8">
        <div className="mx-auto max-w-2xl">
          <div className="grid gap-8 md:grid-cols-3">
            <MatricCard
              title="Session"
              text="10 years of extensive training"
              icon={<SlGraduation />}
            />
            <MatricCard
              title="Modules"
              text="169 modules to be explored"
              icon={<GoTrophy />}
            />
            <MatricCard
              title="Enrollment"
              text="Over 100,000 enrollments"
              icon={<FiTarget />}
            />
          </div>
        </div>
      </section>
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="relative h-80 overflow-hidden">
            <Image
              src="/images/Pastor5.jpg"
              fill
              alt="Pastor E.A. Adeboye"
              className="object-cover"
            />
          </div>
          <div className="space-y-2 self-center">
            <h2 className="text-2xl font-medium text-[#333] uppercase">
              Learn more about us
            </h2>
            <p className="text-sm leading-6 text-[#555]">
              The School of Disciples, founded in 1985 by Pastor E.A. Adeboye,
              is an initiative by Christ the Redeemer’s Ministries under the
              Redeemed Christian Church of God (RCCG). It aims to train
              Christians from all denominations to become true disciples of
              Jesus Christ, fulfilling the command from John 14:12 to perform
              works like Jesus and even greater. The school focuses on practical
              training, including lectures from Pastor Adeboye, to equip
              believers for effective Christian living and service. It prepares
              them to become dynamic disciples and end-time soldiers of Christ.
              The School of Disciples RCCG Americas 1 has centers across the
              U.S., offering both in-person and virtual meetings
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#121921] p-8">
        <div className="mx-auto max-w-2xl">
          <div className="grid gap-8 md:grid-cols-3">
            <MatricCard
              title="Learning"
              text="YOu can learn at your own pace"
              icon={<SlGraduation />}
            />
            <MatricCard
              title="Registration"
              text="Register and pay online"
              icon={<GoTrophy />}
            />
            <MatricCard
              title="Certification"
              text="Earn a certificate online"
              icon={<FiTarget />}
            />
          </div>
        </div>
      </section>
      <section className="p-8">
        <article className="text-center">
          <h1 className="text-3xl font-medium text-[#333] md:text-4xl">
            School of Disciple courses
          </h1>
          <p className="txt-[#555] text-2xl font-light">
            Achieve your goals with SOD
          </p>
          <div className="container mx-auto mt-8 px-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <CourseCard lessons={15} title="Regular" />
              <CourseCard lessons={15} title="Executive" />
              <CourseCard lessons={15} title="Refresher" />
            </div>
          </div>
        </article>
      </section>
      <section className="relative py-16">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/bg_4.jpg.webp"
            fill
            className="object-cover object-center"
            alt="Background"
          />
        </div>
        <div className="absolute inset-0 overflow-hidden bg-[#372675] opacity-70"></div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="flex flex-col flex-wrap justify-center gap-4 text-white">
            <p className="mx-auto max-w-lg text-center text-4xl font-bold uppercase">
              Take introductory class for free
            </p>
            <div className="mx-auto w-fit">
              <Button className="rounded-full bg-[#1976d2] px-6 py-2 font-medium text-white transition-colors hover:bg-[#115293]">
                Register Here
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f8f8f8] p-8">
        <article className="text-center">
          <h1 className="text-3xl font-medium text-[#333] md:text-4xl">
            School of Disciple itinerary
          </h1>
        </article>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Itinerary
            icon={<IoDiamondOutline />}
            title="Our Instructors"
            text="We boast of trained, qualified and spirit filled trainers with experience who can hold your hand along the way"
          />
          <Itinerary
            icon={<RiProfileLine />}
            title="Our Centers"
            text="We boast of trained, qualified and spirit filled trainers with experience who can hold your hand along the way"
          />
          <Itinerary
            icon={<IoLogoReact />}
            title="Online Lectures"
            text="We boast of trained, qualified and spirit filled trainers with experience who can hold your hand along the way"
          />
        </div>
      </section>
      <ParallaxSection backgroundImage="https://images.unsplash.com/photo-1634951401794-6c84f593db82?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D">
        <div className="absolute max-w-sm bg-[#121921] p-12 text-white md:right-32">
          <article className="space-y-2">
            <h2 className="text-3xl font-semibold">
              School of disciples Learning Community
            </h2>
            <p className="text-sm">
              Join this community to understand more about the School of
              Disciples courses, how to enroll and our centres.
            </p>
          </article>
          <div className="mt-8">
            <Button className="rounded-full bg-[#1976d2] px-6 py-2 font-medium text-white transition-colors hover:bg-[#115293]">
              Read more
            </Button>
          </div>
        </div>
      </ParallaxSection>
    </div>
  );
}
