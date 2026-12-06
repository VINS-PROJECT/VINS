import Hero from "@/components/Hero";
// import SelectedProjects from "@/components/SelectedProjects";
import Experiences from "@/components/Experiences";
import Skills from "@/components/Skills";
import Articles from "@/components/Articles";

export default function Home() {
  return (
    <>
      <Hero />
      {/* <SelectedProjects /> */}
      <Experiences />
      <Skills />
      <Articles />
    </>
  );
}