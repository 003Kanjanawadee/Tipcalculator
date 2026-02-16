import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Tip Calculator Home</h1>

      <Link
        href="/tip1"
        className="px-6 py-3 bg-pink-500 text-white rounded-xl"
      >
        Go to Tip 1
      </Link>

      <Link
        href="/tip2"
        className="px-6 py-3 bg-purple-500 text-white rounded-xl"
      >
        Go to Tip 2
      </Link>
    </div>
  );
}
