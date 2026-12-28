// The installed @types/node predates node:sqlite. Only what the portal uses.
declare module "node:sqlite" {
  type Value = string | number | bigint | null | Uint8Array;
  export class DatabaseSync {
    constructor(path: string);
    exec(sql: string): void;
    prepare(sql: string): {
      all(...args: Value[]): Record<string, unknown>[];
      get(...args: Value[]): Record<string, unknown> | undefined;
      run(...args: Value[]): { changes: number | bigint; lastInsertRowid: number | bigint };
    };
  }
}
