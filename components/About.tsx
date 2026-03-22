import React from "react";
import { WobbleCard } from "./ui/wobble-card";

const About: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto my-12 px-6 sm:px-16">
      <WobbleCard>
        <h2 className="text-3xl font-extrabold mb-4 text-left font-recoleta">
          About Me
        </h2>
        <p className="mt-4 text-neutral-200 mx-auto text-base xl:text-lg font-medium">
          I am <b>Prantik Verma</b>, a <b>developer</b> with a knack for
          creating magic on and off the screen. I am passionate, proactive, and
          creative, actively seeking opportunities in dynamic projects. With an
          insatiable appetite for innovation, I bring a unique blend of vision.
          <br />
          <br />
          Also, I am an undergraduate student pursuing my bachelor’s in{" "}
          <b>Computer Science and Engineering</b>. When I’m not thinking in
          languages and frameworks, I’m editing videos, playing the ukulele, or
          finding perspective in the mountains while listening to '80s bolly
          music.
        </p>
      </WobbleCard>
    </div>
  );
};

export default About;
