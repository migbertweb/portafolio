#!/usr/bin/env node
// Theme tokens test - scans src/**/*.tsx for forbidden hardcoded white colors
// PASS: no from-white anywhere, no text-white without allowlist marker

import { readFileSync, readdirSync, statSync } from 'fs';
import { join, extname } from 'path';

const SRC_DIR = join(process.cwd(), 'src');

// Allowlist: (file, substring) pairs where text-white is intentional
const ALLOWLIST = new Set([
  'App.tsx:from-neon-blue to-neon-purple text-white font-bold tracking-wide hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-shadow flex items-center gap-2",', // Baixar CV button
  'App.tsx:from-neon-blue to-neon-purple text-white font-bold tracking-wide hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-shadow flex items-center gap-2",', // Agendar Conversa button
  'YoutubeCarousel.tsx:<Play size={40} className="text-white ml-2" fill="white" /', // Play icon over video overlay
  'YoutubeCarousel.tsx:className="text-xl md:text-2xl font-bold text-white mb-2 line-clamp-2 /* text-white intencional: overlay oscuro de vídeo */">', // Video title over overlay
]);

// Also check for the comment marker on the same line
const INTENTIONAL_MARKER = '/* text-white intencional:';
const GRAY_INTENTIONAL_MARKER = '/* gray intencional:';

function walkDir(dir, fileList = []) {
  const files = readdirSync(dir);
  for (const file of files) {
    const fullPath = join(dir, file);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath, fileList);
    } else if (extname(file) === '.tsx') {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const tsxFiles = walkDir(SRC_DIR);

let hasErrors = false;
let intentionalCount = 0;
let grayCount = 0;

for (const file of tsxFiles) {
  const relativePath = file.replace(process.cwd() + '/', '');
  const content = readFileSync(file, 'utf-8');
  const lines = content.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNum = i + 1;

    // Check for from-white (always forbidden)
    if (line.includes('from-white')) {
      console.error(`❌ FAIL: ${relativePath}:${lineNum}: found 'from-white' (use 'from-fg' instead)`);
      console.error(`   ${line.trim()}`);
      hasErrors = true;
    }

    // Check for text-white without intentional marker
    if (line.includes('text-white')) {
      const hasMarker = line.includes(INTENTIONAL_MARKER);
      const allowlistKey = `${relativePath}:${line.trim()}`;

      if (!hasMarker && !ALLOWLIST.has(allowlistKey)) {
        console.error(`❌ FAIL: ${relativePath}:${lineNum}: found 'text-white' without intentional marker`);
        console.error(`   ${line.trim()}`);
        console.error(`   Add '/* text-white intencional: <motivo> */' on the same line if this is intentional`);
        hasErrors = true;
      } else {
        intentionalCount++;
      }
    }

    // Check for to-white (also forbidden, should use to-fg-muted)
    if (line.includes('to-white') && !line.includes('to-fg-muted')) {
      console.error(`❌ FAIL: ${relativePath}:${lineNum}: found 'to-white' (use 'to-fg-muted' instead)`);
      console.error(`   ${line.trim()}`);
      hasErrors = true;
    }

    // Check for fixed text-gray-* without intentional marker (must use text-fg-muted / theme tokens)
    if (line.includes('text-gray-')) {
      if (!line.includes(GRAY_INTENTIONAL_MARKER)) {
        console.error(`❌ FAIL: ${relativePath}:${lineNum}: found 'text-gray-*' without intentional marker`);
        console.error(`   ${line.trim()}`);
        console.error(`   Use 'text-fg-muted' (theme-aware), or add '/* gray intencional: <motivo> */' on the same line`);
        hasErrors = true;
      } else {
        grayCount++;
      }
    }
  }
}

if (hasErrors) {
  console.error('\n❌ Theme tokens test FAILED');
  process.exit(1);
} else {
  console.log(`✅ Theme tokens test PASSED`);
  console.log(`   Intentional text-white usages (allowlisted/marked): ${intentionalCount}`);
  console.log(`   Intentional text-gray usages (marked): ${grayCount}`);
  process.exit(0);
}
