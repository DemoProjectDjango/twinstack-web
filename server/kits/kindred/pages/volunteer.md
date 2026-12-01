---
title: Volunteer
description: Cook, drive, phone, pack or help at events. See the ways to volunteer with us, how much time each takes and how to start.
url: /volunteer.html
menuOrder: 4
fonts: ["https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&family=Young+Serif&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl items-center gap-x-12 gap-y-16 px-5 pb-24 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:pb-28">
    <div class="lg:col-span-6">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.8rem] font-semibold leading-none text-brand">No experience needed</p>
      <h1 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(3rem,7.4vw,6.6rem)] leading-[1] tracking-[-0.03em]">{{ data.copy.volunteerPageTitle }}</h1>
      <p class="mt-7 max-w-xl text-lg leading-relaxed text-[#5f4b5e] sm:text-xl">{{ data.copy.volunteerPageText }}</p>
      <div class="mt-10 flex flex-wrap items-center gap-4">
        <a href="{{# if site.contact.email }}mailto:{{ site.contact.email }}{{ else }}/contact.html{{/ if }}" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] bg-brand px-7 text-[1.05rem] font-semibold text-white no-underline shadow-[4px_4px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#2a1630]">I'd like to help <span aria-hidden="true">→</span></a>
        <a href="#roles" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] px-7 text-[1.05rem] font-semibold text-[#2a1630] no-underline transition-colors hover:bg-[#2a1630] hover:text-[#fbf5ec]">See the roles <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <figure class="relative lg:col-span-6">
      <div class="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[30rem]">
        <svg viewBox="0 0 100 100" aria-hidden="true" class="absolute inset-0 size-full animate-[spin_90s_linear_infinite] text-brand motion-reduce:animate-none" fill="none" stroke="currentColor"><circle cx="50" cy="50" r="48.5" stroke-width="1.6" stroke-dasharray="0.6 3.2" stroke-linecap="round"/></svg>
        <div class="absolute inset-[6%] overflow-hidden rounded-full border-2 border-[#2a1630] bg-[#e8d3bb]">
          <img data-photo="volunteers" src="/assets/img/kit/kindred/volunteers.webp" alt="Volunteers sorting donated blankets and food into boxes on trestle tables" width="1600" height="1200" class="size-full object-cover">
        </div>
        <div class="absolute -bottom-2 -right-2 w-[34%] sm:-right-6">
          <div class="aspect-square overflow-hidden rounded-full border-[6px] border-[#fbf5ec] bg-[#f3e6d6] shadow-[0_14px_36px_-14px_rgb(42_22_48/0.5)]">
            <img data-photo="helper" src="/assets/img/kit/kindred/helper.webp" alt="A volunteer carrying a crate of bread and vegetables" width="800" height="800" class="size-full object-cover">
          </div>
        </div>
        <p class="absolute -left-3 top-[8%] -rotate-6 rounded-[1.2rem] border-2 border-[#2a1630] bg-[#ffc79e] px-4 py-3 [font-family:Caveat,cursive] text-xl font-semibold leading-tight text-[#2a1630] shadow-[3px_3px_0_#2a1630] sm:-left-6 sm:text-2xl">Tea, biscuits<br>and good company</p>
      </div>
    </figure>
  </div>
</section>

<section id="roles" class="scroll-mt-24 bg-[#f3e6d6] text-[#2a1630]">
  <div class="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-28">
    <div class="relative rounded-[1.75rem] border-2 border-[#2a1630] bg-[#fffaf3] shadow-[8px_8px_0_#2a1630] lg:-rotate-[0.6deg]">
      <span aria-hidden="true" class="absolute -top-4 left-1/2 h-8 w-32 -translate-x-1/2 rotate-2 bg-[#ffc79e]/90"></span>
      <div class="border-b-2 border-[#2a1630]/15 px-6 pb-7 pt-10 sm:px-12">
        <p class="[font-family:Caveat,cursive] text-[2.6rem] font-bold leading-none text-brand">Sign-up sheet</p>
        <p class="mt-3 max-w-lg text-[#5f4b5e]">Pick whatever suits you. Most people start with one and end up doing two.</p>
      </div>
      <ol class="relative before:absolute before:inset-y-0 before:left-[3.25rem] before:w-0.5 before:bg-brand/40 sm:before:left-[4.75rem]">
        {{# each data.roles.items }}
        <li {{# if sample }}data-sample{{/ if }} class="relative grid gap-x-10 gap-y-4 border-b-2 border-dotted border-[#2a1630]/20 py-8 pl-[4.5rem] pr-6 last:border-b-0 sm:pl-28 sm:pr-12 md:grid-cols-[1fr_14rem]">
          <svg viewBox="0 0 32 32" aria-hidden="true" class="absolute left-4 top-9 size-7 text-brand sm:left-9" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6.5c7-1.5 15-1.6 22-.4.8 7 .7 14-.2 20.6-7.2 1-14.3.9-21.4-.2C4.6 19.6 4.6 13 5 6.5z" stroke="#2a1630" stroke-width="2"/><path d="M9 16.5l5.5 5.5L28 6" stroke="currentColor" stroke-width="3" class="in-[li:nth-child(n+3)]:hidden"/></svg>
          <div>
            <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">{{ title }}</h2>
            <p class="mt-2.5 max-w-xl leading-relaxed text-[#5f4b5e]">{{ summary }}</p>
          </div>
          <dl class="grid content-start gap-3 text-[0.95rem]">
            <div><dt class="[font-family:Caveat,cursive] text-xl font-semibold leading-none text-brand">When</dt><dd class="mt-1">{{ when }}</dd></div>
            <div><dt class="[font-family:Caveat,cursive] text-xl font-semibold leading-none text-brand">How often</dt><dd class="mt-1">{{ commitment }}</dd></div>
          </dl>
        </li>
        {{/ each }}
      </ol>
    </div>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-[#2a1630] text-[#fbf5ec]">
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pointer-events-none absolute -right-24 -top-24 -z-10 size-[26rem] text-[#ffc79e] opacity-[0.12]" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><circle cx="100" cy="100" r="76" stroke-width="7" pathLength="100" stroke-dasharray="46 100" stroke-linecap="round"/></svg>
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-[#ffc79e]">Getting started</p>
    <h2 class="mt-5 max-w-[18ch] text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">What happens after you say hello</h2>
    <ol class="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
      <li class="relative">
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>1</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.6rem] leading-tight">A cup of tea and a chat</h3>
        <p class="mt-3 max-w-sm leading-relaxed text-[#e8dde4]">We'll meet you, tell you how things work and find out what you'd enjoy.</p>
      </li>
      <li class="relative">
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full rotate-45" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>2</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.6rem] leading-tight">The paperwork, kept short</h3>
        <p class="mt-3 max-w-sm leading-relaxed text-[#e8dde4]">Some roles need a background check or food hygiene training. We arrange it and pay for it.</p>
      </li>
      <li class="relative">
        <span aria-hidden="true" class="relative grid size-16 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-[#ffc79e]"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full -rotate-90" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>3</span>
        <h3 class="mt-5 [font-family:Young_Serif,Georgia,serif] text-[1.6rem] leading-tight">Your first shift, side by side</h3>
        <p class="mt-3 max-w-sm leading-relaxed text-[#e8dde4]">You'll work alongside someone who's done it before, until you feel at home.</p>
      </li>
    </ol>
  </div>
</section>

<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-12">
    <div class="lg:col-span-5">
      <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">What you get back</h2>
      <p class="mt-5 max-w-md text-lg leading-relaxed text-[#5f4b5e]">Giving your time should never cost you money, and it should feel good.</p>
    </div>
    <ul class="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
      <li class="flex gap-4 border-t-2 border-dotted border-[#2a1630]/25 py-6">
        <svg viewBox="0 0 24 24" aria-hidden="true" class="mt-1 size-6 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6"/></svg>
        <p><span class="block [font-family:Young_Serif,Georgia,serif] text-xl">Expenses paid</span><span class="mt-1 block text-[#5f4b5e]">Travel, mileage and anything you buy for us.</span></p>
      </li>
      <li class="flex gap-4 border-t-2 border-dotted border-[#2a1630]/25 py-6">
        <svg viewBox="0 0 24 24" aria-hidden="true" class="mt-1 size-6 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6"/></svg>
        <p><span class="block [font-family:Young_Serif,Georgia,serif] text-xl">Training</span><span class="mt-1 block text-[#5f4b5e]">Food hygiene, first aid and listening skills.</span></p>
      </li>
      <li class="flex gap-4 border-t-2 border-dotted border-[#2a1630]/25 py-6">
        <svg viewBox="0 0 24 24" aria-hidden="true" class="mt-1 size-6 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6"/></svg>
        <p><span class="block [font-family:Young_Serif,Georgia,serif] text-xl">A reference</span><span class="mt-1 block text-[#5f4b5e]">Handy for work, college or a new start.</span></p>
      </li>
      <li class="flex gap-4 border-t-2 border-dotted border-[#2a1630]/25 py-6">
        <svg viewBox="0 0 24 24" aria-hidden="true" class="mt-1 size-6 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6"/></svg>
        <p><span class="block [font-family:Young_Serif,Georgia,serif] text-xl">Good company</span><span class="mt-1 block text-[#5f4b5e]">Plenty of friendships started over the washing-up.</span></p>
      </li>
    </ul>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-brand text-white">
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pointer-events-none absolute -bottom-40 -right-24 -z-10 size-[30rem] text-white opacity-20" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="92" stroke-width="10" pathLength="100" stroke-dasharray="70 100" stroke-linecap="round" transform="rotate(-90 100 100)"/><circle cx="100" cy="100" r="70" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/></svg>
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.9rem] font-semibold leading-none text-white/90">Ready when you are</p>
    <h2 class="mt-5 max-w-[18ch] text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1.03] tracking-[-0.025em]">Tell us you'd like to help, and we'll take it from there.</h2>
    <div class="mt-10 flex flex-wrap items-center gap-4">
      {{# if site.contact.email }}<a href="mailto:{{ site.contact.email }}" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] bg-[#fbf5ec] px-7 text-[1.05rem] font-semibold text-[#2a1630] no-underline shadow-[4px_4px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#2a1630]">Email us <span aria-hidden="true">→</span></a>{{/ if }}
      {{# if site.contact.phone }}<a href="tel:{{ site.contact.phone }}" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-white/70 px-7 text-[1.05rem] font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-brand">Call {{ site.contact.phone }}</a>{{/ if }}
      <a href="/contact.html" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-white/70 px-7 text-[1.05rem] font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-brand">Other ways to reach us <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
