import Image from "next/image";
import React from "react";

const CustomIcon = ({
  src,
  size,
  alt,
}: {
  src: string;
  size: number;
  alt: string;
}) => {
  return <Image src={src} width={size} height={size} alt={alt} />;
};

export default CustomIcon;
