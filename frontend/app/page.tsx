import { Workspace } from "@/components/shell/Workspace";
import { Readme } from "@/sections/Readme";
import { Projects } from "@/sections/Projects";
import { About } from "@/sections/About";
import { Education } from "@/sections/Education";
import { Skills } from "@/sections/Skills";
import { Contact } from "@/sections/Contact";

export default function Home() {
  return (
    <Workspace>
      <Readme />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Contact />
    </Workspace>
  );
}
