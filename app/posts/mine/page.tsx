import { Suspense } from 'react';
import { PageProps } from '@/types/page';
import MyPosts from '@/features/posts/MyPosts';

export default async function MyPostsPage(props: PageProps) {

    return (
        <div>
            <h1>My Posts</h1>
            <Suspense fallback={<div>List Skeleton...</div>}>
                <MyPosts />
            </Suspense>
        </div>
    );
}