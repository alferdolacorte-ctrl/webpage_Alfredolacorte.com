// app/page.tsx

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-20">

      {/* WORK */}
      <section id="work" aria-labelledby="work-title" className="space-y-12">
        <SectionHeader title="Impact, film & research" />

        {/* Impact & Communication */}
        <div className="space-y-6">
          <h3 className="text-sm font-medium text-zinc-900 uppercase tracking-wider">
            Impact &amp; communication
          </h3>
          <div className="space-y-8">
            <ProjectCard
              title="The Longer You Bleed — Impact Campaign & Audience Design"
              role="Impact Producer & Communications Lead"
              description="Lead of outreach and audience strategy for a documentary about how young Ukrainians process war and trauma through social media. Designing audience architecture, coordinating NGO/university/mental-health partnerships, building large-scale outreach cycles, and editing the film's Substack and social-media presence."
              meta="Feature documentary · Impact campaign in progress"
              link="https://thelongeryoubleed.com"
              linkText="Visit website"
            />
          </div>
        </div>

        {/* Film & Production */}
        <div className="space-y-6">
          <h3 className="text-sm font-medium text-zinc-900 uppercase tracking-wider">
            Film &amp; production
          </h3>
          <div className="space-y-8">
            <ProjectCard
              title="This Is My Beautiful House"
              role="Executive Producer (Cota Mil Producciones)"
              description="Global docu-fiction exploring informal architectures of 'home' and displacement, produced in collaboration with Urban Think Tank, Gran Horizonte Films and others. Supporting development, financing strategy and impact-oriented distribution."
              meta="Docu-fiction feature · Post-production"
              link="https://app.frame.io/reviews/23ac80a5-d5fd-4eff-8ad0-50e4b2a819ad"
              linkText="Watch trailer (password required)"
            />
          </div>
        </div>

        {/* Research & Experiments */}
        <div className="space-y-6">
          <h3 className="text-sm font-medium text-zinc-900 uppercase tracking-wider">
            Research &amp; experimental media
          </h3>
          <div className="space-y-8">
            <ProjectCard
              title="Invasión Amazónica en la ciudad condal"
              role="Director & Sound/Image Designer"
              description="Experimental film built from jungle field recordings and audio-reactive colour systems scripted in After Effects, exploring extractivism, urban space and Amazonian sound."
              meta="Experimental short"
              link="https://alternativa.cccb.org/2024//ca/fest/cos-en-participacio/microcurts-guanyadors"
              linkText="Winner - Online Voting Award, L'Alternativa 2024"
            />
          </div>
        </div>
      </section>

      {/* WRITING */}
      <section
        id="writing"
        aria-labelledby="writing-title"
        className="space-y-6"
      >
        <SectionHeader eyebrow="Editorial" title="Writing" />
        <div className="grid gap-8 md:grid-cols-2 text-sm md:text-base text-zinc-700">
          <div className="space-y-4 leading-relaxed">
            <p>
              I write across culture, media, impact campaigns and
              research. This includes newsletter work for{" "}
              <span className="italic">The Longer You Bleed</span>, writing for
              institutional projects, and earlier journalism for{" "}
              <span className="italic">The Objective</span>.
            </p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Substack & newsletters for impact campaigns</li>
              <li>Research-based texts for cultural institutions</li>
              <li>Essays on media, trauma and digital storytelling</li>
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Selected outlets
            </p>
            <ul className="space-y-2 leading-relaxed">
              <li>
                <a
                  href="https://theobjective.com/autor/alfredo-la-corte/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium underline hover:text-zinc-900"
                >
                  The Objective
                </a>{" "}
                – culture & politics (Spain)
              </li>
              <li>
                <a
                  href="https://substack.com/@alfredolacorte"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium underline hover:text-zinc-900"
                >
                  Substack
                </a>{" "}
                – personal newsletter
              </li>
              <li>
                <a
                  href="https://substack.com/@thelongeryoubleed0"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium underline hover:text-zinc-900"
                >
                  The Longer You Bleed – Impact Substack
                </a>{" "}
                – editor
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="space-y-6 pb-12"
      >
        <SectionHeader eyebrow="Work together" title="Contact" />
        <div className="max-w-xl space-y-5 text-sm md:text-base text-zinc-700 leading-relaxed">
          <p>
            If you&apos;re working on a film, cultural project, or research
            initiative and need help with impact producing, audience design or
            communications, I&apos;d love to hear from you.
          </p>
          <p>
            Tell me a bit about the project, what stage you&apos;re in, and
            what kind of support you&apos;re looking for.
          </p>
        </div>
      </section>
    </div>
  );
}

// Small presentational components in the same file for now

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
};

function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  return (
    <header className="space-y-2">
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-zinc-900">
        {title}
      </h2>
    </header>
  );
}

type ProjectCardProps = {
  title: string;
  role: string;
  description: string;
  meta?: string;
  link?: string;
  linkText?: string;
};

function ProjectCard({ title, role, description, meta, link, linkText }: ProjectCardProps) {
  return (
    <article className="space-y-2">
      <div>
        <h4 className="text-base font-medium text-zinc-900">{title}</h4>
        <p className="mt-1 text-xs text-zinc-500">{role}</p>
      </div>
      <p className="text-sm text-zinc-700 leading-relaxed">{description}</p>
      {meta && (
        <p className="text-xs text-zinc-500 mt-2">
          {meta}
        </p>
      )}
      {link && (
        <p className="text-xs mt-2">
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-zinc-900"
          >
            {linkText || "Visit project"}
          </a>
        </p>
      )}
    </article>
  );
}
