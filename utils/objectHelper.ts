import { isValuable } from "./value";

/**
 * Gets the currently valued properties in the object, and resets them to `null`
 */
export function resetValuableProps<T extends Record<string, any>>(object: T = {} as T): Partial<T> {
  return Object.keys(object).reduce((acc, key) => {
    const value = object[key];
    if (isValuable(value)) {
      (acc as any)[key] = null;
    }
    return acc;
  }, {} as Partial<T>);
}
