---
title: Services
description: Solar panels, home batteries, EV chargers, business roofs, repairs and community energy projects, designed and fitted by our own team.
menuOrder: 1
url: /services.html
fonts: ["https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Geist+Mono:wght@400..600&display=swap"]
---
<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10">
    <div class="lg:col-span-8">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="7.77" cy="6.68" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">Services</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>What we fit</span></p>
      <h1 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(3rem,7.6vw,6.6rem)] font-extrabold leading-[0.88] tracking-[-0.02em]">{{ data.copy.servicesHeadline }}</h1>
      <p class="mt-7 max-w-2xl text-lg leading-relaxed text-[#4d5a53] sm:text-xl">{{ data.copy.servicesIntro }}</p>
    </div>
    <nav aria-label="Services on this page" class="lg:col-span-4">
      <p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]">Jump to</p>
      <ol class="mt-3 border-t-2 border-[#0f1d17]">
        {{# each data.services.items }}
        <li class="border-b border-[#0f1d17]/12"><a href="#{{ anchor }}" class="group flex min-h-12 items-center gap-4 py-2 text-[#0f1d17] no-underline"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] text-[#4d5a53]">{{ @padded }}</span><span class="font-semibold underline decoration-transparent decoration-2 underline-offset-[5px] transition-colors group-hover:decoration-[#ffc93c]">{{ name }}</span><span aria-hidden="true" class="ml-auto text-[#0f1d17]/40 transition-transform group-hover:translate-y-0.5 group-hover:text-[#0f1d17]">↓</span></a></li>
        {{/ each }}
      </ol>
    </nav>
  </div>
</section>

{{# each data.services.items }}
<section id="{{ anchor }}" class="scroll-mt-20 {{# if @odd }}bg-white{{ else }}bg-[#f3f1ea]{{/ if }} text-[#0f1d17]">
  <div {{# if sample }}data-sample{{/ if }} class="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-14">
    <figure class="relative lg:col-span-6 {{# if @odd }}lg:order-2{{/ if }}">
      <div class="aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[#e4e1d6]">
        <img src="{{ image }}" alt="{{ imageAlt }}" width="1600" height="1200" loading="lazy" class="h-full w-full object-cover">
      </div>
      <figcaption class="absolute bottom-4 left-4 flex items-center gap-2 rounded-[0.45rem] bg-white/95 px-3 py-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[#0f1d17]"><span aria-hidden="true" class="size-1.5 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/40"></span>{{ @padded }} / {{ name }}</figcaption>
    </figure>
    <div class="lg:col-span-6">
      <p aria-hidden="true" class="[font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[4.5rem] font-extrabold leading-none text-[#ffc93c] [-webkit-text-stroke:1.5px_#0f1d17] sm:text-[5.5rem]">{{ @padded }}</p>
      <h2 class="mt-3 [font-family:Archivo,Geist,sans-serif] [font-stretch:75%] text-[clamp(2.2rem,4.2vw,3.5rem)] font-extrabold leading-[0.96] tracking-[-0.01em]">{{ name }}</h2>
      <p class="mt-5 text-[1.15rem] font-medium leading-relaxed text-[#0f1d17]">{{ summary }}</p>
      <p class="mt-4 leading-relaxed text-[#4d5a53]">{{ detail }}</p>
      <ul class="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {{# each includes }}
        <li class="flex gap-3 text-[0.95rem] leading-snug"><svg viewBox="0 0 16 16" aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3L13 4.5"/></svg>{{ this }}</li>
        {{/ each }}
      </ul>
      <dl class="mt-8 grid grid-cols-3 border-y-2 border-[#0f1d17]">
        <div class="py-4 pr-3"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.62rem] uppercase tracking-[0.12em] text-[#4d5a53]">Typical size</dt><dd class="mt-1.5 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.15rem] font-bold leading-tight sm:text-xl">{{ size }}</dd></div>
        <div class="border-l border-[#0f1d17]/15 px-3 py-4"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.62rem] uppercase tracking-[0.12em] text-[#4d5a53]">On site</dt><dd class="mt-1.5 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.15rem] font-bold leading-tight sm:text-xl">{{ time }}</dd></div>
        <div class="border-l border-[#0f1d17]/15 py-4 pl-3"><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.62rem] uppercase tracking-[0.12em] text-[#4d5a53]">Cover</dt><dd class="mt-1.5 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.15rem] font-bold leading-tight sm:text-xl">{{ cover }}</dd></div>
      </dl>
      <a href="/contact.html" class="group/b mt-8 inline-flex min-h-12 items-center gap-3 rounded-[0.6rem] bg-brand px-5 font-semibold text-white no-underline transition hover:brightness-110"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)]"></span>Get a quote for this</a>
    </div>
  </div>
</section>
{{/ each }}

<section class="bg-[#ffc93c] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-12">
    <div class="lg:col-span-4">
      <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,4.6vw,3.9rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.helperTitle }}</h2>
      <p class="mt-5 max-w-sm leading-relaxed text-[#0f1d17]/80">{{ data.copy.helperText }}</p>
    </div>
    <ul class="border-t-2 border-[#0f1d17] lg:col-span-8">
      <li class="grid gap-2 border-b border-[#0f1d17]/20 py-5 sm:grid-cols-[minmax(0,1fr)_2rem_minmax(0,0.8fr)] sm:items-center sm:gap-6">
        <p class="text-lg leading-snug">Someone's home in the day, and that's when you use most power</p>
        <span aria-hidden="true" class="hidden text-xl sm:block">→</span>
        <p class="flex items-center gap-3 font-semibold"><span aria-hidden="true" class="rounded-[0.35rem] bg-[#0f1d17] px-2 py-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.62rem] uppercase tracking-[0.1em] text-[#ffc93c]">Start</span>Solar panels on their own</p>
      </li>
      <li class="grid gap-2 border-b border-[#0f1d17]/20 py-5 sm:grid-cols-[minmax(0,1fr)_2rem_minmax(0,0.8fr)] sm:items-center sm:gap-6">
        <p class="text-lg leading-snug">Your evenings cost you the most</p>
        <span aria-hidden="true" class="hidden text-xl sm:block">→</span>
        <p class="flex items-center gap-3 font-semibold"><span aria-hidden="true" class="rounded-[0.35rem] bg-[#0f1d17] px-2 py-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.62rem] uppercase tracking-[0.1em] text-[#ffc93c]">Start</span>Panels with a battery</p>
      </li>
      <li class="grid gap-2 border-b border-[#0f1d17]/20 py-5 sm:grid-cols-[minmax(0,1fr)_2rem_minmax(0,0.8fr)] sm:items-center sm:gap-6">
        <p class="text-lg leading-snug">You drive electric, or will soon</p>
        <span aria-hidden="true" class="hidden text-xl sm:block">→</span>
        <p class="flex items-center gap-3 font-semibold"><span aria-hidden="true" class="rounded-[0.35rem] bg-[#0f1d17] px-2 py-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.62rem] uppercase tracking-[0.1em] text-[#ffc93c]">Add</span>A smart EV charger</p>
      </li>
      <li class="grid gap-2 border-b border-[#0f1d17]/20 py-5 sm:grid-cols-[minmax(0,1fr)_2rem_minmax(0,0.8fr)] sm:items-center sm:gap-6">
        <p class="text-lg leading-snug">You run a business, a farm or a community building</p>
        <span aria-hidden="true" class="hidden text-xl sm:block">→</span>
        <p class="flex items-center gap-3 font-semibold"><span aria-hidden="true" class="rounded-[0.35rem] bg-[#0f1d17] px-2 py-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.62rem] uppercase tracking-[0.1em] text-[#ffc93c]">Start</span>A commercial survey</p>
      </li>
    </ul>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-[#0f1d17] text-white">
  <div aria-hidden="true" class="absolute bottom-0 right-[6%] -z-10 aspect-square w-[min(26rem,80vw)] translate-y-1/2 rounded-full bg-[#ffc93c] shadow-[0_0_0_2rem_rgb(255_201_60/0.12),0_0_0_4rem_rgb(255_201_60/0.06)]"></div>
  <div class="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 pb-44 pt-16 sm:px-8 sm:pb-48 sm:pt-20 lg:pb-24">
    <div>
      <h2 class="max-w-[16ch] text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.92] tracking-[-0.01em]">{{ data.copy.closingTitle }}</h2>
      <p class="mt-5 max-w-lg leading-relaxed text-white/75">{{ data.copy.closingText }}</p>
    </div>
    <a href="/contact.html" class="group/b inline-flex min-h-13 w-fit shrink-0 items-center gap-3 rounded-[0.6rem] bg-brand px-6 text-base font-semibold text-white no-underline transition hover:brightness-110 focus-visible:outline-white"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)]"></span>Get a free quote</a>
  </div>
</section>
