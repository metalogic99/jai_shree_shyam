import CategoryList from "@/components/public/product/CategoryList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Jai Shree Shyam Trading Concern",
  description:
    "Learn more about Jai Shree Shyam Trading Concern and what we do",
};

const page = () => {
  return (
    <main>
      <CategoryList />
    </main>
  );
};

export default page;
