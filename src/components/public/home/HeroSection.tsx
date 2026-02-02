import Section from "@/components/shared/Section";
import { Box, Button, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Image from "next/image";

const HeroSection = () => {
  return (
    <Section className="bg-background py-16">
      <Box className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 px-2 md:px-8">
        <Box>
          <Typography
            variant="subtitle1"
            className="font-bold text-secondary tracking-wide text-base"
            sx={{ fontWeight: 700 }}
          >
            Jai Shree Shyam Trading Concern
          </Typography>

          <Typography
            variant="h2"
            component="h1"
            className="font-extrabold leading-tight text-2xl md:text-3xl lg:text-6xl"
          >
            One-Stop Lab Solutions <br /> in Nepal
          </Typography>

          <Typography
            variant="body1"
            className="text-slate-600 md:max-w-lg text-md md:text-lg leading-relaxed"
          >
            20+ years of delivering complete laboratory solutions in Nepal with
            trusted global brands and expert technical support.
          </Typography>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button
              variant="contained"
              disableElevation
              size="large"
              className="bg-primary hover:bg-primary/80 capitalize px-8 py-3 text-white rounded-md"
            >
              Browse Products
            </Button>

            <Button
              variant="outlined"
              size="large"
              endIcon={<ArrowForwardIcon />}
              className="border-secondary text-secondary hover:border-secondary/80 hover:bg-secondary/5 capitalize px-8 py-3 rounded-md"
            >
              Learn More
            </Button>
          </div>
        </Box>
        <Box className="h-136">
          <Image
            height={540}
            width={390}
            alt="Hero section image"
            src="/hero.png"
          />
        </Box>
      </Box>
    </Section>
  );
};

export default HeroSection;
