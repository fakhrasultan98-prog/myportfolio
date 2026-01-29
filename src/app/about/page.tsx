import Image from "next/image";

export default function About() {
  return (
    <main className="p-10 space-y-10 max-w-3xl mx-auto">
      <section className="bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500 text-white p-10 rounded-3xl shadow-lg flex flex-col items-center">
        <Image
          src="/fara.jpeg"
          alt="Fakhra Sultan"
          width={160}
          height={160}
          className="rounded-full border-4 border-white mb-5"
        />
        <h1 className="text-4xl font-bold mb-2">About Me</h1>
        <p className="text-lg text-gray-200 text-center">
          I build scalable web applications using Next.js and TypeScript,
          and automate workflows using AI. I love creating modern, interactive, 
          and aesthetic designs for web projects.
        </p>
      </section>

      <section className="bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">Experience & Skills</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Next.js & TypeScript development</li>
          <li>Tailwind CSS for modern UI</li>
          <li>AI Automation & Workflow Tools</li>
          <li>Responsive and aesthetic design</li>
        </ul>
      </section>
    </main>
  );
}