#!/usr/bin/env node

import { Command } from 'commander';
import * as path from 'path';
import * as fs from 'fs';
import { scanDirectory } from './fileScanner';
import { generateCSV } from './csvGenerator';

const program = new Command();

program
  .name('filename-extractor')
  .description('CLI tool to extract file information from directories and generate CSV reports')
  .version('1.0.0')
  .argument('<directory>', 'Directory to scan')
  .option('-o, --output <path>', 'Output CSV file path (default: file-list.csv in the scanned directory)')
  .action(async (directory: string, options: { output?: string }) => {
    try {
      // Resolve the directory path
      const targetDir = path.resolve(directory);

      // Check if directory exists
      if (!fs.existsSync(targetDir)) {
        console.error(`Error: Directory does not exist: ${targetDir}`);
        process.exit(1);
      }

      // Check if it's actually a directory
      const stats = fs.statSync(targetDir);
      if (!stats.isDirectory()) {
        console.error(`Error: Path is not a directory: ${targetDir}`);
        process.exit(1);
      }

      console.log(`Scanning directory: ${targetDir}`);
      console.log('Please wait...\n');

      // Scan the directory
      const fileInfoList = await scanDirectory(targetDir);

      if (fileInfoList.length === 0) {
        console.log('No files found in the specified directory.');
        return;
      }

      // Generate CSV - default to target directory if no output specified
      const outputPath = options.output
        ? path.resolve(options.output)
        : path.join(targetDir, 'file-list.csv');
      await generateCSV(fileInfoList, outputPath);

    } catch (error) {
      if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
      } else {
        console.error('An unexpected error occurred');
      }
      process.exit(1);
    }
  });

program.parse();
