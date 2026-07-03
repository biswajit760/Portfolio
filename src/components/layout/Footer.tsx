import Container from "../shared/Container";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-200 py-10">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Left */}
          <div>
            <p className="font-[var(--font-instrument-serif)] text-2xl text-zinc-900">
              Biswajit Mahanty
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              Full Stack Developer Building Product-Focused Web Applications.
            </p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-6 text-sm text-zinc-500">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-900"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-900"
            >
              LinkedIn
            </a>

            <a
              href="mailto:your@email.com"
              className="transition-colors hover:text-zinc-900"
            >
              Email
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-zinc-200 pt-6 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Biswajit Mahanty.
          </p>

          <p>
            Designed & Developed with Next.js, TypeScript & Tailwind CSS.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;