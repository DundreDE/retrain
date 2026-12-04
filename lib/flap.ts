export function fit(text: string | undefined, length: number): string {
  return (text ?? "").toUpperCase().slice(0, length).padEnd(length, " ");
}
