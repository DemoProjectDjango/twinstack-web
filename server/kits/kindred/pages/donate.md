---
title: Donate
description: Give once or every month for hot meals, warm packs and company close to home. See what each amount pays for and where every pound goes.
url: /donate.html
fonts: ["https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&family=Young+Serif&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#2a1630] text-[#fbf5ec]">
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pointer-events-none absolute -left-32 -top-32 -z-10 size-[30rem] text-[#ffc79e] opacity-[0.12]" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><circle cx="100" cy="100" r="78" stroke-width="7" pathLength="100" stroke-dasharray="72 100" stroke-linecap="round"/></svg>
  <div class="mx-auto grid max-w-7xl items-center gap-x-14 gap-y-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:pb-28">
    <div class="lg:col-span-6">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.8rem] font-semibold leading-none text-[#ffc79e]">Thank you for thinking of us</p>
      <h1 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.8rem,6.2vw,5.4rem)] leading-[1.02] tracking-[-0.03em]">{{ data.copy.donateTitle }}</h1>
      <p class="mt-7 max-w-xl text-lg leading-relaxed text-[#e8dde4] sm:text-xl">{{ data.copy.donateText }}</p>
      <ul class="mt-9 grid gap-3 text-[1.02rem]">
        <li class="flex items-center gap-3"><svg viewBox="0 0 24 24" aria-hidden="true" class="size-5 shrink-0 text-[#ffc79e]" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6"/></svg>Spent a few streets from where you live</li>
        <li class="flex items-center gap-3"><svg viewBox="0 0 24 24" aria-hidden="true" class="size-5 shrink-0 text-[#ffc79e]" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6"/></svg>We tell you what your gift paid for</li>
        <li class="flex items-center gap-3"><svg viewBox="0 0 24 24" aria-hidden="true" class="size-5 shrink-0 text-[#ffc79e]" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6"/></svg>Every amount is welcome, and thanked</li>
      </ul>
    </div>
    <div class="lg:col-span-6 lg:pl-6">
      <div class="relative rounded-[2.25rem] border-2 border-[#fbf5ec] bg-[#fbf5ec] p-6 text-[#2a1630] shadow-[8px_8px_0_#ffc79e] sm:p-9">
        <p class="[font-family:Caveat,cursive] text-[1.7rem] font-semibold leading-none text-brand">Choose an amount</p>
        <fieldset class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <legend class="sr-only">Choose an amount to see what it pays for</legend>
          {{# each data.donate.items }}
          <label {{# if sample }}data-sample{{/ if }} class="contents">
            <input type="radio" name="kindred-donate" value="{{ amount }}" class="peer sr-only"{{# if @first }} checked{{/ if }}>
            <span class="flex min-h-16 cursor-pointer select-none items-center justify-center rounded-full border-2 border-[#2a1630]/25 [font-family:Young_Serif,Georgia,serif] text-[1.7rem] leading-none transition hover:border-[#2a1630] peer-checked:-rotate-2 peer-checked:border-[#2a1630] peer-checked:bg-brand peer-checked:text-white peer-checked:shadow-[3px_3px_0_#2a1630] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-brand">{{ amount }}</span>
            <span class="col-span-full row-start-3 mt-3 hidden rounded-[1.5rem] bg-[#f7dfe0] p-6 peer-checked:block sm:row-start-2">
              <span class="block [font-family:Caveat,cursive] text-xl font-semibold leading-none text-brand">{{ amount }} could pay for</span>
              <span class="mt-2 block [font-family:Young_Serif,Georgia,serif] text-[1.35rem] leading-snug">{{ provides }}</span>
              <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/contact.html{{/ if }}" class="group mt-6 flex min-h-14 items-center justify-center gap-3 rounded-full border-2 border-[#2a1630] bg-brand px-6 text-[1.05rem] font-semibold text-white no-underline shadow-[3px_3px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_#2a1630]">
                <svg viewBox="0 0 20 20" aria-hidden="true" class="size-4.5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg>
                Give {{ amount }} now
              </a>
            </span>
          </label>
          {{/ each }}
        </fieldset>
        <div class="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t-2 border-dotted border-[#2a1630]/25 pt-5 text-[0.98rem]">
          <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/contact.html{{/ if }}" class="inline-flex min-h-11 items-center font-semibold text-[#2a1630] underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">Another amount</a>
          <a href="#monthly" class="inline-flex min-h-11 items-center font-semibold text-[#2a1630] underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">Give every month instead</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="monthly" class="scroll-mt-24 bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-12">
    <div class="lg:col-span-6">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-brand">Give monthly</p>
      <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">{{ data.copy.monthlyTitle }}</h2>
      <p class="mt-6 max-w-lg text-lg leading-relaxed text-[#5f4b5e]">{{ data.copy.monthlyText }}</p>
      <a href="{{# if data.donate.monthlyUrl }}{{ data.donate.monthlyUrl }}{{ else }}/contact.html{{/ if }}" class="mt-9 inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] bg-[#2a1630] px-7 text-[1.05rem] font-semibold text-[#fbf5ec] no-underline shadow-[4px_4px_0_var(--color-brand)] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_var(--color-brand)]">{{ data.donate.monthlyLabel }} <span aria-hidden="true">→</span></a>
    </div>
    <div class="lg:col-span-6" aria-hidden="true">
      <ol class="grid grid-cols-4 gap-x-4 gap-y-6 sm:grid-cols-6">
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-brand text-white shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Jan</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-[#ffc79e] text-[#2a1630] shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Feb</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-[#2a1630] text-[#ffc79e] shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Mar</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-[#a9c0a7] text-[#2a1630] shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Apr</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-brand text-white shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">May</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-[#ffc79e] text-[#2a1630] shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Jun</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-[#2a1630] text-[#ffc79e] shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Jul</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-[#a9c0a7] text-[#2a1630] shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Aug</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-brand text-white shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Sep</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-[#ffc79e] text-[#2a1630] shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Oct</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-[#2a1630] text-[#ffc79e] shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Nov</span></li>
        <li class="text-center"><span class="mx-auto grid size-14 place-items-center rounded-full border-2 border-[#2a1630] bg-[#a9c0a7] text-[#2a1630] shadow-[2px_2px_0_#2a1630] sm:size-16"><svg viewBox="0 0 20 20" class="size-5" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg></span><span class="mt-2 block [font-family:Caveat,cursive] text-xl font-semibold">Dec</span></li>
      </ol>
    </div>
  </div>
</section>

<section class="bg-[#f3e6d6] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-14 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-12">
    <div class="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[24rem] lg:col-span-5 lg:max-w-none" aria-hidden="true">
      <svg viewBox="0 0 200 200" class="size-full -rotate-90">
        {{# each data.spending.items }}
        <circle cx="100" cy="100" r="{{# if @first }}88{{ else }}{{# if @last }}40{{ else }}64{{/ if }}{{/ if }}" fill="none" stroke="#2a1630" stroke-opacity="0.08" stroke-width="18"/>
        <circle cx="100" cy="100" r="{{# if @first }}88{{ else }}{{# if @last }}40{{ else }}64{{/ if }}{{/ if }}" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="{{ percent }} 100" class="{{# if @first }}text-brand{{ else }}{{# if @last }}text-[#2a1630]{{ else }}text-[#f2a274]{{/ if }}{{/ if }}"/>
        {{/ each }}
      </svg>
      <p class="absolute inset-0 grid place-items-center [font-family:Young_Serif,Georgia,serif] text-[clamp(1.6rem,3vw,2.2rem)]">£1</p>
    </div>
    <div class="lg:col-span-6 lg:col-start-7">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-brand">Our accounts, in short</p>
      <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">{{ data.copy.spendingTitle }}</h2>
      <p class="mt-6 max-w-lg text-lg leading-relaxed text-[#5f4b5e]">{{ data.copy.spendingText }}</p>
      <ul class="mt-10 border-t-2 border-dotted border-[#2a1630]/25">
        {{# each data.spending.items }}
        <li {{# if sample }}data-sample{{/ if }} class="flex items-center gap-5 border-b-2 border-dotted border-[#2a1630]/25 py-5">
          <span aria-hidden="true" class="size-4 shrink-0 rounded-full {{# if @first }}bg-brand{{ else }}{{# if @last }}bg-[#2a1630]{{ else }}bg-[#f2a274]{{/ if }}{{/ if }}"></span>
          <span class="w-20 shrink-0 [font-family:Young_Serif,Georgia,serif] text-[2.1rem] leading-none">{{ pence }}</span>
          <span class="leading-snug text-[#2a1630]">{{ label }}</span>
        </li>
        {{/ each }}
      </ul>
    </div>
  </div>
</section>

<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">Other ways to give</h2>
    <ul class="mt-12 grid gap-x-14 md:grid-cols-2">
      {{# each data.ways.items }}
      <li class="flex gap-5 border-t-2 border-dotted border-[#2a1630]/25 py-8">
        <svg viewBox="0 0 40 40" aria-hidden="true" class="size-10 shrink-0 -rotate-90 text-brand"><circle cx="20" cy="20" r="16" fill="none" stroke="#2a1630" stroke-opacity="0.12" stroke-width="5"/><circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="72 100"/></svg>
        <div>
          <h3 class="[font-family:Young_Serif,Georgia,serif] text-[1.55rem] leading-tight">{{ title }}</h3>
          <p class="mt-2 max-w-md leading-relaxed text-[#5f4b5e]">{{ text }}</p>
        </div>
      </li>
      {{/ each }}
    </ul>
    <p class="mt-6 text-lg text-[#5f4b5e]">For any of these, <a href="/contact.html" class="font-semibold text-[#2a1630] underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">get in touch</a> and we'll send you what you need.</p>
  </div>
</section>

<section class="bg-[#f7dfe0] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl gap-x-16 gap-y-10 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-12">
    <div class="lg:col-span-4">
      <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.06] tracking-[-0.02em]">Before you give</h2>
      <p class="mt-5 text-lg leading-relaxed text-[#5f4b5e]">Anything else, just ask. A real person reads every message.</p>
    </div>
    <div class="border-t-2 border-[#2a1630] lg:col-span-8">
      {{# each data.questions.items }}
      <details {{# if sample }}data-sample{{/ if }} class="group border-b-2 border-dotted border-[#2a1630]/30"{{# if @first }} open{{/ if }}>
        <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 [font-family:Young_Serif,Georgia,serif] text-[1.3rem] leading-snug marker:hidden [&::-webkit-details-marker]:hidden">
          {{ question }}
          <span aria-hidden="true" class="grid size-9 shrink-0 place-items-center rounded-full border-2 border-[#2a1630] font-sans text-xl leading-none transition-transform group-open:rotate-45 group-open:bg-brand group-open:text-white">+</span>
        </summary>
        <p class="max-w-2xl pb-7 text-lg leading-relaxed text-[#5f4b5e]">{{ answer }}</p>
      </details>
      {{/ each }}
    </div>
  </div>
</section>
