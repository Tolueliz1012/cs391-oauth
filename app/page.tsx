// app/page.tsx
import { signIn } from "@/auth";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <div className="bg-white p-10 rounded-2xl shadow-md text-center">
        <h1 className="text-3xl font-bold mb-2">Welcome</h1>
        <p className="text-gray-500 mb-6">
          Sign in to view your GitHub profile
        </p>
        <form
          action={async () => {
            "use server";
            await signIn("github", { redirectTo: "/profile" });
          }}
        >
          <button
            type="submit"
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Sign in with GitHub
          </button>
        </form>
      </div>
    </main>
  );
}
