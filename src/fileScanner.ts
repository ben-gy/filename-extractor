import * as fs from 'fs';
import * as path from 'path';

export interface FileInfo {
  file_name: string;
  parent_folder: string;
  file_extension: string;
  full_path: string;
}

/**
 * Recursively scans a directory and returns information about all files
 * @param dirPath The directory path to scan
 * @returns Array of FileInfo objects containing file metadata
 */
export async function scanDirectory(dirPath: string): Promise<FileInfo[]> {
  const fileInfoList: FileInfo[] = [];

  async function scan(currentPath: string): Promise<void> {
    try {
      const entries = await fs.promises.readdir(currentPath, { withFileTypes: true });

      for (const entry of entries) {
        const fullPath = path.join(currentPath, entry.name);

        if (entry.isDirectory()) {
          // Recursively scan subdirectories
          await scan(fullPath);
        } else if (entry.isFile()) {
          // Extract file information
          const fileName = entry.name;
          const parentFolder = path.basename(path.dirname(fullPath));
          const fileExtension = path.extname(fileName);

          fileInfoList.push({
            file_name: fileName,
            parent_folder: parentFolder,
            file_extension: fileExtension,
            full_path: fullPath
          });
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Error scanning directory ${currentPath}: ${error.message}`);
      }
    }
  }

  await scan(dirPath);
  return fileInfoList;
}
