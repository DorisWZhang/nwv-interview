import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../styles/ProductCardImage.css';

function ProductCardImage({ images, productName }) {
  const [validImages, setValidImages] = useState(null);

  useEffect(() => {
    if (!images || images.length === 0) {
      return;
    }

    // Test each image URL to see if it loads
    const imageTests = images.map((url, index) => 
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve({ url, index, valid: true });
        img.onerror = () => resolve({ url, index, valid: false });
        img.src = url;
      })
    );

    Promise.all(imageTests).then((results) => {
      const valid = results.filter(result => result.valid).map(result => result.url);
      setValidImages(valid);
    });
  }, [images]);

  // Show "No images available" if there are no images
  if (!images || images.length === 0) {
    return (
      <div className="product-images no-images-available">
        No images available.
      </div>
    );
  }

  // Show loading while validating images
  if (validImages === null) {
    return (
      <div className="product-images images-loading">
        <div className="loading-spinner" />
      </div>
    );
  }

  // Show "No images available" only if there are no valid images
  if (validImages.length === 0) {
    return (
      <div className="product-images no-images-available">
        No images available.
      </div>
    );
  }

  return (
    <div className="product-images">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation={validImages.length > 1}
        pagination={{ clickable: true }}
        slidesPerView={1}
      >
        {validImages.map((url, index) => (
          <SwiperSlide key={index}>
            <div>
              <img
                src={url}
                alt={`${productName} - ${index + 1}`}
                className="product-image"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default ProductCardImage;
