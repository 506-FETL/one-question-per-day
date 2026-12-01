export function decode(matrix: readonly (readonly string[])[]): string {
  if (!matrix.length)
    return ''
  let row = 0
  let delta = 1
  let message = ''
  for (let column = 0; column < matrix[0].length; column++) {
    message += matrix[row][column]
    if (matrix.length > 1) {
      if (row + delta < 0 || row + delta === matrix.length)
        delta = -delta
      row += delta
    }
  }
  return message
}
