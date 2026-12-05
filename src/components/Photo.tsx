import { useState } from "react";

interface Props { file: string; alt: string; eager?: boolean; className?: string }

export function Photo({ file, alt, eager, className = "" }: Props) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <div className={`ph ${className}`} role="img" aria-label={alt}>
        <span>Add photo<br />public/images/{file}</span>
      </div>
    );
  }
  return (
    <img className={className} src={`${import.meta.env.BASE_URL}images/${file}`} alt={alt}
      loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setMissing(true)} />
  );
}
