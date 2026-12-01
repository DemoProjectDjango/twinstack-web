---
title: How it works
description: From the first call to switching on: how we survey, design, apply to the grid and fit your system, and what happens on installation day.
menuOrder: 3
url: /how-it-works.html
fonts: ["https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Geist+Mono:wght@400..600&display=swap"]
---
<section class="bg-[#fff6da] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-10">
    <div class="lg:col-span-7">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="4.25" cy="12.27" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">How it works</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>Five steps</span></p>
      <h1 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(3rem,7.6vw,6.6rem)] font-extrabold leading-[0.88] tracking-[-0.02em]">{{ data.copy.processHeadline }}</h1>
      <p class="mt-7 max-w-2xl text-lg leading-relaxed text-[#4d5a53] sm:text-xl">{{ data.copy.processIntro }}</p>
      <div class="mt-9 flex flex-wrap gap-3">
        <a href="/contact.html" class="group/b inline-flex min-h-13 items-center gap-3 rounded-[0.6rem] bg-brand px-6 text-base font-semibold text-white no-underline transition hover:brightness-110"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)]"></span>Book a free survey</a>
        <a href="#installation-day" class="inline-flex min-h-13 items-center gap-2 rounded-[0.6rem] border-2 border-[#0f1d17] px-6 text-base font-semibold text-[#0f1d17] no-underline transition-colors hover:bg-[#0f1d17] hover:text-[#ffc93c]">Installation day <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <figure class="relative lg:col-span-5">
      <div class="aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#e8d9a6] max-lg:aspect-[4/3]">
        <img data-photo="survey" src="/assets/img/kit/sundial/survey.webp" alt="A survey drone over a tiled roof, measuring where the panels will go" width="1200" height="1500" class="h-full w-full object-cover">
      </div>
      <figcaption class="absolute bottom-4 left-4 right-4 flex items-start gap-2 rounded-[0.45rem] bg-white/95 px-3 py-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium leading-snug text-[#0f1d17] sm:right-auto sm:max-w-[85%]"><span class="shrink-0 font-semibold">09:15</span><span aria-hidden="true" class="mt-[0.3rem] size-1.5 shrink-0 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/40"></span><span>{{ data.copy.surveyCaption }}</span></figcaption>
    </figure>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <h2 class="max-w-3xl text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.stepsTitle }}</h2>
    <svg viewBox="0 0 1200 340" aria-hidden="true" class="mt-14 hidden h-auto w-full md:block" fill="none">
      <path d="M0 280H1200" stroke="#0f1d17" stroke-opacity=".25" stroke-width="2"/>
      <path d="M60 280A540 230 0 0 1 1140 280" stroke="#0f1d17" stroke-opacity=".45" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/>
      <g stroke="#0f1d17" stroke-opacity=".3" stroke-width="1.5" stroke-dasharray="3 5"><path d="M120 204v136M360 104v236M600 80v260M840 104v236M1080 204v136"/></g>
      <g fill="#ffffff" stroke="#0f1d17" stroke-width="2.5"><circle cx="120" cy="174.6" r="28"/><circle cx="360" cy="74" r="28"/><circle cx="600" cy="50" r="28"/><circle cx="840" cy="74" r="28"/></g>
      <circle cx="1080" cy="174.6" r="52" fill="#ffc93c" fill-opacity=".25"/>
      <circle cx="1080" cy="174.6" r="40" fill="#ffc93c" fill-opacity=".45"/>
      <circle cx="1080" cy="174.6" r="28" fill="#ffc93c" stroke="#0f1d17" stroke-width="2.5"/>
      <g fill="#0f1d17" font-family="Archivo, Geist, sans-serif" font-weight="800" font-size="26" text-anchor="middle" dominant-baseline="central"><text x="120" y="175.6">1</text><text x="360" y="75">2</text><text x="600" y="51">3</text><text x="840" y="75">4</text><text x="1080" y="175.6">5</text></g>
    </svg>
    <ol class="mt-12 grid gap-10 md:mt-6 md:grid-cols-5 md:gap-6">
      {{# each data.steps.items }}
      <li {{# if sample }}data-sample{{/ if }} class="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-t-2 border-[#0f1d17] pt-6 md:block md:border-t-0 md:pt-0 md:text-center">
        <span aria-hidden="true" class="grid size-11 place-items-center rounded-full border-2 border-[#0f1d17] [font-family:Archivo,Geist,sans-serif] text-lg font-extrabold md:hidden">{{ @number }}</span>
        <div>
          <p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[#4d5a53]">{{ when }}</p>
          <h3 class="mt-2 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.45rem] font-bold leading-tight">{{ name }}</h3>
          <p class="mt-3 text-[0.95rem] leading-relaxed text-[#4d5a53]">{{ detail }}</p>
        </div>
      </li>
      {{/ each }}
    </ol>
  </div>
</section>

<section id="installation-day" class="scroll-mt-20 bg-[#ffc93c] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-10">
    <div class="lg:col-span-4">
      <div class="lg:sticky lg:top-28">
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#0f1d17]/75"><span aria-hidden="true" class="size-2 rounded-full bg-brand"></span><span class="text-[#0f1d17]">A typical day</span></p>
        <h2 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.installTitle }}</h2>
        <p class="mt-6 max-w-md text-[1.05rem] leading-relaxed text-[#0f1d17]/80">{{ data.copy.installText }}</p>
      </div>
    </div>
    <ol class="border-t-2 border-[#0f1d17] lg:col-span-8">
      <li class="grid grid-cols-[4.25rem_2rem_minmax(0,1fr)] items-start gap-x-3 border-b border-[#0f1d17]/20 py-6 sm:grid-cols-[6.5rem_2.5rem_minmax(0,1fr)] sm:gap-x-5">
        <p class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[1.9rem] font-extrabold leading-none tabular-nums sm:text-[2.6rem]">08:00</p>
        <svg viewBox="0 0 28 16" aria-hidden="true" class="mt-0.5 w-9 text-[#0f1d17] sm:w-12" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".45"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="1.5 2.2"/><circle cx="4.99" cy="10.16" r="2.6" fill="#ffffff" stroke="currentColor" stroke-width="1.1"/></svg>
        <div><h3 class="text-lg font-semibold leading-snug">Walk-round and dust sheets</h3><p class="mt-1.5 leading-relaxed text-[#0f1d17]/80">We meet you, agree where every cable will run, and cover floors and furniture before anything is lifted.</p></div>
      </li>
      <li class="grid grid-cols-[4.25rem_2rem_minmax(0,1fr)] items-start gap-x-3 border-b border-[#0f1d17]/20 py-6 sm:grid-cols-[6.5rem_2.5rem_minmax(0,1fr)] sm:gap-x-5">
        <p class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[1.9rem] font-extrabold leading-none tabular-nums sm:text-[2.6rem]">09:30</p>
        <svg viewBox="0 0 28 16" aria-hidden="true" class="mt-0.5 w-9 text-[#0f1d17] sm:w-12" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".45"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="1.5 2.2"/><circle cx="6.93" cy="7.43" r="2.6" fill="#ffffff" stroke="currentColor" stroke-width="1.1"/></svg>
        <div><h3 class="text-lg font-semibold leading-snug">Roof hooks and rails</h3><p class="mt-1.5 leading-relaxed text-[#0f1d17]/80">A few tiles are lifted, hooks are fixed to the rafters and the rails are lined up across the roof.</p></div>
      </li>
      <li class="grid grid-cols-[4.25rem_2rem_minmax(0,1fr)] items-start gap-x-3 border-b border-[#0f1d17]/20 py-6 sm:grid-cols-[6.5rem_2.5rem_minmax(0,1fr)] sm:gap-x-5">
        <p class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[1.9rem] font-extrabold leading-none tabular-nums sm:text-[2.6rem]">11:30</p>
        <svg viewBox="0 0 28 16" aria-hidden="true" class="mt-0.5 w-9 text-[#0f1d17] sm:w-12" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".45"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="1.5 2.2"/><circle cx="10.7" cy="5.06" r="2.6" fill="#ffffff" stroke="currentColor" stroke-width="1.1"/></svg>
        <div><h3 class="text-lg font-semibold leading-snug">Panels go up</h3><p class="mt-1.5 leading-relaxed text-[#0f1d17]/80">Panels are lifted, clipped to the rails and wired together on the roof, one string at a time.</p></div>
      </li>
      <li class="grid grid-cols-[4.25rem_2rem_minmax(0,1fr)] items-start gap-x-3 border-b border-[#0f1d17]/20 py-6 sm:grid-cols-[6.5rem_2.5rem_minmax(0,1fr)] sm:gap-x-5">
        <p class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[1.9rem] font-extrabold leading-none tabular-nums sm:text-[2.6rem]">13:30</p>
        <svg viewBox="0 0 28 16" aria-hidden="true" class="mt-0.5 w-9 text-[#0f1d17] sm:w-12" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".45"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="1.5 2.2"/><circle cx="15.12" cy="4.56" r="2.6" fill="#ffffff" stroke="currentColor" stroke-width="1.1"/></svg>
        <div><h3 class="text-lg font-semibold leading-snug">Inverter and battery</h3><p class="mt-1.5 leading-relaxed text-[#0f1d17]/80">Inside, the inverter and battery go on the wall nearest your fuse board. This is the hour your power is off.</p></div>
      </li>
      <li class="grid grid-cols-[4.25rem_2rem_minmax(0,1fr)] items-start gap-x-3 border-b border-[#0f1d17]/20 py-6 sm:grid-cols-[6.5rem_2.5rem_minmax(0,1fr)] sm:gap-x-5">
        <p class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[1.9rem] font-extrabold leading-none tabular-nums sm:text-[2.6rem]">15:30</p>
        <svg viewBox="0 0 28 16" aria-hidden="true" class="mt-0.5 w-9 text-[#0f1d17] sm:w-12" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".45"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="1.5 2.2"/><circle cx="19.32" cy="6.03" r="2.6" fill="#ffffff" stroke="currentColor" stroke-width="1.1"/></svg>
        <div><h3 class="text-lg font-semibold leading-snug">Testing</h3><p class="mt-1.5 leading-relaxed text-[#0f1d17]/80">Every circuit and string is tested and recorded before the system is connected to your home.</p></div>
      </li>
      <li class="grid grid-cols-[4.25rem_2rem_minmax(0,1fr)] items-start gap-x-3 py-6 sm:grid-cols-[6.5rem_2.5rem_minmax(0,1fr)] sm:gap-x-5">
        <p class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[1.9rem] font-extrabold leading-none tabular-nums sm:text-[2.6rem]">16:30</p>
        <svg viewBox="0 0 28 16" aria-hidden="true" class="mt-0.5 w-9 text-[#0f1d17] sm:w-12" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".45"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="1.5 2.2"/><circle cx="21.07" cy="7.43" r="2.6" fill="#0f1d17" stroke="currentColor" stroke-width="1.1"/></svg>
        <div><h3 class="text-lg font-semibold leading-snug">Switch-on and handover</h3><p class="mt-1.5 leading-relaxed text-[#0f1d17]/80">We switch on, set up the app on your phone and talk you through what you're looking at. Then the roof takes over.</p></div>
      </li>
    </ol>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:items-center lg:gap-10">
    <div class="lg:col-span-6">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="18.34" cy="5.49" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">Aftercare</span></p>
      <h2 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.aftercareTitle }}</h2>
      <p class="mt-6 max-w-lg text-[1.05rem] leading-relaxed text-[#4d5a53]">{{ data.copy.aftercareText }}</p>
      <ul class="mt-9 border-t-2 border-[#0f1d17]">
        <li class="flex gap-5 border-b border-[#0f1d17]/12 py-5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] text-[#4d5a53]">01</span><div><p class="font-semibold">A live view on your phone</p><p class="mt-1 text-[0.95rem] leading-relaxed text-[#4d5a53]">What the roof is making, what the house is using and how full the battery is, minute by minute.</p></div></li>
        <li class="flex gap-5 border-b border-[#0f1d17]/12 py-5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] text-[#4d5a53]">02</span><div><p class="font-semibold">A yearly health check</p><p class="mt-1 text-[0.95rem] leading-relaxed text-[#4d5a53]">Output compared with what the roof should make, fixings and wiring checked, a short written report.</p></div></li>
        <li class="flex gap-5 border-b border-[#0f1d17]/12 py-5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] text-[#4d5a53]">03</span><div><p class="font-semibold">One number for every warranty</p><p class="mt-1 text-[0.95rem] leading-relaxed text-[#4d5a53]">Panels, inverter and battery each have their own warranty. You call us; we deal with the makers.</p></div></li>
      </ul>
    </div>
    <figure class="lg:col-span-5 lg:col-start-8">
      <div aria-hidden="true" class="mx-auto w-full max-w-md rounded-[1.75rem] bg-[#0f1d17] p-6 text-white shadow-[0_40px_70px_-40px_rgb(15_29_23/0.9)] sm:p-8">
        <div class="flex items-center justify-between [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.14em] text-white/55"><span>Today</span><span class="flex items-center gap-2"><span class="size-1.5 rounded-full bg-[#7fd3a3]"></span>Generating</span></div>
        <p class="mt-4 [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[3.8rem] font-extrabold leading-none text-[#ffc93c]">24.6<span class="ml-2 text-2xl font-bold text-white/70">kWh</span></p>
        <div class="mt-7 grid h-24 grid-cols-24 items-end gap-[3px]">
          <span class="h-0.5 rounded-full bg-white/15"></span><span class="h-0.5 rounded-full bg-white/15"></span><span class="h-0.5 rounded-full bg-white/15"></span><span class="h-0.5 rounded-full bg-white/15"></span><span class="h-0.5 rounded-full bg-white/15"></span><span class="h-0.5 rounded-full bg-white/15"></span>
          <span class="h-[5%] rounded-t-[2px] bg-[#ffc93c]"></span><span class="h-[14%] rounded-t-[2px] bg-[#ffc93c]"></span><span class="h-[28%] rounded-t-[2px] bg-[#ffc93c]"></span><span class="h-[45%] rounded-t-[2px] bg-[#ffc93c]"></span><span class="h-[62%] rounded-t-[2px] bg-[#ffc93c]"></span><span class="h-[78%] rounded-t-[2px] bg-[#ffc93c]"></span><span class="h-[91%] rounded-t-[2px] bg-[#ffc93c]"></span><span class="h-full rounded-t-[2px] bg-[#ffc93c]"></span><span class="h-[93%] rounded-t-[2px] bg-[#ffc93c]"></span><span class="h-[80%] rounded-t-[2px] bg-white"></span>
          <span class="h-[63%] rounded-t-[2px] border border-dashed border-white/30"></span><span class="h-[44%] rounded-t-[2px] border border-dashed border-white/30"></span><span class="h-[26%] rounded-t-[2px] border border-dashed border-white/30"></span><span class="h-[11%] rounded-t-[2px] border border-dashed border-white/30"></span><span class="h-[4%] rounded-t-[2px] border border-dashed border-white/30"></span>
          <span class="h-0.5 rounded-full bg-white/15"></span><span class="h-0.5 rounded-full bg-white/15"></span><span class="h-0.5 rounded-full bg-white/15"></span>
        </div>
        <div class="mt-2 flex justify-between [font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] text-white/40"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
        <dl class="mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
          <div><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.58rem] uppercase tracking-[0.12em] text-white/50">Used at home</dt><dd class="mt-1 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-2xl font-extrabold">68%</dd></div>
          <div><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.58rem] uppercase tracking-[0.12em] text-white/50">Battery</dt><dd class="mt-1 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-2xl font-extrabold">82%</dd></div>
          <div><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.58rem] uppercase tracking-[0.12em] text-white/50">Exported</dt><dd class="mt-1 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-2xl font-extrabold">4.1<span class="text-sm text-white/60"> kWh</span></dd></div>
        </dl>
      </div>
      <figcaption class="mt-4 text-center text-sm text-[#4d5a53]">What the app shows on a sunny afternoon, so you always know what the roof is doing.</figcaption>
    </figure>
  </div>
</section>

<section class="bg-[#f3f1ea] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-10">
    <div class="lg:col-span-6">
      <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.2rem,4.2vw,3.6rem)] font-extrabold leading-[0.95] tracking-[-0.01em]">Questions before you start?</h2>
      <ul class="mt-8 border-t-2 border-[#0f1d17]">
        <li class="border-b border-[#0f1d17]/12"><a href="/faq.html" class="group flex min-h-14 items-center justify-between gap-4 py-3 font-semibold text-[#0f1d17] no-underline">Do I need planning permission?<span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a></li>
        <li class="border-b border-[#0f1d17]/12"><a href="/faq.html" class="group flex min-h-14 items-center justify-between gap-4 py-3 font-semibold text-[#0f1d17] no-underline">Will I be without power on the day?<span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a></li>
        <li class="border-b border-[#0f1d17]/12"><a href="/faq.html" class="group flex min-h-14 items-center justify-between gap-4 py-3 font-semibold text-[#0f1d17] no-underline">Do I need a battery?<span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a></li>
      </ul>
      <a href="/faq.html" class="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#0f1d17] underline decoration-[#ffc93c] decoration-[3px] underline-offset-[7px] transition-colors hover:decoration-brand">All questions <span aria-hidden="true">→</span></a>
    </div>
    <div class="relative isolate overflow-hidden rounded-[1.5rem] bg-[#0f1d17] p-8 text-white sm:p-10 lg:col-span-6">
      <div aria-hidden="true" class="absolute -bottom-24 -right-16 -z-10 size-64 rounded-full bg-[#ffc93c] shadow-[0_0_0_1.5rem_rgb(255_201_60/0.12),0_0_0_3rem_rgb(255_201_60/0.06)]"></div>
      <h2 class="max-w-[14ch] text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[0.95] tracking-[-0.01em]">{{ data.copy.closingTitle }}</h2>
      <p class="mt-5 max-w-sm leading-relaxed text-white/75">Step one is a free survey. It takes about an hour, and there's no obligation at the end of it.</p>
      <a href="/contact.html" class="group/b mt-8 inline-flex min-h-13 items-center gap-3 rounded-[0.6rem] bg-brand px-6 text-base font-semibold text-white no-underline transition hover:brightness-110 focus-visible:outline-white"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)]"></span>Book a free survey</a>
    </div>
  </div>
</section>
