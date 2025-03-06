import { auth, signOut } from "@/auth";
import { PATH_APP } from "@/constants/paths";

// ----------------------------------------------------------------------

export default async function Logout() {
  const session = await auth()

  if (session) return (
    <button
      className="nav-item"
      onClick={async () => {
        'use server';
        await signOut({ redirectTo: PATH_APP.login });
      }}
    >
      <img
        src="https://img.icons8.com/?size=100&id=gkokZdzsOrGi&format=png&color=000000"
        alt="Logout logo"
        width={25}
      />
      Logout
    </button>
  );
}
