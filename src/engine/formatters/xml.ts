import type { Formatter } from '../types';

const xmlFormatter: Formatter = {
  id: 'xml',
  name: 'XML',
  format: async (input: string): Promise<string> => {
    try {
      const prettier = await import('prettier');
      const xmlPlugin = await import('@prettier/plugin-xml');
      const plugin = xmlPlugin.default ?? xmlPlugin;
      return await prettier.format(input, {
        parser: 'xml',
        plugins: [plugin],
        printWidth: 120,
        tabWidth: 2,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(`XML 格式错误：${message}`, { cause: err });
    }
  },
};

export default xmlFormatter;
