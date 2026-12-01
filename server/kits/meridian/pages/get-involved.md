---
title: Get involved
description: Partner with us, give your expertise, fundraise or leave a gift in your will.
url: /get-involved.html
fonts: ["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#eaf0ee] text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="grid gap-12 pb-20 pl-6 pt-14 sm:pl-12 sm:pt-20 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-[#eaf0ee] sm:-left-12"></span>Get involved</p>
        <h1 class="mt-6 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.8rem,6.6vw,6.2rem)] font-bold leading-[0.92] tracking-[-0.05em]">{{ data.copy.involveTitle }}</h1>
        <p class="mt-8 max-w-xl text-lg leading-relaxed text-[#33444f]">{{ data.copy.involveText }}</p>
      </div>
      <figure class="relative lg:col-span-5">
        <div class="relative aspect-square overflow-hidden rounded-full bg-brand">
          <img data-photo="partners" src="/assets/img/kit/meridian/partners.webp" alt="Volunteers and partner staff working together" width="1200" height="1200" class="h-full w-full object-cover mix-blend-multiply grayscale contrast-125">
        </div>
        <svg viewBox="0 0 100 100" aria-hidden="true" class="pointer-events-none absolute inset-0 text-white/50" fill="none" stroke="currentColor" stroke-width="0.25"><ellipse cx="50" cy="50" rx="12" ry="50"/><ellipse cx="50" cy="50" rx="30" ry="50"/><ellipse cx="50" cy="50" rx="42" ry="50"/><path d="M0 50h100M50 0v100M7 25h86M7 75h86"/></svg>
      </figure>
    </div>
  </div>
</section>

<section class="relative bg-white text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="py-24 pl-6 sm:py-32 sm:pl-12">
      <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white sm:-left-12"></span>Four ways in</p>
      <ul class="mt-12 grid gap-px border border-[#0b1a24]/15 bg-[#0b1a24]/15 md:grid-cols-2">
        {{# each data.involve.items }}
        <li {{# if sample }}data-sample{{/ if }} class="group relative flex flex-col bg-white p-8 transition-colors hover:bg-[#eaf0ee] sm:p-10">
          <span aria-hidden="true" class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-[6rem] font-bold leading-[0.8] tracking-[-0.05em] text-brand [font-stretch:75%]">{{ code }}</span>
          <h2 class="mt-8 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-3xl font-bold tracking-[-0.03em]">{{ title }}</h2>
          <p class="mt-3 max-w-md text-lg leading-relaxed text-[#33444f]">{{ summary }}</p>
          <a href="/contact.html" class="mt-8 inline-flex min-h-11 w-fit items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#0b1a24] no-underline after:absolute after:inset-0 group-hover:text-brand">Talk to us <span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
        </li>
        {{/ each }}
      </ul>
    </div>
  </div>
</section>

<section class="relative bg-[#0b1a24] text-white">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="grid gap-12 py-24 pl-6 sm:py-28 sm:pl-12 lg:grid-cols-12 lg:items-center">
      <blockquote class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(1.9rem,3.6vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.03em] lg:col-span-8">“A few hours a month from the right person can save a partner a year of trial and error.”</blockquote>
      <div class="lg:col-span-3 lg:col-start-10">
        <p class="text-white/70">Most volunteers advise remotely. Tell us what you know and we'll match you with a partner who needs it.</p>
        <a href="/contact.html" class="group mt-6 flex min-h-14 items-center justify-between bg-brand px-6 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white no-underline transition hover:brightness-110">Get in touch <span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
      </div>
    </div>
  </div>
</section>
