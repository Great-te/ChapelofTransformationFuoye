import { ExternalLink, Play, Video, Church, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const CAMPUS_VIDEO = "https://www.youtube-nocookie.com/embed/OA4ls3_L_oo?rel=0";
const AUDITORIUM_STORY = "https://news.fuoye.edu.ng/the-stage-is-set-for-the-personality-meritorious-awards-edutainment-endowment-fundraising-event-at-fuoye/";

const CampusExperience = () => {
  return (
    <section id="campus-experience" className="overflow-hidden bg-primary py-20 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.18em]">
            <Video className="h-4 w-4" /> DISCOVER FUOYE
          </span>
          <h2 className="mb-5 font-serif text-3xl font-bold md:text-5xl">Our Campus, Our Place of Worship</h2>
          <p className="text-base leading-relaxed text-white/75 md:text-lg">
            Take a look around the Federal University Oye-Ekiti campus and discover the place where our Chapel community gathers, learns and grows in faith.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.55fr_0.85fr] lg:items-stretch">
          <div className="overflow-hidden rounded-2xl border border-white/20 bg-black shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/30 px-4 py-3">
              <span className="text-xs font-semibold tracking-wider text-white/80">OFFICIAL FUOYE CAMPUS VIDEO</span>
              <span className="inline-flex items-center gap-2 text-xs text-white/60"><Play className="h-3 w-3" /> Watch campus tour</span>
            </div>
            <div className="aspect-video w-full">
              <iframe
                src={CAMPUS_VIDEO}
                title="Catch a Glimpse of Our Campus — Federal University Oye-Ekiti"
                className="h-full w-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="p-4 text-sm text-white/65">
              Campus showcase published by the official Federal University Oye-Ekiti YouTube channel.
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6 md:p-8">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-secondary">
                <Church className="h-6 w-6" />
              </div>
              <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-secondary">CHAPEL GATHERING PLACE</p>
              <h3 className="mb-3 font-serif text-2xl font-bold md:text-3xl">FUOYE Main Auditorium</h3>
              <p className="mb-5 leading-relaxed text-white/75">
                The university has published a feature on its 1,000-seater auditorium, including photographs and details of the facility. Explore the official report to see more about this important campus venue.
              </p>
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-white/10 bg-black/15 p-4 text-sm text-white/70">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <span>Federal University Oye-Ekiti, Oye Campus, Ekiti State, Nigeria.</span>
              </div>
            </div>
            <Button asChild variant="secondary" className="w-full">
              <a href={AUDITORIUM_STORY} target="_blank" rel="noopener noreferrer">
                View Official Auditorium Photos <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl rounded-xl border border-white/10 bg-white/5 p-5 text-sm leading-relaxed text-white/60">
          Video credit: Federal University Oye-Ekiti. Auditorium information and photographs: FUOYE official news publication, February 20, 2025. The campus video is a general campus showcase; the auditorium feature links to the university's separate auditorium report.
        </div>
      </div>
    </section>
  );
};

export default CampusExperience;
