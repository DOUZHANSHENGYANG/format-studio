import type { Formatter } from '../types';

const plainFormatter: Formatter = {
  id: 'plain',
  name: 'Plain Text',
  format: async (input: string): Promise<string> => {
    try {
      // Normalize newlines to \n
      let normalized = input.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
      // Trim leading/trailing whitespace
      normalized = normalized.trim();
      // Remove 3+ consecutive blank lines
      normalized = normalized.replace(/\n{3,}/g, '\n\n');
      return normalized;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(`Plain Text 格式错误：${message}`, { cause: err });
    }
  },
};

export default plainFormatter;
