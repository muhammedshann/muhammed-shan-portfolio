import { skills } from '../portfolio-content';

export default function Skills() {
  return (
    <section id="why-me" aria-labelledby="skills-title" className="mx-auto w-full max-w-6xl border-t border-[#131311]/20 px-6 py-12 dark:border-white/20 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 id="skills-title" className="mb-5 text-3xl font-bold tracking-tight text-[#131311] dark:text-[#FAFAFA] sm:text-4xl">
          Skills &amp; tech stack
        </h2>
        <ul className="divide-y divide-[#131311]/15 dark:divide-white/15">
          {skills.map(({ area, tools, example }) => (
            <li key={area} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <h3 className="text-base font-semibold text-[#131311] dark:text-[#FAFAFA]">{area}</h3>
              <div>
                <p className="text-base font-medium text-[#131311] dark:text-[#FAFAFA]">{tools}</p>
                <p className="mt-1 text-base text-[#41413E] dark:text-[#B9B9B7]">{example}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
