---
title: Reservations
description: Book a table, or walk in: how reservations, groups and cancellations work.
url: /reservations.html
fonts: ["https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..800,0..100;1,9..144,300..800,0..100&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#14100d] text-[#f1e9dc]">
  <div aria-hidden="true" class="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_40%,rgb(150_40_50/0.2),transparent_55%)]"></div>
  <div class="mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12">
    <div class="lg:col-span-6">
      <p class="flex items-center gap-4 text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#b3a593]"><span>Reservations</span><span aria-hidden="true" class="h-px w-16 bg-[#f1e9dc]/25"></span></p>
      <h1 class="mt-8 [font-family:Fraunces,Georgia,serif] text-[clamp(3rem,6.6vw,6rem)] font-light leading-[0.95] tracking-[-0.035em] [font-variation-settings:'SOFT'_100]">{{ data.copy.bookTitle }}</h1>
      <p class="mt-7 max-w-lg text-lg leading-relaxed text-[#cfc3b1]">{{ data.copy.bookText }}</p>
      <div class="mt-10 grid max-w-md gap-3">
        {{# if site.contact.bookingUrl }}<a href="{{ site.contact.bookingUrl }}" class="flex min-h-14 items-center justify-between bg-brand px-6 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-white no-underline shadow-[inset_0_0_0_3px_#14100d,inset_0_0_0_4px_rgb(255_255_255/0.45)] transition hover:brightness-110">Book online <span aria-hidden="true">→</span></a>{{/ if }}
        {{# if site.contact.phone }}<a href="tel:{{ site.contact.phone }}" class="flex min-h-14 items-center justify-between border border-[#f1e9dc]/30 px-6 text-[#f1e9dc] no-underline transition-colors hover:border-[#f1e9dc]"><span class="text-[0.7rem] font-semibold uppercase tracking-[0.3em]">Call us</span><span class="[font-family:Fraunces,Georgia,serif] text-xl italic">{{ site.contact.phone }}</span></a>{{/ if }}
        {{# if site.contact.email }}<a href="mailto:{{ site.contact.email }}" class="flex min-h-14 items-center justify-between gap-4 border border-[#f1e9dc]/30 px-6 text-[#f1e9dc] no-underline transition-colors hover:border-[#f1e9dc]"><span class="text-[0.7rem] font-semibold uppercase tracking-[0.3em]">Email</span><span class="min-w-0 truncate [font-family:Fraunces,Georgia,serif] text-lg italic">{{ site.contact.email }}</span></a>{{/ if }}
      </div>
    </div>
    <div class="relative mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8">
      <div aria-hidden="true" class="absolute -inset-3 rounded-t-full border border-[#f1e9dc]/15"></div>
      <div class="aspect-[4/5] overflow-hidden rounded-t-full">
        <img data-photo="wine" src="/assets/img/kit/ember/wine.webp" alt="Wine being poured at the bar" width="1024" height="1024" class="h-full w-full object-cover">
      </div>
    </div>
  </div>
</section>

<section class="bg-[#f1e9dc] text-[#2a211b]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div class="flex flex-wrap items-end justify-between gap-6 border-b-2 border-double border-[#2a211b]/40 pb-6">
      <h2 class="[font-family:Fraunces,Georgia,serif] text-[clamp(2.4rem,5vw,4.2rem)] font-light italic leading-none tracking-[-0.03em]">Good to know</h2>
      <p class="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#6b5d50]">Before you book</p>
    </div>
    <dl class="grid gap-x-16 md:grid-cols-2">
      <div class="border-b border-dotted border-[#2a211b]/30 py-8">
        <dt class="flex items-baseline gap-4 [font-family:Fraunces,Georgia,serif] text-[1.7rem] leading-tight"><span aria-hidden="true" class="text-base italic text-brand">i.</span>Walk-ins welcome</dt>
        <dd class="mt-3 pl-8 text-[#4a3d33]">We keep the bar and a few tables free every night. Come early, or leave a number and we'll call you.</dd>
      </div>
      <div class="border-b border-dotted border-[#2a211b]/30 py-8">
        <dt class="flex items-baseline gap-4 [font-family:Fraunces,Georgia,serif] text-[1.7rem] leading-tight"><span aria-hidden="true" class="text-base italic text-brand">ii.</span>Groups of 7 or more</dt>
        <dd class="mt-3 pl-8 text-[#4a3d33]">Larger tables eat from a set sharing menu. For bigger parties see <a href="/private-dining.html" class="text-[#2a211b] underline decoration-brand underline-offset-4 hover:text-brand">private dining</a>.</dd>
      </div>
      <div class="border-b border-dotted border-[#2a211b]/30 py-8">
        <dt class="flex items-baseline gap-4 [font-family:Fraunces,Georgia,serif] text-[1.7rem] leading-tight"><span aria-hidden="true" class="text-base italic text-brand">iii.</span>Allergies</dt>
        <dd class="mt-3 pl-8 text-[#4a3d33]">Tell us when you book. Most dishes can be adapted, and we'll be honest when one can't.</dd>
      </div>
      <div class="border-b border-dotted border-[#2a211b]/30 py-8">
        <dt class="flex items-baseline gap-4 [font-family:Fraunces,Georgia,serif] text-[1.7rem] leading-tight"><span aria-hidden="true" class="text-base italic text-brand">iv.</span>Changing plans</dt>
        <dd class="mt-3 pl-8 text-[#4a3d33]">Please let us know a day ahead if you can't make it, so another guest can have your table.</dd>
      </div>
    </dl>
  </div>
</section>

{{# if site.contact.hours }}
<section class="bg-[#e7dcc9] text-[#2a211b]">
  <div class="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8">
    <p class="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#6b5d50]">When the oven is lit</p>
    <p class="mt-5 [font-family:Fraunces,Georgia,serif] text-[clamp(2.2rem,5.5vw,4.6rem)] font-light italic leading-none tracking-[-0.03em]">{{ site.contact.hours }}</p>
  </div>
</section>
{{/ if }}
