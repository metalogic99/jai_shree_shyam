import About from "@/components/public/about/About";
import Questions from "@/components/public/about/Questions";
import Features from "@/components/public/home/Features";
import Testimonials from "@/components/public/home/Testimonials";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Jai Shree Shyam Trading Concern",
  description:
    "Learn more about Jai Shree Shyam Trading Concern and what we do",
};

const page = () => {
  return (
    <main>
      <About />
      <Features />
      <Questions />
      <Testimonials />
    </main>
  );
};

export default page;
