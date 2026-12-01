---
title: Projects
description: Recent solar, battery and community energy projects: the roof we found, the system we designed and what it does for the people who use it.
menuOrder: 2
url: /projects.html
fonts: ["https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Geist+Mono:wght@400..600&display=swap"]
---
<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10">
    <div class="lg:col-span-8">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="14" cy="4.5" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">Projects</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>Case files</span></p>
      <h1 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(3rem,7.6vw,6.6rem)] font-extrabold leading-[0.88] tracking-[-0.02em]">{{ data.copy.projectsHeadline }}</h1>
      <p class="mt-7 max-w-2xl text-lg leading-relaxed text-[#4d5a53] sm:text-xl">{{ data.copy.projectsIntro }}</p>
    </div>
    <nav aria-label="Projects on this page" class="lg:col-span-4">
      <ol class="grid gap-2">
        {{# each data.projects.items }}
        <li><a href="#case-{{ @padded }}" class="group flex min-h-12 items-center gap-4 rounded-[0.6rem] border border-[#0f1d17]/12 px-4 py-2 text-[#0f1d17] no-underline transition-colors hover:border-[#0f1d17] hover:bg-[#fff6da]"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] text-[#4d5a53]">{{ @padded }}</span><span class="min-w-0 flex-1 truncate font-semibold">{{ title }}</span><span class="shrink-0 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] text-[#4d5a53]">{{ system }}</span></a></li>
        {{/ each }}
      </ol>
    </nav>
  </div>
</section>

{{# each data.projects.items }}
<section id="case-{{ @padded }}" class="scroll-mt-20 {{# if @odd }}bg-[#f3f1ea]{{ else }}bg-white{{/ if }} text-[#0f1d17]">
  <article {{# if sample }}data-sample{{/ if }} class="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
    <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-2 border-[#0f1d17] pb-5">
      <h2 class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[0.92] tracking-[-0.01em]"><span class="mb-2 block [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53] [font-stretch:100%]">Case {{ @padded }}</span>{{ title }}</h2>
      <p class="flex items-center gap-3 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.12em]"><span class="rounded-[0.35rem] bg-[#0f1d17] px-2 py-1 text-[#ffc93c]">{{ kind }}</span><span>Fitted {{ year }}</span></p>
    </div>
    <div class="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
      <figure class="lg:col-span-8">
        <div class="aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-[#e4e1d6]">
          <img src="{{ image }}" alt="{{ imageAlt }}" width="1600" height="1000" loading="lazy" class="h-full w-full object-cover">
        </div>
      </figure>
      <div class="flex flex-col lg:col-span-4">
        <p class="text-xl font-medium leading-snug">{{ summary }}</p>
        <div class="mt-7 overflow-hidden rounded-[0.8rem] border-2 border-[#0f1d17] bg-white lg:mt-auto">
          <p class="flex items-center justify-between bg-[#0f1d17] px-4 py-2.5 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.14em] text-white"><span>System card</span><span aria-hidden="true" class="flex gap-1"><span class="size-1.5 rounded-full bg-[#ffc93c]"></span><span class="size-1.5 rounded-full bg-white/30"></span><span class="size-1.5 rounded-full bg-white/30"></span></span></p>
          <dl class="grid grid-cols-2">
            <div class="border-b border-r border-[#0f1d17]/12 px-4 py-3.5"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] uppercase tracking-[0.12em] text-[#4d5a53]">System</dt><dd class="mt-1 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-2xl font-extrabold">{{ system }}</dd></div>
            <div class="border-b border-[#0f1d17]/12 px-4 py-3.5"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] uppercase tracking-[0.12em] text-[#4d5a53]">Battery</dt><dd class="mt-1 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-2xl font-extrabold">{{ battery }}</dd></div>
            <div class="border-r border-[#0f1d17]/12 px-4 py-3.5"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] uppercase tracking-[0.12em] text-[#4d5a53]">Panels</dt><dd class="mt-1 font-semibold">{{ panels }}</dd></div>
            <div class="px-4 py-3.5"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] uppercase tracking-[0.12em] text-[#4d5a53]">Where</dt><dd class="mt-1 font-semibold leading-snug">{{ place }}</dd></div>
          </dl>
        </div>
      </div>
    </div>
    <div class="mt-10 grid gap-8 md:grid-cols-3 md:gap-0">
      <div class="md:pr-8"><h3 class="flex items-center gap-2.5 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] font-medium uppercase tracking-[0.14em]"><span aria-hidden="true" class="size-2 rounded-full border border-[#0f1d17]"></span>The brief</h3><p class="mt-3 leading-relaxed text-[#4d5a53]">{{ challenge }}</p></div>
      <div class="md:border-l md:border-[#0f1d17]/15 md:px-8"><h3 class="flex items-center gap-2.5 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] font-medium uppercase tracking-[0.14em]"><span aria-hidden="true" class="size-2 rounded-full bg-[#0f1d17]/50"></span>What we did</h3><p class="mt-3 leading-relaxed text-[#4d5a53]">{{ solution }}</p></div>
      <div class="md:border-l md:border-[#0f1d17]/15 md:pl-8"><h3 class="flex items-center gap-2.5 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] font-medium uppercase tracking-[0.14em]"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span>The result</h3><p class="mt-3 leading-relaxed text-[#0f1d17]">{{ result }}</p></div>
    </div>
  </article>
</section>
{{/ each }}

<section class="bg-[#ffc93c] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-end">
    <div class="lg:col-span-7">
      <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.6rem,6vw,5.2rem)] font-extrabold leading-[0.9] tracking-[-0.015em]">Want your roof on this page?</h2>
      <p class="mt-6 max-w-xl text-lg leading-relaxed text-[#0f1d17]/80">{{ data.copy.closingText }}</p>
    </div>
    <div class="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
      <a href="/contact.html" class="group/b inline-flex min-h-13 items-center gap-3 rounded-[0.6rem] bg-brand px-6 text-base font-semibold text-white no-underline transition hover:brightness-110 focus-visible:outline-[#0f1d17]"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)]"></span>Get a free quote</a>
      <a href="/how-it-works.html" class="inline-flex min-h-13 items-center gap-2 rounded-[0.6rem] border-2 border-[#0f1d17] px-6 text-base font-semibold text-[#0f1d17] no-underline transition-colors hover:bg-[#0f1d17] hover:text-[#ffc93c] focus-visible:outline-[#0f1d17]">How it works <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
