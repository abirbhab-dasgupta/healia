export class WorkspaceError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}
export function required(name: string) {
  const value = process.env[name];
  if (!value)
    throw new WorkspaceError("Service setup required: " + name + ".", 503);
  return value;
}
export function limit(name: string, fallback: number, ceiling: number) {
  const n = Number(process.env[name] || fallback);
  return Number.isInteger(n) && n > 0 && n <= ceiling ? n : fallback;
}
