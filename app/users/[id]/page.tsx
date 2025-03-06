import { PageProps } from "@/types/page"

export default async function UserDetailPage({ params }: PageProps) {
    const { id } = await params

    return (
        <div className='flex flex-col gap-2'>
            <h1>User Detail ID={id}</h1>
        </div>
    )
}
