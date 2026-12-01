---
title: Impact
description: Our published figures: who we reached, what each programme achieved and where the money went.
url: /impact.html
fonts: ["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#0b1a24] text-white">
  <svg viewBox="0 0 1000 1000" aria-hidden="true" class="pointer-events-none absolute -bottom-[60%] left-1/2 -z-10 w-[160%] max-w-none -translate-x-1/2 text-white opacity-[0.09] lg:w-[110%]" fill="none" stroke="currentColor" stroke-width="1">
    <circle cx="500" cy="500" r="460"/><ellipse cx="500" cy="500" rx="119" ry="460"/><ellipse cx="500" cy="500" rx="230" ry="460"/><ellipse cx="500" cy="500" rx="325" ry="460"/><ellipse cx="500" cy="500" rx="398" ry="460"/><ellipse cx="500" cy="500" rx="444" ry="460"/><path d="M500 40v920M40 500h920M56 381h888M102 270h796M175 175h650M270 102h460"/>
  </svg>
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="pb-20 pl-6 pt-14 sm:pl-12 sm:pt-20">
      <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/60"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-[#0b1a24] sm:-left-12"></span>Impact · Annual review</p>
      <h1 class="mt-6 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(7rem,26vw,22rem)] font-bold leading-[0.78] tracking-[-0.06em] [font-stretch:75%]">{{ data.figures.year }}</h1>
      <p class="mt-8 max-w-xl text-xl leading-relaxed text-white/75">The year in figures. {{ data.copy.approach3 }}</p>
    </div>
    <dl class="grid border-t border-white/15 pl-6 sm:grid-cols-2 sm:pl-12 lg:grid-cols-4">
      {{# each data.figures.items }}
      <div {{# if sample }}data-sample{{/ if }} class="flex flex-col-reverse border-b border-white/15 py-10 sm:pr-6 sm:even:border-l sm:even:pl-6 lg:border-b-0 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
        <dt class="mt-4 max-w-[18ch] text-white/70">{{ label }}</dt>
        <dd class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(4rem,7vw,6.5rem)] font-bold leading-[0.82] tracking-[-0.04em] text-white [font-stretch:75%]">{{ value }}</dd>
      </div>
      {{/ each }}
    </dl>
  </div>
</section>

<section class="relative bg-white text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="py-24 pl-6 sm:py-32 sm:pl-12">
      <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white sm:-left-12"></span><span class="text-brand">01</span><span aria-hidden="true" class="h-px w-8 bg-[#0b1a24]/25"></span>Results by programme</p>
      <h2 class="mt-6 max-w-3xl [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-none tracking-[-0.035em]">What each programme achieved</h2>
      <div class="mt-14 hidden grid-cols-12 gap-4 border-b-2 border-[#0b1a24] pb-4 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66] md:grid" aria-hidden="true"><span class="col-span-1">No.</span><span class="col-span-4">Programme</span><span class="col-span-3">Where</span><span class="col-span-1">Since</span><span class="col-span-3 text-right">Result</span></div>
      <ul class="max-md:mt-12 max-md:border-t-2 max-md:border-[#0b1a24]">
        {{# each data.programmes.items }}
        <li {{# if sample }}data-sample{{/ if }} class="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1 border-b border-[#0b1a24]/15 py-6 md:grid-cols-12 md:items-baseline">
          <span class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-2xl font-bold text-brand [font-stretch:75%] max-md:row-span-3 md:col-span-1">{{ code }}</span>
          <h3 class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-2xl font-bold tracking-[-0.02em] md:col-span-4">{{ title }}</h3>
          <p class="text-[#33444f] md:col-span-3">{{ region }}<span class="md:hidden"> · since {{ since }}</span></p>
          <p class="hidden tabular-nums text-[#33444f] md:col-span-1 md:block">{{ since }}</p>
          <p class="font-semibold md:col-span-3 md:text-right">{{ reach }}</p>
        </li>
        {{/ each }}
      </ul>
    </div>
  </div>
</section>

<section class="relative bg-[#eaf0ee] text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="grid gap-14 py-24 pl-6 sm:py-32 sm:pl-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-[#eaf0ee] sm:-left-12"></span><span class="text-brand">02</span><span aria-hidden="true" class="h-px w-8 bg-[#0b1a24]/25"></span>Accounts</p>
        <h2 class="mt-6 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-none tracking-[-0.035em]">Where the money went</h2>
        <p class="mt-6 text-lg leading-relaxed text-[#33444f]">Out of every 100 we spent last year. Ask us for the full audited accounts.</p>
      </div>
      <div class="lg:col-span-7 lg:col-start-6">
        <ul class="grid gap-8">
          {{# each data.spending.items }}
          <li {{# if sample }}data-sample{{/ if }}>
            <div class="flex items-end justify-between gap-6 border-b border-[#0b1a24]/15 pb-3">
              <span class="text-lg font-medium">{{ label }}</span>
              <span class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-5xl font-bold leading-none tracking-[-0.04em] [font-stretch:75%]">{{ percent }}<span class="text-2xl text-brand">%</span></span>
            </div>
            <div class="mt-3 h-3 bg-white" aria-hidden="true"><div class="h-full bg-brand" style="width: {{ percent }}%"></div></div>
          </li>
          {{/ each }}
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="relative bg-white text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="grid items-center gap-14 py-24 pl-6 sm:py-32 sm:pl-12 lg:grid-cols-12">
      <figure class="relative lg:col-span-5">
        <div class="relative aspect-[4/5] overflow-hidden bg-brand after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(to_right,rgb(255_255_255/0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.14)_1px,transparent_1px)] after:bg-[size:3rem_3rem]">
          <img data-photo="field" src="/assets/img/kit/meridian/field.webp" alt="A partner's field officer at work in a village" width="1000" height="1250" loading="lazy" class="h-full w-full object-cover mix-blend-multiply grayscale contrast-125">
        </div>
        <figcaption class="absolute -bottom-px left-0 bg-white px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66]"><span class="text-brand">Fig. 02</span> · In the field</figcaption>
      </figure>
      <div class="lg:col-span-6 lg:col-start-7">
        <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span class="text-brand">03</span><span aria-hidden="true" class="h-px w-8 bg-[#0b1a24]/25"></span>In their words</p>
        <ul class="mt-8 divide-y divide-[#0b1a24]/15 border-y border-[#0b1a24]/15">
          {{# each data.notes.items }}
          <li {{# if sample }}data-sample{{/ if }} class="py-8">
            <blockquote class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-2xl font-semibold leading-[1.18] tracking-[-0.02em]"><span aria-hidden="true" class="text-brand">“</span>{{ quote }}<span aria-hidden="true" class="text-brand">”</span></blockquote>
            <p class="mt-4 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66]"><span class="text-[#0b1a24]">{{ name }}</span> · {{ place }}</p>
          </li>
          {{/ each }}
        </ul>
      </div>
    </div>
  </div>
</section>
