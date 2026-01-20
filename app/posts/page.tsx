import { Suspense } from 'react';
import { PageProps } from '@/types/page';
import PublishedPosts from '@/features/posts/PublishedPosts';

export default async function PostsPage(props: PageProps) {

    return (
        <div>
            <h1>Posts</h1>
            <Suspense fallback={<div>List Skeleton...</div>}>
                <PublishedPosts />
            </Suspense>
        </div>
    );
}