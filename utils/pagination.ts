import { PagiMeta } from "@/modules/lib/pagination";

//-------------------------------------------------------------

export const getPaginatedIndex = (index: number, meta?: PagiMeta) => {
  if (!meta) return index;
  return (meta?.currentPage - 1) * meta?.perPage + index + 1;
};
