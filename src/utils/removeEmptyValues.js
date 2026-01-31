export function removeEmptyValues(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([, v]) => v !== null && v !== undefined && v !== '' && (!Array.isArray(v) || v.length > 0),
    ),
  )
}
