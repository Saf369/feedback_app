import Image from "next/image";

export default function Home() {
  return (
    <div >
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <h1 className="text-5xl font-extrabold tracking-tight text-center">
          Welcome to <span className="text-primary">Feedback App</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground text-center max-w-prose">
          The central place to collect, organize, and analyze customer feedback to build products people love.
        </p>
      </main>
     
    </div>
  );
}
