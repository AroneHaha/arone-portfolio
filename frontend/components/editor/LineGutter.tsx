import styles from "./editor.module.css";

// From scratch: decorative line numbers; nothing in HeroUI resembles a code gutter.
export function LineGutter({ lines }: { lines: number }) {
  return (
    <div className={styles.gutter} aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <span key={i}>{i + 1}</span>
      ))}
    </div>
  );
}
