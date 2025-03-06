import { isEmpty } from 'lodash';

// ----------------------------------------------------------------------

export const getValidValue = (value: string | null, validValues: string[], defaultValue: string): string => {
  return validValues.includes(value ?? '') ? value! : defaultValue;
};

// ----------------------------------------------------------------------

export function isValuable(value: any): boolean {
  const isDefined = value !== null && value !== undefined;

  if (!isDefined) return false;

  if (typeof value !== "string") {
    if (Array.isArray(value)) {
      if (isEmpty(value)) return false;
      // Execute a recursive loop checking the child values
      const filtered = value.filter(child => isValuable(child));
      return !isEmpty(filtered);
    }
    return true;
  }

  return value.trim() !== "";
}

// ----------------------------------------------------------------------

export function filterOutValuableProps(object: Record<string, unknown>) {
  if (!object) return {};

  const newObj: Record<string, unknown> = {};

  Object.keys(object).forEach(key => {
    const value = object[key];
    if (isValuable(value)) newObj[key] = value;
  })

  return newObj;
}
