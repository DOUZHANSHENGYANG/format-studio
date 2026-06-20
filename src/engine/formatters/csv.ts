import type { Formatter } from '../types';

function parseCSV(input: string): string[][] {
  const lines = input.split(/\r?\n/);
  const rows: string[][] = [];

  for (const line of lines) {
    if (!line.trim()) continue;
    const cells: string[] = [];
    let cell = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      const nextChar = line[i + 1];

      if (inQuotes) {
        if (char === '"') {
          if (nextChar === '"') {
            cell += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          cell += char;
        }
      } else {
        if (char === '"') {
          inQuotes = true;
        } else if (char === ',') {
          cells.push(cell.trim());
          cell = '';
        } else {
          cell += char;
        }
      }
    }
    cells.push(cell.trim());
    rows.push(cells);
  }

  return rows;
}

const csvFormatter: Formatter = {
  id: 'csv',
  name: 'CSV',
  format: async (input: string): Promise<string> => {
    try {
      const rows = parseCSV(input);
      if (rows.length === 0) return '';

      const colCount = Math.max(...rows.map((r) => r.length));
      const widths: number[] = new Array(colCount).fill(0);

      for (const row of rows) {
        for (let i = 0; i < row.length; i++) {
          widths[i] = Math.max(widths[i], row[i].length);
        }
      }

      const padded = rows.map((row) =>
        row.map((cell, i) => cell.padEnd(widths[i], ' ')).join(' | ')
      );

      return padded.join('\n');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(`CSV 格式错误：${message}`, { cause: err });
    }
  },
};

export default csvFormatter;
