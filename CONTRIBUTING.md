# Contributing to Filename Extractor

Thank you for considering contributing to Filename Extractor! This document provides guidelines for contributing to the project.

## Code of Conduct

Please be respectful and constructive in all interactions. We aim to maintain a welcoming and inclusive environment.

## How to Contribute

### Reporting Bugs

If you find a bug, please open an issue with:
- A clear, descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Your environment (OS, Node.js version)
- Any relevant logs or screenshots

### Suggesting Features

Feature suggestions are welcome! Please open an issue with:
- A clear description of the feature
- Use cases and benefits
- Potential implementation approach (optional)

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Install dependencies**: `npm install`
3. **Make your changes**
4. **Add tests** for any new functionality
5. **Ensure all tests pass**: `npm test`
6. **Build the project**: `npm run build`
7. **Update documentation** if needed
8. **Commit your changes** with a clear, descriptive message
9. **Push to your fork** and submit a pull request

### Pull Request Guidelines

- Keep changes focused and atomic
- Write clear commit messages
- Include tests for new features or bug fixes
- Ensure all existing tests still pass
- Update README.md if you're adding new features
- Follow the existing code style

## Development Setup

```bash
# Clone your fork
git clone https://github.com/yourusername/filename-extractor.git
cd filename-extractor

# Install dependencies
npm install

# Run in development mode
npm run dev -- <directory>

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Build the project
npm run build
```

## Testing

All new features and bug fixes should include tests. We use Jest for testing.

### Test Structure

```
tests/
├── fileScanner.test.ts      # Unit tests for file scanning
├── csvGenerator.test.ts     # Unit tests for CSV generation
└── integration.test.ts      # Integration tests for CLI
```

### Writing Tests

- Write descriptive test names
- Test both success and failure cases
- Use appropriate assertions
- Clean up test fixtures in `afterEach` or `afterAll`

### Running Tests

```bash
npm test                    # Run all tests
npm run test:watch         # Run tests in watch mode
npm run test:coverage      # Generate coverage report
```

## Code Style

- Use TypeScript for all source code
- Follow existing formatting conventions
- Use async/await for asynchronous operations
- Add JSDoc comments for public functions
- Keep functions focused and single-purpose

## Project Structure

```
filename-extractor/
├── src/
│   ├── index.ts           # CLI entry point
│   ├── fileScanner.ts     # Directory scanning logic
│   └── csvGenerator.ts    # CSV generation
├── tests/
│   └── *.test.ts         # Test files
├── dist/                  # Compiled JavaScript (git-ignored)
└── coverage/             # Test coverage reports (git-ignored)
```

## Commit Messages

Write clear, descriptive commit messages:

- Use present tense ("Add feature" not "Added feature")
- Use imperative mood ("Move file to..." not "Moves file to...")
- Keep the first line under 72 characters
- Reference issues and pull requests when relevant

Examples:
```
Add support for filtering hidden files
Fix path resolution on Windows
Update README with new examples
```

## Release Process

Maintainers handle releases:

1. Update version in `package.json`
2. Update CHANGELOG.md
3. Create a git tag
4. Publish to npm (if applicable)

## Questions?

If you have questions about contributing, feel free to open an issue asking for clarification.

## License

By contributing to Filename Extractor, you agree that your contributions will be licensed under the MIT License.
