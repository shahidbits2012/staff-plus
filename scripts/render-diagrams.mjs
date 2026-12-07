#!/usr/bin/env node
/**
 * render-diagrams.mjs — render PlantUML sources to themed SVGs.
 *
 * Why this exists:
 * Docusaurus has no built-in PlantUML support, and rendering at build time
 * would need Java + PlantUML in every environment (local and CI). Instead we
 * render once, at authoring time, and commit the SVGs. Pages show them with
 * <ThemedDiagram>, which swaps the dark/light variant with the site theme.
 *
 * Input:  diagrams/<name>.puml          (diagram body, no @startuml/@enduml)
 *         diagrams/themes/{dark,light}.puml  (skinparams mirroring --vt-* tokens)
 * Output: static/img/diagrams/<name>-{dark,light}.svg
 *
 * Usage:
 *   npm run diagrams                 # all diagrams
 *   npm run diagrams -- chat-system  # only names containing "chat-system"
 *
 * Renderer:
 *   PLANTUML_JAR=/path/plantuml.jar  → local `java -jar` (offline)
 *   otherwise                        → PlantUML server (PLANTUML_SERVER,
 *                                      default https://www.plantuml.com/plantuml)
 * Only diagram text is sent to the server; diagrams here are public site content.
 */
import {readFileSync, writeFileSync, mkdirSync, readdirSync} from 'node:fs';
import {deflateRawSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {join, dirname, basename} from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'diagrams');
const OUT = join(ROOT, 'static', 'img', 'diagrams');
const THEMES = ['dark', 'light'];
const SERVER = (process.env.PLANTUML_SERVER || 'https://www.plantuml.com/plantuml').replace(/\/$/, '');
const JAR = process.env.PLANTUML_JAR;

// PlantUML's URL encoding: raw deflate, then base64 with a custom alphabet.
const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
function encode(text) {
  const data = deflateRawSync(Buffer.from(text, 'utf8'), {level: 9});
  let out = '';
  for (let i = 0; i < data.length; i += 3) {
    const b1 = data[i], b2 = data[i + 1] ?? 0, b3 = data[i + 2] ?? 0;
    out += ALPHABET[b1 >> 2] + ALPHABET[((b1 & 0x3) << 4) | (b2 >> 4)] +
      ALPHABET[((b2 & 0xf) << 2) | (b3 >> 6)] + ALPHABET[b3 & 0x3f];
  }
  return out;
}

async function render(text) {
  if (JAR) {
    return execFileSync('java', ['-jar', JAR, '-tsvg', '-pipe', '-charset', 'UTF-8'], {input: text}).toString('utf8');
  }
  const res = await fetch(`${SERVER}/svg/${encode(text)}`);
  const body = await res.text();
  if (!res.ok || !body.includes('<svg')) {
    throw new Error(`PlantUML server returned ${res.status}: ${body.slice(0, 200)}`);
  }
  return body;
}

const filter = process.argv[2] || '';
const names = readdirSync(SRC).filter((f) => f.endsWith('.puml') && f.includes(filter)).map((f) => basename(f, '.puml'));
if (names.length === 0) {
  console.error(`No diagrams/*.puml matching "${filter}"`);
  process.exit(1);
}
mkdirSync(OUT, {recursive: true});

let failed = false;
for (const name of names) {
  const body = readFileSync(join(SRC, `${name}.puml`), 'utf8');
  for (const theme of THEMES) {
    const skin = readFileSync(join(SRC, 'themes', `${theme}.puml`), 'utf8');
    const text = `@startuml\n${skin}\n${body}\n@enduml\n`;
    try {
      const svg = await render(text);
      // PlantUML reports syntax errors as an SVG containing "Syntax Error?".
      if (/Syntax Error\?/.test(svg)) throw new Error('PlantUML syntax error (see rendered SVG)');
      const file = join(OUT, `${name}-${theme}.svg`);
      writeFileSync(file, svg);
      console.log(`✓ ${file.replace(ROOT + '/', '')}`);
    } catch (err) {
      failed = true;
      console.error(`✗ ${name} (${theme}): ${err.message}`);
    }
  }
}
process.exit(failed ? 1 : 0);
