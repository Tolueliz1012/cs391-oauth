// app/profile/page.tsx
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import Image from "next/image";

export default async function ProfilePage() {
  const session = await auth();

  // If not logged in, send back to home
  if (!session) redirect("/");

  const user = session.user;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <div className="bg-white p-10 rounded-2xl shadow-md text-center max-w-sm w-full">
        <h1 className="text-2xl font-bold mb-6">Your GitHub Profile</h1>

        {user?.image && (
          <Image
            src={user.image}
            alt="Profile picture"
            width={100}
            height={100}
            className="rounded-full mx-auto mb-4"
          />
        )}

        <p className="text-xl font-semibold">{user?.name}</p>
        <p className="text-gray-500 mb-6">{user?.email}</p>

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button
            type="submit"
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition"
          >
            Sign Out
          </button>
        </form>
      </div>
    </main>
  );
}
