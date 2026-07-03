import Container from "../shared/Container";
import { navigationLinks } from "../../constants/navigation";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF9]/90 backdrop-blur-md">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            className="
              font-[var(--font-instrument-serif)]
              text-3xl
              leading-none
              tracking-tight
              text-[#111111]
            "
          >
            Biswajit.
          </a>

          {/* Navigation */}
          <ul className="hidden items-center gap-12 md:flex">
            {navigationLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="
                    text-[15px]
                    font-medium
                    text-zinc-600
                    transition-colors
                    duration-200
                    hover:text-black
                  "
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#contact"
            className="
              rounded-full
              bg-black
              px-7
              py-3
              text-sm
              font-medium
              text-white
              transition-all
              duration-200
              hover:scale-[1.02]
              hover:opacity-90
            "
          >
            Contact
          </a>
        </nav>
      </Container>
    </header>
  );
};

export default Navbar;