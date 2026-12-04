const fs = require("fs");
const path = require("path");

const svgDir = path.join(process.cwd(), "node_modules/@boxicons/core/svg");

// Mapeamento: nome do ícone => caminho do arquivo SVG
const icones = {
  // Brands (logos)
  javascript: "brands/bx-javascript.svg",
  typescript: "brands/bx-typescript.svg",
  java: "brands/bx-java.svg",
  nodejs: "brands/bx-nodejs.svg",
  html5: "brands/bx-html5.svg",
  css3: "brands/bx-css3.svg",
  tailwindcss: "brands/bx-tailwind-css.svg",
  postgresql: "brands/bx-postgresql.svg",
  supabase: "brands/bx-supabase.svg",
  cplusplus: "brands/bx-c-plus-plus.svg",
  gsap: "brands/bx-gsap.svg",

  // Basic (outline, animáveis com DrawSVG)
  code: "basic/bx-code-alt.svg",
  database: "basic/bx-database.svg",
  terminal: "basic/bx-terminal.svg",
  codePlain: "basic/bx-code.svg",
  book: "basic/bx-book.svg",
  brain: "basic/bx-brain.svg",
  motion: "basic/bx-motion.svg",
};

const conteudos = {};
for (const [nome, caminhoRelativo] of Object.entries(icones)) {
  const caminhoCompleto = path.join(svgDir, caminhoRelativo);
  let svg = "";
  try {
    svg = fs.readFileSync(caminhoCompleto, "utf8");
    // Remove a tag <svg> externa para injetar o conteúdo interno
    svg = svg.replace(/<svg[^>]*>/, "").replace(/<\/svg>/, "").trim();
    conteudos[nome] = svg;
    console.log(`OK: ${nome}`);
  } catch (e) {
    console.error(`ERRO: ${nome} - ${caminhoCompleto}`);
  }
}

const arquivo = `// Gerado automaticamente a partir de @boxicons/core
// Não editar manualmente; regenerate com o script de ícones Boxicons.

export const boxIconsSvg: Record<string, string> = ${JSON.stringify(conteudos, null, 2)};
`;

const outPath = path.join(process.cwd(), "components/portfolio/box-icons-data.ts");
fs.writeFileSync(outPath, arquivo);
console.log(`\nArquivo gerado: ${outPath}`);
