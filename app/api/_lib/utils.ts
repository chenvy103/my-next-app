import { NextResponse } from 'next/server';
import { HTTP_STATUS_CODE } from '@/constants/status-codes';

// ----------------------------------------------------------------------

// Generic error response handler
export const sendErrorResponse = (message: string, status: number = HTTP_STATUS_CODE.badRequest) => {
  return NextResponse.json({ message }, { status });
};

// ----------------------------------------------------------------------

// API request handler with method and params
export const handleRequest = async (
  req: Request,
  excute: (req: Request) => Promise<Response>
): Promise<Response> => {
  try {
    return await excute(req);
  } catch (error) {
    console.error(`Error handling ${req.method} request:`, error);
    return sendErrorResponse('Internal Server Error', HTTP_STATUS_CODE.serverError);
  }
};
