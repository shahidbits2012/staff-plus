import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useColorMode} from '@docusaurus/theme-common';
import styles from './styles.module.css';

type Props = {
  /** Diagram name: static/img/diagrams/<name>-{dark,light}.svg (from diagrams/<name>.puml). */
  name: string;
  /** Alt text describing what the diagram shows. */
  alt: string;
};

/**
 * Shows a pre-rendered diagram (PlantUML today) in the variant that matches
 * the site theme, plus an "Open full size" link for large diagrams.
 *
 * Why this exists:
 * PlantUML renders static SVGs with fixed colors, so each diagram is rendered
 * twice (`npm run diagrams`) with theme skinparams mirroring the --vt-* tokens.
 * ThemedImage swaps them without a flash; Mermaid diagrams don't need this
 * because they are rendered client-side and themed by CSS.
 *
 * Usage in Markdown:  <ThemedDiagram name="chat-system-architecture" alt="…" />
 */
export default function ThemedDiagram({name, alt}: Props): React.ReactElement {
  const {colorMode} = useColorMode();
  const dark = useBaseUrl(`/img/diagrams/${name}-dark.svg`);
  const light = useBaseUrl(`/img/diagrams/${name}-light.svg`);

  return (
    <figure className={styles.figure}>
      <a href={colorMode === 'dark' ? dark : light} target="_blank" rel="noopener noreferrer" className={styles.frame}>
        <ThemedImage alt={alt} sources={{light, dark}} className={styles.image} />
      </a>
      <figcaption className={styles.caption}>
        <a href={colorMode === 'dark' ? dark : light} target="_blank" rel="noopener noreferrer">
          Open full size ↗
        </a>
      </figcaption>
    </figure>
  );
}
