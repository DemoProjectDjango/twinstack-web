---
title: Home
url: /
fonts: ["https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..800,0..100;1,9..144,300..800,0..100&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#14100d] text-[#f1e9dc]">
  <div aria-hidden="true" class="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(ellipse_at_50%_100%,rgb(214_110_50/0.16),transparent_65%)]"></div>
  <div class="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:pb-20">
    <p class="text-center text-[0.66rem] font-medium uppercase tracking-[0.34em] text-[#b3a593]">{{ data.copy.eyebrow }}</p>
    <div class="mt-8 grid items-end gap-10 lg:mt-10 lg:grid-cols-[1fr_minmax(0,26rem)_1fr] lg:gap-8 xl:grid-cols-[1fr_minmax(0,33rem)_1fr] xl:gap-12">
      <div class="order-3 lg:order-1 lg:pb-48">
        <p class="max-w-[17ch] [font-family:Fraunces,Georgia,serif] text-[1.7rem] italic leading-[1.15] text-[#e3d8c6] [font-variation-settings:'SOFT'_100] max-lg:mx-auto max-lg:text-center sm:text-3xl">{{ data.copy.heroLine }}</p>
        <div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 max-lg:justify-center">
          <a href="{{# if site.contact.bookingUrl }}{{ site.contact.bookingUrl }}{{ else }}/reservations.html{{/ if }}" class="inline-flex min-h-12 items-center gap-3 whitespace-nowrap bg-brand px-6 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white no-underline shadow-[inset_0_0_0_3px_#14100d,inset_0_0_0_4px_rgb(255_255_255/0.45)] transition hover:brightness-110 focus-visible:outline-[#f1e9dc]">Book a table <span aria-hidden="true">→</span></a>
          <a href="/menu.html" class="inline-flex min-h-12 items-center whitespace-nowrap border-b border-[#f1e9dc]/40 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#f1e9dc] no-underline transition-colors hover:border-[#f1e9dc]">See the menu</a>
        </div>
      </div>
      <div class="relative order-1 mx-auto w-full max-w-[33rem] lg:order-2 lg:max-w-[min(33rem,calc((100svh-15rem)*0.8))]">
        <div aria-hidden="true" class="absolute -inset-3 rounded-t-full border border-[#f1e9dc]/15 sm:-inset-5"></div>
        <div aria-hidden="true" class="absolute -inset-6 hidden rounded-t-full border border-dashed border-[#f1e9dc]/10 sm:-inset-10 sm:block"></div>
        <div class="relative aspect-[4/5] overflow-hidden rounded-t-full bg-[#201a16]">
          <img data-photo="hero" src="/assets/img/kit/ember/hero.webp" alt="A pizza sliding out of the wood-fired oven on a peel" width="1536" height="1024" class="h-full w-full object-cover object-[68%_50%]">
          <div aria-hidden="true" class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#14100d] via-[#14100d]/50 to-transparent"></div>
        </div>
        <a href="{{# if site.contact.bookingUrl }}{{ site.contact.bookingUrl }}{{ else }}/reservations.html{{/ if }}" class="group absolute -right-4 top-[38%] grid size-28 place-items-center text-[#f1e9dc] no-underline sm:-right-12 sm:size-36">
          <span class="sr-only">Book a table</span>
          <svg viewBox="0 0 120 120" aria-hidden="true" class="absolute inset-0 animate-spin [animation-duration:28s] motion-reduce:animate-none">
            <defs><path id="ember-badge-ring" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"/></defs>
            <circle cx="60" cy="60" r="59" fill="#14100d" stroke="currentColor" stroke-opacity="0.2"/>
            <text fill="currentColor" font-size="9.5" font-weight="600" letter-spacing="2.5"><textPath href="#ember-badge-ring" textLength="292" lengthAdjust="spacing">BOOK A TABLE · BY THE FIRE · BOOK A TABLE · BY THE FIRE ·</textPath></text>
          </svg>
          <span aria-hidden="true" class="relative grid size-12 place-items-center rounded-full bg-brand text-lg text-white transition-transform group-hover:rotate-45 sm:size-14">↗</span>
        </a>
      </div>
      <div class="order-4 hidden lg:order-3 lg:block lg:pb-48">
        <dl class="ml-auto max-w-[16rem] space-y-5 text-right text-sm">
          {{# if site.contact.hours }}<div><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#b3a593]">The oven is lit</dt><dd class="mt-1.5 [font-family:Fraunces,Georgia,serif] text-xl italic text-[#f1e9dc]">{{ site.contact.hours }}</dd></div>{{/ if }}
          {{# if site.contact.address }}<div><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#b3a593]">Find us</dt><dd class="mt-1.5 [font-family:Fraunces,Georgia,serif] text-xl italic text-[#f1e9dc]">{{ site.contact.address }}</dd></div>{{/ if }}
        </dl>
      </div>
      <h1 class="relative z-10 mx-auto -mt-20 sm:-mt-24 max-w-6xl text-balance text-center [font-family:Fraunces,Georgia,serif] text-[clamp(3.4rem,12.5vw,12rem)] font-light leading-[0.88] tracking-[-0.035em] text-[#f1e9dc] [font-variation-settings:'SOFT'_100] order-2 lg:order-4 lg:col-span-3 lg:-mt-48">{{ site.name }}</h1>
    </div>
  </div>
</section>

<section class="bg-[#f1e9dc] text-[#2a211b]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div class="flex items-center gap-4 text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#6b5d50]">
      <span>The kitchen</span><span aria-hidden="true" class="h-px w-16 bg-[#2a211b]/25"></span>
    </div>
    <h2 class="mt-8 max-w-6xl [font-family:Fraunces,Georgia,serif] text-[clamp(2.3rem,5.6vw,5.2rem)] font-light leading-[1.02] tracking-[-0.025em] [font-variation-settings:'SOFT'_50]"><img data-photo="bread" src="/assets/img/kit/ember/bread.webp" alt="" width="1024" height="1024" loading="lazy" class="mr-3 inline-block h-[0.78em] w-[1.6em] rounded-full object-cover align-[-0.06em]">{{ data.copy.introTitle }}</h2>
    <div class="mt-14 grid gap-10 border-t border-[#2a211b]/15 pt-10 md:grid-cols-12">
      <p class="text-lg leading-relaxed text-[#4a3d33] md:col-span-6 lg:col-span-5">{{ data.copy.introText }}</p>
      <div class="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
        <p class="[font-family:Fraunces,Georgia,serif] text-lg italic leading-snug text-[#6b5d50]">{{ data.copy.menuIntro }}</p>
        <a href="/story.html" class="mt-6 inline-flex min-h-11 items-center gap-3 border-b border-brand text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#2a211b] no-underline transition-colors hover:text-brand">Read our story <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </div>
</section>

<section class="relative overflow-hidden bg-[#e7dcc9] text-[#2a211b]">
  <div class="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
    <div class="relative mx-auto w-full max-w-[34rem] lg:col-span-6">
      <svg viewBox="0 0 400 400" aria-hidden="true" class="absolute -inset-[7%] h-[114%] w-[114%] text-[#2a211b]">
        <defs><path id="ember-plate-ring" d="M200,200 m-186,0 a186,186 0 1,1 372,0 a186,186 0 1,1 -372,0"/></defs>
        <circle cx="200" cy="200" r="199" fill="none" stroke="currentColor" stroke-opacity="0.18"/>
        <circle cx="200" cy="200" r="172" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="1 5"/>
        <text class="uppercase" fill="currentColor" fill-opacity="0.7" font-size="11" font-weight="600" letter-spacing="3"><textPath href="#ember-plate-ring" textLength="1160" lengthAdjust="spacing">{{ data.copy.signatureRing }}</textPath></text>
      </svg>
      <div class="relative mx-auto aspect-square w-[86%] overflow-hidden rounded-full shadow-[0_40px_70px_-35px_rgb(42_33_27/0.7)]">
        <img data-photo="dish" src="/assets/img/kit/ember/dish.webp" alt="Charred leek on romesco with toasted hazelnuts, on a speckled stoneware plate" width="1024" height="1536" loading="lazy" class="h-full w-full scale-[1.18] object-cover object-[50%_45%]">
      </div>
    </div>
    <div class="lg:col-span-5 lg:col-start-8">
      <p class="flex items-center gap-3 [font-family:Fraunces,Georgia,serif] text-lg italic text-brand"><span aria-hidden="true" class="h-px w-10 bg-brand"></span>Always on the menu</p>
      <h2 class="mt-6 [font-family:Fraunces,Georgia,serif] text-[clamp(2.2rem,4.4vw,3.9rem)] font-light leading-[1.02] tracking-[-0.02em] [font-variation-settings:'SOFT'_100]">{{ data.copy.signatureTitle }}</h2>
      <p class="mt-6 max-w-md text-lg leading-relaxed text-[#4a3d33]">{{ data.copy.signatureText }}</p>
      <a href="/menu.html" class="mt-10 inline-flex min-h-11 items-center gap-3 border-b border-brand text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#2a211b] no-underline transition-colors hover:text-brand">The whole menu <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-[#14100d] px-5 py-24 sm:px-8 sm:py-32">
  <div aria-hidden="true" class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgb(214_110_50/0.12),transparent_55%)]"></div>
  <div class="mx-auto max-w-5xl lg:rotate-[-0.8deg]">
    <div class="bg-[#f1e9dc] p-2 text-[#2a211b] shadow-[0_50px_90px_-40px_rgb(0_0_0/0.95)] sm:p-3">
      <div class="border border-[#2a211b]/35 p-1">
        <div class="border border-[#2a211b]/35 px-5 py-12 sm:px-14 sm:py-16">
          <div class="text-center">
            <p class="text-[0.64rem] font-semibold uppercase tracking-[0.4em] text-[#6b5d50]">From the oven</p>
            <h2 class="mt-4 [font-family:Fraunces,Georgia,serif] text-[clamp(2.4rem,6vw,4.6rem)] italic leading-none tracking-[-0.02em] [font-variation-settings:'SOFT'_100]">Tonight's small plates</h2>
            <p aria-hidden="true" class="mt-6 flex items-center justify-center gap-3 text-brand"><span class="h-px w-12 bg-current"></span>✦<span class="h-px w-12 bg-current"></span></p>
          </div>
          <ul class="mt-10 grid gap-x-14 md:grid-cols-2">
            {{# each data.smallplates.items }}
            <li {{# if sample }}data-sample{{/ if }} class="py-4">
              <div class="flex items-baseline gap-3">
                <p class="[font-family:Fraunces,Georgia,serif] text-xl leading-tight sm:text-[1.4rem]">{{ name }}</p>
                <span aria-hidden="true" class="min-w-6 flex-1 translate-y-[-0.2em] border-b border-dotted border-[#2a211b]/40"></span>
                <p class="[font-family:Fraunces,Georgia,serif] text-xl tabular-nums">{{ price }}</p>
              </div>
              <p class="mt-1 text-sm italic text-[#6b5d50]">{{ detail }}</p>
            </li>
            {{/ each }}
          </ul>
          <div class="mt-12 flex flex-col items-center gap-5 border-t border-[#2a211b]/20 pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <p class="max-w-md text-sm leading-relaxed text-[#6b5d50]">{{ data.copy.menuNote }}</p>
            <a href="/menu.html" class="inline-flex min-h-11 shrink-0 items-center gap-3 bg-[#14100d] px-6 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#f1e9dc] no-underline transition-colors hover:bg-brand">Full menu <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="bg-[#f1e9dc] text-[#2a211b]">
  <div class="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
    <p aria-hidden="true" class="[font-family:Fraunces,Georgia,serif] text-[9rem] leading-[0.5] text-brand sm:text-[12rem]">“</p>
    <div class="mt-2 grid gap-16">
      {{# each data.press.items }}
      <figure {{# if sample }}data-sample{{/ if }} class="max-w-4xl even:ml-auto even:text-right">
        <blockquote class="[font-family:Fraunces,Georgia,serif] text-[clamp(1.8rem,3.8vw,3.3rem)] font-light italic leading-[1.12] tracking-[-0.015em] [font-variation-settings:'SOFT'_100]">{{ quote }}</blockquote>
        <figcaption class="mt-5 text-[0.66rem] font-semibold uppercase tracking-[0.32em] text-[#6b5d50]">— {{ source }}</figcaption>
      </figure>
      {{/ each }}
    </div>
  </div>
</section>

<section class="relative overflow-hidden bg-[#14100d] text-[#f1e9dc]">
  <div class="mx-auto grid max-w-7xl items-end gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
    <div class="relative lg:col-span-7">
      <div class="aspect-[4/5] overflow-hidden rounded-t-full sm:aspect-[6/5]">
        <img data-photo="room" src="/assets/img/kit/ember/room.webp" alt="The dining room by candlelight, a table laid by the brick wall" width="1536" height="1024" loading="lazy" class="h-full w-full object-cover object-[70%_50%]">
      </div>
      <div aria-hidden="true" class="pointer-events-none absolute -inset-3 rounded-t-full border border-[#f1e9dc]/15"></div>
    </div>
    <div class="lg:col-span-5 lg:pb-8">
      <p class="text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#b3a593]">Private dining</p>
      <h2 class="mt-5 [font-family:Fraunces,Georgia,serif] text-[clamp(2.2rem,4.2vw,3.8rem)] font-light leading-[1.02] tracking-[-0.02em] [font-variation-settings:'SOFT'_100]">{{ data.copy.privateTitle }}</h2>
      <p class="mt-6 max-w-md text-lg leading-relaxed text-[#cfc3b1]">{{ data.copy.privateText }}</p>
      <ul class="mt-10 border-t border-[#f1e9dc]/15">
        {{# each data.occasions.items }}
        <li {{# if sample }}data-sample{{/ if }} class="flex items-baseline gap-4 border-b border-[#f1e9dc]/15 py-4">
          <span class="[font-family:Fraunces,Georgia,serif] text-xl italic">{{ title }}</span>
          <span aria-hidden="true" class="flex-1 border-b border-dotted border-[#f1e9dc]/20"></span>
          <span class="text-right text-[0.66rem] uppercase tracking-[0.24em] text-[#b3a593]">{{ guests }}</span>
        </li>
        {{/ each }}
      </ul>
      <a href="/private-dining.html" class="mt-10 inline-flex min-h-11 items-center gap-3 border-b border-brand text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#f1e9dc] no-underline transition-colors hover:text-white">Plan a gathering <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

<section class="bg-[#f1e9dc] text-[#2a211b]">
  <div class="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:items-end">
    <h2 class="[font-family:Fraunces,Georgia,serif] text-[clamp(3rem,8vw,7.5rem)] font-light italic leading-[0.9] tracking-[-0.035em] [font-variation-settings:'SOFT'_100] lg:col-span-7">{{ data.copy.closingTitle }}</h2>
    <div class="lg:col-span-4 lg:col-start-9">
      <dl class="border-t border-[#2a211b]/20">
        {{# if site.contact.hours }}<div class="flex items-baseline gap-4 border-b border-[#2a211b]/20 py-4"><dt class="shrink-0 text-[0.64rem] font-semibold uppercase tracking-[0.3em] text-[#6b5d50]">Hours</dt><dd class="ml-auto text-right [font-family:Fraunces,Georgia,serif] text-lg">{{ site.contact.hours }}</dd></div>{{/ if }}
        {{# if site.contact.address }}<div class="flex items-baseline gap-4 border-b border-[#2a211b]/20 py-4"><dt class="shrink-0 text-[0.64rem] font-semibold uppercase tracking-[0.3em] text-[#6b5d50]">Address</dt><dd class="ml-auto text-right [font-family:Fraunces,Georgia,serif] text-lg">{{ site.contact.address }}</dd></div>{{/ if }}
        {{# if site.contact.phone }}<div class="flex items-baseline gap-4 border-b border-[#2a211b]/20 py-4"><dt class="shrink-0 text-[0.64rem] font-semibold uppercase tracking-[0.3em] text-[#6b5d50]">Call us</dt><dd class="ml-auto"><a href="tel:{{ site.contact.phone }}" class="[font-family:Fraunces,Georgia,serif] text-lg text-[#2a211b] no-underline hover:text-brand">{{ site.contact.phone }}</a></dd></div>{{/ if }}
      </dl>
      <a href="{{# if site.contact.bookingUrl }}{{ site.contact.bookingUrl }}{{ else }}/reservations.html{{/ if }}" class="mt-8 flex min-h-14 w-full items-center justify-between gap-3 bg-[#14100d] px-6 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#f1e9dc] no-underline transition-colors hover:bg-brand">Book a table <span aria-hidden="true" class="text-base">→</span></a>
    </div>
  </div>
</section>
