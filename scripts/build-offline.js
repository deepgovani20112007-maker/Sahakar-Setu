import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFile(path.join(root, file), "utf8");
const [html, css, knowledge, engine, app] = await Promise.all([
  read("public/index.html"), read("public/styles.css"), read("knowledge.js"),
  read("engine.js"), read("public/app.js")
]);
const stripImports = text => text.replace(/^import .*;\r?\n/gm, "");
const stripExports = text => text.replace(/^export /gm, "");
const js = [
  "window.SAHAKAR_OFFLINE = true;",
  stripExports(knowledge),
  stripExports(stripImports(engine)),
  stripImports(app)
].join("\n");
const output = html
  .replace('<link rel="stylesheet" href="/styles.css">', () => "<style>\n" + css + "\n</style>")
  .replace('<script type="module" src="/app.js"></script>', () => '<script type="module">\n' + js.replace(/<\/script/gi, "<\\/script") + "\n</script>");
await mkdir(path.join(root, "dist"), { recursive: true });
await writeFile(path.join(root, "dist", "Sahakar-Setu-Offline.html"), output, "utf8");
console.log("Built dist/Sahakar-Setu-Offline.html");
