---
title: Contact
description: Get in touch to give, volunteer, fundraise or ask for help. Our phone, email and address, and what happens when you write.
url: /contact.html
menuOrder: 5
fonts: ["https://fonts.googleapis.com/css2?family=Caveat:wght@500..700&family=Young+Serif&display=swap"]
---
<section class="relative isolate overflow-hidden bg-[#fbf5ec] text-[#2a1630]">
  <div class="mx-auto grid max-w-7xl items-center gap-x-14 gap-y-16 px-5 pb-24 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:pb-28">
    <div class="lg:col-span-6">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.8rem] font-semibold leading-none text-brand">Say hello</p>
      <h1 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.9rem,7vw,6.2rem)] leading-[1] tracking-[-0.03em]">{{ data.copy.contactTitle }}</h1>
      <p class="mt-7 max-w-xl text-lg leading-relaxed text-[#5f4b5e] sm:text-xl">{{ data.copy.contactText }}</p>
    </div>
    {{# if nav.appearance.footer.hasContact }}
    <div class="lg:col-span-5 lg:col-start-8">
      <div class="relative mx-auto max-w-md rotate-1 rounded-[1.75rem] border-2 border-[#2a1630] bg-[#fffaf3] p-7 shadow-[8px_8px_0_#2a1630] sm:p-9">
        <span aria-hidden="true" class="absolute -top-4 left-10 h-8 w-28 -rotate-3 bg-[#ffc79e]/90"></span>
        <dl class="grid gap-7">
          {{# if site.contact.phone }}<div><dt class="[font-family:Caveat,cursive] text-[1.5rem] font-semibold leading-none text-brand">Ring us</dt><dd class="mt-2"><a href="tel:{{ site.contact.phone }}" class="inline-flex min-h-11 items-center [font-family:Young_Serif,Georgia,serif] text-[1.7rem] leading-tight text-[#2a1630] no-underline hover:text-brand">{{ site.contact.phone }}</a></dd></div>{{/ if }}
          {{# if site.contact.email }}<div><dt class="[font-family:Caveat,cursive] text-[1.5rem] font-semibold leading-none text-brand">Write to us</dt><dd class="mt-2"><a href="mailto:{{ site.contact.email }}" class="inline-flex min-h-11 items-center break-all [font-family:Young_Serif,Georgia,serif] text-[1.4rem] leading-tight text-[#2a1630] underline decoration-[#2a1630]/25 decoration-2 underline-offset-4 hover:text-brand hover:decoration-brand">{{ site.contact.email }}</a></dd></div>{{/ if }}
          {{# if site.contact.whatsappUrl }}<div><dt class="[font-family:Caveat,cursive] text-[1.5rem] font-semibold leading-none text-brand">Message us</dt><dd class="mt-2"><a href="{{ site.contact.whatsappUrl }}" class="inline-flex min-h-11 items-center text-lg font-semibold text-[#2a1630] no-underline hover:text-brand">WhatsApp {{ site.contact.whatsapp }}</a></dd></div>{{/ if }}
          {{# if site.contact.address }}<div><dt class="[font-family:Caveat,cursive] text-[1.5rem] font-semibold leading-none text-brand">Find us</dt><dd class="mt-2 text-lg leading-snug">{{ site.contact.address }}</dd></div>{{/ if }}
          {{# if site.contact.hours }}<div><dt class="[font-family:Caveat,cursive] text-[1.5rem] font-semibold leading-none text-brand">When we're in</dt><dd class="mt-2 text-lg leading-snug">{{ site.contact.hours }}</dd></div>{{/ if }}
        </dl>
      </div>
    </div>
    {{/ if }}
  </div>
</section>

<section class="bg-[#f3e6d6] text-[#2a1630]">
  <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
    <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-brand">What can we help with?</p>
    <ul class="mt-8 border-t-2 border-[#2a1630]">
      <li class="border-b-2 border-dotted border-[#2a1630]/30">
        <a href="/donate.html" class="group flex min-h-24 items-center justify-between gap-6 py-6 text-[#2a1630] no-underline">
          <span><span class="block [font-family:Young_Serif,Georgia,serif] text-[clamp(1.7rem,3.6vw,3rem)] leading-tight transition-colors group-hover:text-brand">I'd like to give</span><span class="mt-1 block text-[#5f4b5e]">Once, monthly, in memory or through work</span></span>
          <span aria-hidden="true" class="grid size-12 shrink-0 place-items-center rounded-full border-2 border-[#2a1630] text-xl transition group-hover:-rotate-12 group-hover:bg-brand group-hover:text-white sm:size-14">→</span>
        </a>
      </li>
      <li class="border-b-2 border-dotted border-[#2a1630]/30">
        <a href="/volunteer.html" class="group flex min-h-24 items-center justify-between gap-6 py-6 text-[#2a1630] no-underline">
          <span><span class="block [font-family:Young_Serif,Georgia,serif] text-[clamp(1.7rem,3.6vw,3rem)] leading-tight transition-colors group-hover:text-brand">I'd like to volunteer</span><span class="mt-1 block text-[#5f4b5e]">Cooking, driving, phoning, packing or events</span></span>
          <span aria-hidden="true" class="grid size-12 shrink-0 place-items-center rounded-full border-2 border-[#2a1630] text-xl transition group-hover:-rotate-12 group-hover:bg-brand group-hover:text-white sm:size-14">→</span>
        </a>
      </li>
      <li class="border-b-2 border-dotted border-[#2a1630]/30">
        <a href="/events.html" class="group flex min-h-24 items-center justify-between gap-6 py-6 text-[#2a1630] no-underline">
          <span><span class="block [font-family:Young_Serif,Georgia,serif] text-[clamp(1.7rem,3.6vw,3rem)] leading-tight transition-colors group-hover:text-brand">I want to raise money</span><span class="mt-1 block text-[#5f4b5e]">Join an event, or run one of your own</span></span>
          <span aria-hidden="true" class="grid size-12 shrink-0 place-items-center rounded-full border-2 border-[#2a1630] text-xl transition group-hover:-rotate-12 group-hover:bg-brand group-hover:text-white sm:size-14">→</span>
        </a>
      </li>
      <li class="border-b-2 border-dotted border-[#2a1630]/30">
        <a href="#help" class="group flex min-h-24 items-center justify-between gap-6 py-6 text-[#2a1630] no-underline">
          <span><span class="block [font-family:Young_Serif,Georgia,serif] text-[clamp(1.7rem,3.6vw,3rem)] leading-tight transition-colors group-hover:text-brand">I could do with some help</span><span class="mt-1 block text-[#5f4b5e]">For you, or for someone you're worried about</span></span>
          <span aria-hidden="true" class="grid size-12 shrink-0 place-items-center rounded-full border-2 border-[#2a1630] text-xl transition group-hover:rotate-90 group-hover:bg-brand group-hover:text-white sm:size-14">↓</span>
        </a>
      </li>
    </ul>
  </div>
</section>

<section id="help" class="relative isolate scroll-mt-24 overflow-hidden bg-[#f7dfe0] text-[#2a1630]">
  <svg viewBox="0 0 200 200" aria-hidden="true" class="pointer-events-none absolute -right-28 -top-28 -z-10 size-[28rem] text-brand opacity-[0.14]" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><circle cx="100" cy="100" r="76" stroke-width="7" pathLength="100" stroke-dasharray="80 100" stroke-linecap="round"/></svg>
  <div class="mx-auto grid max-w-7xl gap-x-16 gap-y-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
    <div class="lg:col-span-5">
      <p class="origin-left -rotate-2 [font-family:Caveat,cursive] text-[1.75rem] font-semibold leading-none text-brand">You're not on your own</p>
      <h2 class="mt-5 text-balance [font-family:Young_Serif,Georgia,serif] text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.05] tracking-[-0.02em]">{{ data.copy.helpTitle }}</h2>
      <p class="mt-6 max-w-md text-lg leading-relaxed text-[#5f4b5e]">{{ data.copy.helpText }}</p>
      <div class="mt-9 flex flex-wrap gap-4">
        {{# if site.contact.phone }}<a href="tel:{{ site.contact.phone }}" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] bg-brand px-7 font-semibold text-white no-underline shadow-[4px_4px_0_#2a1630] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[6px_6px_0_#2a1630]">Call {{ site.contact.phone }}</a>{{/ if }}
        {{# if site.contact.email }}<a href="mailto:{{ site.contact.email }}" class="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-[#2a1630] px-7 font-semibold text-[#2a1630] no-underline transition-colors hover:bg-[#2a1630] hover:text-[#fbf5ec]">Email us</a>{{/ if }}
      </div>
    </div>
    <ol class="grid gap-10 lg:col-span-6 lg:col-start-7">
      <li class="flex gap-6">
        <span aria-hidden="true" class="relative grid size-16 shrink-0 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-brand"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>1</span>
        <div><h3 class="[font-family:Young_Serif,Georgia,serif] text-[1.55rem] leading-tight">Get in touch however suits you</h3><p class="mt-2 leading-relaxed text-[#5f4b5e]">Phone, email, or pop in. A friend or family member can get in touch for you.</p></div>
      </li>
      <li class="flex gap-6">
        <span aria-hidden="true" class="relative grid size-16 shrink-0 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-brand"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full rotate-45" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>2</span>
        <div><h3 class="[font-family:Young_Serif,Georgia,serif] text-[1.55rem] leading-tight">We'll have a proper chat</h3><p class="mt-2 leading-relaxed text-[#5f4b5e]">On the phone or over a cup of tea, whichever you prefer. No forms to fill in first.</p></div>
      </li>
      <li class="flex gap-6">
        <span aria-hidden="true" class="relative grid size-16 shrink-0 place-items-center [font-family:Caveat,cursive] text-[2.4rem] font-bold leading-none text-brand"><svg viewBox="0 0 64 64" class="absolute inset-0 size-full -rotate-90" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M38 6C54 9 62 26 56 42S30 62 16 54 2 30 10 18 26 4 44 8"/></svg>3</span>
        <div><h3 class="[font-family:Young_Serif,Georgia,serif] text-[1.55rem] leading-tight">We'll work out what might help</h3><p class="mt-2 leading-relaxed text-[#5f4b5e]">A seat at lunch club, a warm pack, a weekly call, or pointing you to someone who can do more.</p></div>
      </li>
    </ol>
  </div>
</section>
