interface Category {
  _id: string;
  title: string;
  description: string;
  productNumbers: number;
  image: {
    publicId: string;
    url: string;
  };
}
