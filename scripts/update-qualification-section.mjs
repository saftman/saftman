#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';

const SOURCE_URL =
  'https://raw.githubusercontent.com/saftman/open-source-qualification/main/data/profile-section.md';
const START = '<!-- open-source-qualification:start -->';
const END = '<!-- open-source-qualification:end -->';
const README_PATH = new URL('../README.md', import.meta.url);

const res = await fetch(`${SOURCE_URL}?t=${Date.now()}`, {
  headers: { 'User-Agent': 'saftman-profile-qualification-updater/1.0' },
});
if (!res.ok) {
  throw new Error(`Could not fetch qualification section: HTTP ${res.status}`);
}
const section = (await res.text()).trim();
if (!section.includes(START) || !section.includes(END)) {
  throw new Error('Fetched qualification section is missing its markers; refusing to edit README.');
}

const current = await readFile(README_PATH, 'utf8');
const startIndex = current.indexOf(START);
const endIndex = current.indexOf(END);
if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
  throw new Error('Profile README markers are missing; refusing to guess an insertion point.');
}

const next = current.slice(0, startIndex) + section + current.slice(endIndex + END.length);
if (next === current) {
  console.log('Profile README is already current.');
} else {
  await writeFile(README_PATH, next, 'utf8');
  console.log('Updated profile README qualification section.');
}
