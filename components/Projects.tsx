import Image from "next/image";
import MOOD2 from "@/public/images/MOOD2.png";
import resumea from "@/public/images/resumea.png";
import MOJITO1 from "@/public/images/MOJITO1.png";
import ZENTRY3 from "@/public/images/ZENTRY3.png";
import HILINK2 from "@/public/images/HILINK2.png";
import udemy1 from "@/public/images/udemy 1.png";
import MICROSAAS2 from "@/public/images/MICROSAAS2.png";
import jibber from "@/public/images/jibber.png";
import Link from "next/link";
import Page from "@/public/images/page.jpg";

const Projects = () => {
  return (
    <div className="max-w-6xl mx-auto mt-12 xl:mt-20 mb-12 px-6 sm:px-16">
      <div className="font-extrabold text-3xl xl:text-4xl font-recoleta text-center">
        Projects
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="bg-foreground border-neutral-600 border-2 rounded-xl p-4">
          <div className="overflow-hidden rounded-lg">
            <Link
              href={"https://resume-analyzer-pi-ruddy.vercel.app/"}
              target="_blank"
            >
              <Image
                src={resumea}
                alt="Resume Analyzer"
                className="rounded-lg hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
          <div className="flex justify-between items-center gap-2 pt-4 pb-2 px-3">
            <div className="text-2xl font-bold font-inter">Resume Analyzer</div>
          </div>
          <div className="px-3 text-neutral-400 italic">
            Built an AI-powered Resume Analyzer using React, React Router, and
            Puter.js, processing 1000+ resumes and matching them to job listings
            in ATS-compatible format.
          </div>
          <div className="flex flex-wrap gap-2 px-3 pt-4 text-xs lg:text-sm font-medium mb-2 items-center justify-start">
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              React.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              TypeScript
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Puter.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Tailwind CSS
            </div>
          </div>
        </div>

        <div className="bg-foreground border-neutral-600 border-2 rounded-xl p-4">
          <div className="overflow-hidden rounded-lg">
            <Link
              href={"https://saas-landing-page-frontend.vercel.app/"}
              target="_blank"
            >
              <Image
                src={MICROSAAS2}
                alt="Page"
                className="rounded-lg hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
          <div className="flex justify-between items-center gap-2 pt-4 pb-2 px-3">
            <div className="text-2xl font-bold font-inter">
              Modern SaaS Landing Page
            </div>
          </div>
          <div className="px-3 text-neutral-400 italic">
            a modern SaaS landing page using Tailwind CSS, TypeScript, Next.js,
            and Framer Motion to create a visually appealing user interface with
            engaging animations.
          </div>
          <div className="flex flex-wrap gap-2 px-3 pt-4 text-xs lg:text-sm font-medium mb-2 items-center justify-start">
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Next.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Framer Motion
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Tailwind CSS
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              TypeScript
            </div>
          </div>
        </div>

        <div className="bg-foreground border-neutral-600 border-2 rounded-xl p-4">
          <div className="overflow-hidden rounded-lg">
            <Link href={"https://mood2anime-swart.vercel.app/"} target="_blank">
              <Image
                src={MOOD2}
                alt="Project Three"
                className="rounded-lg hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
          <div className="flex justify-between items-center gap-2 pt-4 pb-2 px-3">
            <div className="text-2xl font-bold font-inter">Mood2anime</div>
          </div>
          <div className="px-3 text-neutral-400 italic">
            A mood-based anime trailer recommendation platform that enhances
            content discovery through personalized suggestions across multiple
            mood categories, delivers real-time trailer fetching via Jikan/Anime
            API, reduces load time with optimized data handling, and drives high
            user engagement with frequent trailer interactions per session.
          </div>
          <div className="flex flex-wrap gap-2 px-3 pt-4 text-xs lg:text-sm font-medium mb-2 items-center justify-start">
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Next.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Tailwind CSS
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Daisy UI
            </div>
          </div>
        </div>

        <div className="bg-foreground border-neutral-600 border-2 rounded-xl p-4">
          <div className="overflow-hidden rounded-lg">
            <Link
              href={"https://landing-page-gsap-rosy.vercel.app/"}
              target="_blank"
            >
              <Image
                src={MOJITO1}
                alt="Project Four"
                className="rounded-lg hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
          <div className="flex justify-between items-center gap-2 pt-4 pb-2 px-3">
            <div className="text-2xl font-bold font-inter">
              Shirley Landing Page
            </div>
          </div>
          <div className="px-3 text-neutral-400 italic">
            Developed a visually stunning landing page using GSAP for
            animations, ensuring a smooth and engaging user experience.
          </div>
          <div className="flex flex-wrap gap-2 px-3 pt-4 text-xs lg:text-sm font-medium mb-2 items-center justify-start">
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Next.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              TypeScript
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Prisma
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              PostgreSQL
            </div>
          </div>
        </div>

        <div className="bg-foreground border-neutral-600 border-2 rounded-xl p-4">
          <div className="overflow-hidden rounded-lg">
            <Link
              href={"https://zentry-landing-page-sigma.vercel.app/"}
              target="_blank"
            >
              <Image
                src={ZENTRY3}
                alt="Project Five"
                className="rounded-lg hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
          <div className="flex justify-between items-center gap-2 pt-4 pb-2 px-3">
            <div className="text-2xl font-bold font-inter">
              Zentry Landing Page
            </div>
          </div>
          <div className="px-3 text-neutral-400 italic">
            Developed a fully responsive modern UI/UX website using React.js,
            GSAP and Tailwind CSS, ensuring a seamless user experience across
            all devices.
          </div>
          <div className="flex flex-wrap gap-2 px-3 pt-4 text-xs lg:text-sm font-medium mb-2 items-center justify-start">
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              React.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Tailwind CSS
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              GSAP
            </div>
          </div>
        </div>

        <div className="bg-foreground border-neutral-600 border-2 rounded-xl p-4">
          <div className="overflow-hidden rounded-lg">
            <Link
              href={"https://hilink-landingpage.vercel.app/"}
              target="_blank"
            >
              <Image
                src={HILINK2}
                alt="Project Six"
                className="rounded-lg hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
          <div className="flex justify-between items-center gap-2 pt-4 pb-2 px-3">
            <div className="text-2xl font-bold font-inter">
              Hilink Landing Page
            </div>
          </div>
          <div className="px-3 text-neutral-400 italic">
            Developed a fully responsive modern UI/UX website using React.js,
            Next.js, and Tailwind CSS, ensuring a seamless user experience
            across all devices.
          </div>
          <div className="flex flex-wrap gap-2 px-3 pt-4 text-xs lg:text-sm font-medium mb-2 items-center justify-start">
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Tailwind CSS
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Next.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              React.js
            </div>
          </div>
        </div>

        <div className="bg-foreground border-neutral-600 border-2 rounded-xl p-4">
          <div className="overflow-hidden rounded-lg">
            <Link
              href={"https://jibber-fixed.onrender.com/login"}
              target="_blank"
            >
              <Image
                src={jibber}
                alt="Project Five"
                className="rounded-lg hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
          <div className="flex justify-between items-center gap-2 pt-4 pb-2 px-3">
            <div className="text-2xl font-bold font-inter">Jibber</div>
          </div>
          <div className="px-3 text-neutral-400 italic">
            Developed a real-time chat application using the MERN stack,
            enabling instant messaging with seamless Socket.IO integration.
          </div>
          <div className="flex flex-wrap gap-2 px-3 pt-4 text-xs lg:text-sm font-medium mb-2 items-center justify-start">
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              React.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Tailwind CSS
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              MongoDB
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Express.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Node.js
            </div>
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Socket.io
            </div>
          </div>
        </div>

        <div className="bg-foreground border-neutral-600 border-2 rounded-xl p-4">
          <div className="overflow-hidden rounded-lg">
            <Link
              href={
                "https://www.udemy.com/course/build-a-gaming-pc-from-scratch/"
              }
              target="_blank"
            >
              <Image
                src={udemy1}
                alt="Project Five"
                className="rounded-lg hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
          <div className="flex justify-between items-center gap-2 pt-4 pb-2 px-3">
            <div className="text-2xl font-bold font-inter">
              E-Learning Course || Video Editing
            </div>
          </div>
          <div className="px-3 text-neutral-400 italic">
            This course is targeted towards anyone who wishes to save endless
            hours of researching and confusion about steps to building a PC.
            Whether you have a technical background or not, if you just want to
            get started and build, then you have found the very thing you were
            looking for.
          </div>
          <div className="flex flex-wrap gap-2 px-3 pt-4 text-xs lg:text-sm font-medium mb-2 items-center justify-start">
            <div className="bg-[#2e2e2e] px-3 py-0.5 w-fit rounded-full">
              Adobe Premiere Pro
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
