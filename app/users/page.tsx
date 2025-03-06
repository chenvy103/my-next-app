import { Suspense } from 'react';
import UserTable from '@/features/users/table';

export default async function UsersPage() {

    return (
        <div>
            <h1>Users List</h1>
            <Suspense fallback={<div>List Skeleton...</div>}>
                <UserTable />
            </Suspense>
        </div>
    );
}