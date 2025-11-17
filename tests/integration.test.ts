import { describe, expect, test, beforeAll, afterAll } from '@jest/globals';
import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

const TEST_DIR = path.join(__dirname, 'integration-fixtures');
const OUTPUT_CSV = path.join(__dirname, 'integration-output.csv');

describe('CLI Integration Tests', () => {
  beforeAll(async () => {
    // Build the project
    execSync('npm run build', { cwd: path.join(__dirname, '..') });

    // Create test directory structure
    await fs.promises.mkdir(TEST_DIR, { recursive: true });
    await fs.promises.mkdir(path.join(TEST_DIR, 'subdir'), { recursive: true });

    // Create test files
    await fs.promises.writeFile(path.join(TEST_DIR, 'file1.txt'), 'content');
    await fs.promises.writeFile(path.join(TEST_DIR, 'file2.js'), 'code');
    await fs.promises.writeFile(path.join(TEST_DIR, 'subdir', 'nested.md'), 'docs');
  });

  afterAll(async () => {
    // Clean up
    await fs.promises.rm(TEST_DIR, { recursive: true, force: true });
    if (fs.existsSync(OUTPUT_CSV)) {
      await fs.promises.unlink(OUTPUT_CSV);
    }
  });

  test('should execute CLI and create CSV file', () => {
    const cliPath = path.join(__dirname, '..', 'dist', 'index.js');

    execSync(`node "${cliPath}" "${TEST_DIR}" -o "${OUTPUT_CSV}"`, {
      cwd: path.join(__dirname, '..')
    });

    expect(fs.existsSync(OUTPUT_CSV)).toBe(true);
  });

  test('should generate CSV with correct data', () => {
    const cliPath = path.join(__dirname, '..', 'dist', 'index.js');

    execSync(`node "${cliPath}" "${TEST_DIR}" -o "${OUTPUT_CSV}"`, {
      cwd: path.join(__dirname, '..')
    });

    const csvContent = fs.readFileSync(OUTPUT_CSV, 'utf-8');
    const lines = csvContent.trim().split('\n');

    // Should have header + 3 files
    expect(lines.length).toBeGreaterThanOrEqual(4);

    // Check header
    expect(lines[0]).toBe('file_name,parent_folder,file_extension,full_path');

    // Check that our test files are in the output
    expect(csvContent).toContain('file1.txt');
    expect(csvContent).toContain('file2.js');
    expect(csvContent).toContain('nested.md');
  });

  test('should handle non-existent directory', () => {
    const cliPath = path.join(__dirname, '..', 'dist', 'index.js');
    const nonExistentDir = '/path/that/does/not/exist';

    expect(() => {
      execSync(`node "${cliPath}" "${nonExistentDir}" -o "${OUTPUT_CSV}"`, {
        cwd: path.join(__dirname, '..'),
        stdio: 'pipe'
      });
    }).toThrow();
  });

  test('should create output in scanned directory by default', () => {
    const cliPath = path.join(__dirname, '..', 'dist', 'index.js');
    const defaultOutput = path.join(TEST_DIR, 'file-list.csv');

    // Run CLI without -o option - should create file in the scanned directory
    execSync(`node "${cliPath}" "${TEST_DIR}"`, {
      cwd: path.join(__dirname, '..')
    });

    expect(fs.existsSync(defaultOutput)).toBe(true);

    // Clean up
    fs.unlinkSync(defaultOutput);
  });

  test('should allow custom output path to override default', () => {
    const cliPath = path.join(__dirname, '..', 'dist', 'index.js');
    const customOutput = path.join(__dirname, 'custom-output.csv');

    // Run CLI with -o option to specify custom location
    execSync(`node "${cliPath}" "${TEST_DIR}" -o "${customOutput}"`, {
      cwd: path.join(__dirname, '..')
    });

    expect(fs.existsSync(customOutput)).toBe(true);

    // Clean up
    fs.unlinkSync(customOutput);
  });
});
