import React from "react";
import { Box, Typography, Container } from "@mui/material";
import Section from "@/components/shared/Section";
import CustomIcon from "@/components/shared/CustomIcon";
import SectionTitle from "@/components/shared/SectionTitle";

const features = [
  {
    title: "20+ Years of Expertise",
    description: "Serving laboratories across Nepal with proven experience.",
    icon: "/icons/trophy.svg",
    bgColor: "bg-amber-50",
  },
  {
    title: "One-Stop Lab Solution",
    description: "Furniture, chemicals, and equipment—all under one roof.",
    icon: "/icons/lab.svg",
    bgColor: "bg-green-50",
  },
  {
    title: "International Brands",
    description: "Representing trusted global manufacturers.",
    icon: "/icons/international.svg",
    bgColor: "bg-cyan-50",
  },
  {
    title: "Expert Team & Support",
    description: "Skilled engineers ensuring accurate setup and performance.",
    icon: "/icons/person.svg",
    bgColor: "bg-purple-50",
  },
  {
    title: "Customer-Centric Approach",
    description: "Solutions tailored to real laboratory requirements.",
    icon: "icons/arrow.svg",
    bgColor: "bg-red-50",
  },
];

const Features = () => {
  return (
    <Section className="py-20 bg-background">
      <Container maxWidth="lg">
        <Box className="text-center mb-16">
          <SectionTitle title="What Sets us Apart" />
          <Typography
            variant="body1"
            className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto"
          >
            A commitment to quality, expertise, and complete lab solutions
          </Typography>
        </Box>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl border border-slate-100 bg-transparent shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-start ${
                index >= 3 ? "lg:col-span-1 lg:translate-x-1/2" : ""
              } ${index === 4 ? "lg:translate-x-1/2" : ""}`}
            >
              <div className={`p-3 rounded-xl ${feature.bgColor} mb-6`}>
                <CustomIcon size={30} src={feature.icon} alt={feature.title} />
              </div>

              <Typography
                variant="h5"
                className="font-extrabold text-[#1e293b] mb-2"
              >
                {feature.title}
              </Typography>

              <Typography
                variant="body2"
                className="text-slate-600 leading-relaxed "
              >
                {feature.description}
              </Typography>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Features;
