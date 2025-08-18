// Mock image component to fix build errors
interface ImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}

export const Image = ({ src, alt, width, height, className, priority }: ImageProps) => {
  return <img src={src} alt={alt} width={width} height={height} className={className} />;
};
