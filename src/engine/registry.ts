import type { Formatter } from './types';

class FormatRegistry {
  private loaders = new Map<string, () => Promise<Formatter>>();
  private cache = new Map<string, Formatter>();

  register(id: string, loader: () => Promise<Formatter>): void {
    this.loaders.set(id, loader);
  }

  async format(id: string, input: string): Promise<string> {
    let formatter = this.cache.get(id);
    if (!formatter) {
      const loader = this.loaders.get(id);
      if (!loader) throw new Error(`Unknown format: ${id}`);
      formatter = await loader();
      this.cache.set(id, formatter);
    }
    return formatter.format(input);
  }

  getFormats(): string[] {
    return Array.from(this.loaders.keys());
  }
}

export const registry = new FormatRegistry();
