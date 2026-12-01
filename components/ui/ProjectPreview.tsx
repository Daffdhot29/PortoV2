import Image from "next/image";

type ProjectPreviewProps =
  | { image: { src: string; alt: string }; variant?: never }
  | { variant: "translation" | "telco"; image?: never };

export default function ProjectPreview({ variant, image }: ProjectPreviewProps) {
  if (image) {
    return (
      <figure className="project-preview project-preview-screenshot">
        <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1248px) calc((100vw - 80px) / 2), 576px" />
      </figure>
    );
  }

  const translation = variant === "translation";
  return (
    <figure className={`project-preview project-preview-${variant}`}>
      <div className="preview-topline">
        <span>{translation ? "Indonesian → English" : "Spending / usage"}</span>
        <span aria-hidden="true">{translation ? "Aa" : "↗"}</span>
      </div>
      <p className="preview-title">{translation ? <>From one language,<br />to another.</> : <>Usage patterns.<br />Plan choices.</>}</p>
      <div className="model-flow" aria-label={translation ? "Text to LSTMCell to translation" : "Customer data to Random Forest to plan"}>
        <span>{translation ? "Text" : "Data"}</span><span aria-hidden="true">→</span>
        <span className="model-name">{translation ? "LSTMCell" : "Random Forest"}</span><span aria-hidden="true">→</span>
        <span>{translation ? "Translation" : "Plan"}</span>
      </div>
      <figcaption>Model workflow illustration</figcaption>
    </figure>
  );
}
