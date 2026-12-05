import { useEffect, useState } from "react";
import { content } from "./content";
import { Opening, Hero, Memories, Loves, Story, Letter, Finale } from "./components/Sections";

export default function App() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.title = content.pageTitle; }, []);
  useEffect(() => {
    document.body.classList.toggle("locked", !open);
    if (open) scrollTo(0, 0);
  }, [open]);
  return (
    <>
      <Opening open={open} onOpen={() => setOpen(true)} />
      <main className={open ? "stage in" : "stage"}>
        <Hero /><Memories /><Loves /><Story /><Letter /><Finale />
      </main>
    </>
  );
}
