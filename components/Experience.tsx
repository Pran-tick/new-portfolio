import React from "react";
import { WobbleCard } from "./ui/wobble-card";

const Experience: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto my-12 px-6 sm:px-16">
      <WobbleCard containerClassName="bg-blue-900 ">
        <h2 className="text-3xl font-extrabold mb-4 text-left font-recoleta">
          Experience
        </h2>

        <div className="flex justify-between flex-col sm:flex-row text-neutral-300">
          <div>
            <h3 className="text-xl xl:text-2xl font-bold text-white">
              <a
                href="https://www.tenali.ai/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tenali AI, Inc.
              </a>
            </h3>
            <p className="sm:text-lg italic">Front-End Engineer Intern</p>
          </div>
          <div>
            <p className="sm:text-right text-base xl:text-lg">
              June 2025 – August 2025
            </p>
          </div>
        </div>

        <p className="mt-4 text-base xl:text-lg font-medium">
          At Tenali AI, I led the design and development of the company’s
          official website using React.js, Next.js, and Tailwind CSS. I built
          fully responsive layouts and components optimized for both mobile and
          laptop screens, ensuring a seamless user experience across devices. I
          also attended daily meetings with the CEO, contributing directly to
          shaping the website’s frontend to the highest standard and supporting
          the company in securing seed funding.
        </p>
      </WobbleCard>
    </div>
  );
};

export default Experience;
