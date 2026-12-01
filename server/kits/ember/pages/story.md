---
title: Our story
description: How our kitchen began, who cooks for you and what we believe in.
url: /story.html
fonts: ["https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..800,0..100;1,9..144,300..800,0..100&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#14100d] text-[#f1e9dc]">
  <div aria-hidden="true" class="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_80%,rgb(214_110_50/0.14),transparent_60%)]"></div>
  <div class="mx-auto grid max-w-7xl items-end gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-12 lg:pb-28">
    <div class="lg:col-span-7 lg:pb-10">
      <p class="flex items-center gap-4 text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#b3a593]"><span>Our story</span><span aria-hidden="true" class="h-px w-16 bg-[#f1e9dc]/25"></span></p>
      <h1 class="mt-8 [font-family:Fraunces,Georgia,serif] text-[clamp(3rem,7.4vw,6.6rem)] font-light leading-[0.95] tracking-[-0.035em] [font-variation-settings:'SOFT'_100]">{{ data.copy.storyTitle }}</h1>
    </div>
    <figure class="relative mx-auto w-full max-w-md lg:col-span-4 lg:col-start-9">
      <div aria-hidden="true" class="absolute -inset-3 rounded-t-full border border-[#f1e9dc]/15"></div>
      <div class="aspect-[3/4] overflow-hidden rounded-t-full">
        <img data-photo="kitchen" src="/assets/img/kit/ember/kitchen.webp" alt="A cook plating a dish with tweezers at the pass" width="1024" height="1536" class="h-full w-full object-cover">
      </div>
      <figcaption class="mt-6 text-center [font-family:Fraunces,Georgia,serif] text-base italic text-[#b3a593]">At the pass, a few minutes before service.</figcaption>
    </figure>
  </div>
</section>

<section class="bg-[#f1e9dc] text-[#2a211b]">
  <div class="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
    <p class="[font-family:Fraunces,Georgia,serif] text-[clamp(1.7rem,3vw,2.5rem)] font-light leading-[1.2] tracking-[-0.01em] first-letter:float-left first-letter:mr-3 first-letter:mt-[0.08em] first-letter:text-[3.4em] first-letter:font-normal first-letter:italic first-letter:leading-[0.8] first-letter:text-brand lg:col-span-7">{{ data.copy.story1 }}</p>
    <div class="space-y-6 border-t border-[#2a211b]/20 pt-8 text-lg leading-relaxed text-[#4a3d33] lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-2">
      <p>{{ data.copy.story2 }}</p>
      <p>{{ data.copy.story3 }}</p>
    </div>
  </div>
</section>

<section class="bg-[#e7dcc9] text-[#2a211b]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div class="flex flex-wrap items-end justify-between gap-6 border-b-2 border-double border-[#2a211b]/40 pb-6">
      <h2 class="[font-family:Fraunces,Georgia,serif] text-[clamp(2.4rem,5vw,4.2rem)] font-light italic leading-none tracking-[-0.03em]">What we cook by</h2>
      <p class="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#6b5d50]">House rules, kept since day one</p>
    </div>
    <ol class="grid md:grid-cols-3">
      {{# each data.values.items }}
      <li {{# if sample }}data-sample{{/ if }} class="border-b border-dotted border-[#2a211b]/30 py-10 md:border-b-0 md:px-8 md:first:pl-0 md:[&:not(:first-child)]:border-l">
        <p aria-hidden="true" class="[font-family:Fraunces,Georgia,serif] text-7xl font-light italic leading-none text-brand">{{ @number }}</p>
        <h3 class="mt-6 [font-family:Fraunces,Georgia,serif] text-3xl tracking-[-0.01em]">{{ title }}</h3>
        <p class="mt-3 text-[#4a3d33]">{{ text }}</p>
      </li>
      {{/ each }}
    </ol>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-[#14100d] text-[#f1e9dc]">
  <img data-photo="market" src="/assets/img/kit/ember/market.webp" alt="Crates of beetroot, chard and squash at the market" width="1024" height="1024" loading="lazy" class="absolute inset-0 -z-20 h-full w-full object-cover">
  <div aria-hidden="true" class="absolute inset-0 -z-10 bg-gradient-to-r from-[#14100d] via-[#14100d]/85 to-[#14100d]/20 max-md:bg-[#14100d]/75"></div>
  <div class="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40">
    <div class="max-w-xl">
      <p class="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#cfc3b1]">Where it comes from</p>
      <h2 class="mt-5 [font-family:Fraunces,Georgia,serif] text-[clamp(2.4rem,5vw,4.4rem)] font-light leading-[1] tracking-[-0.03em] [font-variation-settings:'SOFT'_100]">{{ data.copy.sourcingTitle }}</h2>
      <p class="mt-7 text-lg leading-relaxed text-[#e3d8c6]">{{ data.copy.sourcingText }}</p>
    </div>
  </div>
</section>

<section class="bg-[#f1e9dc] text-[#2a211b]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
      <h2 class="[font-family:Fraunces,Georgia,serif] text-[clamp(2.4rem,5vw,4.2rem)] font-light italic leading-none tracking-[-0.03em] lg:col-span-6">Who you'll meet</h2>
      <p class="max-w-md text-[#4a3d33] lg:col-span-5 lg:col-start-8">A small team, most of whom have been here since the oven was first lit.</p>
    </div>
    <ul class="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {{# each data.team.items }}
      <li {{# if sample }}data-sample{{/ if }} class="group">
        <div class="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-t-full bg-[#14100d] text-[#f1e9dc]">
          <span aria-hidden="true" class="absolute inset-3 rounded-t-full border border-[#f1e9dc]/15"></span>
          <span aria-hidden="true" class="[font-family:Fraunces,Georgia,serif] text-[clamp(4rem,9vw,7rem)] font-light italic tracking-[-0.04em] transition-transform duration-500 group-hover:scale-105">{{ initials }}</span>
          <span aria-hidden="true" class="absolute bottom-6 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand"></span>
        </div>
        <h3 class="mt-6 [font-family:Fraunces,Georgia,serif] text-2xl">{{ name }}</h3>
        <p class="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-[#6b5d50]">{{ role }}</p>
      </li>
      {{/ each }}
    </ul>
  </div>
</section>
