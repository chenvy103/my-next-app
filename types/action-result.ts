import { HTTP_STATUS_CODE } from "@/constants/status-codes";
import { ResponseInputError } from "@/utils/errorConverters";

export interface ActionResult {
  success: boolean;
  status?: HTTP_STATUS_CODE;
  code?: string;
  message?: string;
  error?: ResponseInputError;
  data?: any;
};
