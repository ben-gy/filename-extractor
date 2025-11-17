import { describe, expect, test, afterEach } from '@jest/globals';
import * as fs from 'fs';
import * as path from 'path';
import { generateCSV } from '../src/csvGenerator';
import { FileInfo } from '../src/fileScanner';

const TEST_OUTPUT = path.join(__dirname, 'test-output.csv');

describe('csvGenerator', () => {
  afterEach(async () => {
    // Clean up test files
    if (fs.existsSync(TEST_OUTPUT)) {
      await fs.promises.unlink(TEST_OUTPUT);
    }
  });

  test('should create CSV file with correct headers', async () => {
    const fileInfo: FileInfo[] = [
      {
        file_name: 'test.txt',
        parent_folder: 'documents',
        file_extension: '.txt',
        full_path: '/home/user/documents/test.txt'
      }
    ];

    await generateCSV(fileInfo, TEST_OUTPUT);

    const csvContent = await fs.promises.readFile(TEST_OUTPUT, 'utf-8');
    const lines = csvContent.trim().split('\n');

    expect(lines[0]).toBe('file_name,parent_folder,file_extension,full_path');
  });

  test('should write file data correctly', async () => {
    const fileInfo: FileInfo[] = [
      {
        file_name: 'test.txt',
        parent_folder: 'documents',
        file_extension: '.txt',
        full_path: '/home/user/documents/test.txt'
      }
    ];

    await generateCSV(fileInfo, TEST_OUTPUT);

    const csvContent = await fs.promises.readFile(TEST_OUTPUT, 'utf-8');
    const lines = csvContent.trim().split('\n');

    expect(lines[1]).toBe('test.txt,documents,.txt,/home/user/documents/test.txt');
  });

  test('should handle multiple files', async () => {
    const fileInfo: FileInfo[] = [
      {
        file_name: 'file1.js',
        parent_folder: 'src',
        file_extension: '.js',
        full_path: '/project/src/file1.js'
      },
      {
        file_name: 'file2.ts',
        parent_folder: 'src',
        file_extension: '.ts',
        full_path: '/project/src/file2.ts'
      },
      {
        file_name: 'README.md',
        parent_folder: 'project',
        file_extension: '.md',
        full_path: '/project/README.md'
      }
    ];

    await generateCSV(fileInfo, TEST_OUTPUT);

    const csvContent = await fs.promises.readFile(TEST_OUTPUT, 'utf-8');
    const lines = csvContent.trim().split('\n');

    expect(lines).toHaveLength(4); // 1 header + 3 data rows
  });

  test('should handle empty file list', async () => {
    const fileInfo: FileInfo[] = [];

    await generateCSV(fileInfo, TEST_OUTPUT);

    const csvContent = await fs.promises.readFile(TEST_OUTPUT, 'utf-8');
    const lines = csvContent.trim().split('\n');

    expect(lines).toHaveLength(1); // Only header
    expect(lines[0]).toBe('file_name,parent_folder,file_extension,full_path');
  });

  test('should handle files with no extension', async () => {
    const fileInfo: FileInfo[] = [
      {
        file_name: 'Makefile',
        parent_folder: 'project',
        file_extension: '',
        full_path: '/project/Makefile'
      }
    ];

    await generateCSV(fileInfo, TEST_OUTPUT);

    const csvContent = await fs.promises.readFile(TEST_OUTPUT, 'utf-8');
    const lines = csvContent.trim().split('\n');

    expect(lines[1]).toBe('Makefile,project,,/project/Makefile');
  });

  test('should handle special characters in filenames', async () => {
    const fileInfo: FileInfo[] = [
      {
        file_name: 'file with spaces.txt',
        parent_folder: 'documents',
        file_extension: '.txt',
        full_path: '/home/user/documents/file with spaces.txt'
      },
      {
        file_name: 'file,with,commas.csv',
        parent_folder: 'data',
        file_extension: '.csv',
        full_path: '/home/user/data/file,with,commas.csv'
      }
    ];

    await generateCSV(fileInfo, TEST_OUTPUT);

    const csvContent = await fs.promises.readFile(TEST_OUTPUT, 'utf-8');
    expect(csvContent).toContain('file with spaces.txt');
    expect(csvContent).toContain('"file,with,commas.csv"'); // Should be quoted due to comma
  });

  test('should create file at specified path', async () => {
    const fileInfo: FileInfo[] = [
      {
        file_name: 'test.txt',
        parent_folder: 'docs',
        file_extension: '.txt',
        full_path: '/docs/test.txt'
      }
    ];

    expect(fs.existsSync(TEST_OUTPUT)).toBe(false);

    await generateCSV(fileInfo, TEST_OUTPUT);

    expect(fs.existsSync(TEST_OUTPUT)).toBe(true);
  });
});
