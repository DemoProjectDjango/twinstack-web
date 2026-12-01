---
title: Donate
description: Give once or every month. Every gift is tracked to the programme it supports.
url: /donate.html
fonts: ["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&display=swap"]
---
<section class="relative isolate overflow-hidden bg-brand text-white">
  <svg viewBox="0 0 1000 1000" aria-hidden="true" class="pointer-events-none absolute -right-48 top-1/2 -z-10 size-[44rem] -translate-y-1/2 text-white opacity-25 max-lg:-right-72 max-lg:opacity-15" fill="none" stroke="currentColor" stroke-width="1.2">
    <circle cx="500" cy="500" r="460"/><ellipse cx="500" cy="500" rx="119" ry="460"/><ellipse cx="500" cy="500" rx="230" ry="460"/><ellipse cx="500" cy="500" rx="325" ry="460"/><ellipse cx="500" cy="500" rx="398" ry="460"/><path d="M500 40v920M40 500h920M56 381h888M56 619h888M102 270h796M102 730h796M175 175h650M175 825h650"/>
  </svg>
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-white/60 sm:left-8"></div>
    <div class="pb-20 pl-6 pt-14 sm:pl-12 sm:pt-20 lg:pb-24">
      <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/75"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-4 ring-brand sm:-left-12"></span>Donate</p>
      <h1 class="mt-6 max-w-4xl [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.9rem,7vw,6.6rem)] font-bold leading-[0.9] tracking-[-0.05em]">{{ data.copy.donateTitle }}</h1>
      <p class="mt-8 max-w-xl text-lg leading-relaxed text-white/85">{{ data.copy.donateText }}</p>
    </div>
  </div>
</section>

<section class="relative bg-white text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="py-24 pl-6 sm:py-28 sm:pl-12">
      <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white sm:-left-12"></span><span class="text-brand">01</span><span aria-hidden="true" class="h-px w-8 bg-[#0b1a24]/25"></span>What a gift pays for</p>
      <ul class="mt-12 grid gap-6 lg:grid-cols-3">
        {{# each data.donate.items }}
        <li {{# if sample }}data-sample{{/ if }} class="group relative flex flex-col border-2 border-[#0b1a24] bg-white p-8 transition-colors hover:bg-[#0b1a24] hover:text-white">
          <span aria-hidden="true" class="absolute right-6 top-6 size-3 rounded-full border-2 border-brand transition-colors group-hover:bg-brand"></span>
          <p class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(4rem,7vw,5.8rem)] font-bold leading-[0.82] tracking-[-0.05em] [font-stretch:75%]">{{ amount }}</p>
          <p class="mt-2 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-brand">{{ per }}</p>
          <p class="mt-8 border-t border-current/20 pt-5 text-lg leading-snug">{{ provides }}</p>
          <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/contact.html{{/ if }}" class="mt-8 inline-flex min-h-11 items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-current no-underline after:absolute after:inset-0">Give {{ amount }} <span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
        </li>
        {{/ each }}
      </ul>
      <div class="mt-10 flex flex-col items-start gap-6 border-t border-[#0b1a24]/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p class="max-w-xl text-[#33444f]">Any amount helps. Prefer to give once, by bank transfer or through your company? We'll send you the details.</p>
        <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/contact.html{{/ if }}" class="group flex min-h-14 shrink-0 items-center gap-6 bg-brand px-6 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white no-underline transition hover:brightness-110">{{ data.donate.label }}<span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
      </div>
    </div>
  </div>
</section>

<section class="relative bg-[#eaf0ee] text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="grid gap-14 py-24 pl-6 sm:py-28 sm:pl-12 lg:grid-cols-12 lg:items-center">
      <div class="lg:col-span-5">
        <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-[#eaf0ee] sm:-left-12"></span><span class="text-brand">02</span><span aria-hidden="true" class="h-px w-8 bg-[#0b1a24]/25"></span>Where it goes</p>
        <h2 class="mt-6 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.2rem,4.4vw,4rem)] font-bold leading-none tracking-[-0.035em]">Most of it reaches our partners.</h2>
        <ul class="mt-10 grid gap-5">
          {{# each data.spending.items }}
          <li {{# if sample }}data-sample{{/ if }}>
            <div class="flex items-baseline justify-between gap-4 text-sm"><span class="text-[#33444f]">{{ label }}</span><span class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-2xl font-bold [font-stretch:75%]">{{ percent }}%</span></div>
            <div class="mt-2 h-2 bg-white" aria-hidden="true"><div class="h-full bg-brand" style="width: {{ percent }}%"></div></div>
          </li>
          {{/ each }}
        </ul>
      </div>
      <figure class="relative lg:col-span-6 lg:col-start-7">
        <div class="relative aspect-square overflow-hidden bg-brand after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(to_right,rgb(255_255_255/0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.14)_1px,transparent_1px)] after:bg-[size:3rem_3rem]">
          <img data-photo="partners" src="/assets/img/kit/meridian/partners.webp" alt="Partner staff and volunteers working together" width="1200" height="1200" loading="lazy" class="h-full w-full object-cover mix-blend-multiply grayscale contrast-125">
        </div>
        <figcaption class="absolute -bottom-px left-0 bg-[#eaf0ee] px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66]"><span class="text-brand">Fig. 03</span> · Your gift at work</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="relative bg-white text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <ul class="grid py-16 pl-6 sm:pl-12 md:grid-cols-3">
      <li class="border-b border-[#0b1a24]/15 py-8 md:border-b-0 md:pr-8"><p class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em]">Tracked to the programme</p><p class="mt-2 text-[#33444f]">Tell us where you'd like your gift to go, or let it go where it's needed most.</p></li>
      <li class="border-b border-[#0b1a24]/15 py-8 md:border-b-0 md:border-l md:px-8"><p class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em]">Reported every year</p><p class="mt-2 text-[#33444f]">Our annual review shows what was spent and what it achieved. See <a href="/impact.html" class="font-semibold text-[#0b1a24] underline decoration-brand decoration-2 underline-offset-4">Impact</a>.</p></li>
      <li class="py-8 md:border-l md:border-[#0b1a24]/15 md:pl-8"><p class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em]">Change or stop anytime</p><p class="mt-2 text-[#33444f]">A monthly gift can be changed or cancelled whenever you like, no questions asked.</p></li>
    </ul>
  </div>
</section>
