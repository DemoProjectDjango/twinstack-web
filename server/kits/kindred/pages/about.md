---
title: About us
description: How a Tuesday soup lunch grew into a local charity, what we hold to and the people who run it.
url: /about.html
menuOrder: 1
fonts: ["https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&family=Young+Serif&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl items-center gap-x-14 gap-y-16 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:pb-24">
    <div class="lg:col-span-6">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.8rem] font-semibold leading-none text-brand">About {{ site.name }}</p>
      <h1 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[1.02] tracking-[-0.03em]">{{ data.copy.aboutTitle }}</h1>
      <p class="mt-7 max-w-xl text-lg leading-relaxed text-[#5f4b5e] sm:text-xl">{{ data.copy.aboutText }}</p>
    </div>
    <figure class="relative lg:col-span-6">
      <div class="overflow-hidden rounded-[2.5rem] rounded-br-[10rem] border-2 border-[#2a1630] bg-[#e8d3bb] shadow-[6px_6px_0_#2a1630]">
        <img data-photo="about" src="/assets/img/kit/kindred/about.webp" alt="The team and long-standing volunteers around a kitchen table with mugs of tea" width="1600" height="1200" class="aspect-[4/3] w-full object-cover">
      </div>
      {{# if site.foundedYear }}
      <p class="absolute -left-3 -top-6 grid size-28 -rotate-12 place-items-center rounded-full border-2 border-[#2a1630] bg-[#ffc79e] text-center shadow-[3px_3px_0_#2a1630] sm:-left-8 sm:size-32">
        <span><span class="block [font-family:Caveat,cursive] text-lg font-semibold leading-none">here since</span><span class="block [font-family:Young_Serif,Georgia,serif] text-[2rem] leading-none">{{ site.foundedYear }}</span></span>
      </p>
      {{/ if }}
      <figcaption class="mt-5 flex items-center gap-3 [font-family:Caveat,cursive] text-xl font-semibold text-[#5f4b5e]"><svg viewBox="0 0 40 24" aria-hidden="true" class="h-5 w-8 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M36 20C26 20 12 16 6 4"/><path d="M3 11l3-7 7 2"/></svg>Some of the people who make it happen</figcaption>
    </figure>
  </div>
</section>

<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl border-t-2 border-dotted border-[#2a1630]/25 px-5 py-20 sm:px-8 sm:py-28">
    <div class="grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <p class="[font-family:Caveat,cursive] text-[2rem] font-semibold leading-none text-brand lg:col-span-3">How it started</p>
      <div class="lg:col-span-9">
        <p class="[font-family:Young_Serif,Georgia,serif] text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.28] tracking-[-0.01em]">{{ data.copy.story1 }}</p>
        <div class="mt-10 grid gap-8 text-lg leading-relaxed text-[#5f4b5e] md:grid-cols-2 md:gap-12">
          <p>{{ data.copy.story2 }}</p>
          <p>{{ data.copy.story3 }}</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-[#2a1630] text-[#fbf5ec]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-[#ffc79e]">Along the way</p>
    <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">From one pot of soup</h2>
    <ol class="relative mt-16 grid gap-10 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-0 before:border-l-2 before:border-dashed before:border-[#fbf5ec]/30 lg:grid-cols-5 lg:gap-8 lg:before:inset-x-0 lg:before:bottom-auto lg:before:left-0 lg:before:top-[11px] lg:before:h-0 lg:before:w-auto lg:before:border-l-0 lg:before:border-t-2">
      {{# each data.milestones.items }}
      <li {{# if sample }}data-sample{{/ if }} class="relative pl-12 lg:pl-0 lg:pt-12">
        <span aria-hidden="true" class="absolute left-0 top-1 size-6 rounded-full border-[3px] border-[#ffc79e] bg-[#2a1630] lg:top-0 in-[li:last-child]:bg-[#ffc79e]"></span>
        <p class="[font-family:Young_Serif,Georgia,serif] text-[2.6rem] leading-none text-[#ffc79e]">{{ year }}</p>
        <p class="mt-3 max-w-xs leading-relaxed text-[#e8dde4]">{{ text }}</p>
      </li>
      {{/ each }}
    </ol>
  </div>
</section>

<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <h2 class="text-center text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">{{ data.copy.valuesTitle }}</h2>
    <ol class="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-3">
      {{# each data.values.items }}
      <li class="text-center md:odd:mt-0 md:even:mt-12">
        <span aria-hidden="true" class="relative mx-auto grid size-20 place-items-center [font-family:Caveat,cursive] text-[2.8rem] font-bold leading-none text-brand"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full in-[li:nth-child(2)]:rotate-90 in-[li:nth-child(3)]:-rotate-45" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>{{ @number }}</span>
        <h3 class="mt-6 [font-family:Young_Serif,Georgia,serif] text-[1.7rem] leading-tight">{{ title }}</h3>
        <p class="mx-auto mt-3 max-w-xs text-lg leading-relaxed text-[#5f4b5e]">{{ text }}</p>
      </li>
      {{/ each }}
    </ol>
  </div>
</section>

<section class="bg-[#f7dfe0] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">{{ data.copy.teamTitle }}</h2>
      <p class="[font-family:Caveat,cursive] text-[1.6rem] font-semibold leading-none text-brand">and a lot of volunteers</p>
    </div>
    <ul class="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
      {{# each data.team.items }}
      <li {{# if sample }}data-sample{{/ if }} class="text-center">
        <span aria-hidden="true" class="relative mx-auto grid aspect-square w-full max-w-[11rem] place-items-center rounded-full border-2 border-[#2a1630] bg-brand [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4vw,3.4rem)] leading-none text-white shadow-[4px_4px_0_#2a1630] in-[li:nth-child(4n+2)]:bg-[#ffc79e] in-[li:nth-child(4n+2)]:text-[#2a1630] in-[li:nth-child(4n+3)]:bg-[#2a1630] in-[li:nth-child(4n+3)]:text-[#ffc79e] in-[li:nth-child(4n+4)]:bg-[#a9c0a7] in-[li:nth-child(4n+4)]:text-[#2a1630]">{{ initials }}</span>
        <p class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.35rem] leading-tight">{{ name }}</p>
        <p class="mt-1 text-[0.95rem] text-[#5f4b5e]">{{ role }}</p>
      </li>
      {{/ each }}
    </ul>
  </div>
</section>

<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <h2 class="max-w-[20ch] text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">Three ways to be part of it</h2>
    <ul class="mt-12 grid gap-5 md:grid-cols-3">
      <li class="group relative flex flex-col rounded-[2rem] border-2 border-[#2a1630] bg-brand p-7 text-white shadow-[5px_5px_0_#2a1630] transition hover:-translate-y-1 sm:p-8">
        <p class="[font-family:Caveat,cursive] text-2xl font-semibold leading-none text-white/90">Give</p>
        <h3 class="mt-3 [font-family:Young_Serif,Georgia,serif] text-[1.7rem] leading-tight"><a href="/donate.html" class="text-white no-underline after:absolute after:inset-0">Fund a lunch, a warm pack or a call</a></h3>
        <p class="mt-auto pt-8 font-semibold">Donate <span aria-hidden="true" class="inline-block transition-transform group-hover:translate-x-1">→</span></p>
      </li>
      <li class="group relative flex flex-col rounded-[2rem] border-2 border-[#2a1630] bg-[#ffc79e] p-7 text-[#2a1630] shadow-[5px_5px_0_#2a1630] transition hover:-translate-y-1 sm:p-8">
        <p class="[font-family:Caveat,cursive] text-2xl font-semibold leading-none text-[#2a1630]">Help</p>
        <h3 class="mt-3 [font-family:Young_Serif,Georgia,serif] text-[1.7rem] leading-tight"><a href="/volunteer.html" class="text-[#2a1630] no-underline after:absolute after:inset-0">Give an hour to the lunch club or the phones</a></h3>
        <p class="mt-auto pt-8 font-semibold">Volunteer <span aria-hidden="true" class="inline-block transition-transform group-hover:translate-x-1">→</span></p>
      </li>
      <li class="group relative flex flex-col rounded-[2rem] border-2 border-[#2a1630] bg-[#fffaf3] p-7 text-[#2a1630] shadow-[5px_5px_0_#2a1630] transition hover:-translate-y-1 sm:p-8">
        <p class="[font-family:Caveat,cursive] text-2xl font-semibold leading-none text-brand">Visit</p>
        <h3 class="mt-3 [font-family:Young_Serif,Georgia,serif] text-[1.7rem] leading-tight"><a href="/contact.html" class="text-[#2a1630] no-underline after:absolute after:inset-0">Pop in for a cuppa and see what we do</a></h3>
        <p class="mt-auto pt-8 font-semibold">Say hello <span aria-hidden="true" class="inline-block transition-transform group-hover:translate-x-1">→</span></p>
      </li>
    </ul>
  </div>
</section>
