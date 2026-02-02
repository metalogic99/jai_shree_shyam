import React from "react";
import { Typography, Button, Box } from "@mui/material";
import Image from "next/image";
import Section from "@/components/shared/Section";
import SectionTitle from "@/components/shared/SectionTitle";

const products = [
  {
    title: "Laboratory Chemicals",
    image: "/product.png",
  },
  {
    title: "Water Testing Equipments",
    image: "/product.png",
  },
  {
    title: "Laboratory Glasswares",
    image: "/product.png",
  },
  {
    title: "Laboratory Weighing Balances",
    image: "/product.png",
  },
];

const FeaturedProducts = () => {
  return (
    <Section className="py-14">
      <Box className="text-center mb-12 space-y-4">
        <SectionTitle title="Our Featured Products" />
        <Typography
          variant="body1"
          className="text-slate-500 max-w-3xl text-base md:text-lg mx-auto leading-relaxed"
        >
          We offer a comprehensive range of laboratory furniture, chemicals, and
          equipment sourced from trusted international brands to meet diverse
          laboratory needs.
        </Typography>
      </Box>

      <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {products.map((product, index) => (
          <Box key={index} className="group cursor-pointer">
            <Box className="relative overflow-hidden rounded-2xl aspect-4/3 shadow-md transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 group-hover:scale-101">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Box>

            <Typography
              variant="h6"
              className="mt-6 text-center font-black font-roboto tracking-wide text-[#1e293b] group-hover:text-primary transition-colors lg:text-xl px-2"
            >
              {product.title}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box className="flex justify-center">
        <Button
          variant="contained"
          disableElevation
          className="bg-primary hover:bg-primary/90 capitalize px-10 py-3 text-white rounded-md font-semibold text-lg"
        >
          Explore All Products
        </Button>
      </Box>
    </Section>
  );
};

export default FeaturedProducts;
