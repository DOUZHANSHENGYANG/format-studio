import type { Formatter } from '../types';

const jsonFormatter: Formatter = {
  id: 'json',
  name: 'JSON',
  format: async (input: string): Promise<string> => {
    try {
      const parsed = JSON.parse(input);
      return JSON.stringify(parsed, null, 2);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(`JSON 格式错误：${message}`, { cause: err });
    }
  },
};

export default jsonFormatter;
