import { FC } from 'react';

export const VideoFrame: FC<{
  src?: string;
  url?: string;
  autoplay?: boolean;
  className?: string;
  onClick?: () => void;
}> = ({ src, url, autoplay, className, onClick }) => {
  const finalSrc = src || url || '';
  return (
    <div className={className} onClick={onClick}>
      <video
        src={finalSrc}
        autoPlay={autoplay}
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      />
    </div>
  );
};
