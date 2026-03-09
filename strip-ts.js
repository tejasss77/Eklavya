import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import babel from '@babel/core';

const srcDir = path.join(process.cwd(), 'src');

function getAllFiles(dir, exts, fileList = []) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            getAllFiles(fullPath, exts, fileList);
        } else if (exts.some(ext => file.endsWith(ext))) {
            fileList.push(fullPath);
        }
    }
    return fileList;
}

const files = getAllFiles(srcDir, ['.ts', '.tsx']);

for (const file of files) {
    const code = fs.readFileSync(file, 'utf8');

    // Use Babel to strip TypeScript
    const result = babel.transformSync(code, {
        filename: file,
        plugins: [
            ['@babel/plugin-transform-typescript', { isTSX: file.endsWith('.tsx') }]
        ],
        retainLines: true,
        compact: false,
        generatorOpts: {
            retainLines: true,
            compact: false,
        }
    });

    if (!result || !result.code) {
        console.error(`Failed to transform ${file}`);
        continue;
    }

    // Determine new extension
    const newExt = file.endsWith('.tsx') ? '.jsx' : '.js';
    const newFile = file.replace(/\.tsx?$/, newExt);

    // Write the JS file and remove the TS file
    fs.writeFileSync(newFile, result.code, 'utf8');
    fs.unlinkSync(file);
    console.log(`Converted ${file} -> ${newFile}`);
}

console.log('Conversion complete!');
