import { isArray, isEmpty, isEqual, isNaN } from "lodash";
import { filterOutValuableProps, isValuable } from "./value";
import { compareFn } from "./listHelper";
import { resetValuableProps } from "./objectHelper";

// ----------------------------------------------------------------------

/**
 * Returns an object, containing the properties whose values have been changed,
 * when comparing current to previous.
 */
export default function findChangesInObject<T extends Record<string, any>>(
    original: Record<string, any>,
    current: Record<string, any>,
    preserveValueAtKeys: string[] = []
): Record<string, any> {
  if (isEmpty(original) && isEmpty(current)) return {};

  if (isEmpty(original)) return filterOutValuableProps(current);

  if (isEmpty(current)) return resetValuableProps(original);

  const changes: Record<string, any> = {};

  // Check the properties contained in `current`
  Object.keys(current).forEach(key => {
    let prevValue = original[key];
    let currValue = current[key];

    const isPreserveValue = preserveValueAtKeys.includes(key);

    if (!isValuable(prevValue) && !isValuable(currValue)) return;

    if (isArray(prevValue) && isArray(currValue) && !isPreserveValue) {
      prevValue = prevValue.sort(compareFn);
      currValue = currValue.sort(compareFn);
    }

    if (!isEqual(prevValue, currValue)) {
      if (typeof currValue === "string") {
        const numeric = Number(currValue);
        if (!isNaN(numeric) && numeric === prevValue) return;
      }
      changes[key] = currValue;
    }
  });

  // Check for properties that are only present in `original` but not in `current`
  Object.keys(original).forEach(key => {
    if (isValuable(original[key]) && !isValuable(current[key])) {
      changes[key] = null;
    }
  });

  return changes as T;
}