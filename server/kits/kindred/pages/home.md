---
title: Home
url: /
fonts: ["https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&family=Young+Serif&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl items-center gap-x-10 gap-y-16 px-5 pb-24 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-12 lg:pb-28 lg:pt-16">
    <div class="lg:col-span-6">
      <p class="flex origin-left -rotate-2 items-end gap-2 [font-family:Caveat,cursive] text-[1.8rem] font-semibold leading-none text-brand">
        <span>{{ data.copy.appealKicker }}</span>
        <svg viewBox="0 0 60 40" aria-hidden="true" class="-mb-3 h-8 w-12 shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7c15-1 31 6 38 23"/><path d="M33 25.5l9.2 5 2.8-10.2"/></svg>
      </p>
      <h1 class="mt-6 max-w-[15ch] text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.75rem,6.2vw,5.6rem)] leading-[1.03] tracking-[-0.025em]">{{ data.copy.heroLine }}</h1>
      <svg viewBox="0 0 300 18" aria-hidden="true" preserveAspectRatio="none" class="mt-4 h-3.5 w-52 text-brand sm:w-72" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M3 12c40-8 92-9 142-5s98 4 152-4"/></svg>
      {{# if site.description }}<p class="mt-7 max-w-xl text-lg leading-relaxed text-[#5f4b5e] sm:text-xl">{{ site.description }}</p>{{/ if }}
      <div class="mt-10 flex flex-wrap items-center gap-4">
        <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="group inline-flex min-h-14 items-center gap-3 rounded-full border-2 border-[#2a1630] bg-brand px-7 text-[1.05rem] font-semibold text-white no-underline shadow-[4px_4px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#2a1630]">
          <svg viewBox="0 0 20 20" aria-hidden="true" class="size-4.5 transition-transform group-hover:scale-110" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg>
          Give to the appeal
        </a>
        <a href="{{ data.appeals.items.0.url }}" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] px-7 text-[1.05rem] font-semibold text-[#2a1630] no-underline transition-colors hover:bg-[#2a1630] hover:text-[#fbf5ec]">See how it's going <span aria-hidden="true">→</span></a>
      </div>
    </div>

    <figure class="relative lg:col-span-6">
      <div class="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[30rem] lg:max-w-[33rem]">
        <svg viewBox="0 0 100 100" aria-hidden="true" class="absolute inset-0 size-full -rotate-90">
          <circle cx="50" cy="50" r="48.6" fill="none" stroke="#2a1630" stroke-opacity="0.1" stroke-width="2.6"/>
          <circle cx="50" cy="50" r="48.6" fill="none" stroke="currentColor" class="text-brand" stroke-width="2.6" stroke-linecap="round" pathLength="100" stroke-dasharray="{{ data.appeals.items.0.percent }} 100"/>
          <circle cx="50" cy="50" r="45.2" fill="none" stroke="#2a1630" stroke-opacity="0.35" stroke-width="1.4" pathLength="100" stroke-dasharray="0.25 9.75"/>
        </svg>
        <div class="absolute inset-[7%] overflow-hidden rounded-full bg-[#f3e6d6]">
          <img data-photo="hero" src="/assets/img/kit/kindred/hero.webp" alt="Volunteers and neighbours sharing a hot lunch at long tables in a community hall" width="1400" height="1400" class="size-full object-cover">
        </div>

        <p class="absolute -right-3 top-[4%] rotate-6 rounded-[1.4rem] border-2 border-[#2a1630] bg-[#fbf5ec] px-4 pb-2 pt-2.5 text-center shadow-[3px_3px_0_#2a1630] sm:right-0">
          <span class="block [font-family:Young_Serif,Georgia,serif] text-[1.7rem] leading-none text-brand sm:text-[2.1rem]">{{ data.appeals.items.0.percent }}%</span>
          <span class="block [font-family:Caveat,cursive] text-base font-semibold leading-tight sm:text-lg">of the way there</span>
        </p>

        <div class="absolute -left-4 top-[6%] w-[27%] sm:-left-10">
          <div class="aspect-square overflow-hidden rounded-full border-[5px] border-[#fbf5ec] bg-[#f7dfe0] shadow-[0_10px_30px_-12px_rgb(42_22_48/0.45)]">
            <img data-photo="helper" src="/assets/img/kit/kindred/helper.webp" alt="A volunteer carrying a crate of bread and vegetables" width="800" height="800" class="size-full object-cover">
          </div>
          <p aria-hidden="true" class="absolute left-[78%] top-[88%] hidden w-max -rotate-6 [font-family:Caveat,cursive] text-xl font-semibold leading-none text-[#2a1630] sm:block">{{ data.copy.heroNote2 }}</p>
        </div>

        <div class="absolute -left-2 bottom-[17%] w-[31%] sm:-left-12 sm:bottom-[6%] sm:w-[33%]">
          <div class="aspect-square overflow-hidden rounded-full border-[6px] border-[#fbf5ec] bg-[#f7dfe0] shadow-[0_14px_36px_-14px_rgb(42_22_48/0.5)]">
            <img data-photo="neighbour" src="/assets/img/kit/kindred/neighbour.webp" alt="A smiling woman holding a mug of tea at the lunch club" width="800" height="800" class="size-full object-cover">
          </div>
          <p aria-hidden="true" class="absolute -bottom-7 left-[12%] hidden w-max rotate-3 [font-family:Caveat,cursive] text-xl font-semibold leading-none text-[#2a1630] sm:block">{{ data.copy.heroNote1 }}</p>
        </div>
      </div>

      <figcaption class="relative z-10 mx-auto -mt-5 flex w-fit max-w-full -rotate-2 items-stretch overflow-hidden rounded-2xl border-2 border-[#2a1630] bg-[#ffc79e] text-[#2a1630] shadow-[4px_4px_0_#2a1630] sm:-mt-12 sm:mr-4 lg:mr-0">
        <span class="flex flex-col justify-center px-5 py-3 sm:px-6">
          <span class="[font-family:Caveat,cursive] text-lg font-semibold leading-none">Raised so far</span>
          <span class="mt-1 [font-family:Young_Serif,Georgia,serif] text-[1.9rem] leading-none sm:text-[2.3rem]">{{ data.appeals.items.0.raised }}</span>
          <span class="mt-1.5 text-sm">of our {{ data.appeals.items.0.goal }} target</span>
        </span>
        <span class="relative flex flex-col items-center justify-center border-l-2 border-dashed border-[#2a1630]/45 px-5 text-center">
          <span aria-hidden="true" class="absolute -left-[11px] -top-[11px] size-5 rounded-full border-2 border-[#2a1630] bg-[#fbf5ec]"></span>
          <span aria-hidden="true" class="absolute -bottom-[11px] -left-[11px] size-5 rounded-full border-2 border-[#2a1630] bg-[#fbf5ec]"></span>
          <span class="[font-family:Young_Serif,Georgia,serif] text-[1.6rem] leading-none">{{ data.appeals.items.0.givers }}</span>
          <span class="mt-1 text-xs font-semibold">people<br>have given</span>
        </span>
      </figcaption>
    </figure>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-[#2a1630] text-[#fbf5ec]">
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pointer-events-none absolute -left-28 -top-28 -z-10 size-[26rem] text-[#ffc79e] opacity-[0.12]" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><circle cx="100" cy="100" r="78" stroke-width="7" pathLength="100" stroke-dasharray="58 100" stroke-linecap="round"/></svg>
  <div class="mx-auto grid max-w-7xl gap-x-12 gap-y-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:items-center">
    <div class="lg:col-span-5">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-[#ffc79e]">Pick an amount</p>
      <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.05] tracking-[-0.02em]">{{ data.copy.giveTitle }}</h2>
      <p class="mt-6 max-w-md text-lg leading-relaxed text-[#e8dde4]">{{ data.copy.giveText }}</p>
    </div>
    <div class="lg:col-span-7">
      <fieldset class="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <legend class="sr-only">Choose an amount to see what it pays for</legend>
        {{# each data.donate.items }}
        <label {{# if sample }}data-sample{{/ if }} class="contents">
          <input type="radio" name="kindred-gift" value="{{ amount }}" class="peer sr-only"{{# if @first }} checked{{/ if }}>
          <span class="flex min-h-[4.75rem] cursor-pointer select-none items-center justify-center rounded-full border-2 border-[#fbf5ec]/35 [font-family:Young_Serif,Georgia,serif] text-[1.9rem] leading-none text-[#fbf5ec] transition hover:border-[#fbf5ec] peer-checked:-rotate-2 peer-checked:border-[#ffc79e] peer-checked:bg-[#ffc79e] peer-checked:text-[#2a1630] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#ffc79e]">{{ amount }}</span>
          <span class="relative col-span-full row-start-3 hidden overflow-hidden rounded-[2rem] bg-[#fbf5ec] p-7 text-[#2a1630] peer-checked:block sm:row-start-2 sm:p-10">
            <svg viewBox="0 0 100 100" aria-hidden="true" class="pointer-events-none absolute -right-10 -top-10 size-44 -rotate-90 text-brand opacity-90"><circle cx="50" cy="50" r="40" fill="none" stroke="#2a1630" stroke-opacity="0.08" stroke-width="7"/><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="30 100"/></svg>
            <span class="relative block [font-family:Caveat,cursive] text-2xl font-semibold leading-none text-brand">{{ amount }} could pay for</span>
            <span class="relative mt-3 block max-w-[26ch] [font-family:Young_Serif,Georgia,serif] text-[clamp(1.45rem,2.5vw,2.05rem)] leading-snug">{{ provides }}</span>
            <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="group relative mt-8 inline-flex min-h-13 items-center gap-3 rounded-full border-2 border-[#2a1630] bg-brand px-6 font-semibold text-white no-underline shadow-[3px_3px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_#2a1630]">Give {{ amount }} <span aria-hidden="true" class="transition-transform group-hover:translate-x-1">→</span></a>
          </span>
        </label>
        {{/ each }}
      </fieldset>
      <p class="mt-6 text-[#cdbfc9]">Or <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="font-semibold text-[#fbf5ec] underline decoration-[#ffc79e] decoration-2 underline-offset-4 hover:text-[#ffc79e]">give an amount of your own</a>, or <a href="/donate.html" class="font-semibold text-[#fbf5ec] underline decoration-[#ffc79e] decoration-2 underline-offset-4 hover:text-[#ffc79e]">a little every month</a>.</p>
    </div>
  </div>
</section>

<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-brand">Our appeals</p>
        <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.05] tracking-[-0.02em]">{{ data.copy.appealsTitle }}</h2>
      </div>
      <p class="max-w-md text-lg leading-relaxed text-[#5f4b5e] lg:col-span-4 lg:col-start-9">{{ data.copy.appealsText }}</p>
    </div>
    <ul class="mt-16 grid gap-14 sm:mt-20 lg:grid-cols-3 lg:gap-12">
      {{# each data.appeals.items }}
      <li {{# if sample }}data-sample{{/ if }} class="group relative grid grid-cols-[7.5rem_1fr] items-start gap-x-5 sm:grid-cols-[10rem_1fr] sm:gap-x-8 lg:block lg:even:mt-24 lg:last:mt-10">
        <div class="relative aspect-square w-full lg:mx-auto lg:max-w-[19rem]">
          <svg viewBox="0 0 100 100" aria-hidden="true" class="absolute inset-0 size-full -rotate-90">
            <circle cx="50" cy="50" r="47.5" fill="none" stroke="#2a1630" stroke-opacity="0.1" stroke-width="4"/>
            <circle cx="50" cy="50" r="47.5" fill="none" stroke="currentColor" class="text-brand" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="{{ percent }} 100"/>
          </svg>
          <div class="absolute inset-[9%] overflow-hidden rounded-full bg-[#f3e6d6]">
            <img src="{{ image }}" alt="{{ imageAlt }}" width="1200" height="1200" loading="lazy" class="size-full object-cover transition duration-700 group-hover:scale-105">
          </div>
          <span class="absolute -right-2 top-[2%] rotate-6 rounded-full border-2 border-[#2a1630] bg-[#fbf5ec] px-2.5 py-1 [font-family:Young_Serif,Georgia,serif] text-base leading-none shadow-[2px_2px_0_#2a1630] sm:text-xl lg:right-[4%] lg:px-3.5 lg:py-1.5 lg:text-2xl">{{ percent }}%</span>
        </div>
        <div class="lg:mt-8 lg:text-center">
          <p class="[font-family:Caveat,cursive] text-xl font-semibold leading-none text-brand">{{ tag }}</p>
          <h3 class="mt-2 [font-family:Young_Serif,Georgia,serif] text-[1.6rem] leading-tight sm:text-[1.9rem]"><a href="{{ url }}" class="text-[#2a1630] no-underline after:absolute after:inset-0 hover:text-brand">{{ title }}</a></h3>
          <p class="mt-3 text-[#5f4b5e] lg:mx-auto lg:max-w-[32ch]">{{ summary }}</p>
          <p class="mt-4 text-[0.95rem]"><span class="font-semibold text-[#2a1630]">{{ raised }}</span> <span class="text-[#5f4b5e]">raised of {{ goal }}</span></p>
        </div>
      </li>
      {{/ each }}
    </ul>
    <div class="mt-16 flex justify-center sm:mt-20">
      <a href="/appeals.html" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] px-7 font-semibold text-[#2a1630] no-underline transition-colors hover:bg-[#2a1630] hover:text-[#fbf5ec]">Every appeal, in full <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

<section class="relative overflow-hidden bg-[#f7dfe0] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <h2 class="text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.05] tracking-[-0.02em]">{{ data.copy.storiesTitle }}</h2>
      <svg viewBox="0 0 120 60" aria-hidden="true" class="hidden h-14 w-28 text-brand sm:block" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10c22 32 58 42 96 30"/><path d="M92 31l13 9-11 11"/></svg>
    </div>
    <ul class="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-12">
      {{# each data.stories.items }}
      <li {{# if sample }}data-sample{{/ if }} class="relative lg:col-span-5 lg:first:col-span-7 lg:nth-2:mt-28 lg:last:col-span-6 lg:last:col-start-5 lg:last:-mt-4">
        <figure>
          <blockquote class="relative rounded-[2.25rem] border-2 border-[#2a1630] bg-[#fbf5ec] p-7 shadow-[5px_5px_0_#2a1630] in-[li:first-child]:p-8 sm:p-9 sm:in-[li:first-child]:p-12 in-[li:nth-child(2)]:bg-[#ffc79e] in-[li:last-child]:bg-[#2a1630] in-[li:last-child]:text-[#fbf5ec]">
            <span aria-hidden="true" class="block [font-family:Young_Serif,Georgia,serif] text-6xl leading-[0.6] text-brand in-[li:last-child]:text-[#ff8fab]">“</span>
            <p class="mt-3 [font-family:Young_Serif,Georgia,serif] text-[1.35rem] leading-snug in-[li:first-child]:text-[clamp(1.6rem,3vw,2.6rem)] in-[li:first-child]:leading-[1.2]">{{ quote }}</p>
            <svg viewBox="0 0 40 28" aria-hidden="true" class="absolute -bottom-[26px] left-12 h-7 w-10"><path d="M2 0v24L34 0" fill="#fbf5ec" class="in-[li:nth-child(2)]:fill-[#ffc79e] in-[li:last-child]:fill-[#2a1630]"/><path d="M2 0v24L34 0" fill="none" stroke="#2a1630" stroke-width="2.4" stroke-linejoin="round"/></svg>
          </blockquote>
          <figcaption class="ml-24 mt-8 [font-family:Caveat,cursive] text-2xl font-semibold leading-none">{{ name }}<span class="mt-1 block font-sans text-sm font-normal text-[#5f4b5e]">{{ role }}</span></figcaption>
        </figure>
      </li>
      {{/ each }}
    </ul>
  </div>
</section>

<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <h2 class="text-center [font-family:Caveat,cursive] text-[2.2rem] font-semibold leading-none text-brand">{{ data.copy.figuresTitle }}</h2>
    <dl class="mt-12 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
      {{# each data.figures.items }}
      <div {{# if sample }}data-sample{{/ if }} class="flex flex-col-reverse items-center justify-end text-center">
        <dt class="mt-5 max-w-[18ch] text-[1.02rem] leading-snug text-[#5f4b5e]">{{ label }}</dt>
        <dd class="relative px-6 py-5 [font-family:Young_Serif,Georgia,serif] text-[clamp(2.6rem,5.4vw,4.6rem)] leading-none tracking-[-0.03em]">
          <svg viewBox="0 0 200 120" aria-hidden="true" preserveAspectRatio="none" class="absolute -left-2 -top-1 h-[calc(100%+0.5rem)] w-[calc(100%+1rem)] text-brand in-[div:nth-child(2)]:-scale-x-100 in-[div:nth-child(3)]:rotate-3 in-[div:nth-child(4)]:-rotate-2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M58 22C96 8 160 10 184 38s-6 66-62 74S12 104 10 70 44 18 88 14"/></svg>
          <span class="relative">{{ value }}</span>
        </dd>
      </div>
      {{/ each }}
    </dl>
  </div>
</section>

<section class="bg-[#f3e6d6] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-brand">What's on</p>
        <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.05] tracking-[-0.02em]">{{ data.copy.eventsTitle }}</h2>
      </div>
      <div class="lg:col-span-4 lg:col-start-9">
        <p class="max-w-md text-lg leading-relaxed text-[#5f4b5e]">{{ data.copy.eventsText }}</p>
        <a href="/events.html" class="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#2a1630] underline decoration-brand decoration-2 underline-offset-[6px] hover:text-brand">All events and ideas <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <ul class="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
      {{# each data.events.items }}
      <li {{# if sample }}data-sample{{/ if }} class="group relative flex gap-5 rounded-[1.75rem] border-2 border-[#2a1630] bg-[#fbf5ec] p-5 shadow-[4px_4px_0_#2a1630] transition hover:-translate-y-1 sm:flex-col sm:p-6 lg:odd:-rotate-1 lg:even:rotate-1 lg:hover:rotate-0">
        <span aria-hidden="true" class="absolute -top-3 left-1/2 hidden size-5 -translate-x-1/2 rounded-full border-2 border-[#2a1630] bg-brand sm:block"></span>
        <p class="w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-[#2a1630] text-center sm:w-24">
          <span class="block bg-brand py-1 [font-family:Caveat,cursive] text-xl font-semibold leading-tight text-white">{{ month }}</span>
          <span class="block bg-white py-2 [font-family:Young_Serif,Georgia,serif] text-[2.4rem] leading-none">{{ day }}</span>
        </p>
        <div class="min-w-0">
          <p class="text-sm font-semibold text-[#5f4b5e]">{{ weekday }} · {{ time }}</p>
          <h3 class="mt-1.5 [font-family:Young_Serif,Georgia,serif] text-[1.35rem] leading-tight"><a href="/events.html" class="text-[#2a1630] no-underline after:absolute after:inset-0 hover:text-brand">{{ title }}</a></h3>
          <p class="mt-2 text-[0.95rem] text-[#5f4b5e]">{{ place }}</p>
        </div>
      </li>
      {{/ each }}
    </ul>
  </div>
</section>

<section class="bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
    <figure class="relative lg:col-span-7">
      <div class="overflow-hidden rounded-[2.5rem] rounded-bl-[9rem] border-2 border-[#2a1630] bg-[#f3e6d6] shadow-[6px_6px_0_#2a1630]">
        <img data-photo="volunteers" src="/assets/img/kit/kindred/volunteers.webp" alt="Volunteers sorting donated blankets and food into boxes on trestle tables" width="1600" height="1200" loading="lazy" class="aspect-[4/3] w-full object-cover">
      </div>
      <figcaption class="absolute -bottom-6 right-4 rotate-3 rounded-full border-2 border-[#2a1630] bg-[#ffc79e] px-5 py-2 [font-family:Caveat,cursive] text-xl font-semibold text-[#2a1630] shadow-[3px_3px_0_#2a1630] sm:right-8">Our volunteers at work</figcaption>
    </figure>
    <div class="lg:col-span-5">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-brand">Volunteer with us</p>
      <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.02em]">{{ data.copy.volunteerTitle }}</h2>
      <p class="mt-6 text-lg leading-relaxed text-[#5f4b5e]">{{ data.copy.volunteerText }}</p>
      <ul class="mt-8 border-t-2 border-dotted border-[#2a1630]/25">
        {{# each data.roles.items }}
        <li {{# if sample }}data-sample{{/ if }} class="flex items-center gap-4 border-b-2 border-dotted border-[#2a1630]/25 py-3.5">
          <svg viewBox="0 0 24 24" aria-hidden="true" class="size-6 shrink-0 text-brand" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke="#2a1630" stroke-opacity="0.45"/><path d="M6.5 12.5l4 4 8-10"/></svg>
          <span class="font-semibold">{{ title }}</span>
          <span class="ml-auto hidden text-right text-sm text-[#5f4b5e] sm:block">{{ commitment }}</span>
        </li>
        {{/ each }}
      </ul>
      <a href="/volunteer.html" class="mt-9 inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] bg-[#2a1630] px-7 font-semibold text-[#fbf5ec] no-underline shadow-[4px_4px_0_#ffc79e] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#ffc79e]">Find your way to help <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

<section class="relative isolate overflow-hidden bg-brand text-white">
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pointer-events-none absolute -bottom-40 -right-24 -z-10 size-[34rem] text-white opacity-20 sm:-right-10" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="92" stroke-width="10" pathLength="100" stroke-dasharray="70 100" stroke-linecap="round" transform="rotate(-90 100 100)"/><circle cx="100" cy="100" r="70" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/></svg>
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
    <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.9rem] font-semibold leading-none text-white/90">Every gift counts</p>
    <h2 class="mt-6 max-w-[16ch] text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.6rem,6.4vw,5.8rem)] leading-[1.02] tracking-[-0.025em]">{{ data.copy.closingTitle }}</h2>
    <p class="mt-7 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{{ data.copy.closingText }}</p>
    <div class="mt-10 flex flex-wrap items-center gap-4">
      <a href="{{# if data.donate.url }}{{ data.donate.url }}{{ else }}/donate.html{{/ if }}" class="group inline-flex min-h-14 items-center gap-3 rounded-full border-2 border-[#2a1630] bg-[#fbf5ec] px-7 text-[1.05rem] font-semibold text-[#2a1630] no-underline shadow-[4px_4px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#2a1630]">
        <svg viewBox="0 0 20 20" aria-hidden="true" class="size-4.5 text-brand transition-transform group-hover:scale-110" fill="currentColor"><path d="M10 17.5s-6.8-4.1-6.8-9A3.7 3.7 0 0 1 10 6.1a3.7 3.7 0 0 1 6.8 2.4c0 4.9-6.8 9-6.8 9z"/></svg>
        {{ data.donate.label }}
      </a>
      <a href="/volunteer.html" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-white/70 px-7 text-[1.05rem] font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white hover:text-brand">Or give your time <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>
