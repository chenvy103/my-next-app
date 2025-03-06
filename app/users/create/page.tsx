import { Suspense } from 'react';
import UserForm from "@/features/users/form";

export default function Page() {

  return (
    <div>
      <h1 className='mb-3'>User Register</h1>
      <Suspense>
        <UserForm />
      </Suspense>
    </div>
  );
}