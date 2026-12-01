---
title: Savings
description: Starting prices for our solar, battery and EV charger packages, what changes a quote, where the savings come from and the ways you can pay.
menuOrder: 4
url: /savings.html
fonts: ["https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Geist+Mono:wght@400..600&display=swap"]
---
<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10">
    <div class="lg:col-span-8">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="18.34" cy="5.49" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">Savings</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>Prices and payback</span></p>
      <h1 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(3rem,7.6vw,6.6rem)] font-extrabold leading-[0.88] tracking-[-0.02em]">{{ data.copy.savingsHeadline }}</h1>
      <p class="mt-7 max-w-2xl text-lg leading-relaxed text-[#4d5a53] sm:text-xl">{{ data.copy.savingsIntro }}</p>
    </div>
    <div class="rounded-[1.25rem] bg-[#0f1d17] p-6 text-white sm:p-7 lg:col-span-4">
      <p class="flex items-center gap-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.14em] text-white/60"><span aria-hidden="true" class="size-1.5 rounded-full bg-[#ffc93c]"></span>Every quote we write</p>
      <ul class="mt-4 divide-y divide-white/10">
        <li class="flex items-center gap-3 py-3"><svg viewBox="0 0 16 16" aria-hidden="true" class="size-4 shrink-0 text-[#ffc93c]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3L13 4.5"/></svg>Lists every part and its price</li>
        <li class="flex items-center gap-3 py-3"><svg viewBox="0 0 16 16" aria-hidden="true" class="size-4 shrink-0 text-[#ffc93c]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3L13 4.5"/></svg>Is fixed once you say yes</li>
        <li class="flex items-center gap-3 py-3"><svg viewBox="0 0 16 16" aria-hidden="true" class="size-4 shrink-0 text-[#ffc93c]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3L13 4.5"/></svg>Shows a payback estimate from your bills</li>
      </ul>
    </div>
  </div>
</section>

<section class="bg-[#f3f1ea] text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.packagesTitle }}</h2>
      <p class="max-w-md leading-relaxed text-[#4d5a53]">{{ data.copy.packagesNote }}</p>
    </div>
    <ul class="mt-12 grid gap-6 lg:grid-cols-3 lg:items-start">
      {{# each data.packages.items }}
      <li {{# if sample }}data-sample{{/ if }} class="flex flex-col overflow-hidden rounded-[1rem] border-2 border-[#0f1d17] bg-white {{# if featured }}shadow-[0.5rem_0.5rem_0_#0f1d17] lg:-mt-4{{/ if }}">
        <p class="flex items-center justify-between gap-4 px-5 py-3 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] font-medium uppercase tracking-[0.14em] {{# if featured }}bg-[#ffc93c] text-[#0f1d17]{{ else }}bg-[#0f1d17] text-white{{/ if }}"><span>Package {{ @padded }}</span>{{# if featured }}<span class="flex items-center gap-2"><span aria-hidden="true" class="size-1.5 rounded-full bg-[#0f1d17]"></span>Most chosen</span>{{/ if }}</p>
        <div class="flex flex-1 flex-col px-5 pb-6 pt-6 sm:px-6">
          <h3 class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[2.6rem] font-extrabold leading-none tracking-[-0.01em]">{{ name }}</h3>
          <p class="mt-3 min-h-[3rem] leading-snug text-[#4d5a53]">{{ bestFor }}</p>
          <dl class="mt-6 grid grid-cols-3 border-y-2 border-[#0f1d17]">
            <div class="py-3 pr-2"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.58rem] uppercase tracking-[0.12em] text-[#4d5a53]">System</dt><dd class="mt-1 font-bold">{{ size }}</dd></div>
            <div class="border-l border-[#0f1d17]/15 px-2 py-3"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.58rem] uppercase tracking-[0.12em] text-[#4d5a53]">Panels</dt><dd class="mt-1 font-bold">{{ panels }}</dd></div>
            <div class="border-l border-[#0f1d17]/15 py-3 pl-2"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.58rem] uppercase tracking-[0.12em] text-[#4d5a53]">Battery</dt><dd class="mt-1 font-bold">{{ battery }}</dd></div>
          </dl>
          <ul class="mt-6 grid gap-2.5">
            {{# each includes }}
            <li class="flex gap-3 text-[0.95rem] leading-snug"><svg viewBox="0 0 16 16" aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3L13 4.5"/></svg>{{ this }}</li>
            {{/ each }}
          </ul>
          <div class="mt-8 flex items-end justify-between gap-4 border-t border-dashed border-[#0f1d17]/30 pt-6">
            <p><span class="block [font-family:Geist_Mono,ui-monospace,monospace] text-[0.62rem] uppercase tracking-[0.14em] text-[#4d5a53]">From</span><span class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[2.8rem] font-extrabold leading-none">{{ price }}</span></p>
          </div>
          <a href="/contact.html" class="mt-6 inline-flex min-h-12 items-center justify-center gap-3 rounded-[0.6rem] {{# if featured }}bg-brand text-white{{ else }}border-2 border-[#0f1d17] text-[#0f1d17] hover:bg-[#0f1d17] hover:text-white{{/ if }} px-5 font-semibold no-underline transition">Get a quote for this</a>
        </div>
      </li>
      {{/ each }}
    </ul>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-10">
    <div class="lg:col-span-5">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="14" cy="4.5" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">An example home</span></p>
      <h2 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.savingsTitle }}</h2>
      <p class="mt-6 max-w-md text-[1.05rem] leading-relaxed text-[#4d5a53]">{{ data.copy.savingsText }}</p>
    </div>
    <div class="lg:col-span-7 lg:pt-3">
      <div aria-hidden="true" class="flex h-16 gap-1 overflow-hidden rounded-[0.7rem] sm:h-20">
        {{# each data.savings.items }}<span class="h-full first:bg-[#ffc93c] nth-2:bg-brand nth-3:bg-[#0f1d17] nth-4:bg-[#9aa59f]" style="width: {{ share }}%"></span>{{/ each }}
      </div>
      <ul class="mt-8 border-t-2 border-[#0f1d17]">
        {{# each data.savings.items }}
        <li {{# if sample }}data-sample{{/ if }} class="grid grid-cols-[1rem_minmax(0,1fr)_auto] items-start gap-x-4 border-b border-[#0f1d17]/12 py-5 sm:gap-x-6">
          <span aria-hidden="true" class="mt-1.5 size-3.5 rounded-[0.2rem] in-[li:nth-child(1)]:bg-[#ffc93c] in-[li:nth-child(1)]:ring-1 in-[li:nth-child(1)]:ring-[#0f1d17]/30 in-[li:nth-child(2)]:bg-brand in-[li:nth-child(3)]:bg-[#0f1d17] in-[li:nth-child(4)]:bg-[#9aa59f]"></span>
          <div><p class="text-lg font-semibold leading-snug">{{ label }}</p><p class="mt-1 leading-relaxed text-[#4d5a53]">{{ text }}</p></div>
          <p class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[2.6rem] font-extrabold leading-none tabular-nums">{{ share }}<span class="text-xl">%</span></p>
        </li>
        {{/ each }}
      </ul>
    </div>
  </div>
</section>

<section class="bg-[#fff6da] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-10">
    <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[0.94] tracking-[-0.01em] lg:col-span-4">{{ data.copy.priceTitle }}</h2>
    <ul class="grid gap-x-10 border-t-2 border-[#0f1d17] sm:grid-cols-2 lg:col-span-8">
      <li class="flex gap-4 border-b border-[#0f1d17]/15 py-5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] text-[#4d5a53]">01</span><div><p class="font-semibold">Roof type and access</p><p class="mt-1 text-[0.95rem] leading-relaxed text-[#4d5a53]">Tiles, slate or flat, and how much scaffolding it takes to reach.</p></div></li>
      <li class="flex gap-4 border-b border-[#0f1d17]/15 py-5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] text-[#4d5a53]">02</span><div><p class="font-semibold">How many panels fit</p><p class="mt-1 text-[0.95rem] leading-relaxed text-[#4d5a53]">More panels cost more in total but less for each kilowatt.</p></div></li>
      <li class="flex gap-4 border-b border-[#0f1d17]/15 py-5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] text-[#4d5a53]">03</span><div><p class="font-semibold">Battery size</p><p class="mt-1 text-[0.95rem] leading-relaxed text-[#4d5a53]">Sized from your evening use, so you don't pay for storage you won't fill.</p></div></li>
      <li class="flex gap-4 border-b border-[#0f1d17]/15 py-5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] text-[#4d5a53]">04</span><div><p class="font-semibold">Your fuse board</p><p class="mt-1 text-[0.95rem] leading-relaxed text-[#4d5a53]">Older boards sometimes need upgrading first. We'll tell you at the survey.</p></div></li>
      <li class="flex gap-4 border-b border-[#0f1d17]/15 py-5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] text-[#4d5a53]">05</span><div><p class="font-semibold">Shade and roof faces</p><p class="mt-1 text-[0.95rem] leading-relaxed text-[#4d5a53]">Split roofs or partial shade may need optimisers on each panel.</p></div></li>
      <li class="flex gap-4 border-b border-[#0f1d17]/15 py-5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] text-[#4d5a53]">06</span><div><p class="font-semibold">Extras you choose</p><p class="mt-1 text-[0.95rem] leading-relaxed text-[#4d5a53]">All-black panels, bird protection or a car charger on the same visit.</p></div></li>
    </ul>
  </div>
</section>

<section class="bg-[#0f1d17] text-white">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
      <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em] lg:col-span-6">{{ data.copy.paymentTitle }}</h2>
      <p class="leading-relaxed text-white/70 lg:col-span-5 lg:col-start-8">Whichever way you pay, nothing is due until the system is designed and you've agreed the price in writing.</p>
    </div>
    <ol class="mt-12 border-t border-white/15">
      {{# each data.paying.items }}
      <li {{# if sample }}data-sample{{/ if }} class="grid gap-3 border-b border-white/15 py-7 sm:grid-cols-[5rem_minmax(0,0.9fr)_minmax(0,1.4fr)] sm:items-baseline sm:gap-8">
        <span class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[2.6rem] font-extrabold leading-none text-[#ffc93c]">{{ @padded }}</span>
        <h3 class="[font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.7rem] font-bold leading-tight">{{ title }}</h3>
        <p class="leading-relaxed text-white/75">{{ text }}</p>
      </li>
      {{/ each }}
    </ol>
    <div class="mt-12 flex flex-col gap-6 rounded-[1.25rem] bg-[#ffc93c] p-7 text-[#0f1d17] sm:flex-row sm:items-center sm:justify-between sm:p-9">
      <div>
        <p class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(1.9rem,3.4vw,2.8rem)] font-extrabold leading-none">Want the numbers for your roof?</p>
        <p class="mt-3 max-w-xl text-[#0f1d17]/80">Send us a recent bill and we'll model your savings from it, not from an average home.</p>
      </div>
      <a href="/contact.html" class="group/b inline-flex min-h-13 w-fit shrink-0 items-center gap-3 rounded-[0.6rem] bg-[#0f1d17] px-6 text-base font-semibold text-white no-underline transition hover:bg-brand focus-visible:outline-[#0f1d17]"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)]"></span>Get a quote</a>
    </div>
  </div>
</section>
