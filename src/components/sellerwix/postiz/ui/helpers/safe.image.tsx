import React, { ImgHTMLAttributes } from 'react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  [key: string]: any;
}

/**
 * SafeImage component that prevents broken image links
 * Falls back to a placeholder image
 */
const SafeImage = React.forwardRef<HTMLImageElement, SafeImageProps>(
  ({ src, alt, onError, ...props }, ref) => {
    const [imageSrc, setImageSrc] = React.useState(src);

    React.useEffect(() => {
      setImageSrc(src);
    }, [src]);

    const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
      setImageSrc('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23e0e0e0" width="100" height="100"/%3E%3Ctext x="50" y="50" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="12" fill="%23999"%3ENo Image%3C/text%3E%3C/svg%3E');
      if (onError) {
        onError(e);
      }
    };

    return (
      <img
        ref={ref}
        src={imageSrc}
        alt={alt}
        onError={handleError}
        {...props}
      />
    );
  }
);

SafeImage.displayName = 'SafeImage';

export default SafeImage;
