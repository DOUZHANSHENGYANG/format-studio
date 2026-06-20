import { registry } from './registry';
import jsonFormatter from './formatters/json';
import xmlFormatter from './formatters/xml';
import sqlFormatter from './formatters/sql';
import yamlFormatter from './formatters/yaml';
import tomlFormatter from './formatters/toml';
import {
  htmlFormatter,
  cssFormatter,
  javascriptFormatter,
  typescriptFormatter,
  markdownFormatter,
} from './formatters/prettier';
import csvFormatter from './formatters/csv';
import plainFormatter from './formatters/plain';

registry.register('json', async () => jsonFormatter);
registry.register('xml', async () => xmlFormatter);
registry.register('sql', async () => sqlFormatter);
registry.register('yaml', async () => yamlFormatter);
registry.register('toml', async () => tomlFormatter);
registry.register('html', async () => htmlFormatter);
registry.register('css', async () => cssFormatter);
registry.register('javascript', async () => javascriptFormatter);
registry.register('typescript', async () => typescriptFormatter);
registry.register('markdown', async () => markdownFormatter);
registry.register('csv', async () => csvFormatter);
registry.register('plain', async () => plainFormatter);

export { registry };
