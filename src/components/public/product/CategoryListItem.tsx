import { Box, Button, Typography } from "@mui/material";
import { ArrowRight, Box as BoxIcon } from "lucide-react";
import Image from "next/image";

const CategoryListItem = ({ category }: { category: Category }) => {
  return (
    <Box className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col md:flex-row h-full">
      <Box className="w-full md:w-72 h-48 md:h-auto overflow-hidden shrink-0">
        <Image
          height={300}
          width={400}
          src={category.image.url}
          alt={category.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Box>

      <Box className="p-6 md:p-8 flex flex-col flex-1 justify-between">
        <Box>
          <Typography
            variant="h3"
            className="text-xl font-bold text-slate-800 mb-2 leading-tight"
          >
            {category.title}
          </Typography>

          <p className="text-slate-500 text-sm md:text-base line-clamp-2 mb-4 md:mb-0">
            {category.description}
          </p>
        </Box>

        <Box className="flex justify-between items-center pt-4 border-t border-slate-50 md:mt-4">
          <Box className="flex items-center gap-2 text-slate-400 text-sm">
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

export default CategoryListItem;
