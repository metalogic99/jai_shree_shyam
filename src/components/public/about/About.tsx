"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import about1Image from "@/../public/about/about1.webp";
import about2Image from "@/../public/about/about2.webp";
import Section from "@/components/shared/Section";
import { Box, Typography } from "@mui/material";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";

const stats = [
  { value: "20+", label: "Years of Industry Experience" },
  { value: "1,000+", label: "Successful Installations" },
  { value: "7+", label: "Industry Segments Served" },
];

const Counter = ({ value }: { value: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const numericValue = parseInt(value.replace(/,/g, ""));
  const count = useMotionValue(0);

  const rounded = useTransform(count, (latest) => {
    const formatted = Math.round(latest).toLocaleString();
    return value.includes("+") ? `${formatted}+` : formatted;
  });

  useEffect(() => {
    if (isInView) {
      animate(count, numericValue, {
        duration: 2,
        ease: "easeOut",
      });
    }
  }, [isInView, count, numericValue]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const About = () => {
  return (
    <Section className="py-20">
      <Box className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12 items-start">
        <Box>
          <Typography
            variant="subtitle1"
            className="font-bold text-secondary tracking-wide text-base"
            sx={{ fontWeight: 700 }}
          >
            Jai Shree Shyam Trading Concern
          </Typography>
          <Typography
            variant="h2"
            component="h1"
            className="font-extrabold leading-tight text-2xl md:text-3xl lg:text-6xl"
          >
            We deliver complete <br /> laboratory solutions
          </Typography>
        </Box>
        <Box className="pt-6 self-center">
          <p className="text-slate-500 leading-relaxed">
            For more than two decades, Jai Shree Shyam Trading Concern has been
            a trusted partner in delivering comprehensive laboratory solutions
            across Nepal, representing globally recognized brands and backed by
            expert technical support.
          </p>
        </Box>
      </Box>

      <Box className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-14 mb-12">
        <Box className="md:col-span-1 h-80 rounded-4xl overflow-hidden">
          <Image
            height={320}
            width={320}
            src={about1Image}
            className="w-full h-full object-cover"
            alt="Laboratory Device"
          />
        </Box>
        <Box className="md:col-span-2 h-40 md:h-80 rounded-4xl overflow-hidden">
          <Image
            height={320}
            width={320}
            src={about2Image}
            className="w-full h-full object-cover"
            alt="QR Lab Glass"
          />
        </Box>
      </Box>

      <Box className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="bg-slate-50 rounded-2xl p-10 text-center"
          >
            <Typography
              variant="h3"
              component="h3"
              className="text-5xl font-bold text-sky-500 mb-2"
              sx={{ fontWeight: 800 }}
            >
              <Counter value={stat.value} />
            </Typography>
            <p className="text-slate-600 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </Box>
    </Section>
  );
};

export default About;
