"use client";
import React from "react";
import { motion } from "framer-motion";
import { Facebook, Mail, Twitter, Globe, Instagram } from "lucide-react";
import Image from "next/image";
import { Typography } from "@mui/material";
import Section from "@/components/shared/Section";

const Questions = () => {
  const socialIcons = [
    { Icon: Facebook, color: "bg-blue-600" },
    { Icon: Mail, color: "bg-red-400" },
    { Icon: Twitter, color: "bg-black" },
    { Icon: Globe, color: "bg-gray-200 text-blue-500" },
    { Icon: Instagram, color: "bg-red-600" },
  ];

  return (
    <Section className="py-20 px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h4"
            className="font-extrabold leading-tight text-xl md:text-2xl lg:text-4xl"
          >
            HAVE ANY QUESTION?
            <br />
            WE ARE HERE TO
            <br />
            ASSIST YOU{" "}
          </Typography>
          <p className="text-slate-500 text-base md:text-lg mb-8 max-w-md">
            Ask about our product, pricing or anything else. Our highly trained
            reps are standing by, ready to help.
          </p>

          <div className="flex gap-3 mb-10">
            {socialIcons.map((item, idx) => (
              <div
                key={idx}
                className={`${item.color} w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform`}
              >
                <item.Icon size={18} />
              </div>
            ))}
          </div>

          <button className="bg-primary hover:bg-primary/80 cursor-pointer text-white font-bold py-4 px-10 rounded-lg shadow-lg shadow-sky-200 transition-all active:scale-95">
            Contact Us
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >
          <div className="w-full max-w-lg">
            <Image
              height={400}
              width={600}
              src="/about/about.webp"
              alt="Support Illustration"
              className="w-full h-auto"
            />
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default Questions;
