export interface Formatter {
  id: string;
  name: string;
  format(input: string): Promise<string>;
}
