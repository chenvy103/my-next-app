
export const getValidValue = (value: string | null, validValues: string[], defaultValue: string): string => {
  return validValues.includes(value ?? '') ? value! : defaultValue;
};
