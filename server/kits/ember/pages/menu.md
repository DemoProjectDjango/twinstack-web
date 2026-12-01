---
title: Menu
description: Our seasonal menu of small plates, wood-fired large plates, desserts and drinks.
url: /menu.html
fonts: ["https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..800,0..100;1,9..144,300..800,0..100&display=swap"]
---
<section class="bg-[#f1e9dc] text-[#2a211b]">
  <div class="mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pt-24">
    <div class="grid gap-10 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <p class="flex items-center gap-4 text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#6b5d50]"><span>This week, from the oven</span><span aria-hidden="true" class="h-px w-16 bg-[#2a211b]/25"></span></p>
        <h1 class="mt-4 [font-family:Fraunces,Georgia,serif] text-[clamp(5.5rem,17vw,14rem)] font-light italic leading-[0.8] tracking-[-0.045em] [font-variation-settings:'SOFT'_100]">Menu</h1>
      </div>
      <p class="max-w-md [font-family:Fraunces,Georgia,serif] text-2xl italic leading-snug text-[#4a3d33] lg:col-span-4 lg:col-start-9 lg:pb-4">{{ data.copy.menuIntro }}</p>
    </div>
    <nav aria-label="Courses" class="mt-14 border-t border-[#2a211b]/20">
      <ol class="grid sm:grid-cols-2 lg:grid-cols-4">
        <li class="border-b border-[#2a211b]/20 sm:odd:border-r lg:border-r-0 lg:odd:border-r-0 lg:[&:not(:first-child)]:border-l"><a href="#small-plates" class="group flex min-h-16 items-center gap-4 px-1 py-4 text-[#2a211b] no-underline sm:px-6"><span class="[font-family:Fraunces,Georgia,serif] text-sm italic text-brand">i.</span><span class="[font-family:Fraunces,Georgia,serif] text-xl group-hover:text-brand">Small plates</span><span aria-hidden="true" class="ml-auto text-[#6b5d50] transition-transform group-hover:translate-y-0.5">↓</span></a></li>
        <li class="border-b border-[#2a211b]/20 sm:odd:border-r lg:border-r-0 lg:odd:border-r-0 lg:[&:not(:first-child)]:border-l"><a href="#from-the-fire" class="group flex min-h-16 items-center gap-4 px-1 py-4 text-[#2a211b] no-underline sm:px-6"><span class="[font-family:Fraunces,Georgia,serif] text-sm italic text-brand">ii.</span><span class="[font-family:Fraunces,Georgia,serif] text-xl group-hover:text-brand">From the fire</span><span aria-hidden="true" class="ml-auto text-[#6b5d50] transition-transform group-hover:translate-y-0.5">↓</span></a></li>
        <li class="border-b border-[#2a211b]/20 sm:odd:border-r lg:border-r-0 lg:odd:border-r-0 lg:[&:not(:first-child)]:border-l"><a href="#something-sweet" class="group flex min-h-16 items-center gap-4 px-1 py-4 text-[#2a211b] no-underline sm:px-6"><span class="[font-family:Fraunces,Georgia,serif] text-sm italic text-brand">iii.</span><span class="[font-family:Fraunces,Georgia,serif] text-xl group-hover:text-brand">Something sweet</span><span aria-hidden="true" class="ml-auto text-[#6b5d50] transition-transform group-hover:translate-y-0.5">↓</span></a></li>
        <li class="border-b border-[#2a211b]/20 sm:odd:border-r lg:border-r-0 lg:odd:border-r-0 lg:[&:not(:first-child)]:border-l"><a href="#to-drink" class="group flex min-h-16 items-center gap-4 px-1 py-4 text-[#2a211b] no-underline sm:px-6"><span class="[font-family:Fraunces,Georgia,serif] text-sm italic text-brand">iv.</span><span class="[font-family:Fraunces,Georgia,serif] text-xl group-hover:text-brand">To drink</span><span aria-hidden="true" class="ml-auto text-[#6b5d50] transition-transform group-hover:translate-y-0.5">↓</span></a></li>
      </ol>
    </nav>
  </div>
</section>

<section class="bg-[#f1e9dc] pb-24 text-[#2a211b] sm:pb-32">
  <div class="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12">
    <div class="space-y-20 lg:col-span-7">
      <div id="small-plates" class="scroll-mt-28">
        <div class="flex items-end gap-5 border-b-2 border-double border-[#2a211b]/40 pb-5">
          <span aria-hidden="true" class="[font-family:Fraunces,Georgia,serif] text-6xl font-light italic leading-none text-brand">i</span>
          <h2 class="[font-family:Fraunces,Georgia,serif] text-4xl leading-none tracking-[-0.02em] sm:text-5xl">Small plates</h2>
        </div>
        <ul>
          {{# each data.smallplates.items }}
          <li {{# if sample }}data-sample{{/ if }} class="border-b border-dotted border-[#2a211b]/25 py-5">
            <div class="flex items-baseline gap-3"><p class="[font-family:Fraunces,Georgia,serif] text-[1.4rem] leading-tight">{{ name }}</p><span aria-hidden="true" class="min-w-6 flex-1 border-b border-dotted border-[#2a211b]/35"></span><p class="[font-family:Fraunces,Georgia,serif] text-xl tabular-nums">{{ price }}</p></div>
            <p class="mt-1 text-[0.95rem] italic text-[#6b5d50]">{{ detail }}</p>
          </li>
          {{/ each }}
        </ul>
      </div>
      <div id="from-the-fire" class="scroll-mt-28">
        <div class="flex items-end gap-5 border-b-2 border-double border-[#2a211b]/40 pb-5">
          <span aria-hidden="true" class="[font-family:Fraunces,Georgia,serif] text-6xl font-light italic leading-none text-brand">ii</span>
          <h2 class="[font-family:Fraunces,Georgia,serif] text-4xl leading-none tracking-[-0.02em] sm:text-5xl">From the fire</h2>
        </div>
        <ul>
          {{# each data.mains.items }}
          <li {{# if sample }}data-sample{{/ if }} class="border-b border-dotted border-[#2a211b]/25 py-5">
            <div class="flex items-baseline gap-3"><p class="[font-family:Fraunces,Georgia,serif] text-[1.4rem] leading-tight">{{ name }}</p><span aria-hidden="true" class="min-w-6 flex-1 border-b border-dotted border-[#2a211b]/35"></span><p class="[font-family:Fraunces,Georgia,serif] text-xl tabular-nums">{{ price }}</p></div>
            <p class="mt-1 text-[0.95rem] italic text-[#6b5d50]">{{ detail }}</p>
          </li>
          {{/ each }}
        </ul>
      </div>
      <div id="something-sweet" class="scroll-mt-28">
        <div class="flex items-end gap-5 border-b-2 border-double border-[#2a211b]/40 pb-5">
          <span aria-hidden="true" class="[font-family:Fraunces,Georgia,serif] text-6xl font-light italic leading-none text-brand">iii</span>
          <h2 class="[font-family:Fraunces,Georgia,serif] text-4xl leading-none tracking-[-0.02em] sm:text-5xl">Something sweet</h2>
        </div>
        <ul>
          {{# each data.desserts.items }}
          <li {{# if sample }}data-sample{{/ if }} class="border-b border-dotted border-[#2a211b]/25 py-5">
            <div class="flex items-baseline gap-3"><p class="[font-family:Fraunces,Georgia,serif] text-[1.4rem] leading-tight">{{ name }}</p><span aria-hidden="true" class="min-w-6 flex-1 border-b border-dotted border-[#2a211b]/35"></span><p class="[font-family:Fraunces,Georgia,serif] text-xl tabular-nums">{{ price }}</p></div>
            <p class="mt-1 text-[0.95rem] italic text-[#6b5d50]">{{ detail }}</p>
          </li>
          {{/ each }}
        </ul>
      </div>
    </div>
    <aside class="lg:col-span-4 lg:col-start-9">
      <div class="lg:sticky lg:top-32">
        <figure class="relative mx-auto max-w-sm">
          <div aria-hidden="true" class="absolute -inset-3 rounded-t-full border border-[#2a211b]/20"></div>
          <div class="aspect-[3/4] overflow-hidden rounded-t-full">
            <img data-photo="dish" src="/assets/img/kit/ember/dish.webp" alt="Charred leek with romesco, our signature dish" width="1024" height="1536" loading="lazy" class="h-full w-full object-cover">
          </div>
          <figcaption class="mt-6 text-center [font-family:Fraunces,Georgia,serif] text-lg italic text-[#6b5d50]">{{ data.copy.signatureTitle }}</figcaption>
        </figure>
        <div class="mt-10 bg-[#14100d] p-1.5 text-[#e3d8c6]">
          <div class="border border-[#f1e9dc]/20 px-6 py-6">
            <p class="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#b3a593]">A note from the kitchen</p>
            <p class="mt-3 [font-family:Fraunces,Georgia,serif] text-lg italic leading-snug">{{ data.copy.menuNote }}</p>
          </div>
        </div>
      </div>
    </aside>
  </div>
</section>

<section id="to-drink" class="relative isolate scroll-mt-20 overflow-hidden bg-[#14100d] text-[#f1e9dc]">
  <div aria-hidden="true" class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_50%,rgb(150_40_50/0.18),transparent_55%)]"></div>
  <div class="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
    <div class="relative mx-auto w-full max-w-md lg:col-span-5">
      <div aria-hidden="true" class="absolute -inset-4 rounded-full border border-[#f1e9dc]/15"></div>
      <div aria-hidden="true" class="absolute -inset-9 rounded-full border border-dashed border-[#f1e9dc]/10"></div>
      <img data-photo="wine" src="/assets/img/kit/ember/wine.webp" alt="Red wine being poured into a fluted glass at the bar" width="1024" height="1024" loading="lazy" class="relative aspect-square w-full rounded-full object-cover">
    </div>
    <div class="lg:col-span-6 lg:col-start-7">
      <div class="flex items-end gap-5">
        <span aria-hidden="true" class="[font-family:Fraunces,Georgia,serif] text-6xl font-light italic leading-none text-brand">iv</span>
        <p class="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#b3a593]">To drink</p>
      </div>
      <h2 class="mt-5 [font-family:Fraunces,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] font-light leading-[1.04] tracking-[-0.02em] [font-variation-settings:'SOFT'_100]">{{ data.copy.drinksTitle }}</h2>
      <ul class="mt-10 border-t border-[#f1e9dc]/15">
        {{# each data.drinks.items }}
        <li {{# if sample }}data-sample{{/ if }} class="border-b border-[#f1e9dc]/15 py-5">
          <div class="flex items-baseline gap-3"><p class="[font-family:Fraunces,Georgia,serif] text-xl italic">{{ name }}</p><span aria-hidden="true" class="min-w-6 flex-1 border-b border-dotted border-[#f1e9dc]/25"></span><p class="tabular-nums text-[#e3d8c6]">{{ price }}</p></div>
          <p class="mt-1 text-sm text-[#b3a593]">{{ detail }}</p>
        </li>
        {{/ each }}
      </ul>
    </div>
  </div>
</section>

<section class="bg-[#e7dcc9] text-[#2a211b]">
  <div class="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center md:justify-between">
    <h2 class="[font-family:Fraunces,Georgia,serif] text-[clamp(2.6rem,6vw,5rem)] font-light italic leading-none tracking-[-0.03em]">Hungry yet?</h2>
    <a href="{{# if site.contact.bookingUrl }}{{ site.contact.bookingUrl }}{{ else }}/reservations.html{{/ if }}" class="inline-flex min-h-14 items-center gap-4 bg-brand px-8 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-white no-underline shadow-[inset_0_0_0_3px_#e7dcc9,inset_0_0_0_4px_rgb(255_255_255/0.5)] transition hover:brightness-110">Book a table <span aria-hidden="true">→</span></a>
  </div>
</section>
