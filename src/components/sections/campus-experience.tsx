import { useState } from "react";
import { Building2, Church, MapPin, Rotate3D } from "lucide-react";

type Scene = "auditorium" | "gate";

const scenes = {
  auditorium: {
    eyebrow: "CHAPEL GATHERING PLACE",
    title: "Main Auditorium",
    description: "The auditorium where Chapel of Transformation gathers for worship, fellowship and spiritual growth.",
    note: "A visual concept preview. The final accurate 3D walkthrough can be added when more building angles or a 3D model are available.",
  },
  gate: {
    eyebrow: "WELCOME TO FUOYE",
    title: "Phase One Main Gate",
    description: "A visual introduction to the Phase One entrance of Federal University Oye-Ekiti.",
    note: "A visual concept preview, not an official architectural reconstruction of the university gate.",
  },
};

const CampusExperience = () => {
  const [active, setActive] = useState<Scene>("auditorium");
  const scene = scenes[active];

  return (
    <section id="campus-experience" className="overflow-hidden bg-primary py-20 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.18em]">
            <Rotate3D className="h-4 w-4" /> EXPLORE OUR CAMPUS
          </span>
          <h2 className="mb-5 font-serif text-3xl font-bold md:text-5xl">A Place to Worship and Belong</h2>
          <p className="text-base leading-relaxed text-white/75 md:text-lg">
            Take a first look at the place where our fellowship meets and the university community we serve.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-secondary/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-sky-200 via-slate-200 to-amber-100 p-5 text-slate-800 shadow-2xl [perspective:1100px] md:p-8">
              <div className="mb-5 flex items-center justify-between text-xs font-semibold tracking-widest text-slate-600">
                <span>{scene.eyebrow}</span>
                <span>CONCEPT VIEW · 2027</span>
              </div>
              <div className="relative flex h-64 items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 md:h-80">
                <div className="absolute bottom-0 h-16 w-full bg-gradient-to-r from-emerald-300 to-lime-200" />
                <div className="absolute bottom-10 h-4 w-[90%] skew-x-[-18deg] rounded-sm bg-slate-400 shadow-lg" />
                <div className="relative z-10 mb-12 w-[78%] [transform:rotateX(8deg)_rotateY(-10deg)] transition-transform duration-700 hover:[transform:rotateX(0deg)_rotateY(0deg)]">
                  <div className="relative mx-auto h-16 w-[94%] skew-x-[-10deg] border-b-8 border-amber-800/30 bg-amber-500 shadow-xl">
                    <div className="absolute inset-x-0 top-2 flex justify-around">
                      {[0,1,2,3,4].map((n) => <span key={n} className="h-9 w-5 border-2 border-white/80 bg-sky-200/90 shadow-inner" />)}
                    </div>
                  </div>
                  <div className="relative flex h-24 items-end justify-center border-b-8 border-amber-900/20 bg-amber-300 shadow-2xl md:h-28">
                    <div className="absolute bottom-0 left-[8%] h-16 w-10 border-2 border-white/70 bg-sky-200/90" />
                    <div className="absolute bottom-0 right-[8%] h-16 w-10 border-2 border-white/70 bg-sky-200/90" />
                    <div className="h-16 w-12 rounded-t-md border-x-4 border-t-4 border-amber-900/30 bg-slate-700" />
                  </div>
                  <div className="mx-auto h-5 w-[108%] -translate-x-[4%] skew-x-[-18deg] bg-emerald-800 shadow-lg" />
                </div>
                <div className="absolute bottom-3 left-4 rounded-full bg-white/75 px-3 py-1 text-[10px] font-bold tracking-wider text-slate-700">FUOYE · OYE-EKITI</div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-600">
                {active === "auditorium" ? <Church className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
                <span>Illustrative 3D-style preview · Interactive perspective effect</span>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-6 grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setActive("auditorium")} aria-pressed={active === "auditorium"} className={`rounded-xl border p-4 text-left transition-all ${active === "auditorium" ? "border-secondary bg-white/15" : "border-white/15 bg-white/5 hover:bg-white/10"}`}>
                <Church className="mb-3 h-6 w-6 text-secondary" />
                <span className="block font-semibold">Main Auditorium</span>
                <span className="mt-1 block text-xs text-white/65">Chapel meeting place</span>
              </button>
              <button type="button" onClick={() => setActive("gate")} aria-pressed={active === "gate"} className={`rounded-xl border p-4 text-left transition-all ${active === "gate" ? "border-secondary bg-white/15" : "border-white/15 bg-white/5 hover:bg-white/10"}`}>
                <MapPin className="mb-3 h-6 w-6 text-secondary" />
                <span className="block font-semibold">Phase One Gate</span>
                <span className="mt-1 block text-xs text-white/65">FUOYE entrance</span>
              </button>
            </div>
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-secondary">{scene.eyebrow}</p>
            <h3 className="mb-4 font-serif text-3xl font-bold md:text-4xl">{scene.title}</h3>
            <p className="mb-6 leading-relaxed text-white/80">{scene.description}</p>
            <div className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-relaxed text-white/65">{scene.note}</div>
            <p className="mt-6 text-sm text-white/70">Location: Federal University Oye-Ekiti, Ekiti State, Nigeria.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusExperience;
