import React from "react";
import { Mail } from "lucide-react"; // Using lucide-react for the icon
import Image from "next/image";
import Section from "@/components/shared/Section";
import SectionTitle from "@/components/shared/SectionTitle";

const team = [
  {
    name: "Mr. Jeevan Prakash Agrawal",
    role: "Managing Director",
    image: "/team.png",
  },
  {
    name: "Mr. Prashant Daruka",
    role: "Technical Director",
    image: "/team.png",
  },
  {
    name: "Mr. Gaurav Daruka",
    role: "Finance Director",
    image: "/team.png",
  },
];

const Team = () => {
  return (
    <Section className="my-10 py-10">
      <SectionTitle title="Our Team" />
      <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
        Our leadership team brings decades of industry experience, guiding the
        company with expertise, integrity, and a commitment to delivering
        reliable laboratory solutions.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-10">
        {team.map((member, index) => (
          <div key={index} className="relative group">
            <div className="rounded-xl overflow-hidden bg-background pt-20 flex items-end justify-center">
              <Image
                src={member.image}
                alt={member.name}
                height={500}
                width={400}
                className="w-full h-full object-cover grayscale-20 group-hover:grayscale-0 transition duration-300"
              />
            </div>

            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg flex justify-between items-center border border-slate-100">
              <div className="text-left">
                <h3 className="font-bold text-slate-900 text-sm md:text-base">
                  {member.name}
                </h3>
                <p className="text-xs text-slate-500">{member.role}</p>
              </div>
              <div className="bg-emerald-100 p-2.5 rounded-xl text-secondary cursor-pointer hover:bg-emerald-100 transition-colors">
                <Mail size={20} strokeWidth={2.5} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Team;
