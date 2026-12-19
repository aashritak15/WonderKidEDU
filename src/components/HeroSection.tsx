import HeroSearch from "./home/HeroSearch";

const HeroSection = () => (
  <section id="home" className="relative bg-cream">
    <div className="wk-container relative flex min-h-screen flex-col items-center justify-center pb-20 pt-32">
      <div className="w-full max-w-4xl text-center">
        <h1 className="mx-auto max-w-3xl text-5xl font-normal leading-[1.08] tracking-headline text-ink md:text-6xl lg:text-7xl">
          What are you working on with <span className="highlight">your child</span> today?
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl">
          Tell us what's on your mind, and we'll point you to expert-backed videos and guides.
        </p>

        <HeroSearch className="mt-10" />
      </div>
    </div>
  </section>
);

export default HeroSection;
