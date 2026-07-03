import {
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import Container from "../shared/Container";
import Section from "../shared/Section";
import SectionHeading from "../shared/SectionHeading";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <Section id="contact">
      <Container>
        <div className="rounded-[40px] border border-zinc-200 bg-white overflow-hidden">
          {/* Top */}
          <div className="grid border-b border-zinc-200 lg:grid-cols-5">
            {/* Left Section - Takes up 80% (4 out of 5 columns) on large screens */}
            <div className="p-10 lg:p-12 lg:col-span-3">
              

              <SectionHeading 
  eyebrow="Connect" 
  title="Let's Build Something" 
  className='mb-4'
/> 

              <p className=" max-w-md text-lg text-zinc-600 leading-relaxed">
                Whether it's a startup idea, product collaboration,
                freelance opportunity, or full-time role, I'd love
                to hear about it.
              </p>
            </div>

            {/* Right Section - Takes up 20% (1 out of 5 columns) on large screens */}
            <div className="flex items-center justify-center border-t border-zinc-200 p-10 lg:border-l lg:border-t-0 lg:p-12 lg:col-span-2">
              <a
                href="mailto:biswajitmahany7@gmail.com"
                className="group inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 text-white transition hover:scale-[1.02]"
              >
                Email Me
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Huge Email */}
          <div className="border-b border-zinc-200 px-10 py-16 lg:px-12">
            <a
              href="mailto:biswajitmahany7@gmail.com"
              className="block font-[var(--font-instrument-serif)] text-[clamp(2rem,6vw,6rem)] leading-none tracking-tight"
            >
              biswajitmahany7@gmail.com
            </a>
          </div>

          {/* Bottom */}
          <div className="grid gap-8 p-10 lg:grid-cols-2 lg:p-12">
            <div>
              <p className="mb-6 text-sm uppercase tracking-[0.2em] text-zinc-500">
                Contact Details
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-zinc-700">
                  <Mail className="h-5 w-5" />
                  <span>biswajitmahany7@gmail.com</span>
                </div>

                <div className="flex items-center gap-3 text-zinc-700">
                  <MapPin className="h-5 w-5" />
                  <span>India</span>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-6 text-sm uppercase tracking-[0.2em] text-zinc-500">
                Socials
              </p>

              <div className="flex gap-4">
                <a
                  href="#"
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-zinc-200 transition hover:bg-zinc-100"
                >
                  <FaGithub className="h-5 w-5" />
                </a>

                <a
                  href="#"
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-zinc-200 transition hover:bg-zinc-100"
                >
                  <FaLinkedin className="h-5 w-5" />
                </a>

                <a
                  href="mailto:biswajitmahany7@gmail.com"
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-zinc-200 transition hover:bg-zinc-100"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Contact;