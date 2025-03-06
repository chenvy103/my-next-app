import { format } from 'date-fns'
import { ja } from "date-fns/locale";
import userService from '@/modules/user/user.service';
import { PageProps } from "@/types/page"

// ----------------------------------------------------------------------

export default async function UserDetailPage({ params }: PageProps) {
    const { id } = await params

    const data = await userService.getUserById(Number(id))
    const { name, email, username, updatedAt } = data ?? {}

    const formattedUpdatedAt = updatedAt ? format(new Date(updatedAt), 'PPPP', { locale: ja }) : ''

    return (
        <div className='flex flex-col gap-2'>
            <h1>User Detail ID={id}</h1>
            <p>Full Name: {name}</p>
            <p>User Name: {username}</p>
            <p>Email: {email}</p>
            <p>Updated At: {formattedUpdatedAt}</p>
        </div>
    )
}
