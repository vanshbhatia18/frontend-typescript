import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import { Box } from "@mui/material";

interface ProductBannerProps {
  images: string[];
}

export const ProductBanner: React.FC<ProductBannerProps> = ({ images }) => {
  return (
    <Carousel
      autoPlay
      infiniteLoop
      interval={3000}
      showThumbs={false}
      showStatus={false}
      showIndicators={true}
      swipeable
      emulateTouch
      dynamicHeight={false}
    >
      {images.map((image, index) => (
        <div key={index} style={{ width: "100%", height: "100%" }}>
          <Box
            component="img"
            sx={{ width: "100%", objectFit: "contain", maxHeight: 400 }}
            src={image}
            alt={`Banner Image ${index + 1}`}
          />
        </div>
      ))}
    </Carousel>
  );
};
