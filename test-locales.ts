import { translations } from './src/locales/index.ts';
import fs from 'fs';
import path from 'path';

function checkKeys(obj, prefix = '') {
  let keys = [];
  for (let k in obj) {
    if (typeof obj[k] === 'object') {
      keys = keys.concat(checkKeys(obj[k], prefix + k + '.'));
    } else {
      keys.push(prefix + k);
    }
  }
  return keys;
}

const enKeys = checkKeys(translations.en);
const viKeys = checkKeys(translations.vi);

console.log("Missing in VI:", enKeys.filter(k => !viKeys.includes(k)));
console.log("Missing in EN:", viKeys.filter(k => !enKeys.includes(k)));

