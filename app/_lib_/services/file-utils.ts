import fs from "fs";
import path from "path";

import { CONTENT_DIRECTORY } from "@/app/_config_";

/**
 * Options for recursive file traversal
 */
interface FileTraversalOptions {
  /** File extensions to include (e.g., ['.md', '.txt']) */
  extensions?: string[];
  /** Maximum recursion depth (-1 for unlimited) */
  maxDepth?: number;
  /** Whether to follow symbolic links */
  followSymlinks?: boolean;
}

/**
 * Recursively reads files from a directory with configurable options.
 *
 * @param dir - Path to the directory
 * @param options - Configuration options
 * @param currentDepth - Current recursion depth (used internally)
 * @returns Array of file paths
 */
export function getFilesRecursively(
  dir: string = CONTENT_DIRECTORY,
  options: FileTraversalOptions = {},
  currentDepth: number = 0,
): string[] {
  // Set default options
  const {
    extensions = [".md"],
    maxDepth = -1,
    followSymlinks = false,
  } = options;

  // Check if max depth has been reached
  if (maxDepth >= 0 && currentDepth > maxDepth) {
    return [];
  }

  try {
    // Check if directory exists before attempting to read
    if (!fs.existsSync(dir)) {
      console.error(`Directory does not exist: ${dir}`);
      return [];
    }

    // Check if we have read permission
    try {
      fs.accessSync(dir, fs.constants.R_OK);
    } catch (err) {
      console.error(`No read permission for directory: ${dir}`);
      return [];
    }

    const files = fs.readdirSync(dir);

    return files.reduce((acc: string[], file: string) => {
      const filePath = path.join(dir, file);

      let stats: fs.Stats;
      try {
        // Use lstatSync to get info about the symlink itself
        stats = fs.lstatSync(filePath);
      } catch (err) {
        console.warn(`Cannot access file stats for: ${filePath}`, err);
        return acc;
      }

      // Handle symbolic links
      if (stats.isSymbolicLink() && followSymlinks) {
        try {
          // Get the real path and stats of the target
          const realPath = fs.realpathSync(filePath);
          const targetStats = fs.statSync(realPath);

          if (targetStats.isDirectory()) {
            // Recursively traverse the symlinked directory
            const linkedFiles = getFilesRecursively(
              realPath,
              options,
              currentDepth + 1,
            );
            return acc.concat(linkedFiles);
          } else if (shouldIncludeFile(file, extensions)) {
            acc.push(filePath);
          }
        } catch (err) {
          console.warn(`Error following symlink: ${filePath}`, err);
        }
        return acc;
      }

      // Handle directories
      if (stats.isDirectory()) {
        const subDirFiles = getFilesRecursively(
          filePath,
          options,
          currentDepth + 1,
        );
        return acc.concat(subDirFiles);
      }

      // Handle regular files
      if (stats.isFile() && shouldIncludeFile(file, extensions)) {
        acc.push(filePath);
      }

      return acc;
    }, []);
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error);
    return [];
  }
}

/**
 * Determines if a file should be included based on its extension
 *
 * @param filename - Name of the file
 * @param extensions - List of extensions to include
 * @returns Boolean indicating whether to include the file
 */
function shouldIncludeFile(filename: string, extensions: string[]): boolean {
  if (!extensions || extensions.length === 0) {
    return true; // Include all files if no extensions specified
  }

  return extensions.some((ext) => filename.endsWith(ext));
}

/**
 * Asynchronous version of getFilesRecursively
 *
 * @param dir - Path to the directory
 * @param options - Configuration options
 * @param currentDepth - Current recursion depth (used internally)
 * @returns Promise resolving to array of file paths
 */
export async function getFilesRecursivelyAsync(
  dir: string = CONTENT_DIRECTORY,
  options: FileTraversalOptions = {},
  currentDepth: number = 0,
): Promise<string[]> {
  // Set default options
  const {
    extensions = [".md"],
    maxDepth = -1,
    followSymlinks = false,
  } = options;

  // Check if max depth has been reached
  if (maxDepth >= 0 && currentDepth > maxDepth) {
    return [];
  }

  try {
    // Check if directory exists
    try {
      await fs.promises.access(dir, fs.constants.R_OK);
    } catch (err) {
      console.error(`Directory does not exist or no read permission: ${dir}`);
      return [];
    }

    const files = await fs.promises.readdir(dir);
    const results: string[][] = await Promise.all(
      files.map(async (file: string) => {
        const filePath = path.join(dir, file);

        let stats: fs.Stats;
        try {
          stats = await fs.promises.lstat(filePath);
        } catch (err) {
          console.warn(`Cannot access file stats for: ${filePath}`, err);
          return [];
        }

        // Handle symbolic links
        if (stats.isSymbolicLink() && followSymlinks) {
          try {
            const realPath = await fs.promises.realpath(filePath);
            const targetStats = await fs.promises.stat(realPath);

            if (targetStats.isDirectory()) {
              return await getFilesRecursivelyAsync(
                realPath,
                options,
                currentDepth + 1,
              );
            } else if (shouldIncludeFile(file, extensions)) {
              return [filePath];
            }
          } catch (err) {
            console.warn(`Error following symlink: ${filePath}`, err);
          }
          return [];
        }

        // Handle directories
        if (stats.isDirectory()) {
          return await getFilesRecursivelyAsync(
            filePath,
            options,
            currentDepth + 1,
          );
        }

        // Handle regular files
        if (stats.isFile() && shouldIncludeFile(file, extensions)) {
          return [filePath];
        }

        return [];
      }),
    );

    return results.flat();
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error);
    return [];
  }
}
