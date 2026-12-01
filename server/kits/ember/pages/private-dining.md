---
title: Private dining
description: Book our arch table or the whole restaurant for birthdays, dinners and celebrations.
url: /private-dining.html
fonts: ["https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..800,0..100;1,9..144,300..800,0..100&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#14100d] text-[#f1e9dc]">
  <div class="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-24">
    <div class="mx-auto max-w-4xl text-center">
      <p class="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#b3a593]">Private dining</p>
      <h1 class="mt-6 text-balance [font-family:Fraunces,Georgia,serif] text-[clamp(2.8rem,7vw,6.2rem)] font-light leading-[0.98] tracking-[-0.035em] [font-variation-settings:'SOFT'_100]">{{ data.copy.privateTitle }}</h1>
      <p class="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-[#cfc3b1]">{{ data.copy.privateText }}</p>
    </div>
    <div class="relative mx-auto mt-16 max-w-6xl">
      <div aria-hidden="true" class="absolute -inset-x-3 -top-3 bottom-0 rounded-t-full border border-b-0 border-[#f1e9dc]/15 sm:-inset-x-5 sm:-top-5"></div>
      <div class="aspect-[4/5] overflow-hidden rounded-t-full sm:aspect-[16/10]">
        <img data-photo="table" src="/assets/img/kit/ember/table.webp" alt="A long candlelit table set for a private dinner under a brick arch" width="1536" height="1024" class="h-full w-full object-cover">
      </div>
    </div>
  </div>
</section>

<section class="bg-[#f1e9dc] text-[#2a211b]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div class="flex flex-wrap items-end justify-between gap-6 border-b-2 border-double border-[#2a211b]/40 pb-6">
      <h2 class="[font-family:Fraunces,Georgia,serif] text-[clamp(2.4rem,5vw,4.2rem)] font-light italic leading-none tracking-[-0.03em]">Choose your table</h2>
      <p class="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#6b5d50]">Every gathering gets a menu from the chef</p>
    </div>
    <ul class="mt-14 grid gap-8 md:grid-cols-3">
      {{# each data.occasions.items }}
      <li {{# if sample }}data-sample{{/ if }} class="relative flex flex-col rounded-t-full border border-[#2a211b]/25 px-7 pb-9 pt-28 text-center sm:pt-32">
        <span aria-hidden="true" class="absolute inset-2 rounded-t-full border border-dotted border-[#2a211b]/20"></span>
        <span aria-hidden="true" class="absolute left-1/2 top-9 -translate-x-1/2 [font-family:Fraunces,Georgia,serif] text-5xl font-light italic leading-none text-[#2a211b]/25 sm:top-10">{{ @number }}</span>
        <p class="text-[0.64rem] font-semibold uppercase tracking-[0.3em] text-brand">{{ guests }}</p>
        <h3 class="mt-4 [font-family:Fraunces,Georgia,serif] text-[2rem] italic leading-tight">{{ title }}</h3>
        <p class="mt-4 text-[#4a3d33]">{{ summary }}</p>
      </li>
      {{/ each }}
    </ul>
  </div>
</section>

<section class="bg-[#e7dcc9] text-[#2a211b]">
  <div class="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
    <div class="lg:col-span-4">
      <p class="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#6b5d50]">How it works</p>
      <h2 class="mt-5 [font-family:Fraunces,Georgia,serif] text-[clamp(2.4rem,4.4vw,3.8rem)] font-light leading-none tracking-[-0.03em]">Three steps to a long table.</h2>
    </div>
    <ol class="relative lg:col-span-7 lg:col-start-6">
      <span aria-hidden="true" class="absolute bottom-10 left-[1.6rem] top-10 border-l border-dashed border-[#2a211b]/30"></span>
      <li class="relative grid grid-cols-[3.25rem_1fr] gap-6 pb-12">
        <span aria-hidden="true" class="grid size-[3.25rem] place-items-center rounded-t-full bg-[#14100d] [font-family:Fraunces,Georgia,serif] text-2xl italic text-[#f1e9dc]">1</span>
        <div class="pt-2"><h3 class="[font-family:Fraunces,Georgia,serif] text-2xl">Tell us the date and how many.</h3><p class="mt-2 text-lg text-[#4a3d33]">We'll let you know what's free and which space suits your group.</p></div>
      </li>
      <li class="relative grid grid-cols-[3.25rem_1fr] gap-6 pb-12">
        <span aria-hidden="true" class="grid size-[3.25rem] place-items-center rounded-t-full bg-[#14100d] [font-family:Fraunces,Georgia,serif] text-2xl italic text-[#f1e9dc]">2</span>
        <div class="pt-2"><h3 class="[font-family:Fraunces,Georgia,serif] text-2xl">Plan the menu with the chef.</h3><p class="mt-2 text-lg text-[#4a3d33]">A feasting menu of the season's best, with dietary needs taken care of.</p></div>
      </li>
      <li class="relative grid grid-cols-[3.25rem_1fr] gap-6">
        <span aria-hidden="true" class="grid size-[3.25rem] place-items-center rounded-t-full bg-brand [font-family:Fraunces,Georgia,serif] text-2xl italic text-white">3</span>
        <div class="pt-2"><h3 class="[font-family:Fraunces,Georgia,serif] text-2xl">Arrive and enjoy it.</h3><p class="mt-2 text-lg text-[#4a3d33]">We set the table, pour the wine and look after your guests.</p></div>
      </li>
    </ol>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-[#14100d] text-[#f1e9dc]">
  <div aria-hidden="true" class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_120%,rgb(214_110_50/0.2),transparent_60%)]"></div>
  <div class="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
    <h2 class="[font-family:Fraunces,Georgia,serif] text-[clamp(2.8rem,7vw,6rem)] font-light italic leading-[0.95] tracking-[-0.035em]">Have a date in mind?</h2>
    <p class="mx-auto mt-6 max-w-md text-lg text-[#cfc3b1]">Tell us when, how many and what you're celebrating. We'll reply within a day.</p>
    <div class="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
      {{# if site.contact.email }}<a href="mailto:{{ site.contact.email }}" class="inline-flex min-h-14 items-center gap-3 bg-brand px-8 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-white no-underline shadow-[inset_0_0_0_3px_#14100d,inset_0_0_0_4px_rgb(255_255_255/0.45)] transition hover:brightness-110">Email us <span aria-hidden="true">→</span></a>{{/ if }}
      {{# if site.contact.phone }}<a href="tel:{{ site.contact.phone }}" class="inline-flex min-h-14 items-center border border-[#f1e9dc]/40 px-8 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#f1e9dc] no-underline transition-colors hover:border-[#f1e9dc] hover:bg-[#f1e9dc] hover:text-[#14100d]">Call {{ site.contact.phone }}</a>{{/ if }}
      <a href="/contact.html" class="inline-flex min-h-14 items-center border-b border-[#f1e9dc]/40 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#f1e9dc] no-underline hover:border-[#f1e9dc]">Visit us</a>
    </div>
  </div>
</section>
