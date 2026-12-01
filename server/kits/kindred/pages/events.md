---
title: Events
description: Bake sales, quiz nights and sponsored walks that raise money for local appeals, plus help to run a fundraiser of your own.
url: /events.html
menuOrder: 3
fonts: ["https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&family=Young+Serif&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#f3e6d6] text-[#2a1630]">
  <svg viewBox="0 0 1440 90" aria-hidden="true" class="pointer-events-none absolute left-1/2 top-0 w-[90rem] max-w-none -translate-x-1/2 text-brand"><path d="M0 8Q720 72 1440 8" fill="none" stroke="#2a1630" stroke-width="2"/><path d="M16 10.8h34l-17 40z" fill="currentColor" transform="rotate(4.8 33 10.8)"/><path d="M81 16.1h34l-17 40z" fill="#ffc79e" transform="rotate(4.4 98 16.1)"/><path d="M147 20.9h34l-17 40z" fill="#2a1630" transform="rotate(3.9 164 20.9)"/><path d="M212 25.1h34l-17 40z" fill="#7e9c82" transform="rotate(3.5 229 25.1)"/><path d="M278 28.8h34l-17 40z" fill="#f2a274" transform="rotate(3.0 295 28.8)"/><path d="M343 32.0h34l-17 40z" fill="currentColor" transform="rotate(2.5 360 32.0)"/><path d="M408 34.6h34l-17 40z" fill="#ffc79e" transform="rotate(2.1 425 34.6)"/><path d="M474 36.8h34l-17 40z" fill="#2a1630" transform="rotate(1.6 491 36.8)"/><path d="M539 38.3h34l-17 40z" fill="#7e9c82" transform="rotate(1.2 556 38.3)"/><path d="M605 39.4h34l-17 40z" fill="#f2a274" transform="rotate(0.7 622 39.4)"/><path d="M670 39.9h34l-17 40z" fill="currentColor" transform="rotate(0.2 687 39.9)"/><path d="M736 39.9h34l-17 40z" fill="#ffc79e" transform="rotate(-0.2 753 39.9)"/><path d="M801 39.4h34l-17 40z" fill="#2a1630" transform="rotate(-0.7 818 39.4)"/><path d="M867 38.3h34l-17 40z" fill="#7e9c82" transform="rotate(-1.2 884 38.3)"/><path d="M932 36.8h34l-17 40z" fill="#f2a274" transform="rotate(-1.6 949 36.8)"/><path d="M998 34.6h34l-17 40z" fill="currentColor" transform="rotate(-2.1 1015 34.6)"/><path d="M1063 32.0h34l-17 40z" fill="#ffc79e" transform="rotate(-2.5 1080 32.0)"/><path d="M1128 28.8h34l-17 40z" fill="#2a1630" transform="rotate(-3.0 1145 28.8)"/><path d="M1194 25.1h34l-17 40z" fill="#7e9c82" transform="rotate(-3.5 1211 25.1)"/><path d="M1259 20.9h34l-17 40z" fill="#f2a274" transform="rotate(-3.9 1276 20.9)"/><path d="M1325 16.1h34l-17 40z" fill="currentColor" transform="rotate(-4.4 1342 16.1)"/><path d="M1390 10.8h34l-17 40z" fill="#ffc79e" transform="rotate(-4.8 1407 10.8)"/></svg>
  <div class="mx-auto grid max-w-7xl items-center gap-x-12 gap-y-14 px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-12 lg:pb-24">
    <div class="lg:col-span-7">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.8rem] font-semibold leading-none text-brand">Events and fundraising</p>
      <h1 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.9rem,7vw,6.2rem)] leading-[1] tracking-[-0.03em]">{{ data.copy.eventsPageTitle }}</h1>
      <p class="mt-7 max-w-xl text-lg leading-relaxed text-[#5f4b5e] sm:text-xl">{{ data.copy.eventsPageText }}</p>
      <div class="mt-10 flex flex-wrap items-center gap-4">
        <a href="#whats-on" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] bg-[#2a1630] px-7 text-[1.05rem] font-semibold text-[#fbf5ec] no-underline shadow-[4px_4px_0_var(--color-brand)] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_var(--color-brand)]">See what's on <span aria-hidden="true">↓</span></a>
        <a href="#your-own" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] px-7 text-[1.05rem] font-semibold text-[#2a1630] no-underline transition-colors hover:bg-[#2a1630] hover:text-[#fbf5ec]">Run your own</a>
      </div>
    </div>
    <div class="lg:col-span-4 lg:col-start-9">
      <div class="relative mx-auto w-full max-w-[20rem] rotate-2 rounded-[1.75rem] border-2 border-[#2a1630] bg-[#fffaf3] shadow-[6px_6px_0_#2a1630]">
        <span aria-hidden="true" class="absolute -top-3.5 left-1/2 size-7 -translate-x-1/2 rounded-full border-2 border-[#2a1630] bg-brand"></span>
        <p class="rounded-t-[1.6rem] bg-brand px-6 pb-3 pt-6 text-center [font-family:Caveat,cursive] text-[1.9rem] font-semibold leading-none text-white">Next up · {{ data.events.items.0.month }}</p>
        <p class="border-b-2 border-dashed border-[#2a1630]/25 py-5 text-center [font-family:Young_Serif,Georgia,serif] text-[6.5rem] leading-none tracking-[-0.04em]">{{ data.events.items.0.day }}</p>
        <div class="px-6 pb-7 pt-5 text-center">
          <p class="text-sm font-semibold text-[#5f4b5e]">{{ data.events.items.0.weekday }} · {{ data.events.items.0.time }}</p>
          <p class="mt-2 [font-family:Young_Serif,Georgia,serif] text-[1.45rem] leading-tight">{{ data.events.items.0.title }}</p>
          <p class="mt-2 text-[0.95rem] text-[#5f4b5e]">{{ data.events.items.0.place }}</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="bg-[#f3e6d6] pb-6">
  <figure class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div class="overflow-hidden rounded-[2.5rem] border-2 border-[#2a1630] bg-[#e8d3bb] shadow-[6px_6px_0_#2a1630]">
      <img data-photo="event" src="/assets/img/kit/kindred/event.webp" alt="Families and dogs setting off on a sponsored walk in the park, with bunting on the railings" width="1600" height="1067" loading="lazy" class="aspect-[4/3] w-full object-cover sm:aspect-[21/9]">
    </div>
    <figcaption class="absolute -bottom-5 left-10 -rotate-2 rounded-full border-2 border-[#2a1630] bg-[#ffc79e] px-5 py-2 [font-family:Caveat,cursive] text-xl font-semibold text-[#2a1630] shadow-[3px_3px_0_#2a1630] sm:left-16">Out raising money together</figcaption>
  </figure>
</section>

<section id="whats-on" class="scroll-mt-24 bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.05] tracking-[-0.02em]">What's coming up</h2>
      <p class="[font-family:Caveat,cursive] text-[1.6rem] font-semibold leading-none text-brand">Everyone's welcome</p>
    </div>
    <ol class="mt-12 border-t-2 border-dotted border-[#2a1630]/30">
      {{# each data.events.items }}
      <li {{# if sample }}data-sample{{/ if }} class="grid grid-cols-[5.5rem_1fr] gap-x-5 gap-y-5 border-b-2 border-dotted border-[#2a1630]/30 py-10 sm:grid-cols-[8rem_1fr] sm:gap-x-10 lg:grid-cols-[9rem_1fr_17rem] lg:items-center">
        <p class="w-full self-start overflow-hidden rounded-2xl border-2 border-[#2a1630] text-center shadow-[3px_3px_0_#2a1630] in-[li:nth-child(even)]:rotate-2 in-[li:nth-child(odd)]:-rotate-2">
          <span class="block bg-brand py-1.5 [font-family:Caveat,cursive] text-[1.4rem] font-semibold leading-tight text-white sm:text-[1.6rem]">{{ month }}</span>
          <span class="block bg-white py-3 [font-family:Young_Serif,Georgia,serif] text-[2.6rem] leading-none sm:text-[3.4rem]">{{ day }}</span>
        </p>
        <div>
          <p class="inline-flex rounded-full bg-[#f7dfe0] px-3 py-1 text-sm font-semibold text-[#2a1630]">{{ kind }}</p>
          <h3 class="mt-3 [font-family:Young_Serif,Georgia,serif] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight">{{ title }}</h3>
          <p class="mt-3 max-w-2xl leading-relaxed text-[#5f4b5e]">{{ summary }}</p>
        </div>
        <dl class="col-span-2 grid gap-3 text-[0.98rem] sm:col-start-2 sm:col-span-1 lg:col-start-3">
          <div><dt class="sr-only">When</dt><dd class="flex items-start gap-3"><svg viewBox="0 0 24 24" aria-hidden="true" class="mt-0.5 size-5 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>{{ weekday }}, {{ time }}</span></dd></div>
          <div><dt class="sr-only">Where</dt><dd class="flex items-start gap-3"><svg viewBox="0 0 24 24" aria-hidden="true" class="mt-0.5 size-5 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg><span>{{ place }}</span></dd></div>
        </dl>
      </li>
      {{/ each }}
    </ol>
    <p class="mt-10 max-w-2xl text-lg leading-relaxed text-[#5f4b5e]">Coming along, bringing a team or baking something? <a href="/contact.html" class="font-semibold text-[#2a1630] underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">Let us know</a> so we can save you a place.</p>
  </div>
</section>

<section id="your-own" class="relative isolate scroll-mt-24 overflow-hidden bg-[#2a1630] text-[#fbf5ec]">
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pointer-events-none absolute -bottom-32 -left-32 -z-10 size-[28rem] text-[#ffc79e] opacity-[0.12]" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><circle cx="100" cy="100" r="76" stroke-width="7" pathLength="100" stroke-dasharray="60 100" stroke-linecap="round"/></svg>
  <div class="mx-auto grid max-w-7xl gap-x-16 gap-y-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
    <div class="lg:col-span-5">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-[#ffc79e]">Do it your way</p>
      <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.05] tracking-[-0.02em]">{{ data.copy.fundraiseTitle }}</h2>
      <p class="mt-6 max-w-md text-lg leading-relaxed text-[#e8dde4]">{{ data.copy.fundraiseText }}</p>
      <ul class="mt-10 flex flex-wrap gap-2.5" aria-label="Ideas to start you off">
        <li class="-rotate-2 rounded-full bg-[#ffc79e] px-4 py-2 text-sm font-semibold text-[#2a1630]">Bake sale</li>
        <li class="rotate-1 rounded-full bg-[#f7dfe0] px-4 py-2 text-sm font-semibold text-[#2a1630]">Sponsored walk</li>
        <li class="-rotate-1 rounded-full bg-[#a9c0a7] px-4 py-2 text-sm font-semibold text-[#2a1630]">Quiz night</li>
        <li class="rotate-2 rounded-full bg-[#fbf5ec] px-4 py-2 text-sm font-semibold text-[#2a1630]">Birthday wish list</li>
        <li class="-rotate-1 rounded-full bg-[#ffc79e] px-4 py-2 text-sm font-semibold text-[#2a1630]">Car boot sale</li>
        <li class="rotate-1 rounded-full bg-[#f7dfe0] px-4 py-2 text-sm font-semibold text-[#2a1630]">Dress-down day at work</li>
      </ul>
    </div>
    <ol class="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
      <li>
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>1</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.5rem] leading-tight">Pick your idea</h3>
        <p class="mt-3 leading-relaxed text-[#e8dde4]">Anything you'd enjoy doing. The smallest bake sale still buys warm packs.</p>
      </li>
      <li>
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full rotate-45" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>2</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.5rem] leading-tight">Tell us about it</h3>
        <p class="mt-3 leading-relaxed text-[#e8dde4]">We'll send posters, collection tins and a few words about where the money goes.</p>
      </li>
      <li>
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full -rotate-90" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>3</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.5rem] leading-tight">Have a good time</h3>
        <p class="mt-3 leading-relaxed text-[#e8dde4]">Take photos if you can. We love sharing them, with your say-so.</p>
      </li>
      <li>
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full rotate-180" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>4</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.5rem] leading-tight">Pay it in</h3>
        <p class="mt-3 leading-relaxed text-[#e8dde4]">Give what you raised through our giving page, or ask us for bank details.</p>
      </li>
    </ol>
  </div>
</section>

<section class="bg-brand text-white">
  <div class="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-20 sm:px-8 sm:py-24 lg:flex-row lg:items-center lg:justify-between">
    <h2 class="max-w-[20ch] text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.02em]">Got an idea, or raised some money already?</h2>
    <div class="flex flex-wrap gap-4">
      <a href="/contact.html" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] bg-[#fbf5ec] px-7 font-semibold text-[#2a1630] no-underline shadow-[4px_4px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#2a1630]">Tell us about it <span aria-hidden="true">→</span></a>
      <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-white/70 px-7 font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-brand">Pay in what you raised</a>
    </div>
  </div>
</section>
