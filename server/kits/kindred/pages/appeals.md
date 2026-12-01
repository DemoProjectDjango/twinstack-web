---
title: Appeals
description: What we're raising money for now, how close each appeal is to its target, and what your gift pays for.
url: /appeals.html
menuOrder: 2
fonts: ["https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&family=Young+Serif&display=swap"]
---
<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-20">
    <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.8rem] font-semibold leading-none text-brand">Where your money goes</p>
    <div class="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
      <h1 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.9rem,7vw,6.2rem)] leading-[1] tracking-[-0.03em] lg:col-span-7">{{ data.copy.appealsPageTitle }}</h1>
      <p class="max-w-xl text-lg leading-relaxed text-[#5f4b5e] sm:text-xl lg:col-span-5 lg:pb-3">{{ data.copy.appealsPageText }}</p>
    </div>
    <nav aria-label="Appeals on this page" class="mt-14 border-t-2 border-dotted border-[#2a1630]/25 pt-8">
      <ul class="flex flex-wrap gap-3">
        {{# each data.appeals.items }}
        <li {{# if sample }}data-sample{{/ if }}>
          <a href="#{{ id }}" class="group flex min-h-14 items-center gap-3 rounded-full border-2 border-[#2a1630] bg-[#fffaf3] py-1.5 pl-1.5 pr-5 font-semibold text-[#2a1630] no-underline transition hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#2a1630]">
            <svg viewBox="0 0 100 100" aria-hidden="true" class="size-10 shrink-0">
              <g transform="rotate(-90 50 50)"><circle cx="50" cy="50" r="42" fill="none" stroke="#2a1630" stroke-opacity="0.12" stroke-width="12"/><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" class="text-brand" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="{{ percent }} 100"/></g>
              <text x="50" y="60" text-anchor="middle" font-size="30" font-weight="700" fill="#2a1630">{{ percent }}</text>
            </svg>
            {{ title }}
            <span aria-hidden="true" class="text-brand transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
        </li>
        {{/ each }}
      </ul>
    </nav>
  </div>
</section>

<section class="text-[#2a1630]">
  <ul>
    {{# each data.appeals.items }}
    <li id="{{ id }}" {{# if sample }}data-sample{{/ if }} class="scroll-mt-24 odd:bg-[#f3e6d6] even:bg-[#fbf5ec]">
      <div class="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12">
        <div class="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:col-span-5 lg:max-w-none in-[li:nth-child(even)]:lg:order-2 in-[li:nth-child(even)]:lg:col-start-8">
          <div class="relative aspect-square">
            <svg viewBox="0 0 100 100" aria-hidden="true" class="absolute inset-0 size-full -rotate-90">
              <circle cx="50" cy="50" r="48.4" fill="none" stroke="#2a1630" stroke-opacity="0.1" stroke-width="3"/>
              <circle cx="50" cy="50" r="48.4" fill="none" stroke="currentColor" class="text-brand" stroke-width="3" stroke-linecap="round" pathLength="100" stroke-dasharray="{{ percent }} 100"/>
              <circle cx="50" cy="50" r="44.6" fill="none" stroke="#2a1630" stroke-opacity="0.35" stroke-width="1.3" pathLength="100" stroke-dasharray="0.25 9.75"/>
            </svg>
            <div class="absolute inset-[8%] overflow-hidden rounded-full bg-[#e8d3bb]">
              <img src="{{ image }}" alt="{{ imageAlt }}" width="1200" height="1200" loading="lazy" class="size-full object-cover">
            </div>
            <p class="absolute -right-2 top-[6%] rotate-6 rounded-[1.3rem] border-2 border-[#2a1630] bg-[#fbf5ec] px-4 pb-2 pt-2.5 text-center shadow-[3px_3px_0_#2a1630]">
              <span class="block [font-family:Young_Serif,Georgia,serif] text-[2rem] leading-none text-brand">{{ percent }}%</span>
              <span class="block [font-family:Caveat,cursive] text-lg font-semibold leading-tight">of the target</span>
            </p>
          </div>
        </div>
        <div class="lg:col-span-7 in-[li:nth-child(even)]:lg:order-1 in-[li:nth-child(even)]:lg:col-span-6">
          <p class="[font-family:Caveat,cursive] text-[1.6rem] font-semibold leading-none text-brand">{{ tag }}</p>
          <h2 class="mt-3 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.05] tracking-[-0.02em]">{{ title }}</h2>
          <p class="mt-6 max-w-xl text-lg leading-relaxed text-[#5f4b5e] sm:text-xl">{{ summary }}</p>
          <div class="mt-9 flex w-fit max-w-full -rotate-1 items-stretch overflow-hidden rounded-2xl border-2 border-[#2a1630] bg-[#ffc79e] shadow-[4px_4px_0_#2a1630]">
            <p class="flex flex-col justify-center px-5 py-3 sm:px-6">
              <span class="[font-family:Caveat,cursive] text-lg font-semibold leading-none">Raised so far</span>
              <span class="mt-1 [font-family:Young_Serif,Georgia,serif] text-[2rem] leading-none">{{ raised }}</span>
              <span class="mt-1.5 text-sm">of a {{ goal }} target</span>
            </p>
            <p class="relative flex flex-col items-center justify-center border-l-2 border-dashed border-[#2a1630]/45 px-5 text-center">
              <span aria-hidden="true" class="absolute -left-[11px] -top-[11px] size-5 rounded-full border-2 border-[#2a1630] bg-[#fbf5ec] in-[li:nth-child(odd)]:bg-[#f3e6d6]"></span>
              <span aria-hidden="true" class="absolute -bottom-[11px] -left-[11px] size-5 rounded-full border-2 border-[#2a1630] bg-[#fbf5ec] in-[li:nth-child(odd)]:bg-[#f3e6d6]"></span>
              <span class="[font-family:Young_Serif,Georgia,serif] text-[1.6rem] leading-none">{{ givers }}</span>
              <span class="mt-1 text-xs font-semibold">people<br>have given</span>
            </p>
          </div>
          <p class="mt-9 flex max-w-xl items-start gap-3 text-[1.05rem] leading-snug">
            <svg viewBox="0 0 20 20" aria-hidden="true" class="mt-0.5 size-5 shrink-0 text-brand" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg>
            <span>{{ buys }}</span>
          </p>
          <div class="mt-9 flex flex-wrap items-center gap-4">
            <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="group inline-flex min-h-14 items-center gap-3 rounded-full border-2 border-[#2a1630] bg-brand px-7 font-semibold text-white no-underline shadow-[4px_4px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#2a1630]">Give to this appeal <span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
            {{# if hasPage }}<a href="{{ url }}" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] px-7 font-semibold text-[#2a1630] no-underline transition-colors hover:bg-[#2a1630] hover:text-[#fbf5ec]">Read the full appeal <span aria-hidden="true">→</span></a>{{/ if }}
          </div>
        </div>
      </div>
    </li>
    {{/ each }}
  </ul>
</section>

<section class="relative isolate overflow-hidden bg-[#2a1630] text-[#fbf5ec]">
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pointer-events-none absolute -right-24 -top-24 -z-10 size-[26rem] text-[#ffc79e] opacity-[0.12]" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><circle cx="100" cy="100" r="76" stroke-width="7" pathLength="100" stroke-dasharray="64 100" stroke-linecap="round"/></svg>
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-[#ffc79e]">Our promise</p>
    <h2 class="mt-5 max-w-[18ch] text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">How every appeal works</h2>
    <ol class="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
      <li>
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>1</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.6rem] leading-tight">A clear target</h3>
        <p class="mt-3 max-w-sm leading-relaxed text-[#e8dde4]">Before an appeal opens we work out what it will cost, and we tell you the number.</p>
      </li>
      <li>
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full rotate-45" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>2</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.6rem] leading-tight">News as it goes</h3>
        <p class="mt-3 max-w-sm leading-relaxed text-[#e8dde4]">We post updates as the money comes in, so you can see your gift at work.</p>
      </li>
      <li>
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full -rotate-90" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>3</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.6rem] leading-tight">A report at the end</h3>
        <p class="mt-3 max-w-sm leading-relaxed text-[#e8dde4]">When it closes we say what it raised, what it paid for and where anything extra went.</p>
      </li>
    </ol>
  </div>
</section>

<section class="bg-[#f7dfe0] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12">
    <div class="lg:col-span-7">
      <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.08] tracking-[-0.02em]">Raise money for an appeal yourself</h2>
      <p class="mt-5 max-w-xl text-lg leading-relaxed text-[#5f4b5e]">Bake, walk, quiz or ask for gifts instead of presents. Tell us which appeal it's for and we'll make sure it gets there.</p>
    </div>
    <div class="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
      <a href="/events.html" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] bg-[#2a1630] px-7 font-semibold text-[#fbf5ec] no-underline shadow-[4px_4px_0_var(--color-brand)] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_var(--color-brand)]">Fundraising ideas <span aria-hidden="true">→</span></a>
      <a href="/contact.html" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] px-7 font-semibold text-[#2a1630] no-underline transition-colors hover:bg-[#2a1630] hover:text-[#fbf5ec]">Talk to us</a>
    </div>
  </div>
</section>
