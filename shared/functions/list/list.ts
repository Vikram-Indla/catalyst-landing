/** Item `index` of a list that is known to hold it; an error says so when it does not. */
export function nth<Item>(list: ArrayLike<Item>, index: number): Item {
  const item = list[index];
  if (item === undefined)
    throw new RangeError(`No item ${String(index)} in a list of ${String(list.length)}`);
  return item;
}

/** The whole numbers from 0 up to, not including, `count`. */
export function range(count: number): readonly number[] {
  return Array.from({ length: count }, (_, index) => index);
}
