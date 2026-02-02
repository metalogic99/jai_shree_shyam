import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";

export const footerData = {
  location: "Teku, Behind Ambe Complex",
  phone: ["+977-1-5379380", "5371539", "9801148256"],
  email: "info@shyamtrading.net",
  Links: [
    {
      title: "Home",
      to: "/",
    },
    {
      title: "About Us",
      to: "/about",
    },
    {
      title: "Products",
      to: "/products",
    },
  ],
  Company: [
    {
      title: "Brands",
      to: "/brands",
    },
    {
      title: "Teams",
      to: "/teams",
    },
    {
      title: "Contact Us",
      to: "/contact",
    },
  ],

  social: [
    { title: "Facebook", icon: Facebook, to: "/#" },
    { title: "Instagram", icon: Instagram, to: "/#" },
    { title: "LinkedIn", icon: Linkedin, to: "/#" },
    { title: "WhatsApp", icon: MessageCircle, to: "/#" },
  ],
};
