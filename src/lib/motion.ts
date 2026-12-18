export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function range(still: boolean, distance: number): [number, number] {
  return still ? [0, 0] : [distance, -distance];
}
