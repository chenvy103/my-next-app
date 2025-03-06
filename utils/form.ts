
/** Convert object to FormData */
export function objectToFormData<T extends object>(
  data: T,
  form: FormData = new FormData(),
  parentKey: string = ""
): FormData {
  Object.entries(data).forEach(([key, value]) => {
    const fieldName = parentKey ? `${parentKey}[${key}]` : key;

    if (value instanceof File || value instanceof Blob) {
      form.append(fieldName, value);
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        objectToFormData({ [`${index}`]: item }, form, fieldName);
      });
    } else if (typeof value === "object" && value !== null) {
      objectToFormData(value, form, fieldName);
    } else {
      form.append(fieldName, value as any);
    }
  });

  return form;
}

// ----------------------------------------------------------------------

/** Process FormData into object */
export function extractFormData(formData: FormData): Record<string, any> {
  const rawFormData: Record<string, any> = {};

  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      try {
        const parsed = JSON.parse(value);
        rawFormData[key] = parsed;
      } catch {
        const isNumber = value?.trim() !== '' && !isNaN(Number(value));
        rawFormData[key] = isNumber ? Number(value) : value;
      }
    } else {
      rawFormData[key] = value;
    }
  }

  return rawFormData;
}
