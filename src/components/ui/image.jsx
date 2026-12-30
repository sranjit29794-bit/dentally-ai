import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Standard responsive image component replacing the Base44/Wix image proxy wrapper.
 * Preserves fittingType and focalPoint props used across the site.
 */
const Image = React.forwardRef(
  (
    {
      src,
      alt = "",
      fittingType = "fill",
      originWidth,
      originHeight,
      focalPointX,
      focalPointY,
      quality: _quality,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const objectPosition =
      typeof focalPointX === "number" && typeof focalPointY === "number"
        ? `${Math.round(focalPointX * 100)}% ${Math.round(focalPointY * 100)}%`
        : undefined;

    const aspectRatio =
      originWidth && originHeight ? `${originWidth} / ${originHeight}` : undefined;

    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={props.loading ?? "lazy"}
        className={cn(
          fittingType === "fit" ? "object-contain" : "object-cover",
          className,
        )}
        style={{
          objectPosition,
          aspectRatio,
          ...style,
        }}
        {...props}
      />
    );
  },
);
Image.displayName = "Image";

export { Image };
