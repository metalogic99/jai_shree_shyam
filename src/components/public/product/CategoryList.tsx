"use client";
import { Search, LayoutGrid, List } from "lucide-react";
import Section from "@/components/shared/Section";
import SectionTitle from "@/components/shared/SectionTitle";
import { Box, Button, Input } from "@mui/material";
import CategoryCard from "./CategoryCard";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CategoryListItem from "./CategoryListItem";

const categories: Category[] = [
  {
    _id: "kgkeljgejg89",
    title: "Laboratory Chemicals",
    description: "High-quality chemicals for, and manufacturing",
    productNumbers: 1298,
    image: { publicId: "jj3", url: "/category.png" },
  },
  {
    _id: "kgkeljgejg87",
    title: "Laboratory Water Systems",
    description:
      "Purified water solutions ensuring accuracy and consistency in laboratories",
    productNumbers: 1298,
    image: { publicId: "jj3", url: "/category.png" },
  },
  {
    _id: "kgkeljgejg86",

    title: "Laboratory Glasswares",
    description:
      "Durable, precision glassware for safe and reliable laboratory use",
    productNumbers: 1298,
    image: { publicId: "jj3", url: "/category.png" },
  },
];

const CategoryList = () => {
  const [isGrid, setIsGrid] = useState<boolean>(true);

  return (
    <Section className="py-8 md:py-16 bg-background">
      {" "}
      <Box className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <SectionTitle title="Our Categories" />

        <Box className="flex items-center gap-3 w-full md:w-auto">
          <Box className="flex bg-white border border-slate-200 rounded-lg p-2.5">
            <Button
              onClick={() => setIsGrid(true)}
              className={`p-1.5 ${isGrid ? "bg-emerald-50 rounded-lg text-secondary" : "text-black"} rounded-md`}
            >
              <LayoutGrid size={18} />
            </Button>
            <Button
              onClick={() => setIsGrid(false)}
              className={`p-1.5 ${isGrid ? "text-black" : "bg-emerald-50 rounded-lg text-secondary"}`}
            >
              <List size={18} />
            </Button>
          </Box>
          <Box className="relative grow md:w-72">
            <Input
              disableUnderline={true}
              type="text"
              placeholder="Search..."
              className="w-full pl-4 pr-10 py-2.5 bg-white border-2 text-secondary border-secondary rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
            <Search
              className="absolute right-3 top-3 text-secondary "
              size={20}
            />
          </Box>
        </Box>
      </Box>
      <AnimatePresence mode="wait">
        {isGrid ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {categories.map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col gap-6"
          >
            {categories.map((category) => (
              <CategoryListItem key={category._id} category={category} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
};

export default CategoryList;
