import { FadeUp } from "./AnimatedText";

export default function Footer() {
  return (
    <footer className="w-full flex flex-col items-center select-none pt-8">
      <FadeUp className="flex flex-col items-center text-center gap-1 mb-7 px-4">
        <p className="text-xs sm:text-[13px] text-neutral-400 font-normal">
          Designed and developed by{" "}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=zaib.work31@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 decoration-neutral-500 hover:decoration-white font-medium text-white transition-colors"
          >
            Zaib
          </a>
        </p>
        <p className="text-xs text-neutral-500 font-mono">
          &copy; {new Date().getFullYear()}. From Brainwaves to Build Files.
        </p>
      </FadeUp>
    </footer>
  );
}
