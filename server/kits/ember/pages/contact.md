---
title: Visit us
description: Where to find us, when we're open and how to get in touch.
url: /contact.html
fonts: ["https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..800,0..100;1,9..144,300..800,0..100&display=swap"]
---
<section class="bg-[#f1e9dc] text-[#2a211b]">
  <div class="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
    <p class="flex items-center gap-4 text-[0.66rem] font-semibold uppercase tracking-[0.34em] text-[#6b5d50]"><span>Visit us</span><span aria-hidden="true" class="h-px w-16 bg-[#2a211b]/25"></span></p>
    <h1 class="mt-6 [font-family:Fraunces,Georgia,serif] text-[clamp(5rem,16vw,13rem)] font-light italic leading-[0.82] tracking-[-0.045em] [font-variation-settings:'SOFT'_100]">Come by.</h1>
    {{# if site.contact.address }}<p class="mt-8 max-w-3xl [font-family:Fraunces,Georgia,serif] text-[clamp(1.5rem,3vw,2.4rem)] font-light leading-tight text-[#4a3d33]">{{ site.contact.address }}</p>{{/ if }}
  </div>
</section>

<section class="bg-[#f1e9dc] pb-24 text-[#2a211b] sm:pb-32">
  <div class="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
    <div class="relative lg:col-span-7">
      <div aria-hidden="true" class="absolute -inset-3 rounded-t-full border border-[#2a211b]/20"></div>
      <div class="aspect-[4/5] overflow-hidden rounded-t-full sm:aspect-[5/4]">
        <img data-photo="room" src="/assets/img/kit/ember/room.webp" alt="Our dining room in the evening, candles on every table" width="1536" height="1024" class="h-full w-full object-cover object-[70%_50%]">
      </div>
    </div>
    <div class="lg:col-span-4 lg:col-start-9">
      <div class="bg-[#14100d] p-1.5 text-[#f1e9dc]">
        <dl class="border border-[#f1e9dc]/20 px-6 py-4 sm:px-8">
          {{# if site.contact.address }}<div class="border-b border-dotted border-[#f1e9dc]/20 py-5"><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#b3a593]">Address</dt><dd class="mt-2 [font-family:Fraunces,Georgia,serif] text-xl leading-snug">{{ site.contact.address }}</dd></div>{{/ if }}
          {{# if site.contact.hours }}<div class="border-b border-dotted border-[#f1e9dc]/20 py-5"><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#b3a593]">Hours</dt><dd class="mt-2 [font-family:Fraunces,Georgia,serif] text-xl leading-snug">{{ site.contact.hours }}</dd></div>{{/ if }}
          {{# if site.contact.phone }}<div class="border-b border-dotted border-[#f1e9dc]/20 py-5"><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#b3a593]">Phone</dt><dd class="mt-2"><a href="tel:{{ site.contact.phone }}" class="[font-family:Fraunces,Georgia,serif] text-xl italic text-[#f1e9dc] no-underline hover:text-white">{{ site.contact.phone }}</a></dd></div>{{/ if }}
          {{# if site.contact.email }}<div class="border-b border-dotted border-[#f1e9dc]/20 py-5"><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#b3a593]">Email</dt><dd class="mt-2"><a href="mailto:{{ site.contact.email }}" class="break-all [font-family:Fraunces,Georgia,serif] text-xl italic text-[#f1e9dc] no-underline hover:text-white">{{ site.contact.email }}</a></dd></div>{{/ if }}
          <div class="py-5"><dt class="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#b3a593]">A table</dt><dd class="mt-2"><a href="/reservations.html" class="[font-family:Fraunces,Georgia,serif] text-xl italic text-[#f1e9dc] underline decoration-brand underline-offset-4 hover:text-white">How to book →</a></dd></div>
        </dl>
      </div>
    </div>
  </div>
</section>

<section class="bg-[#14100d] text-[#f1e9dc]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <h2 class="[font-family:Fraunces,Georgia,serif] text-[clamp(2.4rem,5vw,4.2rem)] font-light italic leading-none tracking-[-0.03em]">Before you set off</h2>
    <ul class="mt-14 grid gap-12 md:grid-cols-3 md:gap-0">
      <li class="md:pr-10">
        <svg viewBox="0 0 48 30" aria-hidden="true" class="h-8 w-12 text-brand" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 29V17a20 20 0 0 1 40 0v12"/><path d="M24 9v12M18 15l6 6 6-6"/></svg>
        <h3 class="mt-6 [font-family:Fraunces,Georgia,serif] text-2xl">Getting here</h3>
        <p class="mt-3 text-[#cfc3b1]">We're a short walk from the high street. There's street parking after 6pm and bike racks by the door.</p>
      </li>
      <li class="md:border-l md:border-dotted md:border-[#f1e9dc]/20 md:px-10">
        <svg viewBox="0 0 48 30" aria-hidden="true" class="h-8 w-12 text-brand" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 29V17a20 20 0 0 1 40 0v12"/><path d="M12 29h24"/><path d="M16 22h16"/></svg>
        <h3 class="mt-6 [font-family:Fraunces,Georgia,serif] text-2xl">Step-free</h3>
        <p class="mt-3 text-[#cfc3b1]">The dining room and toilets are on one level. Let us know if you need a particular table.</p>
      </li>
      <li class="md:border-l md:border-dotted md:border-[#f1e9dc]/20 md:pl-10">
        <svg viewBox="0 0 48 30" aria-hidden="true" class="h-8 w-12 text-brand" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 29V17a20 20 0 0 1 40 0v12"/><path d="M17 20h14v9H17z"/><path d="M24 20v9M17 16c3-4 7 0 7 4 0-4 4-8 7-4"/></svg>
        <h3 class="mt-6 [font-family:Fraunces,Georgia,serif] text-2xl">Gift vouchers</h3>
        <p class="mt-3 text-[#cfc3b1]">Give someone dinner by the fire. Ask at the bar, or get in touch and we'll post one out.</p>
      </li>
    </ul>
  </div>
</section>
