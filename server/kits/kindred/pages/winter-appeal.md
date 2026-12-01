---
title: Winter warmth appeal
description: Help pay for hot meals, warm packs and heating top-ups this winter. See how close we are to the target and what your gift does.
url: /winter-appeal.html
fonts: ["https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&family=Young+Serif&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:pb-24">
    <a href="/appeals.html" class="inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-[#5f4b5e] no-underline hover:text-brand"><span aria-hidden="true">←</span> All appeals</a>
    <div class="mt-6 grid items-center gap-x-12 gap-y-14 lg:grid-cols-12">
      <div class="lg:col-span-6">
        <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.8rem] font-semibold leading-none text-brand">{{ data.appeals.items.0.tag }}</p>
        <h1 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[1.02] tracking-[-0.03em]">{{ data.appeals.items.0.title }}</h1>
        <p class="mt-7 max-w-xl text-lg leading-relaxed text-[#5f4b5e] sm:text-xl">{{ data.appeal.intro }}</p>
        <div class="mt-10 flex flex-wrap items-center gap-4">
          <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="group inline-flex min-h-14 items-center gap-3 rounded-full border-2 border-[#2a1630] bg-brand px-7 text-[1.05rem] font-semibold text-white no-underline shadow-[4px_4px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#2a1630]">
            <svg viewBox="0 0 20 20" aria-hidden="true" class="size-4.5 transition-transform group-hover:scale-110" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg>
            Give to this appeal
          </a>
          <a href="#story" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] px-7 text-[1.05rem] font-semibold text-[#2a1630] no-underline transition-colors hover:bg-[#2a1630] hover:text-[#fbf5ec]">Why it matters <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div class="relative mx-auto w-full max-w-[21rem] sm:max-w-[28rem] lg:col-span-5 lg:col-start-8 lg:max-w-none">
        <div class="relative aspect-square">
          <svg viewBox="0 0 100 100" aria-hidden="true" class="absolute inset-0 size-full -rotate-90">
            <circle cx="50" cy="50" r="48.4" fill="none" stroke="#2a1630" stroke-opacity="0.1" stroke-width="3"/>
            <circle cx="50" cy="50" r="48.4" fill="none" stroke="currentColor" class="text-brand" stroke-width="3" stroke-linecap="round" pathLength="100" stroke-dasharray="{{ data.appeals.items.0.percent }} 100"/>
            <circle cx="50" cy="50" r="44.6" fill="none" stroke="#2a1630" stroke-opacity="0.35" stroke-width="1.3" pathLength="100" stroke-dasharray="0.25 9.75"/>
          </svg>
          <div class="absolute inset-[8%] overflow-hidden rounded-full bg-[#e8d3bb]">
            <img data-photo="winter" src="/assets/img/kit/kindred/winter.webp" alt="A volunteer handing a warm pack to a neighbour at her front door" width="1200" height="1200" class="size-full object-cover">
          </div>
          <p class="absolute -right-2 top-[6%] rotate-6 rounded-[1.3rem] border-2 border-[#2a1630] bg-[#fbf5ec] px-4 pb-2 pt-2.5 text-center shadow-[3px_3px_0_#2a1630]">
            <span class="block [font-family:Young_Serif,Georgia,serif] text-[2.1rem] leading-none text-brand">{{ data.appeals.items.0.percent }}%</span>
            <span class="block [font-family:Caveat,cursive] text-lg font-semibold leading-tight">of the way there</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="bg-[#2a1630] text-[#fbf5ec]">
  <div class="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
    <dl class="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
      <div class="col-span-2 sm:col-span-1">
        <dt class="[font-family:Caveat,cursive] text-[1.6rem] font-semibold leading-none text-[#ffc79e]">Raised so far</dt>
        <dd class="mt-2 [font-family:Young_Serif,Georgia,serif] text-[clamp(2.8rem,5.4vw,4.6rem)] leading-none tracking-[-0.03em]">{{ data.appeals.items.0.raised }}</dd>
      </div>
      <div>
        <dt class="[font-family:Caveat,cursive] text-[1.6rem] font-semibold leading-none text-[#ffc79e]">Our target</dt>
        <dd class="mt-2 [font-family:Young_Serif,Georgia,serif] text-[clamp(2rem,3.6vw,3rem)] leading-none tracking-[-0.02em]">{{ data.appeals.items.0.goal }}</dd>
      </div>
      <div>
        <dt class="[font-family:Caveat,cursive] text-[1.6rem] font-semibold leading-none text-[#ffc79e]">People who've given</dt>
        <dd class="mt-2 [font-family:Young_Serif,Georgia,serif] text-[clamp(2rem,3.6vw,3rem)] leading-none tracking-[-0.02em]">{{ data.appeals.items.0.givers }}</dd>
      </div>
    </dl>
    <div class="relative mt-12 h-5 rounded-full bg-[#fbf5ec]/15" role="img" aria-label="{{ data.appeals.items.0.percent }}% of the target raised">
      <div class="h-full rounded-full bg-[#ffc79e]" style="width: {{ data.appeals.items.0.percent }}%"></div>
      <span aria-hidden="true" class="absolute inset-y-0 left-1/4 w-0.5 bg-[#2a1630]/60"></span>
      <span aria-hidden="true" class="absolute inset-y-0 left-1/2 w-0.5 bg-[#2a1630]/60"></span>
      <span aria-hidden="true" class="absolute inset-y-0 left-3/4 w-0.5 bg-[#2a1630]/60"></span>
      <span aria-hidden="true" class="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-[#2a1630] bg-brand text-white" style="left: {{ data.appeals.items.0.percent }}%"><svg viewBox="0 0 20 20" class="size-4" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span>
    </div>
    <div aria-hidden="true" class="mt-3 flex justify-between text-sm text-[#cdbfc9]"><span>Start</span><span>Target</span></div>
  </div>
</section>

<section id="story" class="scroll-mt-24 bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl gap-16 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-12">
    <article class="lg:col-span-7">
      <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">{{ data.appeal.storyTitle }}</h2>
      <p class="mt-8 text-xl leading-relaxed text-[#2a1630] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:[font-family:Young_Serif,Georgia,serif] first-letter:text-[4.6rem] first-letter:leading-[0.8] first-letter:text-brand">{{ data.appeal.story1 }}</p>
      <p class="mt-6 text-lg leading-relaxed text-[#5f4b5e]">{{ data.appeal.story2 }}</p>
      <figure class="relative my-14">
        <div class="overflow-hidden rounded-[2rem] rounded-tr-[7rem] border-2 border-[#2a1630] bg-[#e8d3bb] shadow-[6px_6px_0_#2a1630]">
          <img data-photo="kitchen" src="/assets/img/kit/kindred/kitchen.webp" alt="Volunteers serving hot soup and bread through a kitchen hatch to a queue of neighbours" width="1600" height="1067" loading="lazy" class="aspect-[3/2] w-full object-cover">
        </div>
        <figcaption class="mt-5 flex items-center gap-3 [font-family:Caveat,cursive] text-xl font-semibold text-[#5f4b5e]"><svg viewBox="0 0 40 24" aria-hidden="true" class="h-5 w-8 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M36 20C26 20 12 16 6 4"/><path d="M3 11l3-7 7 2"/></svg>Where your gift goes</figcaption>
      </figure>
      <blockquote class="relative rounded-[2rem] bg-[#f7dfe0] p-8 sm:p-10">
        <span aria-hidden="true" class="absolute -top-6 left-8 grid size-12 place-items-center rounded-full border-2 border-[#2a1630] bg-brand [font-family:Young_Serif,Georgia,serif] text-3xl leading-none text-white">“</span>
        <p class="[font-family:Young_Serif,Georgia,serif] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug">{{ data.appeal.quote }}</p>
        <footer class="mt-5 [font-family:Caveat,cursive] text-2xl font-semibold leading-none text-brand">{{ data.appeal.quoteBy }}</footer>
      </blockquote>
      <p class="mt-12 text-lg leading-relaxed text-[#5f4b5e]">{{ data.appeal.story3 }}</p>
    </article>

    <aside class="lg:col-span-4 lg:col-start-9" aria-label="Give to this appeal">
      <div class="rounded-[2rem] border-2 border-[#2a1630] bg-[#ffc79e] p-7 shadow-[6px_6px_0_#2a1630] sm:p-8 lg:sticky lg:top-28">
        <p class="[font-family:Caveat,cursive] text-[1.6rem] font-semibold leading-none text-[#2a1630]">Give to this appeal</p>
        <h2 class="mt-3 [font-family:Young_Serif,Georgia,serif] text-[1.9rem] leading-tight">{{ data.appeal.buysTitle }}</h2>
        <ul class="mt-6 border-t-2 border-dotted border-[#2a1630]/30">
          {{# each data.donate.items }}
          <li {{# if sample }}data-sample{{/ if }} class="border-b-2 border-dotted border-[#2a1630]/30">
            <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/contact.html{{/ if }}" class="group grid grid-cols-[4.5rem_1fr] items-baseline gap-3 py-4 text-[#2a1630] no-underline">
              <span class="[font-family:Young_Serif,Georgia,serif] text-[1.7rem] leading-none group-hover:text-brand">{{ amount }}</span>
              <span class="text-[0.95rem] leading-snug">{{ provides }}</span>
            </a>
          </li>
          {{/ each }}
        </ul>
        <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/contact.html{{/ if }}" class="group mt-7 flex min-h-14 items-center justify-center gap-3 rounded-full border-2 border-[#2a1630] bg-brand px-6 font-semibold text-white no-underline shadow-[3px_3px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_#2a1630]">{{ data.donate.label }} <span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
        <a href="{{# if data.donate.monthlyUrl }}{{ data.donate.monthlyUrl }}{{ else }}/donate.html{{/ if }}" class="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold text-[#2a1630] underline decoration-[#2a1630]/40 decoration-2 underline-offset-4 hover:decoration-[#2a1630]">{{ data.donate.monthlyLabel }}</a>
      </div>
    </aside>
  </div>
</section>

<section class="bg-[#f3e6d6] text-[#2a1630]">
  <div class="mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-28">
    <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-brand">Updates</p>
    <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.06] tracking-[-0.02em]">{{ data.appeal.updatesTitle }}</h2>
    <ol class="relative mt-12 ml-2 border-l-2 border-dashed border-[#2a1630]/30 pl-8 sm:pl-12">
      {{# each data.updates.items }}
      <li {{# if sample }}data-sample{{/ if }} class="relative pb-12 last:pb-0">
        <span aria-hidden="true" class="absolute -left-[calc(2rem+11px)] top-1 size-5 rounded-full border-[3px] border-brand bg-[#f3e6d6] sm:-left-[calc(3rem+11px)] in-[li:first-child]:bg-brand"></span>
        <p class="[font-family:Caveat,cursive] text-2xl font-semibold leading-none text-brand">{{ date }}</p>
        <p class="mt-3 max-w-2xl [font-family:Young_Serif,Georgia,serif] text-[1.35rem] leading-snug">{{ text }}</p>
      </li>
      {{/ each }}
    </ol>
  </div>
</section>

<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.06] tracking-[-0.02em]">Our other appeals</h2>
      <a href="/appeals.html" class="inline-flex min-h-11 items-center gap-2 font-semibold text-[#2a1630] underline decoration-brand decoration-2 underline-offset-[6px] hover:text-brand">See them all <span aria-hidden="true">→</span></a>
    </div>
    <ul class="mt-12 grid gap-6 md:grid-cols-2">
      {{# each data.appeals.items }}{{# unless @first }}
      <li {{# if sample }}data-sample{{/ if }} class="group relative flex items-center gap-6 rounded-[2rem] border-2 border-[#2a1630] bg-[#fffaf3] p-5 shadow-[4px_4px_0_#2a1630] transition hover:-translate-y-0.5 sm:p-6">
        <div class="relative aspect-square w-24 shrink-0 sm:w-32">
          <svg viewBox="0 0 100 100" aria-hidden="true" class="absolute inset-0 size-full -rotate-90"><circle cx="50" cy="50" r="46" fill="none" stroke="#2a1630" stroke-opacity="0.1" stroke-width="7"/><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" class="text-brand" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="{{ percent }} 100"/></svg>
          <div class="absolute inset-[13%] overflow-hidden rounded-full bg-[#e8d3bb]"><img src="{{ image }}" alt="{{ imageAlt }}" width="1200" height="1200" loading="lazy" class="size-full object-cover"></div>
        </div>
        <div class="min-w-0">
          <p class="[font-family:Caveat,cursive] text-xl font-semibold leading-none text-brand">{{ percent }}% there · {{ tag }}</p>
          <h3 class="mt-2 [font-family:Young_Serif,Georgia,serif] text-[1.5rem] leading-tight"><a href="{{ url }}" class="text-[#2a1630] no-underline after:absolute after:inset-0 group-hover:text-brand">{{ title }}</a></h3>
          <p class="mt-2 text-[0.95rem] text-[#5f4b5e]"><span class="font-semibold text-[#2a1630]">{{ raised }}</span> raised of {{ goal }}</p>
        </div>
      </li>
      {{/ unless }}{{/ each }}
    </ul>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-brand text-white">
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pointer-events-none absolute -bottom-40 -right-24 -z-10 size-[30rem] text-white opacity-20" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="92" stroke-width="10" pathLength="100" stroke-dasharray="70 100" stroke-linecap="round" transform="rotate(-90 100 100)"/><circle cx="100" cy="100" r="70" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/></svg>
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <h2 class="max-w-[18ch] text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1.03] tracking-[-0.025em]">{{ data.appeal.closingTitle }}</h2>
    <div class="mt-10 flex flex-wrap items-center gap-4">
      <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="group inline-flex min-h-14 items-center gap-3 rounded-full border-2 border-[#2a1630] bg-[#fbf5ec] px-7 text-[1.05rem] font-semibold text-[#2a1630] no-underline shadow-[4px_4px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#2a1630]">
        <svg viewBox="0 0 20 20" aria-hidden="true" class="size-4.5 text-brand transition-transform group-hover:scale-110" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg>
        {{ data.donate.label }}
      </a>
      <a href="/events.html" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-white/70 px-7 text-[1.05rem] font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-brand">Raise money for it <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
