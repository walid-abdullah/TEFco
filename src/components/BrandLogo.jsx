// The supplied logo files. Layout by size: wordmark below 180px wide, full name from there up.
// Variant by background: color-on-white, color-on-dark, color-on-violet. Pass src to use an uploaded logo.
const LAYOUTS = {
  full: { file: "the-editly-foundry-co-horizontal", width: 1107, height: 381 },
  wordmark: { file: "editly-wordmark-horizontal", width: 1012, height: 206 },
};

export default function BrandLogo({ layout = "full", variant = "color-on-white", src, alt = "The Editly Foundry Co.", className }) {
  const { file, width, height } = LAYOUTS[layout];

  return (
    <img
      src={src || `/Logo/${file}-${variant}.svg`}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
}
