import { useState } from "react";
import { Photo } from "./Photo";

export const isVideo = (f: string) => /\.(mp4|webm|mov)$/i.test(f);

interface Props { file: string; alt: string; poster?: string; eager?: boolean; controls?: boolean }

// Renders a photo or a video depending on the file extension.
export function Media({ file, alt, poster, eager, controls }: Props) {
  const [bad, setBad] = useState(false);
  if (!isVideo(file)) return <Photo file={file} alt={alt} eager={eager} />;
  if (bad) {
    return (
      <div className="ph" role="img" aria-label={alt}>
        <span>Add video<br />public/images/{file}</span>
      </div>
    );
  }
  const base = `${import.meta.env.BASE_URL}images/`;
  return (
    <video src={base + file} poster={poster ? base + poster : undefined} aria-label={alt}
      playsInline preload="metadata" controls={controls} autoPlay={controls}
      muted={!controls} loop={!controls} onError={() => setBad(true)} />
  );
}
