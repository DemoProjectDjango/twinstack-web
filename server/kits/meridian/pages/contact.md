---
title: Contact
description: Get in touch about partnerships, giving, our programmes or our accounts.
url: /contact.html
fonts: ["https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&display=swap"]
---
<section class="relative isolate overflow-hidden bg-white text-[#0b1a24]">
  <svg viewBox="0 0 1000 1000" aria-hidden="true" class="pointer-events-none absolute -right-56 -top-24 -z-10 size-[40rem] text-[#0b1a24] opacity-[0.08] max-lg:hidden" fill="none" stroke="currentColor" stroke-width="1.4">
    <circle cx="500" cy="500" r="460"/><ellipse cx="500" cy="500" rx="119" ry="460"/><ellipse cx="500" cy="500" rx="230" ry="460"/><ellipse cx="500" cy="500" rx="325" ry="460"/><ellipse cx="500" cy="500" rx="398" ry="460"/><path d="M500 40v920M40 500h920M56 381h888M56 619h888M102 270h796M102 730h796"/>
  </svg>
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="grid gap-14 pb-24 pl-6 pt-14 sm:pl-12 sm:pt-20 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <p class="relative flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4b5b66]"><span aria-hidden="true" class="absolute -left-6 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-white sm:-left-12"></span>Contact</p>
        <h1 class="mt-6 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-[clamp(3.6rem,9vw,8rem)] font-bold leading-[0.86] tracking-[-0.055em]">Write to us.</h1>
        <p class="mt-8 max-w-md text-lg leading-relaxed text-[#33444f]">For partnerships, gifts, press or a copy of our accounts. We answer every message within five working days.</p>
      </div>
      <dl class="self-end border-t-2 border-[#0b1a24] lg:col-span-6 lg:col-start-7">
        {{# if site.contact.email }}<div class="grid gap-1 border-b border-[#0b1a24]/15 py-6 sm:grid-cols-[9rem_1fr]"><dt class="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66] sm:pt-2">Email</dt><dd><a href="mailto:{{ site.contact.email }}" class="[overflow-wrap:anywhere] [font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em] xl:text-2xl text-[#0b1a24] no-underline hover:text-brand">{{ site.contact.email }}</a></dd></div>{{/ if }}
        {{# if site.contact.phone }}<div class="grid gap-1 border-b border-[#0b1a24]/15 py-6 sm:grid-cols-[9rem_1fr]"><dt class="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66] sm:pt-2">Phone</dt><dd><a href="tel:{{ site.contact.phone }}" class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em] xl:text-2xl text-[#0b1a24] no-underline hover:text-brand">{{ site.contact.phone }}</a></dd></div>{{/ if }}
        {{# if site.contact.address }}<div class="grid gap-1 border-b border-[#0b1a24]/15 py-6 sm:grid-cols-[9rem_1fr]"><dt class="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66] sm:pt-2">Office</dt><dd class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em] xl:text-2xl">{{ site.contact.address }}</dd></div>{{/ if }}
        {{# if site.contact.hours }}<div class="grid gap-1 border-b border-[#0b1a24]/15 py-6 sm:grid-cols-[9rem_1fr]"><dt class="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66] sm:pt-2">Hours</dt><dd class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em] xl:text-2xl">{{ site.contact.hours }}</dd></div>{{/ if }}
        <div class="grid gap-1 border-b border-[#0b1a24]/15 py-6 sm:grid-cols-[9rem_1fr]"><dt class="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#4b5b66] sm:pt-2">Giving</dt><dd><a href="/donate.html" class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em] xl:text-2xl text-[#0b1a24] underline decoration-brand decoration-2 underline-offset-[6px] hover:text-brand">Ways to give →</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="relative bg-[#0b1a24] text-white">
  <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
    <div aria-hidden="true" class="absolute inset-y-0 left-5 w-px bg-brand sm:left-8"></div>
    <div class="py-20 pl-6 sm:py-24 sm:pl-12">
      <p class="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/60">Who to ask</p>
      <ul class="mt-10 grid gap-px bg-white/15 md:grid-cols-3">
        <li class="bg-[#0b1a24] py-8 md:pr-8"><p class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-5xl font-bold leading-none text-brand [font-stretch:75%]">A</p><h2 class="mt-5 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em] xl:text-2xl">Partners</h2><p class="mt-2 text-white/70">Are you a community organisation looking for long-term support? Tell us about your work.</p></li>
        <li class="bg-[#0b1a24] py-8 md:px-8"><p class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-5xl font-bold leading-none text-brand [font-stretch:75%]">B</p><h2 class="mt-5 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em] xl:text-2xl">Companies and trusts</h2><p class="mt-2 text-white/70">Interested in co-funding a programme? <a href="/get-involved.html" class="font-semibold text-white underline decoration-brand decoration-2 underline-offset-4">See how partnerships work</a>.</p></li>
        <li class="bg-[#0b1a24] py-8 md:pl-8"><p class="[font-family:Bricolage_Grotesque,Geist,sans-serif] text-5xl font-bold leading-none text-brand [font-stretch:75%]">C</p><h2 class="mt-5 [font-family:Bricolage_Grotesque,Geist,sans-serif] text-xl font-bold tracking-[-0.02em] xl:text-2xl">Accounts</h2><p class="mt-2 text-white/70">Our audited figures are summarised on <a href="/impact.html" class="font-semibold text-white underline decoration-brand decoration-2 underline-offset-4">Impact</a>. Ask us for the full report.</p></li>
      </ul>
    </div>
  </div>
</section>
