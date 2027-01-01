import { useState } from "react";
import { Building2, Church, MapPin, Rotate3D, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

type Scene = "auditorium" | "gate";

const EXPLORER_URL = "https://fuoye-explore.pxxlspace.cv/?campus=oye";

const scenes = {
  auditorium: {
    eyebrow: "CHAPEL GATHERING PLACE",
    title: "Main Auditorium",
    description: "Explore the FUOYE Oye campus in 3D. The guided campus tour includes the Phase 1 Main Auditorium and Arts Complex as a named stop.",
    instruction: "Open the explorer's Guided Tour and choose stop 3: Phase 1 Main Auditorium & Arts Complex.",
  },
  gate: {
    eyebrow: "WELCOME TO FUOYE",
    title: "Phase One Main Gate",
    description: "The interactive campus explorer opens at the Oye campus Phase 1 main entrance, so you can look around the gate and explore the surrounding campus.",
    instruction: "The 3D scene starts at the Phase 1 Main Gate. Drag to rotate, scroll or pinch to zoom, and choose Guided Tour to visit other locations.",
  },
};

const CampusExperience = () => {
  const [active, setActive] = useState<Scene>("gate");
  const scene = scenes[active];

  return (
    <section id="campus-experience" className="overflow-hidden bg-primary py-20 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.18em]">
            <Rotate3D className="h-4 w-4" /> EXPLORE OUR CAMPUS IN 3D
          </span>
          <h2 className="mb-5 font-serif text-3xl font-bold md:text-5xl">A Place to Worship and Belong</h2>
          <p className="text-base leading-relaxed text-white/75 md:text-lg">
            Explore the FUOYE Oye campus in an interactive 3D experience, including the Phase One entrance and the auditorium where our Chapel gathers.
          </p>
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="mb-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => setActive("gate")} aria-pressed={active === "gate"} className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${active === "gate" ? "border-secondary bg-white/15" : "border-white/15 bg-white/5 hover:bg-white/10"}`}>
                <MapPin className="h-4 w-4 text-secondary" /> Phase One Main Gate
              </button>
              <button type="button" onClick={() => setActive("auditorium")} aria-pressed={active === "auditorium"} className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${active === "auditorium" ? "border-secondary bg-white/15" : "border-white/15 bg-white/5 hover:bg-white/10"}`}>
                <Church className="h-4 w-4 text-secondary" /> Main Auditorium
              </button>
            </div>
            <Button asChild variant="secondary" className="shrink-0">
              <a href={EXPLORER_URL} target="_blank" rel="noopener noreferrer">
                Open Full 3D Explorer <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-950 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/30 px-4 py-3 text-xs text-white/75">
              <span className="font-semibold tracking-wider">FUOYE · OYE CAMPUS · INTERACTIVE 3D</span>
              <span>Drag to rotate · Scroll to zoom · Guided tour available</span>
            </div>
            <iframe
              key={active}
              src={EXPLORER_URL}
              title={`Interactive 3D view of FUOYE campus — ${scene.title}`}
              className="h-[480px] w-full bg-slate-900 md:h-[620px]"
              loading="lazy"
              allow="fullscreen; accelerometer; gyroscope"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-secondary">{scene.eyebrow}</p>
              <h3 className="mb-2 font-serif text-2xl font-bold md:text-3xl">{scene.title}</h3>
              <p className="mb-3 max-w-3xl leading-relaxed text-white/80">{scene.description}</p>
              <div className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-relaxed text-white/75">
                <span className="font-semibold text-secondary">How to find it: </span>{scene.instruction}
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/65">
              {active === "auditorium" ? <Building2 className="h-5 w-5 shrink-0" /> : <MapPin className="h-5 w-5 shrink-0" />}
              <span>Federal University Oye-Ekiti, Ekiti State, Nigeria</span>
            </div>
          </div>

          <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/50">
            3D campus experience by the independent FUOYE Explore project. It is an evolving visual reconstruction, not an official university map or surveyed digital twin. Campus geometry and architectural details may be approximate. If the embedded view does not load on your device, use the Open Full 3D Explorer link above.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CampusExperience;
