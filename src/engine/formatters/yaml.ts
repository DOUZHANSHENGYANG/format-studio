import type { Formatter } from '../types';

const yamlFormatter: Formatter = {
  id: 'yaml',
  name: 'YAML',
  format: async (input: string): Promise<string> => {
    try {
      const yaml = await import('js-yaml');
      const obj = yaml.load(input);
      return yaml.dump(obj, { indent: 2, lineWidth: -1, noRefs: true });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(`YAML 格式错误：${message}`, { cause: err });
    }
  },
};

export default yamlFormatter;

