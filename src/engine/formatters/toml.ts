import type { Formatter } from '../types';

const tomlFormatter: Formatter = {
  id: 'toml',
  name: 'TOML',
  format: async (input: string): Promise<string> => {
    try {
      const toml = await import('@iarna/toml');
      const obj = toml.parse(input);
      return toml.stringify(obj);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(`TOML 格式错误：${message}`, { cause: err });
    }
  },
};

export default tomlFormatter;
