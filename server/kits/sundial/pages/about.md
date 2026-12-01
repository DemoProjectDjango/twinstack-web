---
title: About
description: Who we are: a local team of electricians, roofers and designers fitting solar, batteries and chargers, and the environmental work we do beyond the roof.
menuOrder: 5
url: /about.html
fonts: ["https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Geist+Mono:wght@400..600&display=swap"]
---
<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 sm:pt-20">
    <div class="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
      <div class="lg:col-span-8">
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="4.25" cy="12.27" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">About</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>{{ site.name }}</span></p>
        <h1 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(3rem,7.6vw,6.6rem)] font-extrabold leading-[0.88] tracking-[-0.02em]">{{ data.copy.aboutHeadline }}</h1>
      </div>
      <p class="text-lg leading-relaxed text-[#4d5a53] lg:col-span-4">{{ data.copy.aboutIntro }}</p>
    </div>
    <figure class="relative mt-12 sm:mt-14">
      <div class="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#e4e1d6] sm:aspect-[21/9]">
        <img data-photo="team" src="/assets/img/kit/sundial/team.webp" alt="The install team's van loaded with ladders, ready for the day's jobs" width="1600" height="1067" class="h-full w-full object-cover">
      </div>
      <figcaption class="absolute bottom-4 left-4 right-4 flex items-start gap-2 rounded-[0.45rem] bg-white/95 px-3 py-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium leading-snug text-[#0f1d17] sm:right-auto"><span class="shrink-0 font-semibold">06:50</span><span aria-hidden="true" class="mt-[0.3rem] size-1.5 shrink-0 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/40"></span><span>{{ data.copy.teamCaption }}</span></figcaption>
    </figure>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-8 sm:px-8 sm:pb-28 lg:grid-cols-12 lg:gap-10">
    <div class="lg:col-span-5">
      <div class="lg:sticky lg:top-28">
        <p aria-hidden="true" class="[font-family:Archivo,Geist,sans-serif] text-[6rem] font-extrabold leading-[0.6] text-[#ffc93c] [-webkit-text-stroke:1.5px_#0f1d17]">“</p>
        <blockquote class="mt-2 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:75%] text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.04] tracking-[-0.01em]">{{ data.copy.pullQuote }}</blockquote>
        {{# if site.foundedYear }}<p class="mt-8 flex items-center gap-2.5 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] uppercase tracking-[0.14em] text-[#4d5a53]"><span aria-hidden="true" class="size-1.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/40"></span>Fitting solar since {{ site.foundedYear }}</p>{{/ if }}
      </div>
    </div>
    <div class="grid gap-6 text-[1.12rem] leading-relaxed text-[#33413a] lg:col-span-6 lg:col-start-7 lg:pt-6">
      <p class="text-[1.35rem] font-medium leading-snug text-[#0f1d17]">{{ data.copy.story1 }}</p>
      <p>{{ data.copy.story2 }}</p>
      <p>{{ data.copy.story3 }}</p>
      <a href="/projects.html" class="mt-2 inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-[#0f1d17] underline decoration-[#ffc93c] decoration-[3px] underline-offset-[7px] transition-colors hover:decoration-brand">See what we've fitted <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

<section class="bg-[#f3f1ea] text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.commitmentsTitle }}</h2>
    <ol class="mt-12 grid border-t-2 border-[#0f1d17] md:grid-cols-2">
      {{# each data.commitments.items }}
      <li {{# if sample }}data-sample{{/ if }} class="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 border-b border-[#0f1d17]/15 py-8 md:odd:pr-10 md:even:border-l md:even:pl-10">
        <span class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[2.6rem] font-extrabold leading-none text-[#0f1d17]/25">{{ @padded }}</span>
        <div><h3 class="[font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.6rem] font-bold leading-tight">{{ title }}</h3><p class="mt-2 leading-relaxed text-[#4d5a53]">{{ text }}</p></div>
      </li>
      {{/ each }}
    </ol>
  </div>
</section>

<section class="bg-[#fff6da] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:items-start lg:gap-10">
    <figure class="lg:col-span-6">
      <div class="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#e6dcb8]">
        <img data-photo="meadow" src="/assets/img/kit/sundial/meadow.webp" alt="Ground-mounted solar panels in a meadow of wildflowers" width="1920" height="1080" loading="lazy" class="h-full w-full object-cover">
      </div>
    </figure>
    <div class="lg:col-span-6 lg:pl-4">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 16 16" aria-hidden="true" class="size-4 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 14.5V7.5M8 9.5C8 6 10.5 3.5 14 3.5c0 3.5-2.5 6-6 6zM8 11C8 8.2 6 6 2.5 6 2.5 8.8 4.5 11 8 11z"/></svg><span class="text-[#0f1d17]">For the planet</span></p>
      <h2 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.beyondTitle }}</h2>
      <p class="mt-6 text-[1.05rem] leading-relaxed text-[#4d5a53]">{{ data.copy.beyondText }}</p>
      <ul class="mt-9 grid gap-x-8 border-t-2 border-[#0f1d17] sm:grid-cols-2">
        {{# each data.nature.items }}
        <li {{# if sample }}data-sample{{/ if }} class="border-b border-[#0f1d17]/15 py-5">
          <p class="flex items-center gap-2.5 font-semibold"><span aria-hidden="true" class="size-2 shrink-0 rounded-full bg-brand"></span>{{ title }}</p>
          <p class="mt-1.5 text-[0.95rem] leading-relaxed text-[#4d5a53]">{{ text }}</p>
        </li>
        {{/ each }}
      </ul>
    </div>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.teamTitle }}</h2>
      <p class="max-w-sm leading-relaxed text-[#4d5a53]">Everyone here is on the payroll, and everyone has been up a ladder.</p>
    </div>
    <ul class="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {{# each data.team.items }}
      <li {{# if sample }}data-sample{{/ if }} class="border-t-2 border-[#0f1d17] pt-6">
        <div class="flex items-center gap-4">
          <span aria-hidden="true" class="grid size-16 shrink-0 place-items-center rounded-full bg-[#ffc93c] [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-xl font-extrabold text-[#0f1d17] shadow-[0_0_0_6px_rgb(255_201_60/0.25)]">{{ initials }}</span>
          <p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">Since {{ since }}</p>
        </div>
        <h3 class="mt-5 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.55rem] font-bold leading-tight">{{ name }}</h3>
        <p class="mt-1 text-[#4d5a53]">{{ role }}</p>
      </li>
      {{/ each }}
    </ul>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-[#0f1d17] text-white">
  <div aria-hidden="true" class="absolute bottom-0 right-[6%] -z-10 aspect-square w-[min(26rem,80vw)] translate-y-1/2 rounded-full bg-[#ffc93c] shadow-[0_0_0_2rem_rgb(255_201_60/0.12),0_0_0_4rem_rgb(255_201_60/0.06)]"></div>
  <div class="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 pb-44 pt-16 sm:px-8 sm:pb-48 sm:pt-20 lg:pb-24">
    <div>
      <h2 class="max-w-[16ch] text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.92] tracking-[-0.01em]">Come and meet us on your roof.</h2>
      <p class="mt-5 max-w-lg leading-relaxed text-white/75">The survey is free, takes about an hour, and you'll meet the people who'd do the work.</p>
    </div>
    <a href="/contact.html" class="group/b inline-flex min-h-13 w-fit shrink-0 items-center gap-3 rounded-[0.6rem] bg-brand px-6 text-base font-semibold text-white no-underline transition hover:brightness-110 focus-visible:outline-white"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)]"></span>Book a free survey</a>
  </div>
</section>
