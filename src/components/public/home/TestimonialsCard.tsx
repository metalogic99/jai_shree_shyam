import { Avatar, Box, Rating, Typography } from "@mui/material";
import React from "react";
import { Testimonials } from "./Testimonials";

const TestimonialsCard = ({
  item,
  isActive,
}: {
  item: Testimonials;
  isActive: boolean;
}) => {
  return (
    <Box
      className={`bg-white max-w-md  rounded-2xl shadow-sm border border-slate-50 transition-all duration-300 hover:shadow-md min-h-62.5 p-8 ${
        isActive ? "md:scale-105 z-10 shadow-blue-100 self-end" : "self-start"
      }`}
    >
      <Rating
        value={item.rating}
        readOnly
        size="small"
        className="mb-4 text-amber-400"
      />

      <Typography variant="body1" className="text-slate-600 mb-8 italic">
        &quot;{item.text}&quot;
      </Typography>

      <div className="flex items-center gap-4">
        <Avatar
          sx={{ bgcolor: "#BFDBFE", width: 48, height: 48 }}
          className="text-primary font-bold"
        >
          {item.name[0]}
        </Avatar>
        <div>
          <Typography
            variant="subtitle1"
            className="font-bold text-slate-900 leading-none"
          >
            {item.name}
          </Typography>
          <Typography variant="caption" className="text-slate-400">
            {item.location}
          </Typography>
        </div>
      </div>
    </Box>
  );
};

export default TestimonialsCard;
