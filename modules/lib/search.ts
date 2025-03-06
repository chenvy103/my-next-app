interface SearchParams {
  query?: string;
  [key: string]: any; // Allows adding other filter conditions
}

export const buildWhereClause = (params: SearchParams, searchFields: string[]) => {
  const searchConditions = searchFields
    .filter((field) => params.query || params[field])
    .map((field) => ({
      [field]: {
        contains: params[field] || params.query,
        mode: 'insensitive',
      },
    }));

  return searchConditions.length > 0 ? { OR: searchConditions } : {};
};
