import type { Formatter } from '../types';

const sqlFormatter: Formatter = {
  id: 'sql',
  name: 'SQL',
  format: async (input: string): Promise<string> => {
    try {
      const { format } = await import('sql-formatter');
      return format(input, {
        language: 'sql',
        indentStyle: 'standard',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(`SQL 格式错误：${message}`, { cause: err });
    }
  },
};

export default sqlFormatter;
