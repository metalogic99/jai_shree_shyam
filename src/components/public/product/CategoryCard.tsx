import { Box, Button, Typography } from "@mui/material";
import { ArrowRight, Box as BoxIcon } from "lucide-react";
import Image from "next/image";

const CategoryCard = ({ category }: { category: Category }) => {
  return (
    <Box className="bg-white rounded-4xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full">
      <Box className="h-60 overflow-hidden shrink-0">
        <Image
          height={240}
          width={240}
          src={category.image.url}
          alt={category.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Box>

      <Box className="p-8 flex flex-col flex-1 justify-between w-full">
        <Box>
          <Typography
            variant="h3"
            className="text-xl font-bold text-slate-800 mb-3 leading-relaxed"
          >
            {category.title}
          </Typography>

          <p className="text-gray-600 text-sm md:text-base mb-6 line-clamp-2">
            {category.description}
          </p>
        </Box>

        <Box className="flex justify-between items-center pt-4 border-t border-slate-100 text-gray-600">
          <Box className="flex items-center gap-2 text-sm">
            <BoxIcon size={16} />
            <span>{category.productNumbers} products</span>
          </Box>
          <Button
            className="text-secondary hover:translate-x-1 transition-transform p-0 min-w-auto"
            sx={{ minWidth: "auto", p: 0 }}
          >
            <ArrowRight size={24} />
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default CategoryCard;
