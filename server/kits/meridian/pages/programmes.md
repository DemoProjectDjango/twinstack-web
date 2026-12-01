---
title: Programmes
description: Clean water, girls' education and community health: the programmes we fund with local partners.
url: /programmes.html
fonts: ["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&display=swap"]
---
<section class="relative isolate overflow-hidden bg-white text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="grid gap-10 pb-16 pl-6 pt-14 sm:pl-12 sm:pt-20 lg:grid-cols-12 lg:items-end lg:pb-20">
      <div class="lg:col-span-7">
        <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-white sm:-left-12"></span>What we fund</p>
        <h1 class="mt-6 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(3.4rem,9.6vw,8rem)] font-bold leading-[0.85] tracking-[-0.055em]">Programmes</h1>
      </div>
      <p class="max-w-md text-lg leading-relaxed text-[#33444f] lg:col-span-4 lg:col-start-9">{{ data.copy.missionText }}</p>
    </div>
    <nav aria-label="Programmes on this page" class="relative border-y border-[#0b1a24]/15 pl-6 sm:pl-12">
      <ul class="flex flex-wrap gap-x-10 gap-y-2 py-4">
        {{# each data.programmes.items }}
        <li {{# if sample }}data-sample{{/ if }}><a href="#programme-{{ code }}" class="inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-[#0b1a24] no-underline hover:text-brand"><span class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-lg font-bold text-brand [font-stretch:75%]">{{ code }}</span>{{ title }}</a></li>
        {{/ each }}
      </ul>
    </nav>
  </div>
</section>

<section class="relative bg-white text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <ol class="pl-6 sm:pl-12">
      {{# each data.programmes.items }}
      <li id="programme-{{ code }}" {{# if sample }}data-sample{{/ if }} class="group relative grid scroll-mt-28 gap-10 border-b border-[#0b1a24]/15 py-20 last:border-b-0 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-14">
        <span aria-hidden="true" class="absolute -left-6 top-24 size-2.5 -translate-x-1/2 rounded-full border-2 border-brand bg-white sm:-left-12 sm:top-28"></span>
        <figure class="relative lg:col-span-6 lg:group-even:order-2">
          <div class="relative aspect-[4/3] overflow-hidden bg-brand after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(to_right,rgb(255_255_255/0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.14)_1px,transparent_1px)] after:bg-[size:3rem_3rem]">
            <img src="{{ image }}" alt="{{ imageAlt }}" width="1200" height="900" loading="lazy" class="h-full w-full object-cover mix-blend-multiply grayscale contrast-125">
          </div>
          <figcaption class="absolute -bottom-px left-0 bg-white px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66]"><span class="text-brand">Fig. {{ code }}</span> · {{ region }}</figcaption>
        </figure>
        <div class="lg:col-span-6">
          <p aria-hidden="true" class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(5rem,10vw,8.5rem)] font-bold leading-[0.8] tracking-[-0.05em] text-brand [font-stretch:75%]">{{ code }}</p>
          <h2 class="mt-6 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.2rem,4vw,3.6rem)] font-bold leading-none tracking-[-0.035em]">{{ title }}</h2>
          <p class="mt-5 max-w-lg text-lg leading-relaxed text-[#33444f]">{{ summary }}</p>
          <dl class="mt-8 grid grid-cols-3 border-t-2 border-[#0b1a24] text-sm">
            <div class="py-4 pr-3"><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#4b5b66]">Where</dt><dd class="mt-1 font-semibold">{{ region }}</dd></div>
            <div class="border-l border-[#0b1a24]/15 px-3 py-4"><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#4b5b66]">Since</dt><dd class="mt-1 font-semibold tabular-nums">{{ since }}</dd></div>
            <div class="border-l border-[#0b1a24]/15 py-4 pl-3"><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#4b5b66]">So far</dt><dd class="mt-1 font-semibold">{{ reach }}</dd></div>
          </dl>
        </div>
      </li>
      {{/ each }}
    </ol>
  </div>
</section>

<section class="relative bg-[#eaf0ee] text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="py-24 pl-6 sm:py-32 sm:pl-12">
      <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-[#eaf0ee] sm:-left-12"></span>How we choose partners</p>
      <h2 class="mt-6 max-w-3xl [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">{{ data.copy.missionTitle }}</h2>
      <ol class="mt-14 grid gap-px bg-[#0b1a24]/15 md:grid-cols-3">
        <li class="bg-[#eaf0ee] py-8 md:pr-8"><p class="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-brand">Rule one</p><p class="mt-4 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-2xl font-semibold leading-snug tracking-[-0.02em]">{{ data.copy.approach1 }}</p></li>
        <li class="bg-[#eaf0ee] py-8 md:px-8"><p class="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-brand">Rule two</p><p class="mt-4 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-2xl font-semibold leading-snug tracking-[-0.02em]">{{ data.copy.approach2 }}</p></li>
        <li class="bg-[#eaf0ee] py-8 md:pl-8"><p class="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-brand">Rule three</p><p class="mt-4 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-2xl font-semibold leading-snug tracking-[-0.02em]">{{ data.copy.approach3 }}</p></li>
      </ol>
    </div>
  </div>
</section>

<section class="relative bg-brand text-white">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-white/60 sm:left-8"></div>
    <div class="flex flex-col items-start gap-8 py-20 pl-6 sm:pl-12 md:flex-row md:items-center md:justify-between">
      <h2 class="max-w-2xl [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2rem,4vw,3.4rem)] font-bold leading-none tracking-[-0.035em]">Fund a programme for the long run.</h2>
      <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="group flex min-h-14 shrink-0 items-center gap-6 bg-white px-6 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#0b1a24] no-underline transition-colors hover:bg-[#0b1a24] hover:text-white">{{ data.donate.label }}<span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
    </div>
  </div>
</section>
