import { ThemeToggle } from "@/components/theme/ThemeToggle";

const palette = [
  { name: "Paper", value: "var(--swatch-paper)" },
  { name: "Ink", value: "var(--swatch-ink)" },
  { name: "Cobalt", value: "var(--swatch-cobalt)" },
  { name: "Dusk", value: "var(--swatch-dusk)" },
];

export default function Home() {
  return (
    <div className="theme-page">
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">A small study in contrast</p>
        <h1 id="page-title">Find your light.</h1>
        <p className="intro-copy">
          A thoughtful interface should feel at home in any hour. Choose the
          version that feels right, and the rest of the page will follow.
        </p>

        <ThemeToggle />
      </section>

      <aside className="preview" aria-label="Color palette preview">
        <div className="preview-heading">
          <div>
            <p className="preview-kicker">The color study</p>
            <h2>Quiet, with a little glow.</h2>
          </div>
          <span className="preview-mark" aria-hidden="true">
            ◒
          </span>
        </div>

        <div className="preview-surface">
          <span className="preview-dot" aria-hidden="true" />
          <div className="preview-lines" aria-hidden="true">
            <span />
            <span />
          </div>
          <span className="preview-chip">A calmer canvas</span>
        </div>

        <ul className="swatches" aria-label="Palette colors">
          {palette.map((color) => (
            <li className="swatch" key={color.name}>
              <span
                className="swatch-color"
                style={{ backgroundColor: color.value }}
                aria-hidden="true"
              />
              <span>{color.name}</span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
