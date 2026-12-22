import type { ImgHTMLAttributes } from "react";

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  unoptimized?: boolean;
  placeholder?: string;
  blurDataURL?: string;
};

export default function Image({
  src,
  alt,
  fill = false,
  priority = false,
  className = "",
  style,
  sizes: _sizes,
  quality: _quality,
  unoptimized: _unoptimized,
  placeholder: _placeholder,
  blurDataURL: _blurDataURL,
  width,
  height,
  ...rest
}: ImageProps) {
  const fillClasses = fill ? "absolute inset-0 h-full w-full" : "";

  return (
    <img
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      className={`${fillClasses} ${className}`.trim()}
      style={style}
      {...rest}
    />
  );
}
