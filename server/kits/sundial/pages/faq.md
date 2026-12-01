---
title: FAQ
description: Straight answers about solar panels, batteries and EV chargers: cloudy days, planning permission, installation day, payback, warranties and aftercare.
menuOrder: 6
url: /faq.html
fonts: ["https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Geist+Mono:wght@400..600&display=swap"]
---
<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
    <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="23.01" cy="10.16" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg><span class="text-[#0f1d17]">FAQ</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/30"></span><span>Before, during and after</span></p>
    <div class="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
      <h1 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(3rem,7.6vw,6.6rem)] font-extrabold leading-[0.88] tracking-[-0.02em] lg:col-span-8">{{ data.copy.faqHeadline }}</h1>
      <p class="text-lg leading-relaxed text-[#4d5a53] lg:col-span-4">{{ data.copy.faqIntro }}</p>
    </div>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-8 sm:pb-28 lg:grid-cols-12 lg:gap-10">
    <div class="border-t-2 border-[#0f1d17] lg:col-span-8">
      {{# each data.questions.items }}
      <details {{# if sample }}data-sample{{/ if }} class="group border-b border-[#0f1d17]/15 [&_summary::-webkit-details-marker]:hidden" {{# if @first }}open{{/ if }}>
        <summary class="flex cursor-pointer list-none items-start gap-4 rounded-[0.6rem] py-6 transition-colors hover:bg-[#fff6da] sm:-mx-4 sm:gap-6 sm:px-4">
          <span class="hidden w-28 shrink-0 pt-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.64rem] font-medium uppercase tracking-[0.12em] text-[#4d5a53] sm:block">{{ topic }}</span>
          <span class="min-w-0 flex-1">
            <span class="block [font-family:Geist_Mono,ui-monospace,monospace] text-[0.62rem] font-medium uppercase tracking-[0.12em] text-[#4d5a53] sm:hidden">{{ topic }}</span>
            <span class="mt-1 block [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.45rem] font-bold leading-tight sm:mt-0 sm:text-[1.7rem]">{{ question }}</span>
          </span>
          <span aria-hidden="true" class="relative mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-[#0f1d17]/25 transition-colors group-open:border-[#ffc93c] group-open:bg-[#ffc93c]"><span class="absolute h-0.5 w-3.5 rounded-full bg-[#0f1d17]"></span><span class="absolute h-3.5 w-0.5 rounded-full bg-[#0f1d17] transition-transform group-open:scale-y-0"></span></span>
        </summary>
        <div class="max-w-2xl pb-8 leading-relaxed text-[#4d5a53] sm:pl-34 sm:pr-14">
          <p class="text-[1.05rem]">{{ answer }}</p>
        </div>
      </details>
      {{/ each }}
    </div>
    <aside class="lg:col-span-4">
      <div class="relative isolate overflow-hidden rounded-[1.5rem] bg-[#0f1d17] p-7 text-white lg:sticky lg:top-28 [&_a:focus-visible]:outline-[#ffc93c]">
        <div aria-hidden="true" class="absolute -right-14 -top-14 -z-10 size-44 rounded-full bg-[#ffc93c] shadow-[0_0_0_1.25rem_rgb(255_201_60/0.12),0_0_0_2.5rem_rgb(255_201_60/0.06)]"></div>
        <p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.14em] text-white/60">Still wondering?</p>
        <h2 class="mt-4 max-w-[12ch] [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[2.4rem] font-extrabold leading-[0.95]">Ask us about your roof.</h2>
        <p class="mt-4 leading-relaxed text-white/75">There's no such thing as a silly question when it's your own home. We'll give you a straight answer.</p>
        {{# if nav.appearance.footer.hasContact }}
        <dl class="mt-6 grid gap-3 border-t border-white/10 pt-6">
          {{# if site.contact.phone }}<div><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] uppercase tracking-[0.14em] text-white/60">Call</dt><dd class="mt-1"><a href="tel:{{ site.contact.phone }}" class="font-semibold text-white no-underline hover:text-[#ffc93c]">{{ site.contact.phone }}</a></dd></div>{{/ if }}
          {{# if site.contact.email }}<div><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] uppercase tracking-[0.14em] text-white/60">Email</dt><dd class="mt-1 min-w-0"><a href="mailto:{{ site.contact.email }}" class="break-all text-white no-underline hover:text-[#ffc93c]">{{ site.contact.email }}</a></dd></div>{{/ if }}
          {{# if site.contact.hours }}<div><dt class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.6rem] uppercase tracking-[0.14em] text-white/60">Open</dt><dd class="mt-1 text-white/85">{{ site.contact.hours }}</dd></div>{{/ if }}
        </dl>
        {{/ if }}
        <a href="/contact.html" class="group/b mt-7 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-[0.6rem] bg-brand px-5 font-semibold text-white no-underline transition hover:brightness-110 focus-visible:outline-white"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)]"></span>Get a free quote</a>
      </div>
    </aside>
  </div>
</section>
