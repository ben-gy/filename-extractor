# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Filename Extractor is a Node.js CLI tool that recursively scans directories and generates CSV reports containing file metadata. The tool extracts four key pieces of information for each file: filename, parent folder name, file extension, and full path.

## Development Commands

### Setup
```bash
npm install          # Install dependencies
```

### Development
```bash
npm run dev -- <directory> [options]    # Run in development mode with ts-node
npm run dev -- . -o output.csv          # Example: scan current directory
```

### Build & Run
```bash
npm run build        # Compile TypeScript to JavaScript (output: dist/)
npm start -- <directory> [options]      # Run the compiled version
```

### Testing
```bash
npm test                      # Run all tests (Jest)
npm run test:watch           # Run tests in watch mode
npm run test:coverage        # Run tests with coverage report

# Manual CLI testing
npm start -- . -o test.csv
npm start -- ~/Documents -o docs.csv
```

## Code Architecture

### Project Structure
```
src/
├── index.ts          # CLI entry point with Commander.js configuration
├── fileScanner.ts    # Directory traversal and file metadata extraction
└── csvGenerator.ts   # CSV file generation using csv-writer

tests/
├── fileScanner.test.ts     # Unit tests for file scanning (7 tests)
├── csvGenerator.test.ts    # Unit tests for CSV generation (8 tests)
└── integration.test.ts     # End-to-end CLI tests (5 tests)
```

### Core Components

**index.ts (CLI Interface)**
- Uses Commander.js for argument parsing and command-line interface
- Validates directory existence and permissions before scanning
- Accepts required `<directory>` argument and optional `-o/--output` flag
- **Default output location**: CSV file is created in the scanned directory (not current working directory)
- Users can override the default location with `-o` flag
- Entry point has shebang (`#!/usr/bin/env node`) for CLI execution

**fileScanner.ts (File Traversal)**
- Exports `FileInfo` interface defining the data structure for file metadata
- `scanDirectory()` function uses recursive async traversal pattern
- Uses Node.js `fs.promises` for async file system operations
- Handles errors gracefully during directory scanning (logs but continues)
- Returns array of `FileInfo` objects containing:
  - `file_name`: Base filename with extension
  - `parent_folder`: Name of immediate parent directory (`path.basename(path.dirname())`)
  - `file_extension`: Extension including dot (`path.extname()`)
  - `full_path`: Absolute path to file

**csvGenerator.ts (CSV Output)**
- Uses `csv-writer` library's `createObjectCsvWriter` for CSV generation
- Column headers match exactly: `file_name | parent_folder | file_extension | full_path`
- Provides user feedback showing output path and total files processed

### Key Technical Decisions

- **TypeScript** for type safety and better developer experience
- **Commander.js** for robust CLI argument parsing
- **csv-writer** library for reliable CSV generation with proper escaping
- **Async/await** pattern throughout for clean asynchronous code
- **Recursive scanning** handles arbitrary directory depth
- **Error handling** allows partial success (continues on individual directory access errors)

## Important Implementation Notes

- The CLI is executable via the shebang in `dist/index.ts` after building
- `parent_folder` extracts only the immediate parent's name, not the full path
- File extensions include the dot (e.g., `.ts` not `ts`)
- Symbolic links are not followed (uses `isFile()` and `isDirectory()` checks)
- Hidden files and folders are included in the scan
- **CSV files are generated in the scanned directory by default** (e.g., scanning `/path/to/dir` creates `/path/to/dir/file-list.csv`)
- Users can specify a custom output location with the `-o` flag

## Testing Strategy

The project has comprehensive test coverage with 19 tests across 3 test suites:

- **Unit tests** for `fileScanner.ts`: Test directory scanning, file info extraction, edge cases
- **Unit tests** for `csvGenerator.ts`: Test CSV generation, special characters, empty data
- **Integration tests**: Test CLI end-to-end with real file system operations, including default output location behavior

All tests use Jest with ts-jest preset. Test fixtures are created/destroyed in beforeAll/afterAll hooks.

## Configuration Files

- `tsconfig.json`: TypeScript compiler targets ES2020, outputs to `dist/`, strict mode enabled
- `package.json`: Defines `bin` entry point for CLI usage after npm install/link
- `jest.config.js`: Jest configuration using ts-jest preset, tests in `tests/` directory

## Open Source Setup

This project is open source under the MIT license with:
- Comprehensive README with AI attribution
- Contributing guidelines (CONTRIBUTING.md)
- MIT License (LICENSE)
- Full test suite with Jest
- npm scripts for development, testing, and building
