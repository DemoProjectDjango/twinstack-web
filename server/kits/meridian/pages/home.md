---
title: Home
url: /
fonts: ["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&display=swap"]
---
<section class="relative isolate overflow-hidden bg-white text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="pb-16 pl-6 pt-14 sm:pl-12 sm:pt-20 lg:pb-16 lg:pt-20">
      <p class="relative flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]">
        <span aria-hidden="true" class="absolute -left-6 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-white sm:-left-12"></span>
        <span class="text-[#0b1a24]">{{ site.name }}</span><span aria-hidden="true" class="h-px w-8 bg-[#0b1a24]/25"></span><span>{{ data.copy.kicker }}</span>
      </p>
      <div class="mt-8 grid items-center gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <h1 class="max-w-[14ch] [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.9rem,6.6vw,6.6rem)] font-bold leading-[0.92] tracking-[-0.045em] [font-variation-settings:'opsz'_96]">{{ data.copy.heroLine }}</h1>
          {{# if site.description }}<p class="mt-8 max-w-xl text-lg leading-relaxed text-[#33444f] sm:text-xl">{{ site.description }}</p>{{/ if }}
          <div class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="group inline-flex min-h-14 items-center gap-6 bg-brand pl-6 pr-3 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white no-underline transition hover:brightness-110">{{ data.donate.label }}<span aria-hidden="true" class="grid size-9 place-items-center bg-white/15 transition-transform group-hover:translate-x-1">→</span></a>
            <a href="/programmes.html" class="inline-flex min-h-14 items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#0b1a24] no-underline underline-offset-8 hover:underline hover:decoration-brand hover:decoration-2">Our programmes <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div class="lg:col-span-5">
          <svg viewBox="0 0 1000 1000" aria-hidden="true" class="pointer-events-none absolute -right-32 -top-16 -z-10 size-[24rem] text-[#0b1a24] opacity-50 sm:-right-24 sm:size-[30rem] lg:static lg:z-auto lg:-mr-24 lg:size-auto lg:w-[calc(100%+6rem)] lg:max-w-none lg:opacity-100" fill="none">
            <g stroke="currentColor" stroke-opacity="0.2" stroke-width="1.2">
              <circle cx="500" cy="500" r="460"/>
              <ellipse cx="500" cy="500" rx="119" ry="460"/><ellipse cx="500" cy="500" rx="325" ry="460"/><ellipse cx="500" cy="500" rx="398" ry="460"/><ellipse cx="500" cy="500" rx="444" ry="460"/>
              <path d="M500 40v920M56 381h888M56 619h888M102 270h796M102 730h796M175 175h650M175 825h650M270 102h460M270 898h460"/>
            </g>
            <path d="M40 500h920" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="2 6"/>
            <path d="M500 40A230 460 0 0 1 500 960A230 460 0 0 1 500 40" class="text-brand" stroke="currentColor" stroke-width="2.4"/>
            <g class="text-brand" fill="currentColor">
              <circle cx="722" cy="380" r="7"/>
              <circle cx="722" cy="380" r="7" class="origin-center animate-ping [transform-box:fill-box]" fill-opacity="0.5"/>
              <circle cx="652" cy="655" r="5"/>
              <circle cx="606" cy="232" r="5"/>
            </g>
            <g fill="currentColor" fill-opacity="0.45" font-size="15" font-family="Geist, sans-serif" letter-spacing="1">
              <text x="508" y="490">0°</text><text x="737" y="490">30°</text><text x="833" y="490">60°</text><text x="944" y="490">90°</text>
            </g>
          </svg>
        </div>
      </div>
    </div>
    <div class="relative border-t border-[#0b1a24]/15 pl-6 sm:pl-12">
      <div class="flex flex-wrap items-center justify-between gap-2 py-4 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><p>At a glance</p><p>Annual review {{ data.figures.year }}</p></div>
      <dl class="grid grid-cols-2 border-t border-[#0b1a24]/15 lg:grid-cols-4">
        {{# each data.figures.items }}
        <div {{# if sample }}data-sample{{/ if }} class="flex flex-col-reverse border-[#0b1a24]/15 py-8 pr-4 max-lg:nth-[n+3]:border-t even:border-l even:pl-5 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
          <dt class="mt-3 max-w-[16ch] text-sm leading-snug text-[#4b5b66]">{{ label }}</dt>
          <dd class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(3rem,6.4vw,5.6rem)] font-bold leading-[0.85] tracking-[-0.04em] [font-stretch:75%]">{{ value }}</dd>
        </div>
        {{/ each }}
      </dl>
    </div>
  </div>
</section>

<section class="relative bg-brand">
  <figure class="relative">
    <div class="relative h-[20rem] overflow-hidden sm:h-[28rem] lg:h-[34rem]">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.16)_1px,transparent_1px)] bg-[size:calc(100%/12)_25%]"></div>
      <img data-photo="hero" src="/assets/img/kit/meridian/hero.webp" alt="Members of a partner organisation meeting with their community" width="1600" height="1067" loading="lazy" class="h-full w-full object-cover opacity-90 mix-blend-multiply grayscale contrast-125">
    </div>
    <figcaption class="absolute bottom-0 left-0 flex max-w-full items-center gap-4 bg-white px-5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#0b1a24] sm:left-8 sm:px-6">
      <span class="text-brand">Fig. 01</span><span aria-hidden="true" class="h-px w-6 bg-[#0b1a24]/30"></span><span>With our partners in the field</span>
    </figcaption>
  </figure>
</section>

<section class="relative bg-white text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="py-24 pl-6 sm:py-32 sm:pl-12">
      <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white sm:-left-12"></span><span class="text-brand">01</span><span aria-hidden="true" class="h-px w-8 bg-[#0b1a24]/25"></span>Our approach</p>
      <div class="mt-10 grid gap-10 lg:grid-cols-12">
        <h2 class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em] lg:col-span-7">{{ data.copy.missionTitle }}</h2>
        <p class="text-lg leading-relaxed text-[#33444f] lg:col-span-4 lg:col-start-9 lg:pt-3">{{ data.copy.missionText }}</p>
      </div>
      <ol class="mt-16 grid border-t-2 border-[#0b1a24] md:grid-cols-3">
        <li class="border-b border-[#0b1a24]/15 py-8 md:border-b-0 md:pr-8"><p aria-hidden="true" class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-7xl font-bold leading-none tracking-[-0.04em] text-brand [font-stretch:75%]">01</p><p class="mt-6 text-lg leading-snug">{{ data.copy.approach1 }}</p></li>
        <li class="border-b border-[#0b1a24]/15 py-8 md:border-b-0 md:border-l md:px-8"><p aria-hidden="true" class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-7xl font-bold leading-none tracking-[-0.04em] text-brand [font-stretch:75%]">02</p><p class="mt-6 text-lg leading-snug">{{ data.copy.approach2 }}</p></li>
        <li class="py-8 md:border-l md:border-[#0b1a24]/15 md:pl-8"><p aria-hidden="true" class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-7xl font-bold leading-none tracking-[-0.04em] text-brand [font-stretch:75%]">03</p><p class="mt-6 text-lg leading-snug">{{ data.copy.approach3 }}</p></li>
      </ol>
      <a href="/about.html" class="mt-8 inline-flex min-h-11 items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#0b1a24] underline decoration-brand decoration-2 underline-offset-8 hover:text-brand">About the foundation <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

<section class="relative bg-[#eaf0ee] text-[#0b1a24]">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="py-24 pl-6 sm:py-32 sm:pl-12">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-[#eaf0ee] sm:-left-12"></span><span class="text-brand">02</span><span aria-hidden="true" class="h-px w-8 bg-[#0b1a24]/25"></span>Programmes</p>
          <h2 class="mt-6 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-none tracking-[-0.035em]">Where the funding goes</h2>
        </div>
        <a href="/programmes.html" class="inline-flex min-h-11 items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#0b1a24] no-underline hover:text-brand">All programmes <span aria-hidden="true">→</span></a>
      </div>
      <ul class="mt-14 grid gap-6 lg:grid-cols-3">
        {{# each data.programmes.items }}
        <li {{# if sample }}data-sample{{/ if }} class="group relative flex flex-col bg-white">
          <div class="relative aspect-[4/3] overflow-hidden bg-brand after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(to_right,rgb(255_255_255/0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.14)_1px,transparent_1px)] after:bg-[size:3rem_3rem]">
            <img src="{{ image }}" alt="{{ imageAlt }}" width="1200" height="900" loading="lazy" class="h-full w-full object-cover mix-blend-multiply grayscale contrast-125 transition duration-500 group-hover:scale-[1.04]">
            <span class="absolute left-0 top-0 bg-white px-3 py-2 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-2xl font-bold leading-none tracking-[-0.03em] [font-stretch:75%]">{{ code }}</span>
          </div>
          <div class="flex flex-1 flex-col p-6 sm:p-8">
            <p class="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66]">{{ region }} · Since {{ since }}</p>
            <h3 class="mt-3 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-3xl font-bold tracking-[-0.03em]"><a href="/programmes.html" class="text-[#0b1a24] no-underline after:absolute after:inset-0 group-hover:text-brand">{{ title }}</a></h3>
            <p class="mt-3 text-[#33444f]">{{ summary }}</p>
            <p class="mt-auto flex items-center gap-3 border-t border-[#0b1a24]/15 pt-5 text-sm font-semibold text-[#0b1a24]"><span aria-hidden="true" class="size-2 rounded-full bg-brand"></span>{{ reach }}</p>
          </div>
        </li>
        {{/ each }}
      </ul>
    </div>
  </div>
</section>

<section class="relative bg-[#0b1a24] text-white">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="grid gap-14 py-24 pl-6 sm:py-32 sm:pl-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/60"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-[#0b1a24] sm:-left-12"></span><span class="text-white">03</span><span aria-hidden="true" class="h-px w-8 bg-white/30"></span>Accounts</p>
        <h2 class="mt-6 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.035em]">Where every gift goes.</h2>
        <p class="mt-6 max-w-md text-lg leading-relaxed text-white/70">{{ data.copy.approach3 }}</p>
        <a href="/impact.html" class="mt-8 inline-flex min-h-11 items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white underline decoration-brand decoration-2 underline-offset-8 hover:decoration-white">Read our impact report <span aria-hidden="true">→</span></a>
      </div>
      <div class="lg:col-span-7 lg:pt-4">
        <div class="flex h-20 w-full overflow-hidden sm:h-28" aria-hidden="true">
          {{# each data.spending.items }}<div class="h-full border-r-4 border-[#0b1a24] bg-brand last:border-r-0 even:bg-white/85 [&:nth-child(3)]:bg-brand/55" style="width: {{ percent }}%"></div>{{/ each }}
        </div>
        <ul class="mt-8 grid gap-x-10 border-t border-white/15 sm:grid-cols-2">
          {{# each data.spending.items }}
          <li {{# if sample }}data-sample{{/ if }} class="flex items-baseline justify-between gap-6 border-b border-white/15 py-5">
            <span class="flex items-center gap-3 text-white/80"><span aria-hidden="true" class="size-2.5 shrink-0 bg-brand in-[li:nth-child(even)]:bg-white/85 in-[li:nth-child(3)]:bg-brand/55"></span>{{ label }}</span>
            <span class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-4xl font-bold tracking-[-0.03em] [font-stretch:75%]">{{ percent }}%</span>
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
    <div class="py-24 pl-6 sm:py-32 sm:pl-12">
      <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white sm:-left-12"></span><span class="text-brand">04</span><span aria-hidden="true" class="h-px w-8 bg-[#0b1a24]/25"></span>Field notes</p>
      <ul class="mt-12 grid gap-x-12 lg:grid-cols-3">
        {{# each data.notes.items }}
        <li {{# if sample }}data-sample{{/ if }} class="border-t-2 border-[#0b1a24] py-8 lg:first:col-span-3 lg:first:grid lg:first:grid-cols-12 lg:first:gap-12 lg:first:pb-16">
          <blockquote class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-2xl font-semibold leading-[1.15] tracking-[-0.02em] in-[li:first-child]:lg:col-span-9 in-[li:first-child]:lg:text-[clamp(2.2rem,4vw,3.6rem)] in-[li:first-child]:lg:leading-[1.04]"><span aria-hidden="true" class="text-brand">“</span>{{ quote }}<span aria-hidden="true" class="text-brand">”</span></blockquote>
          <p class="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66] in-[li:first-child]:lg:col-span-3 in-[li:first-child]:lg:mt-3 in-[li:first-child]:lg:text-right"><span class="block text-[#0b1a24]">{{ name }}</span>{{ place }}</p>
        </li>
        {{/ each }}
      </ul>
    </div>
  </div>
</section>

<section class="relative overflow-hidden bg-brand text-white">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-white/60 sm:left-8"></div>
    <div class="grid gap-14 py-24 pl-6 sm:py-32 sm:pl-12 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <h2 class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(2.6rem,6vw,5.6rem)] font-bold leading-[0.92] tracking-[-0.045em]">{{ data.copy.closingTitle }}</h2>
        <p class="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{{ data.copy.closingText }}</p>
      </div>
      <div class="lg:col-span-5">
        <ul class="border-t border-white/40">
          {{# each data.donate.items }}
          <li {{# if sample }}data-sample{{/ if }} class="grid grid-cols-[6.5rem_1fr] items-center gap-4 border-b border-white/40 py-5">
            <span><span class="block [font-family:Bricolage_Grotesque,Geist,sans-serif] text-5xl font-bold leading-none tracking-[-0.03em] [font-stretch:75%]">{{ amount }}</span><span class="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/75">{{ per }}</span></span>
            <span class="text-white/90">{{ provides }}</span>
          </li>
          {{/ each }}
        </ul>
        <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="group mt-8 flex min-h-16 items-center justify-between bg-white px-6 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#0b1a24] no-underline transition-colors hover:bg-[#0b1a24] hover:text-white">{{ data.donate.label }}<span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
      </div>
    </div>
  </div>
</section>
