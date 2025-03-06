import { Suspense } from 'react';
import UserTable from '@/features/users/table';
import UserToolbar from '@/features/users/toolbar';
import { PageProps } from '@/types/page';

export default async function UsersPage(props: PageProps) {

    return (
        <div>
            <h1>Users List</h1>
            {/* Wrapped with React <Suspense> because it will access information from the incoming request (URL search params) */}
            <Suspense>
                <UserToolbar />
            </Suspense>
            <Suspense fallback={<div>List Skeleton...</div>}>
                <UserTable {...props} />
            </Suspense>
        </div>
    );
}