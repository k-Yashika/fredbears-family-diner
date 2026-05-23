import Hero from "~/components/Hero";
import type { Route } from "./+types/home";
import Nav from "~/components/Nav";
import Features from "~/components/Features";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Fredbear Family Diner" },
    { name: "description", content: "Welcome to the diner!" },
  ];
}

export default function Home() {
  return (
    <>
    {/* <Nav /> */}
    <Hero />
    <Features />
    </>
  );
}
