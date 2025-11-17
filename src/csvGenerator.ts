import { createObjectCsvWriter } from 'csv-writer';
import * as path from 'path';
import { FileInfo } from './fileScanner';

/**
 * Generates a CSV file from file information
 * @param fileInfoList Array of FileInfo objects
 * @param outputPath Path where the CSV file should be saved
 */
export async function generateCSV(
  fileInfoList: FileInfo[],
  outputPath: string
): Promise<void> {
  const csvWriter = createObjectCsvWriter({
    path: outputPath,
    header: [
      { id: 'file_name', title: 'file_name' },
      { id: 'parent_folder', title: 'parent_folder' },
      { id: 'file_extension', title: 'file_extension' },
      { id: 'full_path', title: 'full_path' }
    ]
  });

  await csvWriter.writeRecords(fileInfoList);
  console.log(`✓ CSV file created successfully: ${outputPath}`);
  console.log(`✓ Total files processed: ${fileInfoList.length}`);
}
