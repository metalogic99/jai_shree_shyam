import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";
import { Box, Container, Typography } from "@mui/material";
import { footerData } from "@/app/constants/data";
import Link from "next/link";

const FooterLink = ({ link }: { link: { title: string; to: string } }) => {
  return (
    <Link href={link.to}>
      <li className="hover:text-secondary cursor-pointer transition-colors">
        {link.title}
      </li>
    </Link>
  );
};

export default function Footer() {
  return (
    <footer className="border-t-2 border-primary/50">
      <Container className="py-10">
        <Box className="flex flex-col lg:flex-row gap-10 lg:justify-between">
          <Box className="lg:w-1/3 text-center lg:text-left">
            <Box className="flex items-center justify-center lg:justify-start gap-3 mb-6">
              <Box className="w-10 h-10">
                <Image
                  height={40}
                  width={40}
                  src="/logo.webp"
                  alt="Logo"
                  className="w-full object-contain"
                />
              </Box>
              <Box>
                <Typography
                  variant="h2"
                  className="text-primary font-bold text-lg leading-tight"
                >
                  Jai Shree Shyam Trading Concern
                </Typography>
                <Typography className="text-slate-500 text-sm mt-1">
                  {footerData.location}
                </Typography>
              </Box>
            </Box>

            <Box className="space-y-4 text-slate-600">
              <Box className="flex items-start justify-center lg:justify-start gap-3">
                <MapPin className="text-secondary mt-1" size={18} />
                <span className="text-sm">Teku, Behind Ambe Complex</span>
              </Box>

              <Box className="flex items-start justify-center lg:justify-start gap-3">
                <Phone className="text-secondary mt-1" size={18} />
                <span className="text-sm">{footerData.phone.join(", ")}</span>
              </Box>

              <Box className="flex items-start justify-center lg:justify-start gap-3">
                <Mail className="text-secondary mt-1" size={18} />
                <span className="text-sm">{footerData.email}</span>
              </Box>
            </Box>
          </Box>

          <Box className="flex flex-col md:flex-row flex-wrap gap-10 lg:gap-20 ">
            {/* LINKS */}
            <Box className="text-center md:text-left">
              <Typography className="font-bold text-slate-700 mb-6 text-lg">
                Links
              </Typography>
              <ul className="flex flex-col gap-4 text-slate-600 text-sm">
                {footerData.Links.map((link, index) => (
                  <FooterLink key={index} link={link} />
                ))}
              </ul>
            </Box>

            {/* COMPANY */}
            <Box className="text-center md:text-left">
              <Typography className="font-bold text-slate-700 mb-6 text-lg">
                Company
              </Typography>
              <ul className="flex flex-col gap-4 text-slate-600 text-sm">
                {footerData.Company.map((link, index) => (
                  <FooterLink key={index} link={link} />
                ))}
              </ul>
            </Box>

            {/* SOCIAL */}
            <Box className="text-center md:text-left">
              <Typography className="font-bold text-slate-700 mb-6 text-lg">
                Connect with us
              </Typography>
              <Box className="flex justify-center md:justify-start gap-3">
                {footerData.social.map((socialMedia, idx) => (
                  <Box
                    key={idx}
                    className="w-10 h-10 border border-secondary rounded-full flex items-center justify-center text-secondary hover:bg-secondary hover:text-white transition-all cursor-pointer"
                  >
                    <socialMedia.icon size={20} />
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>

        <Box className="border-t border-slate-200 pt-6 mt-10 text-center">
          <p className="text-slate-500 text-xs">
            © Copyright 2025 Jai Shree Shyam Trading Concern. All rights
            reserved.
          </p>
        </Box>
      </Container>
    </footer>
  );
}
