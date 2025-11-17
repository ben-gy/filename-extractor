# Filename Extractor

A lightweight CLI tool to recursively scan directories and generate CSV reports containing file metadata.

> **Note:** This project's code and documentation were generated with AI assistance using [Claude Code](https://claude.ai/code).

## Features

- 🔍 Recursively scans directories and subdirectories
- 📊 Generates CSV reports with file metadata
- ⚡ Fast and efficient async file system operations
- 🛡️ Graceful error handling for inaccessible directories
- 🎯 Simple, focused functionality
- 📝 TypeScript for type safety

## Installation

### From Source

```bash
git clone https://github.com/yourusername/filename-extractor.git
cd filename-extractor
npm install
npm run build
```

### Local Development

```bash
npm install
```

## Usage

### Command Line Interface

```bash
filename-extractor <directory> [options]
```

**Arguments:**
- `<directory>` - Directory to scan (required)

**Options:**
- `-o, --output <path>` - Output CSV file path (default: `file-list.csv` in the scanned directory)
- `-V, --version` - Output version number
- `-h, --help` - Display help information

### Examples

```bash
# Scan current directory (creates ./file-list.csv)
npm run dev -- .

# Scan Documents folder (creates ~/Documents/file-list.csv)
npm run dev -- ~/Documents

# Scan with custom output location
npm run dev -- ~/Documents -o ~/reports/documents.csv

# After building, run the compiled version
npm start -- /path/to/directory

# Specify custom output location
npm start -- /path/to/directory -o /custom/path/output.csv
```

## Output Format

The generated CSV file contains the following columns:

| Column | Description | Example |
|--------|-------------|---------|
| `file_name` | Name of the file including extension | `report.pdf` |
| `parent_folder` | Name of the immediate parent directory | `documents` |
| `file_extension` | File extension including the dot | `.pdf` |
| `full_path` | Absolute path to the file | `/Users/name/documents/report.pdf` |

## Development

### Setup

```bash
npm install          # Install dependencies
```

### Available Scripts

```bash
npm run dev -- <directory>    # Run in development mode with ts-node
npm run build                 # Compile TypeScript to JavaScript
npm start -- <directory>      # Run compiled version
npm test                      # Run test suite
```

### Running Tests

```bash
npm test              # Run all tests
npm test -- --watch   # Run tests in watch mode
npm test -- --coverage # Run tests with coverage report
```

### Project Structure

```
src/
├── index.ts          # CLI entry point
├── fileScanner.ts    # Directory scanning logic
└── csvGenerator.ts   # CSV generation
tests/
├── fileScanner.test.ts
├── csvGenerator.test.ts
└── integration.test.ts
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

Please make sure to update tests as appropriate.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Commander.js](https://github.com/tj/commander.js) for CLI parsing
- CSV generation powered by [csv-writer](https://github.com/ryu1kn/csv-writer)
- Code and documentation generated with AI assistance using [Claude Code](https://claude.ai/code)
