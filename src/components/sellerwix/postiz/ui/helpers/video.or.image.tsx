import { FC } from 'react';

export const VideoOrImage: FC<{
  src: string;
  autoplay?: boolean;
  imageClassName?: string;
  videoClassName?: string;
}> = ({ src, autoplay, imageClassName, videoClassName }) => {
  if (!src) return null;
  
  const isVideo = src.match(/\.(mp4|webm|ogg|mov)$/i);
  if (isVideo) {
    return (
      <video
        src={src}
        autoPlay={autoplay}
        muted
        loop
        playsInline
        className={videoClassName}
      />
    );
  }
  return <img src={src} className={imageClassName} alt="" />;
};
