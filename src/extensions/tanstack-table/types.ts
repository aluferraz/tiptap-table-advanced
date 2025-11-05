export interface TanstackTableOptions {
  HTMLAttributes: Record<string, unknown>;
}

export interface TanstackTableAttributes {
  data: unknown[];
}

export interface TableData {
  firstName: string;
  lastName: string;
  age: number;
  visits: number;
  status: string;
  progress: number;
}