"use client";

export interface Testimonials {
  name: string;
  _id: string;
  location: string;
  text: string;
  rating: number;
}

const testimonials = [
  {
    name: "Elizabeth",
    _id: "jejg0",
    location: "Chicago",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    rating: 5,
  },
  {
    name: "Catherine",
    _id: "jejg3",
    location: "New York",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 5,
  },
  {
    name: "Victoria",
    _id: "jejg4",
    location: "Washington, DC",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    rating: 5,
  },

  {
    name: "Elizabeth",
    _id: "jejg0",
    location: "Chicago",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    rating: 5,
  },
  {
    name: "Catherine",
    _id: "jejg3",
    location: "New York",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 5,
  },
  {
    name: "Victoria",
    _id: "jejg4",
    location: "Washington, DC",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
    rating: 5,
  },
];

import { useState } from "react";
import { Typography, IconButton, Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Section from "@/components/shared/Section";
import SectionTitle from "@/components/shared/SectionTitle";
import TestimonialsCard from "./TestimonialsCard";
import { motion, AnimatePresence } from "framer-motion";
import { PanInfo } from "framer-motion";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const swipeThreshold = 50;

  const onDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const swipe = info.offset.x;

    if (swipe < -swipeThreshold) {
      handleNext();
    } else if (swipe > swipeThreshold) {
      handlePrev();
    }
  };

  const visibleTestimonials = [
    testimonials[(activeIndex - 1 + testimonials.length) % testimonials.length],
    testimonials[activeIndex],
    testimonials[(activeIndex + 1) % testimonials.length],
  ];

  return (
    <Section className="bg-background py-32 overflow-hidden relative ">
      <div className="text-center md:mb-12 lg:mb-16">
        <SectionTitle title="What Our Client Says" />
        <Typography
          variant="body1"
          className="text-slate-500 max-w-3xl mx-auto"
        >
          Our business is one of close relationships and we are very fortunate
          to be able to share so many positive real estate experiences with our
          clients
        </Typography>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 ">
        <Box className="flex flex-col md:grid grid-cols-3 gap-8 min-h-100 items-center justify-center touch-pan-y ">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleTestimonials.map((item, index) => {
              const isCenter = index === 1;

              return (
                <motion.div
                  key={`${item._id}-${activeIndex}-${index}`}
                  drag={isCenter ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={isCenter ? onDragEnd : undefined}
                  initial={{ opacity: 0, scale: 0.8, x: index > 1 ? 50 : -50 }}
                  animate={{
                    opacity: isCenter ? 1 : 0.5,
                    scale: isCenter ? 1 : 0.9,
                    x: 0,
                  }}
                  exit={{ opacity: 0, scale: 0.8, x: index > 1 ? -50 : 50 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className={`${
                    !isCenter
                      ? "hidden md:block"
                      : "z-10 cursor-grab active:cursor-grabbing"
                  } w-full`}
                >
                  <TestimonialsCard item={item} isActive={isCenter} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </Box>

        <IconButton
          onClick={handlePrev}
          className="bg-white shadow-lg border absolute top-1/2 -translate-y-1/2 left-0 border-slate-100 text-secondary hover:bg-slate-50 pointer-events-auto -ml-12 hidden lg:flex"
        >
          <ArrowBackIcon />
        </IconButton>
        <IconButton
          onClick={handleNext}
          className="bg-secondary shadow-lg absolute top-1/2 -translate-y-1/2 right-0 text-white hover:bg-secondary/90 pointer-events-auto -mr-12 hidden lg:flex"
        >
          <ArrowForwardIcon />
        </IconButton>
      </div>

      <Box className="flex justify-center md:mt-12 gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex ? "w-8 bg-secondary" : "w-2 bg-slate-300"
            }`}
          />
        ))}
      </Box>
    </Section>
  );
};

export default Testimonials;
