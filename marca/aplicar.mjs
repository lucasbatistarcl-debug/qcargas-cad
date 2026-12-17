// Troca o nome, as pastas, o registro do Windows e os links do Open CAD Studio pelos do QCargas CAD.
// Rodar na raiz depois de trazer uma versão nova do projeto original: node marca/aplicar.mjs
// Linhas com "projeto original" ficam como estão (créditos exigidos pela GPL-3.0).
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const REPO = 'lucasbatistarcl-debug/qcargas-cad';
const ORIGINAL = 'HakanSeven12/OpenCADStudio';
const arquivos = execFileSync('git', ['ls-files', 'src', 'crates', 'locales', 'packaging/windows', 'packaging/Info.plist', 'packaging/OpenCADStudio.desktop', 'packaging/build_macos_signed.sh', 'plugins/opencad-lisp-and-ide/src', 'build.rs'], { encoding: 'utf8' })
  .split('\n').filter((f) => /\.(rs|ftl|wxs|wxl|plist|desktop|sh)$/.test(f) && existsSync(f));

// [arquivos, de, para]
const TROCAS = [
  [/./, /Open CAD Studio/g, 'QCargas CAD'],
  // pasta de configurações (%APPDATA%), separada da do programa original
  [/ocs_base\/src\/config\.rs$|plugin\/external\.rs$|lisp-and-ide\/src\/(paths|i18n)\.rs$|ide\/server\.rs$/, /"OpenCADStudio"/g, '"QCargasCAD"'],
  [/\.rs$/, /concat!\("OpenCADStudio\/"/g, 'concat!("QCargasCAD/"'],
  [/file\/(autosave|save_failure_session_tests)\.rs$/, /OpenCADStudio_/g, 'QCargasCAD_'],
  [/update_check\.rs$/, /OpenCADStudio-update/g, 'QCargasCAD-update'],
  [/print_to_printer\.rs$/, /OpenCADStudio Plot/g, 'QCargas CAD'],
  // registro do Windows: convive com o programa original instalado
  [/file_association\.rs$|\.wxs$/, /OpenCADStudio\.(exe|DWG|DXF|BAK)/g, 'QCargasCAD.$1'],
  [/file_association\.rs$|thumbnailer-win\/src\/lib\.rs$/, /OpenCADStudio DWG Thumbnail/g, 'QCargas CAD DWG Thumbnail'],
  [/file_association\.rs$|thumbnailer-win\/src\/lib\.rs$/, /8F2A9C41-3B6E-4E2D-9C7A-1E0B5D6F42AA/g, 'C1D7E5A3-52B8-4F0E-A6C4-7B93D20E8F15'],
  [/thumbnailer-win\/src\/lib\.rs$/, /8F2A9C41_3B6E_4E2D_9C7A_1E0B5D6F42AA/g, 'C1D7E5A3_52B8_4F0E_A6C4_7B93D20E8F15'],
  // Mac: identificador próprio (convive com o programa original), nome do programa e do arquivo para baixar
  [/file_association\.rs$|\.plist$|\.desktop$/, /io\.github\.HakanSeven12\.OpenCadStudio/g, 'io.github.lucasbatistarcl-debug.QCargasCAD'],
  [/Info\.plist$/, /<string>OpenCADStudio</g, '<string>QCargasCAD<'],
  [/ocs_launcher\.rs$|build_macos_signed\.sh$/, /OpenCADStudio-App/g, 'QCargasCAD-App'],
  [/build_macos_signed\.sh$/, /OpenCADStudio\.app/g, 'QCargas CAD.app'],
  [/build_macos_signed\.sh$/, /OpenCADStudio-v/g, 'QCargasCAD-v'],
  [/build_macos_signed\.sh$/, /Contents\/MacOS\/OpenCADStudio"/g, 'Contents/MacOS/QCargasCAD"'],
  // atualizações, erros e novidades vêm do repositório do QCargas CAD (ajuda, fontes e plugins continuam no original)
  [/update_check\.rs$|\.wxs$/, new RegExp(ORIGINAL, 'g'), REPO],
  [/update_check\.rs$/, /https:\/\/www\.opencadstudio\.com\/download\//g, `https://github.com/${REPO}/releases/latest`],
  [/\.rs$/, new RegExp(`${ORIGINAL}/(issues|releases)`, 'g'), `${REPO}/$1`],
];

let n = 0;
for (const f of arquivos) {
  const antes = readFileSync(f, 'utf8');
  const depois = antes.split('\n').map((l) => /projeto original/i.test(l) ? l
    : TROCAS.reduce((s, [onde, de, para]) => onde.test(f) ? s.replace(de, para) : s, l)).join('\n');
  if (depois !== antes) { writeFileSync(f, depois); n++; }
}
console.log(`${n} arquivos alterados`);
