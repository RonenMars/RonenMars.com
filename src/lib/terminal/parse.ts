/** A typed line as a command name and its arguments. Nothing is evaluated. */
export function parse(input: string): { name: string; args: string[] } {
  const [name = '', ...args] = input.trim().toLowerCase().split(/\s+/);
  return { name, args };
}
