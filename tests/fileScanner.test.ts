import { describe, expect, test, beforeAll, afterAll } from '@jest/globals';
import * as fs from 'fs';
import * as path from 'path';
import { scanDirectory, FileInfo } from '../src/fileScanner';

const TEST_DIR = path.join(__dirname, 'test-fixtures');

describe('fileScanner', () => {
  beforeAll(async () => {
    // Create test directory structure
    await fs.promises.mkdir(TEST_DIR, { recursive: true });
    await fs.promises.mkdir(path.join(TEST_DIR, 'subdir1'), { recursive: true });
    await fs.promises.mkdir(path.join(TEST_DIR, 'subdir2'), { recursive: true });

    // Create test files
    await fs.promises.writeFile(path.join(TEST_DIR, 'file1.txt'), 'test content');
    await fs.promises.writeFile(path.join(TEST_DIR, 'file2.js'), 'console.log("test")');
    await fs.promises.writeFile(path.join(TEST_DIR, 'noextension'), 'test');
    await fs.promises.writeFile(path.join(TEST_DIR, 'subdir1', 'nested1.md'), '# Test');
    await fs.promises.writeFile(path.join(TEST_DIR, 'subdir2', 'nested2.json'), '{}');
  });

  afterAll(async () => {
    // Clean up test directory
    await fs.promises.rm(TEST_DIR, { recursive: true, force: true });
  });

  test('should scan all files in directory and subdirectories', async () => {
    const results = await scanDirectory(TEST_DIR);

    expect(results).toHaveLength(5);
    expect(results.every((file) => file.full_path && file.file_name)).toBe(true);
  });

  test('should correctly extract file names', async () => {
    const results = await scanDirectory(TEST_DIR);
    const fileNames = results.map((f) => f.file_name).sort();

    expect(fileNames).toEqual([
      'file1.txt',
      'file2.js',
      'nested1.md',
      'nested2.json',
      'noextension'
    ].sort());
  });

  test('should correctly extract file extensions', async () => {
    const results = await scanDirectory(TEST_DIR);

    const txtFile = results.find((f) => f.file_name === 'file1.txt');
    expect(txtFile?.file_extension).toBe('.txt');

    const jsFile = results.find((f) => f.file_name === 'file2.js');
    expect(jsFile?.file_extension).toBe('.js');

    const noExtFile = results.find((f) => f.file_name === 'noextension');
    expect(noExtFile?.file_extension).toBe('');
  });

  test('should correctly extract parent folder names', async () => {
    const results = await scanDirectory(TEST_DIR);

    const file1 = results.find((f) => f.file_name === 'file1.txt');
    expect(file1?.parent_folder).toBe('test-fixtures');

    const nested1 = results.find((f) => f.file_name === 'nested1.md');
    expect(nested1?.parent_folder).toBe('subdir1');

    const nested2 = results.find((f) => f.file_name === 'nested2.json');
    expect(nested2?.parent_folder).toBe('subdir2');
  });

  test('should return full absolute paths', async () => {
    const results = await scanDirectory(TEST_DIR);

    results.forEach((file) => {
      expect(path.isAbsolute(file.full_path)).toBe(true);
      expect(fs.existsSync(file.full_path)).toBe(true);
    });
  });

  test('should return empty array for empty directory', async () => {
    const emptyDir = path.join(TEST_DIR, 'empty');
    await fs.promises.mkdir(emptyDir, { recursive: true });

    const results = await scanDirectory(emptyDir);

    expect(results).toHaveLength(0);

    await fs.promises.rmdir(emptyDir);
  });

  test('should handle directory with only subdirectories and no files', async () => {
    const dirOnlyDir = path.join(TEST_DIR, 'dir-only');
    await fs.promises.mkdir(path.join(dirOnlyDir, 'sub1'), { recursive: true });
    await fs.promises.mkdir(path.join(dirOnlyDir, 'sub2'), { recursive: true });

    const results = await scanDirectory(dirOnlyDir);

    expect(results).toHaveLength(0);

    await fs.promises.rm(dirOnlyDir, { recursive: true });
  });
});
