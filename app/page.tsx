import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col sm:w-4/5 md:w-2/3 lg:w-5/12 sm:px-0 px-2 pt-[25vh]">
      <div className="flex justify-end gap-4 mr-1 text-sm">
        <Link href="/">home</Link>
        <Link href="/projects">projects</Link>
        <Link href="/timeline">timeline</Link>
        <Link href="/whoami">whoami</Link>
      </div>
      <p className="pb-4 pt-1 text-2xl">
        <strong>welcome</strong>, to my portfolio
      </p>
      <p className="pb-3">
        hi, my name is <strong>rakil</strong>.
      </p>
      <p className="pb-3">
        i got my bachelor's in computer science from <strong>ucla</strong>,
        worked on many projects during that time, and wanted to organize them in one place.
      </p>
      <p className="pb-3">
        feel free to explore and have fun.
      </p>
      <p className="text-muted-foreground">blah blah blah</p>
      <button className="bg-accent px-4 py-2 rounded">
        Get Started
      </button>
    </div>
  );
}