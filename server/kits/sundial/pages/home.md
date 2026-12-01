---
title: Home
url: /
fonts: ["https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Geist+Mono:wght@400..600&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#ffc93c] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-x-10 gap-y-10 px-5 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:gap-y-0 lg:pt-16">
    <div class="lg:col-span-7 lg:row-start-1">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#0f1d17]/75">
        <span class="inline-flex items-center gap-2 text-[#0f1d17]"><span aria-hidden="true" class="size-2 rounded-full bg-brand"></span>{{ site.name }}</span>
        <span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/40"></span><span>{{ data.copy.heroKicker }}</span>
      </p>
      <h1 class="mt-7 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(3.3rem,9vw,7rem)] font-extrabold leading-[0.86] tracking-[-0.02em]">{{ data.copy.heroTitle }}</h1>
      {{# if site.description }}<p class="mt-7 max-w-xl text-lg leading-relaxed text-[#0f1d17]/80 sm:text-xl">{{ site.description }}</p>{{/ if }}
      <div class="mt-9 flex flex-wrap items-center gap-3">
        <a href="/contact.html" class="group/b inline-flex min-h-13 items-center gap-3 rounded-[0.6rem] bg-brand px-6 text-base font-semibold text-white no-underline shadow-[0_14px_28px_-16px_rgb(15_29_23/0.8)] transition hover:brightness-110 focus-visible:outline-[#0f1d17]"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)] transition-shadow group-hover/b:shadow-[0_0_0_5px_rgb(255_201_60/0.4)]"></span>Get a free quote</a>
        <a href="/projects.html" class="inline-flex min-h-13 items-center gap-2 rounded-[0.6rem] border-2 border-[#0f1d17] px-6 text-base font-semibold text-[#0f1d17] no-underline transition-colors hover:bg-[#0f1d17] hover:text-[#ffc93c] focus-visible:outline-[#0f1d17]">See finished roofs <span aria-hidden="true">→</span></a>
      </div>
    </div>

    <div class="relative lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
      <div class="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#e8d9a6] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[34rem] lg:rounded-b-none">
        <img data-photo="hero" src="/assets/img/kit/sundial/hero.webp" alt="An installer fixing solar panels to a slate roof under a clear sky" width="1200" height="1500" class="absolute inset-0 h-full w-full object-cover max-lg:object-[50%_20%]">
      </div>
      <p class="absolute left-4 top-4 flex max-w-[calc(100%-2rem)] items-start gap-2 rounded-[0.45rem] bg-white/95 px-3 py-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium leading-snug text-[#0f1d17] shadow-[0_8px_20px_-12px_rgb(15_29_23/0.6)]"><span class="shrink-0 font-semibold">07:40</span><span aria-hidden="true" class="mt-[0.3rem] size-1.5 shrink-0 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/40"></span><span>{{ data.copy.heroCaption }}</span></p>
    </div>

    <div class="lg:col-span-7 lg:row-start-2 lg:pt-6">
      <div aria-hidden="true" class="relative mt-12 grid h-28 grid-cols-24 items-end gap-[3px] sm:h-36 sm:gap-1">
        <span class="mb-1 size-1.5 justify-self-center rounded-full bg-[#0f1d17]/30"></span><span class="mb-1 size-1.5 justify-self-center rounded-full bg-[#0f1d17]/30"></span><span class="mb-1 size-1.5 justify-self-center rounded-full bg-[#0f1d17]/30"></span><span class="mb-1 size-1.5 justify-self-center rounded-full bg-[#0f1d17]/30"></span><span class="mb-1 size-1.5 justify-self-center rounded-full bg-[#0f1d17]/30"></span><span class="mb-1 size-1.5 justify-self-center rounded-full bg-[#0f1d17]/30"></span>
        <span class="h-[4%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[12%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[26%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[43%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[61%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[77%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[90%] rounded-t-[3px] bg-[#0f1d17]"></span>
        <span class="relative h-full rounded-t-[3px] bg-brand"><span class="absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-[0.35rem] bg-[#0f1d17] px-2 py-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] font-medium uppercase tracking-[0.1em] text-[#ffc93c]">Solar noon</span></span>
        <span class="h-[94%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[81%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[64%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[45%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[27%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[12%] rounded-t-[3px] bg-[#0f1d17]"></span><span class="h-[4%] rounded-t-[3px] bg-[#0f1d17]"></span>
        <span class="mb-1 size-1.5 justify-self-center rounded-full bg-[#0f1d17]/30"></span><span class="mb-1 size-1.5 justify-self-center rounded-full bg-[#0f1d17]/30"></span><span class="mb-1 size-1.5 justify-self-center rounded-full bg-[#0f1d17]/30"></span>
      </div>
    </div>
  </div>
</section>

<section class="bg-[#0f1d17] text-white">
  <div class="mx-auto grid max-w-7xl gap-x-10 px-5 sm:px-8 lg:grid-cols-12">
    <div aria-hidden="true" class="grid grid-cols-24 pt-3 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] tracking-[0.08em] text-white/45 lg:col-span-7">
      <span class="col-span-3">00:00</span><span class="col-span-3 col-start-7">06:00</span><span class="col-span-3 col-start-13 text-[#ffc93c]">12:00</span><span class="col-span-3 col-start-19">18:00</span>
    </div>
    <p class="mt-4 max-w-md text-sm leading-snug text-white/65 lg:col-span-7 lg:col-start-1">{{ data.copy.chartCaption }}</p>
  </div>
  <div class="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 lg:pb-20">
    <h2 class="sr-only">At a glance</h2>
    <dl class="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-10 lg:grid-cols-4 lg:gap-x-0">
      {{# each data.figures.items }}
      <div {{# if sample }}data-sample{{/ if }} class="flex flex-col-reverse lg:border-l lg:border-white/15 lg:px-8 lg:first:border-l-0 lg:first:pl-0">
        <dt class="mt-3 max-w-[22ch] text-sm leading-snug text-white/70">{{ label }}</dt>
        <dd class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.6rem,5.4vw,4.4rem)] font-extrabold leading-none tracking-[-0.01em] text-[#ffc93c]">{{ value }}</dd>
      </div>
      {{/ each }}
    </dl>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-10">
    <div class="lg:col-span-4">
      <div class="lg:sticky lg:top-28">
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="4.25" cy="12.27" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">07:00</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>What we fit</span></p>
        <h2 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.servicesTitle }}</h2>
        <p class="mt-6 max-w-md text-[1.05rem] leading-relaxed text-[#4d5a53]">{{ data.copy.servicesText }}</p>
        <a href="/services.html" class="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-[#0f1d17] underline decoration-[#ffc93c] decoration-[3px] underline-offset-[7px] transition-colors hover:decoration-brand">Every service in detail <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <ol class="border-t-2 border-[#0f1d17] lg:col-span-8">
      {{# each data.services.items }}
      <li {{# if sample }}data-sample{{/ if }} class="border-b border-[#0f1d17]/12">
        <a href="/services.html#{{ anchor }}" class="group grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-start gap-x-3 rounded-[0.7rem] py-6 text-[#0f1d17] no-underline transition-colors hover:bg-[#fff6da] sm:-mx-4 sm:grid-cols-[3.25rem_minmax(0,1fr)_auto] sm:gap-x-5 sm:px-4 sm:py-7">
          <span class="pt-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium text-[#4d5a53]">{{ @padded }}</span>
          <span>
            <span class="block [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[clamp(1.55rem,2.8vw,2.3rem)] font-bold leading-[1.04] tracking-[-0.01em]">{{ name }}</span>
            <span class="mt-2 block max-w-xl text-[0.98rem] leading-relaxed text-[#4d5a53]">{{ summary }}</span>
          </span>
          <span class="flex flex-col items-end gap-3 pt-1">
            <span class="hidden whitespace-nowrap rounded-[0.4rem] bg-[#f3f1ea] px-2.5 py-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium text-[#0f1d17] sm:inline-block">{{ size }}</span>
            <span aria-hidden="true" class="grid size-10 place-items-center rounded-full border border-[#0f1d17]/20 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">→</span>
          </span>
        </a>
      </li>
      {{/ each }}
    </ol>
  </div>
</section>

<section class="bg-[#fff6da] text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="7.77" cy="6.68" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">10:00</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>A solar day at home</span></p>
        <h2 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.dayTitle }}</h2>
      </div>
      <p class="text-[1.05rem] leading-relaxed text-[#4d5a53] lg:col-span-4 lg:col-start-9">{{ data.copy.dayText }}</p>
    </div>

    <svg viewBox="0 -32 1200 372" aria-hidden="true" class="mt-10 h-auto w-full sm:mt-12" fill="none">
      <g stroke="#0f1d17" stroke-opacity=".14" stroke-width="1.5">
        <path d="M600 300L73.6 242.2M600 300L113.5 187.2M600 300L177.8 137.9M600 300L263.3 96.7M600 300L365.7 65.7M600 300L479.8 46.5M600 300L600 40M600 300L720.2 46.5M600 300L834.3 65.7M600 300L936.7 96.7M600 300L1022.2 137.9M600 300L1086.5 187.2M600 300L1126.4 242.2"/>
      </g>
      <path d="M60 300A540 260 0 0 1 1140 300" stroke="#0f1d17" stroke-opacity=".45" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/>
      <path d="M0 300H1200" stroke="#0f1d17" stroke-width="2"/>
      <path d="M582 300h36l-18-30z" fill="#0f1d17"/>
      <g class="max-sm:hidden" fill="#0f1d17" fill-opacity=".55" font-family="Geist Mono, ui-monospace, monospace" font-size="17" text-anchor="middle" dominant-baseline="middle">
        <text x="60" y="324">06</text><text x="31.5" y="237.6">07</text><text x="144" y="124.9">09</text><text x="236.4" y="80.4">10</text><text x="347" y="47">11</text><text x="470.2" y="26.2">12</text><text x="729.8" y="26.2">14</text><text x="853" y="47">15</text><text x="963.6" y="80.4">16</text><text x="1056" y="124.9">17</text><text x="1125.4" y="178.2">18</text><text x="1140" y="324">20</text>
      </g>
      <circle cx="113.5" cy="187.2" r="34" fill="#ffc93c" fill-opacity=".3"/>
      <circle cx="113.5" cy="187.2" r="21" fill="#ffc93c" stroke="#0f1d17" stroke-width="2.5"/>
      <circle cx="600" cy="40" r="62" fill="#ffc93c" fill-opacity=".25"/>
      <circle cx="600" cy="40" r="48" fill="#ffc93c" fill-opacity=".45"/>
      <circle cx="600" cy="40" r="34" fill="#ffc93c" stroke="#0f1d17" stroke-width="2.5"/>
      <circle cx="1126.4" cy="242.2" r="34" fill="#ffc93c" fill-opacity=".3"/>
      <circle cx="1126.4" cy="242.2" r="21" fill="#ffc93c" stroke="#0f1d17" stroke-width="2.5"/>
    </svg>

    <ol class="mt-10 grid gap-10 md:grid-cols-3 md:gap-0">
      <li class="border-t-2 border-[#0f1d17] pt-6 md:border-t-0 md:pr-10 md:pt-0">
        <p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.75rem] font-medium text-[#0f1d17]">08:00</p>
        <h3 class="mt-3 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.75rem] font-bold leading-tight">{{ data.copy.morningTitle }}</h3>
        <p class="mt-3 leading-relaxed text-[#4d5a53]">{{ data.copy.morningText }}</p>
      </li>
      <li class="border-t-2 border-[#0f1d17] pt-6 md:border-l md:border-t-0 md:border-l-[#0f1d17]/15 md:px-10 md:pt-0">
        <p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.75rem] font-medium text-[#0f1d17]">13:00</p>
        <h3 class="mt-3 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.75rem] font-bold leading-tight">{{ data.copy.noonTitle }}</h3>
        <p class="mt-3 leading-relaxed text-[#4d5a53]">{{ data.copy.noonText }}</p>
      </li>
      <li class="border-t-2 border-[#0f1d17] pt-6 md:border-l md:border-t-0 md:border-l-[#0f1d17]/15 md:pl-10 md:pt-0">
        <p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.75rem] font-medium text-[#0f1d17]">19:00</p>
        <h3 class="mt-3 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.75rem] font-bold leading-tight">{{ data.copy.eveningTitle }}</h3>
        <p class="mt-3 leading-relaxed text-[#4d5a53]">{{ data.copy.eveningText }}</p>
      </li>
    </ol>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div class="max-w-3xl">
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="14" cy="4.5" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">13:00</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>Recent roofs</span></p>
        <h2 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.projectsTitle }}</h2>
      </div>
      <a href="/projects.html" class="inline-flex min-h-11 items-center gap-2 font-semibold text-[#0f1d17] underline decoration-[#ffc93c] decoration-[3px] underline-offset-[7px] transition-colors hover:decoration-brand">All projects <span aria-hidden="true">→</span></a>
    </div>
    <ul class="mt-12 grid gap-x-8 gap-y-14 lg:mt-16 lg:grid-cols-12">
      {{# each data.projects.items }}
      {{# if @first }}
      <li {{# if sample }}data-sample{{/ if }} class="grid gap-8 lg:col-span-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <figure class="relative lg:col-span-8">
          <div class="aspect-[16/11] overflow-hidden rounded-[1.25rem] bg-[#e7e4da]">
            <img src="{{ image }}" alt="{{ imageAlt }}" width="1600" height="1200" loading="lazy" class="h-full w-full object-cover">
          </div>
          <figcaption class="absolute left-4 top-4 rounded-[0.45rem] bg-white/95 px-3 py-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[#0f1d17]">{{ kind }} · {{ year }}</figcaption>
        </figure>
        <div class="lg:col-span-4">
          <p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]">Case {{ @padded }}</p>
          <h3 class="mt-3 [font-family:Archivo,Geist,sans-serif] [font-stretch:75%] text-[clamp(2rem,3.4vw,2.9rem)] font-extrabold leading-[0.98] tracking-[-0.01em]">{{ title }}</h3>
          <p class="mt-4 leading-relaxed text-[#4d5a53]">{{ summary }}</p>
          <dl class="mt-7 grid grid-cols-[auto_1fr] border-t-2 border-[#0f1d17] text-sm">
            <dt class="border-b border-[#0f1d17]/12 py-3 pr-6 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] uppercase tracking-[0.12em] text-[#4d5a53]">System</dt><dd class="border-b border-[#0f1d17]/12 py-3 text-right font-semibold">{{ system }}</dd>
            <dt class="border-b border-[#0f1d17]/12 py-3 pr-6 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] uppercase tracking-[0.12em] text-[#4d5a53]">Panels</dt><dd class="border-b border-[#0f1d17]/12 py-3 text-right font-semibold">{{ panels }}</dd>
            <dt class="border-b border-[#0f1d17]/12 py-3 pr-6 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] uppercase tracking-[0.12em] text-[#4d5a53]">Battery</dt><dd class="border-b border-[#0f1d17]/12 py-3 text-right font-semibold">{{ battery }}</dd>
            <dt class="border-b border-[#0f1d17]/12 py-3 pr-6 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] uppercase tracking-[0.12em] text-[#4d5a53]">Where</dt><dd class="border-b border-[#0f1d17]/12 py-3 text-right font-semibold">{{ place }}</dd>
          </dl>
        </div>
      </li>
      {{ else }}
      <li {{# if sample }}data-sample{{/ if }} class="nth-[n+4]:hidden lg:col-span-6 lg:nth-2:col-span-7 lg:nth-3:col-span-5 lg:nth-3:mt-24">
        <a href="/projects.html" class="group block text-[#0f1d17] no-underline">
          <div class="aspect-[3/2] overflow-hidden rounded-[1.25rem] bg-[#e7e4da]">
            <img src="{{ image }}" alt="{{ imageAlt }}" width="1600" height="1067" loading="lazy" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]">
          </div>
          <div class="mt-5 flex items-start justify-between gap-6">
            <div>
              <p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[#4d5a53]">Case {{ @padded }} · {{ kind }}</p>
              <h3 class="mt-2 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.75rem] font-bold leading-tight underline decoration-transparent decoration-[3px] underline-offset-[6px] transition-colors group-hover:decoration-[#ffc93c]">{{ title }}</h3>
            </div>
            <p class="shrink-0 rounded-[0.4rem] bg-[#f3f1ea] px-2.5 py-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] font-medium">{{ system }}</p>
          </div>
        </a>
      </li>
      {{/ if }}
      {{/ each }}
    </ul>
  </div>
</section>

<section class="bg-[#f3f1ea] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-10">
    <div class="lg:col-span-4">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="18.34" cy="5.49" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">15:00</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>How it works</span></p>
      <h2 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.processTitle }}</h2>
      <p class="mt-6 max-w-md text-[1.05rem] leading-relaxed text-[#4d5a53]">{{ data.copy.processText }}</p>
      <a href="/how-it-works.html" class="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-[#0f1d17] underline decoration-[#ffc93c] decoration-[3px] underline-offset-[7px] transition-colors hover:decoration-brand">Every step, in detail <span aria-hidden="true">→</span></a>
    </div>
    <div class="lg:col-span-8 lg:pt-2">
      <div aria-hidden="true" class="grid grid-cols-6 gap-px [font-family:Geist_Mono,ui-monospace,monospace] text-[0.64rem] uppercase tracking-[0.1em] text-[#4d5a53] sm:ml-[12.5rem]">
        <span>Wk 1</span><span>Wk 2</span><span>Wk 3</span><span>Wk 4</span><span>Wk 5</span><span>Wk 6</span>
      </div>
      <ol class="mt-3 border-t-2 border-[#0f1d17]">
        {{# each data.steps.items }}
        <li {{# if sample }}data-sample{{/ if }} class="grid gap-x-6 gap-y-3 border-b border-[#0f1d17]/15 py-5 sm:grid-cols-[11.5rem_minmax(0,1fr)] sm:items-center">
          <div class="flex items-baseline justify-between gap-4 sm:block">
            <p class="[font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.3rem] font-bold leading-tight">{{ name }}</p>
            <p class="shrink-0 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.1em] text-[#4d5a53] sm:mt-1">{{ when }}</p>
          </div>
          <div aria-hidden="true" class="grid h-11 grid-cols-6 rounded-[0.45rem] bg-white bg-[linear-gradient(to_right,rgb(15_29_23/0.08)_1px,transparent_1px)] bg-[length:calc(100%/6)_100%] px-px ring-1 ring-inset ring-[#0f1d17]/10">
            <span class="my-2 rounded-[0.3rem] {{# if waiting }}bg-[repeating-linear-gradient(135deg,#0f1d17_0_5px,#55625b_5px_10px)]{{ else }}{{# if @last }}bg-brand{{ else }}bg-[#0f1d17]{{/ if }}{{/ if }}" style="grid-column: {{ start }} / span {{ weeks }}"></span>
          </div>
        </li>
        {{/ each }}
      </ol>
      <p class="mt-5 flex items-center gap-3 text-sm text-[#4d5a53]"><span aria-hidden="true" class="h-3 w-8 shrink-0 rounded-[0.2rem] bg-[repeating-linear-gradient(135deg,#0f1d17_0_5px,#55625b_5px_10px)]"></span>Striped weeks are spent waiting on the grid and planning, not on your roof.</p>
    </div>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="23.01" cy="10.16" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">18:00</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>Reviews</span></p>
    <h2 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.reviewsTitle }}</h2>
    <ul class="mt-12 grid gap-x-12 gap-y-12 lg:grid-cols-12">
      {{# each data.reviews.items }}
      {{# if @first }}
      <li {{# if sample }}data-sample{{/ if }} class="border-t-2 border-[#0f1d17] pt-10 lg:col-span-12">
        <figure class="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div class="lg:col-span-9">
            <p class="flex gap-1.5"><span class="sr-only">Rated 5 out of 5</span><span aria-hidden="true" class="size-3.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span><span aria-hidden="true" class="size-3.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span><span aria-hidden="true" class="size-3.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span><span aria-hidden="true" class="size-3.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span><span aria-hidden="true" class="size-3.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span></p>
            <blockquote class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:75%] text-[clamp(2rem,4.4vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.01em]">“{{ quote }}”</blockquote>
          </div>
          <figcaption class="lg:col-span-3 lg:self-end lg:text-right">
            <p class="font-semibold">{{ name }}</p>
            <p class="mt-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] uppercase tracking-[0.1em] text-[#4d5a53]">{{ place }}</p>
          </figcaption>
        </figure>
      </li>
      {{ else }}
      <li {{# if sample }}data-sample{{/ if }} class="border-t border-[#0f1d17]/15 pt-8 lg:col-span-6">
        <figure>
          <p class="flex gap-1"><span class="sr-only">Rated 5 out of 5</span><span aria-hidden="true" class="size-2.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span><span aria-hidden="true" class="size-2.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span><span aria-hidden="true" class="size-2.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span><span aria-hidden="true" class="size-2.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span><span aria-hidden="true" class="size-2.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/50"></span></p>
          <blockquote class="mt-5 text-[1.35rem] font-medium leading-snug tracking-[-0.01em]">“{{ quote }}”</blockquote>
          <figcaption class="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1"><span class="font-semibold">{{ name }}</span><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] uppercase tracking-[0.1em] text-[#4d5a53]">{{ place }}</span></figcaption>
        </figure>
      </li>
      {{/ if }}
      {{/ each }}
    </ul>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-[#0f1d17] text-white">
  <div aria-hidden="true" class="absolute bottom-0 right-[6%] -z-10 aspect-square w-[min(34rem,92vw)] translate-y-1/2 rounded-full bg-[#ffc93c] shadow-[0_0_0_2.5rem_rgb(255_201_60/0.12),0_0_0_5rem_rgb(255_201_60/0.06)]"></div>
  <div class="mx-auto max-w-7xl px-5 pb-56 pt-20 sm:px-8 sm:pb-64 sm:pt-28 lg:pb-32">
    <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-white/65"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-white" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".45"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="1.5 2.2"/><circle cx="24" cy="14.5" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-white">20:00</span><span aria-hidden="true" class="h-px w-6 bg-white/40"></span><span>Last light</span></p>
    <h2 class="mt-6 max-w-[14ch] text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.8rem,7vw,6.2rem)] font-extrabold leading-[0.9] tracking-[-0.015em]">{{ data.copy.closingTitle }}</h2>
    <p class="mt-7 max-w-xl text-lg leading-relaxed text-white/75">{{ data.copy.closingText }}</p>
    <div class="mt-10 flex flex-wrap items-center gap-3">
      <a href="/contact.html" class="group/b inline-flex min-h-13 items-center gap-3 rounded-[0.6rem] bg-brand px-6 text-base font-semibold text-white no-underline shadow-[0_14px_28px_-16px_rgb(0_0_0/0.9)] transition hover:brightness-110 focus-visible:outline-white"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)] transition-shadow group-hover/b:shadow-[0_0_0_5px_rgb(255_201_60/0.4)]"></span>Get a free quote</a>
      {{# if site.contact.phone }}<a href="tel:{{ site.contact.phone }}" class="inline-flex min-h-13 items-center gap-2 rounded-[0.6rem] border border-white/30 px-6 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.9rem] font-medium text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-[#0f1d17] focus-visible:outline-white">{{ site.contact.phone }}</a>{{/ if }}
    </div>
    <ul class="mt-10 flex flex-wrap gap-x-6 gap-y-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] uppercase tracking-[0.12em] text-white/60">
      <li class="flex items-center gap-2"><span aria-hidden="true" class="size-1.5 rounded-full bg-[#ffc93c]"></span>Free survey</li>
      <li class="flex items-center gap-2"><span aria-hidden="true" class="size-1.5 rounded-full bg-[#ffc93c]"></span>Fixed, itemised price</li>
      <li class="flex items-center gap-2"><span aria-hidden="true" class="size-1.5 rounded-full bg-[#ffc93c]"></span>No pressure, ever</li>
    </ul>
  </div>
</section>
