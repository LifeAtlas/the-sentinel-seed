"use client";
import StoryNav from "../components/StoryNav";

import { useEffect, useRef, useState } from "react";

/* ═══════════════════════════════════════════════════════════════
   Hooks
   ═══════════════════════════════════════════════════════════════ */

function useFadeIn(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -20px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? scrolled / total : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return progress;
}

function ProgressBar() {
  const progress = useScrollProgress();
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-px" style={{ background: "var(--color-border)" }}>
      <div
        className="h-full transition-all duration-75 ease-linear"
        style={{
          width: `${progress * 100}%`,
          background: "linear-gradient(90deg, var(--color-gold-dim), var(--color-gold))",
        }}
      />
    </div>
  );
}

function Paragraph({ children, keyLine = false, delay = 0 }: {
  children: React.ReactNode;
  keyLine?: boolean;
  delay?: number;
}) {
  const { ref, visible } = useFadeIn(0.1);

  if (keyLine) {
    return (
      <div
        ref={ref}
        className="my-14 mx-auto text-center transition-all duration-[1600ms] ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(20px)",
          transitionDelay: `${delay}ms`,
          maxWidth: "640px",
        }}
      >
        <div className="h-px mb-10 w-10 mx-auto" style={{ background: "var(--color-gold-dim)" }} />
        <p
          className="text-2xl md:text-3xl font-light italic leading-[1.55]"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "var(--color-gold)" }}
        >
          &ldquo;{children}&rdquo;
        </p>
        <div className="h-px mt-10 w-10 mx-auto" style={{ background: "var(--color-gold-dim)" }} />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="transition-all duration-[1400ms] ease-out"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(16px)", transitionDelay: `${delay}ms` }}
    >
      <p className="text-base md:text-lg leading-[2] mb-8" style={{ color: "var(--color-text-secondary)" }}>
        {children}
      </p>
    </div>
  );
}

function ChapterDivider({ chapter, title }: { chapter: string; title: string }) {
  const { ref, visible } = useFadeIn(0.15);

  return (
    <div
      ref={ref}
      className="my-24 text-center transition-all duration-[1800ms] ease-out"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)" }}
    >
      <div className="flex items-center justify-center gap-6 mb-8">
        <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--color-gold-dim))" }} />
        <span className="text-[10px] tracking-[0.6em] uppercase" style={{ fontFamily: "'Inter', sans-serif", color: "var(--color-gold-dim)" }}>
          {chapter}
        </span>
        <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, var(--color-gold-dim), transparent)" }} />
      </div>
      <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "var(--color-text)" }}>
        {title}
      </h2>
      <div className="inline-block w-px h-8 mt-8" style={{ background: "linear-gradient(to bottom, var(--color-gold-dim), transparent)" }} />
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  const { ref, visible } = useFadeIn(0.1);

  return (
    <div
      ref={ref}
      className="mt-12 mb-4 transition-all duration-[1200ms] ease-out"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(10px)" }}
    >
      <p className="text-[10px] tracking-[0.55em] uppercase" style={{ fontFamily: "'Inter', sans-serif", color: "var(--color-gold-dim)" }}>
        {children}
      </p>
      <div className="mt-3 h-px w-8" style={{ background: "var(--color-gold-dim)", opacity: 0.5 }} />
    </div>
  );
}

function BulletList({ items, delay = 0 }: { items: React.ReactNode[]; delay?: number }) {
  const { ref, visible } = useFadeIn(0.1);

  return (
    <div
      ref={ref}
      className="mb-10 transition-all duration-[1400ms] ease-out"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(16px)", transitionDelay: `${delay}ms` }}
    >
      <ul className="space-y-4 pl-0">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-4 text-base md:text-lg leading-[1.9]" style={{ color: "var(--color-text-secondary)" }}>
            <span className="mt-[0.55em] flex-shrink-0 w-1 h-1 rounded-full" style={{ background: "var(--color-gold-dim)" }} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Page
   ═══════════════════════════════════════════════════════════════ */

export default function SwedenAtWar() {
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    setTitleVisible(true);
  }, []);

  return (
    <>
      <ProgressBar />
      <StoryNav />

      <main className="min-h-screen">
        <section className="min-h-[60vh] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/8 via-transparent to-transparent" />
          <div
            className="text-center px-6 relative max-w-3xl mx-auto transition-all duration-[2000ms] ease-out"
            style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? "translateY(0)" : "translateY(30px)" }}
          >
            <p className="text-[10px] tracking-[0.6em] uppercase mb-4" style={{ fontFamily: "'Inter', sans-serif", color: "var(--color-gold-dim)" }}>
              WINNIIO Perspectives — Whitepaper VII — Aug 2026
            </p>
            <h1
              className="text-4xl md:text-6xl font-light mb-6"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "var(--color-text)" }}
            >
              Sweden at War
            </h1>
            <p
              className="text-xl md:text-2xl font-light italic mb-10"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "var(--color-text-secondary)" }}
            >
              What the Spreadsheet Cannot See
            </p>
            <p className="text-[10px] tracking-[0.3em] uppercase mb-12" style={{ fontFamily: "'Inter', sans-serif", color: "var(--color-text-secondary)", opacity: 0.4 }}>
              Aug 2026 &nbsp;·&nbsp;{" "}
              <a
                href="https://winniio.io/whitepapers/sverige-i-krigstid"
                className="underline hover:text-[var(--color-gold-dim)] transition-colors"
                hrefLang="sv"
              >
                På svenska
              </a>
            </p>
            <div className="flex flex-col items-center gap-2 text-[var(--color-text-secondary)] opacity-40">
              <span className="text-xs tracking-widest uppercase">Read</span>
              <div className="w-px h-8 bg-[var(--color-text-secondary)] animate-pulse" />
            </div>
          </div>
        </section>

        <div className="max-w-2xl mx-auto px-6 pb-32">

          <Paragraph>
            A seminar tent on Gotland, during Almedalen, the annual political week. The subject is population protection, and the conversation sounds the way those conversations always sound. Assessments. Assumptions. Words like &ldquo;probably&rdquo; and &ldquo;in the longer term&rdquo;. The audience has been handed red and green slips, and the moderator asks the simplest question there is: do you know where your nearest public shelter is? Almost nothing but red slips goes up. Nobody in the room can put a number on how far the protection actually reaches.
          </Paragraph>
          <Paragraph>
            Nobody knows.
          </Paragraph>
          <Paragraph>
            But the data exists. The shelter register held by MSB, the Swedish Civil Contingencies Agency, is open — anyone can download it. So are the population grids from Statistics Sweden. So we downloaded both and did the arithmetic, afterwards, at home, not in the tent. No inquiry, no consultation round, no &ldquo;we will come back to you&rdquo;. The answer, for Karlstad: 69 percent of the population live within 500 metres of a shelter. 31,832 people do not.
          </Paragraph>
          <Paragraph>
            At the same seminar one of the preparedness managers said something else, about the new mass-casualty planning tool from FOI, the Swedish Defence Research Agency. Translated from the Swedish: &ldquo;all of a sudden it became fact, and concrete.&rdquo; He meant it as praise. I heard it as a diagnosis — and as exactly what is missing in the shelter question: an answer out of reality instead of an assumption.
          </Paragraph>
          <Paragraph>
            Three words, &ldquo;it became fact&rdquo;, should not be remarkable at one of the sharpest research institutes in the country. That they are says something. We have grown used to planning on assumptions while the data sits there waiting. Nobody is to blame — the working method has settled over a whole country. Assumption, inquiry, consultation round, new assumption. The loop rarely closes against reality.
          </Paragraph>
          <Paragraph>
            Now do the same thing again. The same arithmetic, all 290 municipalities. And then do it for everything else that total defence rests on. Spare parts. Food. Workshop capacity. How much of Swedish preparedness planning is built on figures somebody calculated out of reality, and how much is built on assessments inherited from document to document?
          </Paragraph>

          <Paragraph keyLine>
            I do not know. Nobody knows. That is the finding.
          </Paragraph>

          <ChapterDivider chapter="Chapter I" title="The Man with the Spreadsheet" />

          <Paragraph>
            Sweden joined NATO in March 2024. The total-defence bill — Prop. 2024/25:34, the direction for 2025 to 2030 — counts what can be counted: units, materiel, appropriations, stockpiles, shelters. Assets. And those are the right things to count. But that is only one of the two dimensions.
          </Paragraph>
          <Paragraph>
            Because I have spent the last few years inside the reality that is supposed to be defended — factories, buildings, telecom networks — and there is a second infrastructure in there. It appears on no balance sheet. It cannot be put in a warehouse. And it carries just as much weight as the concrete.
          </Paragraph>
          <Paragraph>
            At a manufacturer it is often one single person who understands the spreadsheet. The same person carries the production plan for the next year and a half. If he leaves, gets sick, resigns — the plan walks out through the door with him. What is that person worth? Nobody has done the sum.
          </Paragraph>
          <Paragraph>
            That is not a special case. It is the normal case. Time after time, in operations I have walked into, there is a spreadsheet that in practice is the production, and one person who is the only one who can read it. The file sits on a server and looks digital. But the rules for how a late delivery is weighed against a finished order, which exceptions apply to which customer, why that particular sequence works — that lives in a head. Digital is not the same as externalized. The entire digitalization debate trips over that distinction.
          </Paragraph>
          <Paragraph>
            Michael Polanyi put words to it back in 1966: we know more than we can tell. Nonaka and Takeuchi showed in 1995 that tacit knowledge can be externalized into something an organization actually owns. The knowledge about knowledge has been there for decades, in other words. But it has not reached Swedish defence planning. The bill hardens the asset dimension. The knowledge dimension is not mentioned.
          </Paragraph>
          <Paragraph>
            And an adversary has already worked this out. You do not need to bomb a factory whose capability sits in three heads. It is enough that the three are not there. Recruited. Threatened. Sick. Mobilized to something else. The target list can be assembled from a supply-chain map, a company registration and a search on a professional network. A factory where the machines are still standing but the knowledge is gone is as knocked out as a bombed one — except that the bombed one gets help rebuilding, because that damage is visible.
          </Paragraph>

          <Paragraph keyLine>
            If your three most important people are unavailable tomorrow, how long before you can produce again? No Swedish procurement asks that question today. Every single one should.
          </Paragraph>

          <ChapterDivider chapter="Chapter II" title="The Factory That Has Absorbed Itself" />

          <Paragraph>
            So what do you do about it? The word everybody reaches for is digital twin, and I use it myself. But most of what is sold under that name is 3D graphics for the trade-show booth. So let me define what I mean, because in wartime the difference is not cosmetic.
          </Paragraph>
          <Paragraph>
            A digital twin worth the name is the operation&rsquo;s externalized memory. You start with the geometry — scan the site as it actually looks, not as the drawing claims. The scan gives everybody a shared room to point into, and it measures surfaces, not people, which takes the edge off the surveillance fear. Then the knowledge is anchored where it belongs. The machine&rsquo;s history at the machine. The supplier dependencies at the material flow. The experienced operator&rsquo;s rules of thumb at the station where they apply. The knowledge lives where the work happens.
          </Paragraph>
          <Paragraph>
            Built that way, the twin becomes something other than documentation. A factory that has absorbed its own knowledge, its own history and its own supply chains can warn: this component is deviating from its baseline, this supplier is the only source of this steel, this decision is usually taken like this and nobody authorized is on site. And in the longer run it can decide, inside limits people have set.
          </Paragraph>
          <Paragraph>
            Take a Swedish steel subcontractor. What I am describing is a composite archetype, no single firm — but anyone who has moved around Swedish industry will recognize it. Certified welders whose judgments have never been written down. Production planning in a spreadsheet with a single reader. Supplier relationships that live in a phone&rsquo;s memory. A subcontractor in chains that end in defence materiel, without ever thinking of itself as defence industry.
          </Paragraph>
          <Paragraph>
            Now a thought experiment — labelled as one, nothing that has happened. Mobilization. Key people are called up. In the factory with no externalized memory, no alarm goes off. No machine stops. But decisions that took minutes start taking days, exceptions get handled wrong, the margins shrink quietly. And because nothing visibly breaks, nobody reacts until the deliveries fail to arrive. Silent degradation is the grey-zone threat model. There is no alarm for an eroding margin.
          </Paragraph>
          <Paragraph>
            The same factory with an externalized memory has a staircase to fall down instead of a cliff. The specifications are machine-readable. The baselines are documented. The prioritization logic is encoded. The robot cells keep running on what has been externalized, and the people still there make informed decisions with systems that can explain themselves. Full autonomy? No. A fallback ladder to autonomy, built in peacetime.
          </Paragraph>

          <Paragraph keyLine>
            A factory can only fall back on knowledge that was externalized at some point. Knowledge that cannot run locally when the link is broken is rented knowledge.
          </Paragraph>

          <ChapterDivider chapter="Chapter III" title="Assets That Can Change Mission" />

          <Paragraph>
            The same logic applies to everything that flies, drives and carries.
          </Paragraph>
          <Paragraph>
            A parcel drone can in principle fly insulin out to a cut-off island in the archipelago. The hardware is already capable. And still the conversion fails on the day it is needed, for three reasons that have nothing to do with hardware: the environment model is calibrated for the wrong geography, the prioritization and authorization logic was never built, and the regulatory framework — EASA&rsquo;s U-space framework, Opinion 01/2021, shows the way — was never prepared for the exemption. Crisis conversion is a knowledge and governance problem. It is solved in advance or not at all.
          </Paragraph>
          <Paragraph>
            That is where the real definition of a reprogrammable asset sits: open formats, local control and the right to change. A drone fleet whose operating logic the owner is legally and technically allowed to rewrite can change mission in hours. A proprietary asset that needs the vendor&rsquo;s approval for every change is a peacetime asset, whatever it cost. The formats for describing assets portably already exist — asset administration shells under IEC 63278 are one example. What is missing is the requirement in the procurement.
          </Paragraph>
          <Paragraph>
            Then the food. The Swedish berry harvest hangs on seasonal workers who come from outside, into a window that biology decided. Closed borders is an event every preparedness planner counts on — and the harvest does not negotiate. If the berries ripen and nobody picks them, they freeze or rot. The collapse does not arrive as an explosion but as a biological fact.
          </Paragraph>
          <Paragraph>
            Here too, the blocker is not the robotics. What is missing is the formalized environment: a terrain model of the property, a phenological model of the crop&rsquo;s cycle, the machine&rsquo;s own parameters. Against that triad, autonomous platforms can plan routes, and an inexperienced operator can make informed exception decisions. Decision support first, autonomy later — I claim no more than that. But the difference between dependency and redundancy is built in exactly that model. Farmers who fly drones over their own fields are building it already, field by field, and they own their own environment model the day it is needed for something bigger.
          </Paragraph>
          <Paragraph>
            And lift your eyes from the field. The forest has been running decentralized supply for hundreds of millions of years (Remy et al., 1994). Simard and colleagues showed in 1997 that trees redistribute resources to each other through mycorrhizal networks — not because some central node decided it, but because the architecture rewards it. Agroforestry is the same design principle moved into food production: trees and crops in the same landscape, more harvests per hectare, more species sharing the risk. More nodes, more routes, no single harvest month that can be knocked out.
          </Paragraph>

          <ChapterDivider chapter="Chapter IV" title="Four Legs, Its Own Head" />

          <Paragraph>
            Under the cities lie culverts, tunnels, switchgear and heating substations that no human being has time to walk through. In a crisis they are supposed to be inspected more often, with fewer people. Four-legged robots already do the job in industry. But the interesting part is not that they walk. The interesting part is where the intelligence sits.
          </Paragraph>
          <Paragraph>
            An inspection robot carrying its model locally keeps working when the network is gone. It knows what normal sounds like and looks like, because the baseline is externalized and rides along in the payload. It comes back and says: this deviates. A hundred such robots are a hundred independent heads — not a hundred terminals pointed at a cloud that may not answer. Decentralized intelligence sounds like a buzzword right up until the network disappears. Then it is the difference between a capability and a subscription service.
          </Paragraph>
          <Paragraph>
            The same pattern scales to people. Ukraine showed that civil sensing works: ordinary people&rsquo;s phone reports, fused into tracks for incoming drones and robots, where the latency decides what the warning is worth. That is the logic of the Home Guard and the voluntary defence movement in digital form. The incentives can be built too — Helium got private individuals to put up on the order of 900,000 radio nodes by 2022, with rewards tied to a proof of actual contribution. A national sensing capability does not have to be a budget line, in other words. It can be a market with a proof system.
          </Paragraph>

          <Paragraph keyLine>
            Privacy through architecture, not through promise. The node listens locally and only derived detection objects leave it — never raw audio, never raw image.
          </Paragraph>

          <Paragraph>
            The system detects and warns; people decide. The architecture determines what the system is able to know at all, and that choice is a constitutional question written in code. It should be settled before the first node goes up, not after the first scandal.
          </Paragraph>

          <ChapterDivider chapter="Chapter V" title="Decentralization Is Not an Opinion" />

          <Paragraph>
            One afternoon in April 2025 roughly 15 gigawatts fell out of the Iberian power grid in about five seconds (Red Eléctrica; ENTSO-E). Everything was still standing. Nothing worked. No enemy was required — only a system built as if disturbance were the exception.
          </Paragraph>
          <Paragraph>
            And the exception has been abolished. The US disaster database counted 27 billion-dollar disasters during 2024, against a long-run average of about nine; the interval has gone from one every 82 days in the 1980s to one every 12 days (NOAA NCEI). A system designed for one such event per season, repaired at leisure, now meets one every twelfth day. Degraded operation is now the operating mode the architecture has to hold.
          </Paragraph>
          <Paragraph>
            Ukraine is the proof in a war environment. At worst about 65 percent of the power supply was knocked out, and national roaming between the operators was standing within roughly a week (ITU, 2023). At the same time the attack on a major operator&rsquo;s core in December 2023 — around 24 million subscribers affected (CERT-UA) — showed that not even a large operator is a sanctuary. During Hurricane Helene in the US, 48.7 percent of the cell sites in the affected areas were down at worst, and roaming between operators had to be ordered into existence by the regulator. Voluntary interoperability does not hold under load. It has to be contracted, rehearsed and inspected in advance.
          </Paragraph>
          <Paragraph>
            So to the Swedish reflex answer: the data must stay in Sweden. Wrong axis. A cloud region and a municipal server hall are both a single place. The decisive question is a different one: can the people who need the readable model of reality reach it when the network is fragmented? Reachability under partition — that is the design axis. And sovereignty is architecture, not policy. The CLOUD Act of 2018 gives US authorities the right to demand data from US providers regardless of where in the world it is stored. No contract protects against that. Only physical and legal custody does. The software may happily be open source from all over the world — the data is sovereign.
          </Paragraph>
          <Paragraph>
            There is also a quieter substrate: time. In the spring of 2024 came the first geomagnetic storm at the highest level in more than two decades (NOAA SWPC). High-accuracy GPS degraded down to roughly latitude 49°N for 15 to 20 hours (Yang, 2025) — all of Sweden lies north of that line. And 5G networks need GPS-borne timing accurate to around 240 nanoseconds (NIST TN 2189). One and the same storm attacks the power grid and the timekeeping at once. Holdover clocks and time sources with no satellite dependency belong in every Swedish infrastructure procurement.
          </Paragraph>
          <Paragraph>
            So this is what I believe, and I said it long before it became defence policy: every nation, every municipality, every company and every person will have their own AI models, their own agents and their own data. Your own context is the most important thing you own.
          </Paragraph>

          <Paragraph keyLine>
            Decentralization is the key. Not because it is a beautiful principle, but because every alternative creates a point that can be knocked out, bought up or switched off.
          </Paragraph>

          <ChapterDivider chapter="Chapter VI" title="Quantum: The Lock and the List" />

          <Paragraph>
            Two things about quantum technology can be said without hype. Only two.
          </Paragraph>
          <Paragraph>
            The first is the lock. Today we encrypt archives meant to survive for fifty years with mathematics that has a best-before date. Whoever copies encrypted Swedish health data or grid topology today does not need to be able to read it today — harvest now, decrypt later is a storage strategy, not a theory. The answer already exists: NIST ratified the post-quantum standards FIPS 203, 204 and 205 in August 2024. What remains is one sentence in every public procurement: post-quantum encryption from the first byte in every archive that is going to live longer than ten years. Retrofitting is the expensive route. For what has already been copied it is no route at all.
          </Paragraph>
          <Paragraph>
            The second is the list — the optimization problems. Network planning, scheduling, logistics: combinatorics where quantum machines may one day contribute. One day. Quantum optimization goes into production the day it beats the best classical solver on the same problem instance — on wall-clock time, cost and reproducibility, openly disclosed. Not a day earlier. I co-chair the Digital Twin Consortium&rsquo;s quantum working group, and this is my entire quantum position.
          </Paragraph>

          <Paragraph keyLine>
            Representation is not victory. The benchmark is.
          </Paragraph>

          <ChapterDivider chapter="Chapter VII" title="The Citizen&rsquo;s Counterpart" />

          <Paragraph>
            Everything so far has been about factories, fields and networks. But the smallest node in total defence is a human being. And today she is planned for as an object — somebody to be informed, evacuated, supplied.
          </Paragraph>
          <Paragraph>
            Turn it around. Give her a counterpart.
          </Paragraph>
          <Paragraph>
            Think of Be My Eyes, the app where a sighted person lends their eyes to a blind one, and move the idea to crisis and war. What follows is a target picture, not a product description: a neighbour lends their judgment, a retired nurse lends her eye, and an AI counterpart mediates — a counterpart that knows what is normal for you specifically, because you carry your own baseline. Resting heart rate. Medications. Blood values. What is normal for you, not for a population average. Encrypted, on your own device, post-quantum secured from the first byte. Personal data should never be shared. Ever. The experts come to the data; the data does not leave you.
          </Paragraph>
          <Paragraph>
            The sociologists Star and Griesemer described something in 1989 that they called boundary objects: one and the same artifact that several worlds can read without any of them giving up their own. That is exactly what a personal baseline becomes in a crisis. You read it as reassurance. The paramedic reads it as triage. The municipality&rsquo;s crisis staff read it as an aggregated situational picture, without ever seeing the individual. One artifact, many readers, nobody who owns you.
          </Paragraph>
          <Paragraph>
            That is what Life Atlas is meant to be: the citizen&rsquo;s own AI counterpart. Life care rather than healthcare — the whole life, not only the care episodes. Edge-native, local first, every component replaceable. And for honesty&rsquo;s sake: we are at the beginning. A handful of beta users, an architecture and a direction. I also have a self-interest in every paragraph of this text, because I build systems like these. Count on that as you read. And do please count for yourself.
          </Paragraph>

          <ChapterDivider chapter="Chapter VIII" title="Reality Is the Dashboard" />

          <Paragraph>
            What ties together the shelters in Karlstad, the spreadsheet in the factory, the drone that changes mission, the robot with its own head, the quantum lock and the baseline in your pocket?
          </Paragraph>
          <Paragraph>
            That we plan on the plan instead of on reality. Statistics explain yesterday; they do not survive tomorrow. A simulation works or fails depending on the emulation underneath it. Planning data is full of holes — it is guesses, never seasonal, only mathematical. And it does not hold.
          </Paragraph>
          <Paragraph>
            Emulate before you simulate. Scan what is actually standing there. Measure what actually happens. Externalize what is actually known. Then, and only then, simulate: run the attack against the emulated factory, run the partition against the emulated municipality, run the border closure against the emulated harvest. A fallback route that has never been exercised is a guess. Guesses do not carry the weight of a war.
          </Paragraph>

          <Paragraph keyLine>
            Reality is the dashboard. Not the report about reality, not the average of it — reality itself, readable.
          </Paragraph>

          <Paragraph>
            Is this a technology question? No. The technology has been there for several years. What is missing is the requirement.
          </Paragraph>

          <SectionLabel>Six Clauses for the Next Procurement</SectionLabel>
          <BulletList items={[
            <><strong style={{ color: "var(--color-text)" }}>Edge-native operation.</strong> The system works without a connection to anybody else&rsquo;s cloud.</>,
            <><strong style={{ color: "var(--color-text)" }}>The partition test as acceptance test.</strong> Does the readable model survive simultaneous loss of network and power at the node? &ldquo;There is a cloud backup&rdquo; is a fail — it was the path there that went down.</>,
            <><strong style={{ color: "var(--color-text)" }}>Post-quantum encryption from the first byte</strong> in every archive that is going to live longer than ten years (FIPS 203/204/205).</>,
            <><strong style={{ color: "var(--color-text)" }}>Open formats and the right to change.</strong> Operating logic in formats the owner is legally and technically allowed to reprogram, and all data out of the system in open format within a contracted time.</>,
            <><strong style={{ color: "var(--color-text)" }}>Benchmark duty.</strong> Every AI and quantum claim ships with benchmark, baseline and weighting method.</>,
            <><strong style={{ color: "var(--color-text)" }}>Knowledge continuity.</strong> The supplier reports which processes are carried by fewer than two people, and how they are being externalized.</>,
          ]} />

          <Paragraph>
            And one more thing, which costs no technology at all: a two-week knowledge audit in every essential operation. Which decisions can only one person take? Which planning function is in practice a one-person system? What cannot be reconstructed from the documentation? Every municipality, every agency and every subcontractor can start that audit on Monday.
          </Paragraph>
          <Paragraph>
            It is late in Gothenburg as I write this. Too long? Probably. But then do the opposite of believing me: assume I am wrong about everything, and do the arithmetic yourself. The data is open. That is what happened when we did the arithmetic on Karlstad — a question met reality, and became a number. Let that be the method instead of the exception.
          </Paragraph>
          <Paragraph>
            This text is the front porch. Behind it stand two whitepapers: one Swedish on the knowledge dimension in total defence, one English on the architectural choices a nation has to be able to sign. Both build on methodology that is openly published. If you want the Karlstad arithmetic run for your own municipality, your factory or your association — get in touch. The door is open.
          </Paragraph>

          <Paragraph keyLine>
            Change before you must.
          </Paragraph>

          <div className="mt-20 pt-8" style={{ borderTop: "1px solid var(--color-border)" }}>
            <p className="text-xs leading-relaxed mb-6" style={{ color: "var(--color-text-secondary)", opacity: 0.5 }}>
              Nicolas Waern, Gothenburg. WINNIIO AB develops edge-native AI platforms and digital twin implementations for European industry and infrastructure. This essay reflects independent research and analysis, and states its author&rsquo;s commercial interest in the subject. The Karlstad figures are computed from open registers and can be reproduced; the steel subcontractor is a composite archetype; passages labelled as thought experiments are exactly that.
            </p>
            <p className="text-xs leading-relaxed mb-6" style={{ color: "var(--color-text-secondary)", opacity: 0.4 }}>
              Companion papers:{" "}
              <a href="https://winniio.io/whitepapers/sverige-2030-sverige-i-tiden" className="underline" hrefLang="sv">Sverige 2030 — Sverige i tiden</a>{" · "}
              <a href="https://winniio.io/whitepapers/sweden-2030-a-nation-in-time" className="underline" hrefLang="en">Sweden 2030 — A Nation in Time</a>{" · "}
              <a href="https://winniio.io/whitepapers/resilience-musts-of-a-nation" className="underline" hrefLang="en">The Resilience Musts of a Nation</a>{" · "}
              <a href="https://winniio.io/whitepapers/sverige-i-krigstid" className="underline" hrefLang="sv">This essay in Swedish</a>
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--color-text-secondary)", opacity: 0.4 }}>
              References: Prop. 2024/25:34 (Totalförsvaret 2025–2030); CLOUD Act (US, 2018); NIST FIPS 203/204/205 (Aug 2024); NIST TN 2189; EASA Opinion 01/2021 (U-space); IEC 63278-1 (Asset Administration Shell); Red Eléctrica / ENTSO-E (28 Apr 2025); NOAA NCEI billion-dollar disasters (2024); NOAA SWPC (May 2024); Yang (2025); ITU (2023); CERT-UA (Dec 2023); FCC DOC-406055A1 (2024); Polanyi (1966); Nonaka &amp; Takeuchi (1995); Star &amp; Griesemer (1989); Remy et al. (1994); Simard et al. (1997); Helium Foundation; SMILE methodology v6.4.3, DOI 10.5281/zenodo.21757691.
            </p>
          </div>

          <div className="mt-16 text-center">
            <a
              href="/"
              className="inline-block px-8 py-3 border border-[var(--color-border)] rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:border-[var(--color-gold-dim)] transition-colors text-sm"
            >
              THE SENTINEL STORIES
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
