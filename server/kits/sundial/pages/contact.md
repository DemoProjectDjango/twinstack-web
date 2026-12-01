---
title: Contact
description: Book a free survey or ask for a quote: what to send us, how to reach us and what happens after you get in touch.
menuOrder: 7
url: /contact.html
fonts: ["https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Geist+Mono:wght@400..600&display=swap"]
---
<section class="bg-[#ffc93c] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-10">
    <div class="lg:col-span-7">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#0f1d17]/75"><span aria-hidden="true" class="size-2 rounded-full bg-brand"></span><span class="text-[#0f1d17]">Contact</span><span aria-hidden="true" class="h-px w-6 bg-[#0f1d17]/40"></span><span>Free survey, fixed price</span></p>
      <h1 class="mt-6 text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(3.2rem,8.4vw,7rem)] font-extrabold leading-[0.86] tracking-[-0.02em]">{{ data.copy.contactHeadline }}</h1>
      <p class="mt-7 max-w-xl text-lg leading-relaxed text-[#0f1d17]/80 sm:text-xl">{{ data.copy.contactIntro }}</p>
      <div class="mt-9 flex flex-wrap items-center gap-3">
        {{# if site.contact.email }}<a href="mailto:{{ site.contact.email }}?subject=Quote%20request" class="group/b inline-flex min-h-13 items-center gap-3 rounded-[0.6rem] bg-brand px-6 text-base font-semibold text-white no-underline shadow-[0_14px_28px_-16px_rgb(15_29_23/0.8)] transition hover:brightness-110 focus-visible:outline-[#0f1d17]"><span aria-hidden="true" class="size-2 rounded-full bg-[#ffc93c] shadow-[0_0_0_3px_rgb(255_201_60/0.35)]"></span>Email us for a quote</a>{{/ if }}
        {{# if site.contact.phone }}<a href="tel:{{ site.contact.phone }}" class="inline-flex min-h-13 items-center gap-3 rounded-[0.6rem] border-2 border-[#0f1d17] px-6 text-base font-semibold text-[#0f1d17] no-underline transition-colors hover:bg-[#0f1d17] hover:text-[#ffc93c] focus-visible:outline-[#0f1d17]"><svg viewBox="0 0 16 16" aria-hidden="true" class="size-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 1.5h2.2l1.1 3.3-1.6 1.1a8.5 8.5 0 0 0 4.9 4.9l1.1-1.6 3.3 1.1v2.2a1.5 1.5 0 0 1-1.6 1.5A12.5 12.5 0 0 1 2 3.1 1.5 1.5 0 0 1 3.5 1.5z"/></svg>{{ site.contact.phone }}</a>{{/ if }}
        {{# if site.contact.bookingUrl }}<a href="{{ site.contact.bookingUrl }}" class="inline-flex min-h-13 items-center gap-2 rounded-[0.6rem] bg-[#0f1d17] px-6 text-base font-semibold text-white no-underline transition-colors hover:bg-brand focus-visible:outline-[#0f1d17]">{{ site.contact.bookingLabel }} <span aria-hidden="true">→</span></a>{{/ if }}
        {{# if site.contact.whatsappUrl }}<a href="{{ site.contact.whatsappUrl }}" class="inline-flex min-h-13 items-center gap-2 px-2 font-semibold text-[#0f1d17] underline decoration-[#0f1d17]/40 decoration-2 underline-offset-[6px] hover:decoration-[#0f1d17]">WhatsApp {{ site.contact.whatsapp }}</a>{{/ if }}
      </div>
    </div>
    <div class="lg:col-span-5">
      <div class="relative mx-auto max-w-md rotate-[-1.2deg] rounded-[1rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgb(15_29_23/0.6)] sm:p-8">
        <p class="flex items-center justify-between gap-4 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] font-medium uppercase tracking-[0.14em] text-[#4d5a53]"><span>Your quote will include</span><svg viewBox="0 0 28 16" aria-hidden="true" class="h-4 w-7 shrink-0 text-[#0f1d17]" fill="none"><path d="M1 14.5h26" stroke="currentColor" stroke-opacity=".35"/><path d="M4 14.5a10 10 0 0 1 20 0" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="1.5 2.2"/><circle cx="14" cy="4.5" r="2.6" fill="#ffc93c" stroke="currentColor" stroke-width="1.1"/></svg></p>
        <ol class="mt-5 border-t-2 border-[#0f1d17]">
          <li class="flex items-baseline gap-4 border-b border-dashed border-[#0f1d17]/25 py-3.5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] text-[#4d5a53]">01</span><span class="font-semibold">A 3D layout of your roof</span></li>
          <li class="flex items-baseline gap-4 border-b border-dashed border-[#0f1d17]/25 py-3.5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] text-[#4d5a53]">02</span><span class="font-semibold">What it should make each year</span></li>
          <li class="flex items-baseline gap-4 border-b border-dashed border-[#0f1d17]/25 py-3.5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] text-[#4d5a53]">03</span><span class="font-semibold">Every part, itemised</span></li>
          <li class="flex items-baseline gap-4 border-b border-dashed border-[#0f1d17]/25 py-3.5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] text-[#4d5a53]">04</span><span class="font-semibold">Payback worked out from your bills</span></li>
          <li class="flex items-baseline gap-4 py-3.5"><span class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] text-[#4d5a53]">05</span><span class="font-semibold">One fixed price</span></li>
        </ol>
        <p class="mt-4 rounded-[0.5rem] bg-[#0f1d17] px-4 py-3 text-center [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[#ffc93c]">Free · No obligation · In writing</p>
      </div>
    </div>
  </div>
</section>

<section class="bg-white text-[#0f1d17]">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <div class="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
      <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em] lg:col-span-7">{{ data.copy.sendTitle }}</h2>
      <p class="leading-relaxed text-[#4d5a53] lg:col-span-4 lg:col-start-9">The more we know, the closer our first estimate. Nothing here is required, and no photos is no problem: we'll come and look.</p>
    </div>
    <ol class="mt-12 grid border-t-2 border-[#0f1d17] md:grid-cols-2">
      <li class="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 border-b border-[#0f1d17]/15 py-8 md:pr-10">
        <span aria-hidden="true" class="grid size-12 place-items-center rounded-[0.8rem] bg-[#fff6da] text-[#0f1d17] ring-1 ring-[#0f1d17]/15"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span>
        <div><p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">01</p><h3 class="mt-1 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.6rem] font-bold leading-tight">Your address</h3><p class="mt-2 leading-relaxed text-[#4d5a53]">So we can look at the roof from above and check the grid connection on your street.</p></div>
      </li>
      <li class="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 border-b border-[#0f1d17]/15 py-8 md:border-l md:pl-10">
        <span aria-hidden="true" class="grid size-12 place-items-center rounded-[0.8rem] bg-[#fff6da] text-[#0f1d17] ring-1 ring-[#0f1d17]/15"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></span>
        <div><p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">02</p><h3 class="mt-1 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.6rem] font-bold leading-tight">A photo of each roof face</h3><p class="mt-2 leading-relaxed text-[#4d5a53]">From the garden or the street is fine, along with one of your fuse board if it's handy.</p></div>
      </li>
      <li class="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 border-b border-[#0f1d17]/15 py-8 md:pr-10">
        <span aria-hidden="true" class="grid size-12 place-items-center rounded-[0.8rem] bg-[#fff6da] text-[#0f1d17] ring-1 ring-[#0f1d17]/15"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg></span>
        <div><p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">03</p><h3 class="mt-1 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.6rem] font-bold leading-tight">A recent electricity bill</h3><p class="mt-2 leading-relaxed text-[#4d5a53]">Or your yearly use in kWh. It's how we size the system and work out your payback.</p></div>
      </li>
      <li class="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 border-b border-[#0f1d17]/15 py-8 md:border-l md:pl-10">
        <span aria-hidden="true" class="grid size-12 place-items-center rounded-[0.8rem] bg-[#ffc93c] text-[#0f1d17] ring-1 ring-[#0f1d17]/15"><svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="3.5"/><path d="M12 2v1.5M12 14.5V16M5 9h1.5M17.5 9H19M7 4l1 1M16 13l1 1M7 14l1-1M16 5l1-1M5 21h14M8 18h8"/></svg></span>
        <div><p class="[font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">04</p><h3 class="mt-1 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.6rem] font-bold leading-tight">What you'd like</h3><p class="mt-2 leading-relaxed text-[#4d5a53]">Panels, a battery, a car charger or all three. Not sure? Just tell us how your household uses power.</p></div>
      </li>
    </ol>
  </div>
</section>

<section class="bg-[#f3f1ea] text-[#0f1d17]">
  <div class="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-10">
    <div class="lg:col-span-5">
      <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">Where to find us.</h2>
      {{# if nav.appearance.footer.hasContact }}
      <dl class="mt-8 border-t-2 border-[#0f1d17]">
        {{# if site.contact.address }}<div class="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-b border-[#0f1d17]/15 py-4"><dt class="pt-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">Address</dt><dd class="font-semibold leading-snug">{{ site.contact.address }}</dd></div>{{/ if }}
        {{# if site.contact.hours }}<div class="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-b border-[#0f1d17]/15 py-4"><dt class="pt-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">Open</dt><dd class="font-semibold leading-snug">{{ site.contact.hours }}</dd></div>{{/ if }}
        {{# if site.contact.phone }}<div class="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-b border-[#0f1d17]/15 py-4"><dt class="pt-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">Phone</dt><dd><a href="tel:{{ site.contact.phone }}" class="font-semibold text-[#0f1d17] underline decoration-[#ffc93c] decoration-[3px] underline-offset-[5px] hover:decoration-brand">{{ site.contact.phone }}</a></dd></div>{{/ if }}
        {{# if site.contact.email }}<div class="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-b border-[#0f1d17]/15 py-4"><dt class="pt-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">Email</dt><dd class="min-w-0"><a href="mailto:{{ site.contact.email }}" class="break-all font-semibold text-[#0f1d17] underline decoration-[#ffc93c] decoration-[3px] underline-offset-[5px] hover:decoration-brand">{{ site.contact.email }}</a></dd></div>{{/ if }}
        {{# if site.contact.whatsappUrl }}<div class="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-b border-[#0f1d17]/15 py-4"><dt class="pt-1 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.66rem] uppercase tracking-[0.12em] text-[#4d5a53]">WhatsApp</dt><dd><a href="{{ site.contact.whatsappUrl }}" class="font-semibold text-[#0f1d17] underline decoration-[#ffc93c] decoration-[3px] underline-offset-[5px] hover:decoration-brand">{{ site.contact.whatsapp }}</a></dd></div>{{/ if }}
      </dl>
      {{/ if }}
      <p class="mt-6 leading-relaxed text-[#4d5a53]">We work within about an hour of our base, and travel further for business and community projects.</p>
    </div>
    <figure class="relative lg:col-span-7">
      <div class="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#e4e1d6]">
        <img data-photo="home" src="/assets/img/kit/sundial/home.webp" alt="A house with solar panels on its roof in the evening light" width="1600" height="1200" loading="lazy" class="h-full w-full object-cover">
      </div>
      <figcaption class="absolute bottom-4 left-4 right-4 flex items-start gap-2 rounded-[0.45rem] bg-white/95 px-3 py-2 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.68rem] font-medium leading-snug text-[#0f1d17] sm:right-auto"><span class="shrink-0 font-semibold">19:20</span><span aria-hidden="true" class="mt-[0.3rem] size-1.5 shrink-0 rounded-full bg-[#ffc93c] ring-1 ring-[#0f1d17]/40"></span><span>Still making power at golden hour</span></figcaption>
    </figure>
  </div>
</section>

<section class="bg-[#0f1d17] text-white">
  <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <h2 class="text-balance [font-family:Archivo,Geist,sans-serif] [font-stretch:72%] text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.01em]">{{ data.copy.nextTitle }}</h2>
    <ol class="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8 md:before:absolute md:before:inset-x-0 md:before:top-4 md:before:h-px md:before:bg-white/20">
      <li class="relative">
        <span aria-hidden="true" class="relative grid size-8 place-items-center rounded-full bg-[#0f1d17] ring-2 ring-white/30"><span class="size-3 rounded-full bg-[#ffc93c]/50"></span></span>
        <p class="mt-6 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#ffc93c]">Within a working day</p>
        <h3 class="mt-2 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.8rem] font-bold leading-tight">We reply</h3>
        <p class="mt-2 max-w-sm leading-relaxed text-white/70">A real person reads your message and comes back with first thoughts, or a question or two.</p>
      </li>
      <li class="relative">
        <span aria-hidden="true" class="relative grid size-8 place-items-center rounded-full bg-[#0f1d17] ring-2 ring-white/30"><span class="size-3 rounded-full bg-[#ffc93c]/80"></span></span>
        <p class="mt-6 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#ffc93c]">Within a week</p>
        <h3 class="mt-2 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.8rem] font-bold leading-tight">The survey</h3>
        <p class="mt-2 max-w-sm leading-relaxed text-white/70">A visit or a video call at a time that suits you. It takes about an hour, and it's free.</p>
      </li>
      <li class="relative">
        <span aria-hidden="true" class="relative grid size-8 place-items-center rounded-full bg-[#ffc93c] shadow-[0_0_0_6px_rgb(255_201_60/0.2)]"></span>
        <p class="mt-6 [font-family:Geist_Mono,ui-monospace,monospace] text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#ffc93c]">Two days later</p>
        <h3 class="mt-2 [font-family:Archivo,Geist,sans-serif] [font-stretch:80%] text-[1.8rem] font-bold leading-tight">Your quote</h3>
        <p class="mt-2 max-w-sm leading-relaxed text-white/70">A design, an output estimate and a fixed, itemised price, in writing. No chasing, no pressure.</p>
      </li>
    </ol>
  </div>
</section>
