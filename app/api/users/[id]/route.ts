import { handleRequest, sendErrorResponse } from '../../_lib/utils';
import { NextResponse } from 'next/server';
import { HTTP_STATUS_CODE } from '@/constants/status-codes';
import userRepository from '@/modules/user/user.repository';

//---------------------------------------------------------------------------------------

// GET method to fetch user by ID
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  // `params` should be awaited before using its properties
  const { id } = await context.params;

  if (isNaN(parseInt(id, 10))) {
    return sendErrorResponse('Invalid user ID');
  }

  return handleRequest(request, async () => {
    const result = await userRepository.getUserById(Number(id))

    if (!result) {
      return sendErrorResponse('Resource not found', HTTP_STATUS_CODE.notfound);
    }

    return NextResponse.json(result);
  });
}
