import type { Formatter } from '../types';

function createPrettierFormatter(
  id: string,
  name: string,
  parser: string
): Formatter {
  return {
    id,
    name,
    format: async (input: string): Promise<string> => {
      try {
        const prettier = await import('prettier');
        return await prettier.format(input, {
          parser,
          printWidth: 120,
          tabWidth: 2,
          semi: true,
          singleQuote: true,
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        throw new Error(`${name} 格式错误：${message}`, { cause: err });
      }
    },
  };
}

export const htmlFormatter = createPrettierFormatter('html', 'HTML', 'html');
export const cssFormatter = createPrettierFormatter('css', 'CSS', 'css');
export const javascriptFormatter = createPrettierFormatter(
  'javascript',
  'JavaScript',
  'babel'
);
export const typescriptFormatter = createPrettierFormatter(
  'typescript',
  'TypeScript',
  'typescript'
);
export const markdownFormatter = createPrettierFormatter(
  'markdown',
  'Markdown',
  'markdown'
);

export default {
  html: htmlFormatter,
  css: cssFormatter,
  javascript: javascriptFormatter,
  typescript: typescriptFormatter,
  markdown: markdownFormatter,
};
