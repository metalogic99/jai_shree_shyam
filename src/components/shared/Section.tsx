import { Container } from "@mui/material";
import React from "react";

const Section = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <section className={`${className}`}>
      <Container maxWidth="xl"> {children}</Container>
    </section>
  );
};

export default Section;
