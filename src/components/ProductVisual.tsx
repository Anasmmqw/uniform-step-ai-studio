import React, { useEffect, useState } from 'react';
import { GarmentType, GenderTab, ProductItem } from '../data/catalog';
import { GarmentIllustration } from './GarmentIllustration';

interface ProductVisualProps {
  garmentType: GarmentType;
  product: ProductItem;
  gender?: GenderTab;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  garmentType,
  product,
  gender = 'men',
  className = 'w-full h-full',
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product.imageUrl]);

  const trimmedUrl = product.imageUrl?.trim();
  if (trimmedUrl && !imgError) {
    return (
      <img
        src={trimmedUrl}
        alt={product.nameAr}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.16)]`}
      />
    );
  }

  return (
    <GarmentIllustration
      type={garmentType}
      hex={product.hex}
      shadeHex={product.shadeHex}
      stitchHex={product.stitchHex}
      buttonHex={product.buttonHex}
      pipingHex={product.pipingHex}
      isDark={product.isDark}
      gender={gender}
      className={className}
    />
  );
};
