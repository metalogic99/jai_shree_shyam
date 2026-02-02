"use client";

import Section from "@/components/shared/Section";
import SectionTitle from "@/components/shared/SectionTitle";
import Image from "next/image";

const images = [
  "/brands/1.png",
  "/brands/2.png",
  "/brands/3.png",
  "/brands/6.png",
];

const BlurSection = ({ position }: { position: string }) => {
  return (
    <div
      className={`w-6 h-full absolute z-10 backdrop-blur-xs pointer-events-none ${
        position === "left" ? "left-0 top-0  " : "right-0 top-0 "
      }`}
    />
  );
};

const BrandSection = () => {
  return (
    <Section className="bg-background py-10">
      <SectionTitle title="Our Brands" />

      <div className="w-full h-24 my-12 relative flex overflow-hidden group">
        <BlurSection position="left" />
        <BlurSection position="right" />

        <div className="flex gap-12 animate-scroll group-hover:pause-animation items-center">
          {images.map((src, index) => (
            <div
              key={`set1-${index}`}
              className="shrink-0 w-52 h-24 relative   transition-all duration-300"
            >
              <Image
                src={src}
                fill
                alt="Brand Logo"
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className="flex gap-12 animate-scroll group-hover:pause-animation items-center">
          {images.map((src, index) => (
            <div
              key={`set2-${index}`}
              className="shrink-0 w-52 h-24 relative   transition-all duration-300"
            >
              <Image
                fill
                src={src}
                alt="Brand Logo"
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .group:hover .animate-scroll {
          animation-play-state: paused;
        }
      `}</style>
    </Section>
  );
};

export default BrandSection;
