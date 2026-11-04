"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { getEmbedUrl } from "@/lib/videoEmbed";

// Full-screen player for one project. Escape, or a click outside the video, closes it.
export default function ProjectPlayer({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const embedUrl = getEmbedUrl(project.videoUrl);
  const isPortrait = project.ratio === "9 / 16";
  return createPortal(
    <div className="sg-player" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <button type="button" className="sg-player-close" onClick={onClose} aria-label="Close video">×</button>
      <div className={`sg-player-frame${isPortrait ? " is-portrait" : ""}`} onClick={(event) => event.stopPropagation()}>
        {embedUrl && <iframe src={embedUrl} title={project.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />}
        {!embedUrl && project.videoUrl && <video src={project.videoUrl} poster={project.image} controls autoPlay playsInline />}
        {!project.videoUrl && <img src={project.image} alt={project.title} />}
      </div>
    </div>,
    document.body
  );
}
