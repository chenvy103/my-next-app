import { isValuable } from "./value";

export const compareFn = (a: any, b: any): number => {
  if (!isValuable(a) && !isValuable(b)) {
    return 0; // Preserve the order if both do not have a `key`
  }
  if (!isValuable(a)) {
    return 1; // Move the element backwards if there is no `key`
  }
  if (!isValuable(b)) {
    return -1; // Move the element forward if there is no `key`
  }
  return (a as number) - (b as number); // Sort by `key`
};
