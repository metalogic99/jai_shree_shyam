import { Typography } from "@mui/material";

const SectionTitle = ({ title }: { title: string }) => {
  return (
    <Typography
      variant="h3"
      component="h2"
      className="
    font-bold text-black mb-4 text-center
    text-3xl sm:text-3xl md:text-4xl lg:text-5xl
  "
    >
      {title}
    </Typography>
  );
};

export default SectionTitle;
