import Image from "next/image";

export default function Home() {
  return (
    <main className="p-10 space-y-10">
      <section className="bg-blue-500 text-white p-8 rounded-xl flex flex-col items-center">
        <Image
          src="/fara.jpeg"    // public folder ke according
          alt="Fakhira Sultan"
          width={150}
          height={150}
          className="rounded-full border-4 border-white"
        />
        <h1 className="text-3xl font-bold mt-4">Hi, I’m Fakhra 👋</h1>
        <p>Next.js & AI Automation Developer</p>
      </section>

      <section className="bg-pink-500 text-white p-8 rounded-xl">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <p>n8n Workflows, AI Tools, Web Apps</p>
      </section>

      <section className="bg-green-500 text-white p-8 rounded-xl">
        <h2 className="text-2xl font-semibold">Skills</h2>
        <p>Next.js, TypeScript, Tailwind CSS</p>
      </section>
    </main>
  );
}