/** Check whether a value has the hexadecimal shape of a MongoDB ObjectId. */
export function isMongoId(value: string) {
  return /^[a-f0-9]{24}$/i.test(value)
}
