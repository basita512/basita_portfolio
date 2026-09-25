import Button from "./components/ui/Button";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="atmosphere" />
      <p className="font-serif text-[7.5rem] italic leading-none tracking-tight text-white sm:text-[11rem] md:text-[14rem]">
        404
      </p>
      <p className="mt-6 text-xl text-white/70 md:text-2xl">
        Works on my machine. Not on this URL.
      </p>
      <div className="mt-10">
        <Button href="/">cd ~</Button>
      </div>
    </main>
  );
}
