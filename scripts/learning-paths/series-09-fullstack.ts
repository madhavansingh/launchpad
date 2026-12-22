import type { LearningPathSeed } from './types.ts';

export const SERIES_09_FULLSTACK: LearningPathSeed = {
  id: 'path-fullstack-90',
  slug: 'full-stack-web-development',
  seriesNumber: 9,
  title: 'Full-Stack Web Development',
  shortTitle: 'Full-Stack Web (90 Days)',
  category: 'Web Dev',
  badge: 'Flagship Track',
  description:
    'Go from how a browser resolves a URL to designing, testing, securing, and deploying a complete TypeScript, React, Node.js, Express, and SQL application.',
  overview:
    'This 90-day day-by-day curriculum builds genuine full-stack fluency across 20 structured modules. You start with web fundamentals, semantic HTML, modern CSS, and responsive layout before moving deeply into JavaScript internals, browser APIs, async control flow, and strict TypeScript. From there you design modular React applications, build clean HTTP APIs in Node.js and Express, query relational databases with SQL, implement hardened authentication, write automated tests, ship to production, profile security and performance, and deliver a complete capstone product.',
  durationDays: 90,
  estimatedHours: 105,
  level: 'Beginner to Intermediate',
  language: 'TypeScript & SQL',
  isDayByDay: true,
  prerequisites: [
    'Comfort using a code editor, browser DevTools, and basic terminal navigation.',
    'Basic programming literacy (variables, loops, functions, and conditionals in any language).',
    'No prior frontend, backend, or SQL experience required.',
  ],
  learningObjectives: [
    'Build accessible, responsive interfaces with semantic HTML, modern CSS Grid/Flexbox, and TypeScript-typed React components.',
    'Design, validate, and document RESTful HTTP APIs using Node.js and Express with structured error handling.',
    'Model normalized relational schemas and write accurate JOIN, aggregation, subquery, CTE, and window-function SQL queries.',
    'Implement secure session/token authentication, role-based authorization, input validation, and core web security defenses.',
    'Test, debug, containerize, deploy, and performance-profile a production-ready full-stack capstone application.',
  ],
  expectedOutcomes: [
    'Ability to trace an end-to-end request across DNS, TLS, reverse proxy, React client, Express API, and SQL database.',
    'A reusable full-stack project template with strict TypeScript, automated tests, migrations, and environment hygiene.',
    'Confidence debugging CORS errors, stale React closures, race conditions, N+1 SQL queries, and auth edge cases.',
  ],
  completionCriteria: [
    'Complete all 90 daily lessons and checkpoints across the 20 modules.',
    'Pass the linked SQL Sandbox queries covering filtering, grouping, joins, CTEs, and window functions.',
    'Ship and self-audit the 4-day capstone full-stack application with tests, documentation, and security checks.',
  ],
  targetRoles: ['Full-Stack Developer', 'Frontend Engineer', 'Backend Engineer', 'Product Engineer'],
  targetGoals: ['Web Fundamentals', 'React & TypeScript', 'Node.js & SQL APIs', 'Capstone Portfolio Build'],
  recommendedOrder: 9,
  featured: true,
  modules: [
    {
      id: 'lp-s09-m01',
      orderIndex: 1,
      title: 'Web Fundamentals',
      dayRange: 'Days 1–4',
      summary: 'Trace how browsers, DNS, TCP/TLS, HTTP, and rendering engines turn a URL into an interactive page.',
      estimatedMinutes: 240,
      assessmentNote: 'Trace one real page load in browser DevTools Network tab from DNS lookup through DOMContentLoaded.',
      lessons: [
        {
          id: 'lp-s09-d01',
          orderIndex: 1,
          dayNumber: 1,
          title: 'How the Web Works: URLs, DNS & IP Routing',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Decompose any URL and explain how DNS resolves a human-readable domain to an IP address.',
          explanation:
            'Every web request starts by parsing a URL into scheme, host, port, path, query string, and hash fragment—notice that the fragment stays strictly inside the browser and is never sent to the server. Next, the operating system checks its local cache and `/etc/hosts` before querying a recursive DNS resolver, which walks root, TLD, and authoritative nameservers to return an IPv4 (`A`) or IPv6 (`AAAA`) record. Understanding DNS TTL caching explains why domain migrations propagate gradually and why misconfigured records cause intermittent outages across regions.',
          keyConcepts: [
            'URL anatomy: scheme, host, port, path, query parameters, and client-only fragment',
            'Recursive vs authoritative DNS resolution and TTL-based caching',
            'Core record types: A, AAAA, CNAME, MX, and TXT',
            'Client-server request/response model over TCP/IP sockets',
          ],
          examples: [
            {
              title: 'Inspecting DNS & URL Parsing in the Terminal',
              body: 'Parse a full URL using Node’s WHATWG `URL` constructor and inspect the resolved DNS record.',
              language: 'typescript',
              code: `const target = new URL('https://api.example.com:443/v1/courses?track=fullstack&page=2#syllabus');
console.log({
  protocol: target.protocol,   // "https:"
  hostname: target.hostname,   // "api.example.com"
  port: target.port,           // "" (default 443 omitted)
  pathname: target.pathname,   // "/v1/courses"
  search: target.searchParams.get('track'), // "fullstack"
  hash: target.hash,           // "#syllabus" (never hits server)
});`,
              explanation:
                'Always prefer the standard `URL` and `URLSearchParams` APIs over fragile regex or string concatenation, which frequently corrupt encodings or introduce open-redirect bugs.',
            },
          ],
          practiceTask:
            'Write a small TypeScript utility `summarizeUrl(raw: string)` that validates input with `new URL()`, rejects non-HTTP(S) schemes like `javascript:`, and prints each component alongside sorted query keys.',
          commonMistakes: [
            'Assuming the `#fragment` reaches backend route handlers or server access logs.',
            'Constructing URLs with template literals instead of `URLSearchParams`, causing unencoded `&` or spaces to split query values.',
            'Ignoring DNS TTL when debugging why a newly updated domain still points at an old server.',
          ],
          quickRevision: [
            'Which part of a URL is never transmitted in an HTTP request?',
            'What is the difference between a `CNAME` record and an `A` record?',
            'Why can two users see different IPs for the same domain immediately after a DNS change?',
          ],
          completionTask: 'Run `summarizeUrl` on 4 test URLs (including one malformed string and one `javascript:` URL) and verify safe rejection.',
          refLessonId: 'csf-cn-dns',
          resources: [
            { type: 'lesson', label: 'DNS (Domain Name System)', refId: 'csf-cn-dns' },
            { type: 'lesson', label: 'TCP/UDP, DNS, HTTP/HTTPS & TLS', refId: 'les-cs-cn' },
          ],
        },
        {
          id: 'lp-s09-d02',
          orderIndex: 2,
          dayNumber: 2,
          title: 'TCP Handshake, TLS Encryption & HTTPS',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Explain how reliable transport and TLS protect web traffic against eavesdropping and tampering.',
          explanation:
            'Before a browser sends a single byte of HTTP over HTTPS, it establishes a reliable byte stream via TCP’s three-way handshake (`SYN`, `SYN-ACK`, `ACK`) and negotiates encrypted identity through TLS. During the TLS handshake, the server presents an X.509 certificate signed by a trusted Certificate Authority, proving hostname ownership while both sides derive ephemeral session keys via Diffie-Hellman key exchange. Asymmetric cryptography handles identity and key agreement, while fast symmetric AEAD ciphers encrypt actual payloads. HTTP/2 multiplexes many requests over one connection, reducing handshake latency.',
          keyConcepts: [
            'TCP three-way handshake and reliable ordered packet delivery',
            'TLS certificate chain validation, hostname matching, and expiration',
            'Hybrid cryptography: asymmetric key exchange paired with symmetric bulk encryption',
            'HTTPS protects confidentiality, integrity, and server authenticity',
          ],
          examples: [
            {
              title: 'Inspecting Handshake Timing Phases',
              body: 'Sample navigation timing in the browser console to measure DNS, TCP, TLS, and TTFB costs.',
              language: 'javascript',
              code: `const [nav] = performance.getEntriesByType('navigation');
console.table({
  dnsMs: Math.round(nav.domainLookupEnd - nav.domainLookupStart),
  tcpMs: Math.round(nav.connectEnd - nav.secureConnectionStart || nav.connectEnd - nav.connectStart),
  tlsMs: nav.secureConnectionStart > 0 ? Math.round(nav.connectEnd - nav.secureConnectionStart) : 0,
  ttfbMs: Math.round(nav.responseStart - nav.requestStart),
});`,
              explanation:
                'Separating connection setup from Time To First Byte (TTFB) tells you immediately whether a slow load is a networking problem or slow backend code.',
            },
          ],
          practiceTask:
            'Open DevTools Network tab on a local or sample HTTPS page, disable cache, reload, and record DNS lookup, TCP connect, TLS negotiation, waiting (TTFB), and content download timings in a short diagnostic note.',
          commonMistakes: [
            'Disabling TLS verification (`rejectUnauthorized: false`) in production clients to silence certificate errors.',
            'Confusing encryption with authorization—HTTPS hides payloads in transit, but still requires server-side auth checks.',
            'Ignoring HTTP/1.1 connection churn when loading dozens of small assets from separate subdomains.',
          ],
          quickRevision: [
            'Why does TLS use asymmetric cryptography only during the handshake rather than for every HTTP body?',
            'What are the three security guarantees HTTPS provides?',
            'What does a high TTFB with near-zero DNS/TLS time usually indicate?',
          ],
          completionTask: 'Document one full waterfall breakdown distinguishing connection overhead from backend response latency.',
          refLessonId: 'csf-cn-ssl-tls',
          resources: [
            { type: 'lesson', label: 'SSL/TLS Handshake', refId: 'csf-cn-ssl-tls' },
            { type: 'lesson', label: 'TCP 3-Way Handshake & Termination', refId: 'csf-cn-tcp-handshake-termination' },
          ],
        },
        {
          id: 'lp-s09-d03',
          orderIndex: 3,
          dayNumber: 3,
          title: 'HTTP Messages, Verbs, Headers & Status Codes',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Read and construct raw HTTP/1.1 requests and responses using accurate methods and status codes.',
          explanation:
            'HTTP is a stateless text-framed protocol (binary-framed in HTTP/2 and HTTP/3) where every request contains a method, target path, headers, and an optional body, and every response returns a numeric status code, headers, and body. Choosing semantically accurate methods matters because caches, proxies, and browsers treat `GET` as safe and `PUT`/`DELETE` as idempotent, whereas `POST` may trigger non-idempotent side effects if retried blindly. Headers carry negotiation, caching, authentication, and content-type metadata that govern how intermediaries handle the message.',
          keyConcepts: [
            'Safe vs idempotent HTTP methods (`GET`, `HEAD`, `PUT`, `DELETE`, `PATCH`, `POST`)',
            'Status code families: `2xx` success, `3xx` redirects, `4xx` client errors, `5xx` server errors',
            'Essential headers: `Content-Type`, `Accept`, `Authorization`, `Cache-Control`, `Set-Cookie`',
            'Statelessness means every request carries the context needed to process it',
          ],
          examples: [
            {
              title: 'Raw HTTP Request and Response Exchange',
              body: 'Inspecting how JSON payloads and cache headers travel on the wire.',
              language: 'http',
              code: `POST /api/tasks HTTP/1.1
Host: api.example.com
Content-Type: application/json
Accept: application/json
Authorization: Bearer <token>

{"title":"Ship Day 3 HTTP notes","done":false}

HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8
Location: /api/tasks/42
Cache-Control: no-store

{"id":42,"title":"Ship Day 3 HTTP notes","done":false}`,
              explanation:
                'Returning `201 Created` with a `Location` header tells clients where the newly persisted resource lives, while `Cache-Control: no-store` prevents shared proxies from caching private write responses.',
            },
          ],
          practiceTask:
            'Create a cheat table of 10 API actions (list items, fetch missing ID, create record, validation failure, unauthenticated call, forbidden role, rate limited, server crash, update full record, partial patch) and map each to method + exact status code.',
          commonMistakes: [
            'Returning HTTP `200 OK` with `{ "error": "Unauthorized" }` in the body, breaking HTTP clients, caches, and monitoring alerts.',
            'Using `GET` requests for destructive actions like `/delete-user?id=5`, allowing prefetchers or crawlers to mutate state.',
            'Forgetting `Content-Type: application/json`, causing servers to leave `req.body` empty or unparsed.',
          ],
          quickRevision: [
            'Explain the difference between `401 Unauthorized` and `403 Forbidden`.',
            'Why is `PUT` idempotent while `POST` generally is not?',
            'When should you return `204 No Content` versus `200 OK`?',
          ],
          completionTask: 'Save your 10-row HTTP contract table and verify every `4xx` vs `5xx` distinction accurately reflects fault ownership.',
          refLessonId: 'csf-cn-http-https',
          resources: [
            { type: 'lesson', label: 'HTTP/HTTPS', refId: 'csf-cn-http-https' },
            { type: 'lesson', label: 'HTTP Status Codes', refId: 'csf-rest-api-http-status-codes' },
          ],
        },
        {
          id: 'lp-s09-d04',
          orderIndex: 4,
          dayNumber: 4,
          title: 'How Browsers Render Pages: Critical Rendering Path',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Explain DOM, CSSOM, render tree, layout, paint, and composite phases and prevent render blocking.',
          explanation:
            'When HTML arrives as a stream of bytes, the browser tokenizes it into the DOM tree while fetching CSS to build the CSSOM—both trees are merged into the Render Tree containing only visible nodes. Next, Layout calculates exact box geometry, Paint rasterizes pixels into layers, and Composite merges layers on the GPU. Classic `<script>` tags without `defer` or `async` pause HTML parsing immediately because JavaScript can mutate DOM and CSSOM. Understanding which CSS properties trigger Layout versus only Composite lets you build smooth 60 fps interfaces.',
          keyConcepts: [
            'HTML → DOM, CSS → CSSOM, combined → Render Tree → Layout → Paint → Composite',
            'Render-blocking CSS in `<head>` vs parser-blocking scripts',
            '`defer` executes in document order after parsing; `async` runs whenever downloaded',
            'Animating `transform` and `opacity` skips expensive Layout and Paint steps',
          ],
          examples: [
            {
              title: 'Non-Blocking Script Loading in HTML',
              body: 'Compare script loading modes so heavy bundles never stall initial text paint.',
              language: 'html',
              code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="/styles/main.css" />
    <!-- Downloads in parallel; runs in order after HTML parsing completes -->
    <script src="/js/vendor.js" defer></script>
    <script src="/js/app.js" defer></script>
    <!-- Independent analytics script; executes whenever ready -->
    <script src="/js/metrics.js" async></script>
  </head>
  <body>
    <main><h1>Critical Rendering Path Demo</h1></main>
  </body>
</html>`,
              explanation:
                'Using `defer` gives you deterministic execution order and guarantees the DOM is ready without wrapping code at the bottom of `<body>`.',
            },
          ],
          practiceTask:
            'Build a single HTML page containing an inline animation that moves a box using `left` (triggers Layout) alongside a second box moved with `transform: translateX()` (Composite only). Record a 2-second DevTools Performance trace comparing Layout/Paint work.',
          commonMistakes: [
            'Putting synchronous analytics or chat scripts in `<head>` without `async` or `defer`, delaying First Contentful Paint.',
            'Animating `width`, `height`, `top`, or `left` continuously instead of GPU-friendly `transform`.',
            'Omitting `width` and `height` attributes on images, causing Cumulative Layout Shift when assets finish downloading.',
          ],
          quickRevision: [
            'Why does a node with `display: none` vanish from the Render Tree while `visibility: hidden` stays?',
            'When would you pick `defer` over `async`?',
            'Which rendering stage runs when you animate `opacity`?',
          ],
          completionTask: 'Capture screenshots or notes showing reduced Layout events in the `transform` version of your demo.',
        },
      ],
    },
    {
      id: 'lp-s09-m02',
      orderIndex: 2,
      title: 'HTML',
      dayRange: 'Days 5–8',
      summary: 'Author semantic, accessible, and SEO-friendly HTML5 documents, structured forms, media, and keyboard-first UI.',
      estimatedMinutes: 240,
      assessmentNote: 'Validate one multi-section HTML page with zero heading skips, proper form labels, and full keyboard tab navigation.',
      lessons: [
        {
          id: 'lp-s09-d05',
          orderIndex: 5,
          dayNumber: 5,
          title: 'Semantic HTML5 Document Structure & Landmarks',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Replace generic `<div>` wrappers with meaningful HTML5 landmarks and logical heading hierarchies.',
          explanation:
            'Semantic HTML communicates structure and intent to browsers, screen readers, search indexers, and fellow engineers—far beyond visual styling. Elements like `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, and `<footer>` expose ARIA landmark roles automatically so assistive technology users can jump straight to primary content. Heading levels (`<h1>` through `<h6>`) form an outline of the page and should never skip levels purely to get smaller font sizes; CSS handles typography, HTML handles meaning.',
          keyConcepts: [
            'Document landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`',
            'One clear `<h1>` per page view and strictly sequential heading hierarchy',
            '`<article>` for self-contained distributable items vs `<section>` for thematic groupings',
            'Metadata essentials: `lang`, `charset`, `viewport`, `<title>`, and skip-to-content link',
          ],
          examples: [
            {
              title: 'Accessible Blog Article Skeleton',
              body: 'A complete semantic layout with skip link and proper landmark nesting.',
              language: 'html',
              code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Understanding HTTP Caching</title>
  </head>
  <body>
    <a href="#main-content" class="skip-link">Skip to content</a>
    <header>
      <nav aria-label="Primary">
        <a href="/">Home</a>
        <a href="/guides">Guides</a>
      </nav>
    </header>
    <main id="main-content">
      <article>
        <h1>Understanding HTTP Caching</h1>
        <section>
          <h2>Freshness &amp; ETag Validation</h2>
          <p>Cache headers cut repeat bandwidth and reduce backend load.</p>
        </section>
      </article>
      <aside aria-label="Related guides">
        <h2>Related Reading</h2>
      </aside>
    </main>
    <footer><p>Example Engineering Notes</p></footer>
  </body>
</html>`,
              explanation:
                'Providing `aria-label` when multiple `<nav>` or `<aside>` landmarks exist lets screen-reader users distinguish primary navigation from sidebars instantly.',
            },
          ],
          practiceTask:
            'Take a messy `<div>`-soup layout (header, sidebar, 3 cards, footer) and rewrite it cleanly using semantic HTML5 landmarks, one `<h1>`, sequential `<h2>`/`<h3>`, and a working skip link.',
          commonMistakes: [
            'Choosing heading tags for visual font size instead of document outline hierarchy.',
            'Using `<div onclick="...">` for clickable controls instead of native `<button>` or `<a href>`, breaking keyboard focus and screen readers.',
            'Forgetting the `lang` attribute on `<html>`, causing screen readers to mispronounce text.',
          ],
          quickRevision: [
            'When should you use `<button>` versus `<a href>`?',
            'Why should `<main>` appear once per active page landmark tree?',
            'What is the difference between `<article>` and `<section>`?',
          ],
          completionTask: 'Inspect the Accessibility Tree in browser DevTools and verify every landmark and heading level reads logically.',
        },
        {
          id: 'lp-s09-d06',
          orderIndex: 6,
          dayNumber: 6,
          title: 'HTML Forms, Validation & Input Semantics',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Build accessible forms with linked labels, appropriate input types, and native constraint validation.',
          explanation:
            'Forms are the primary data-entry contract of web applications, and native HTML gives you substantial usability and mobile UX for free. Pairing `<label for="email">` with `<input id="email">` enlarges the hit target and announces the field name to assistive tech; placeholders vanish once typing starts and never replace labels. Using proper `type` (`email`, `url`, `number`, `date`) and `autocomplete` hints triggers tailored mobile keyboards and password managers. Client-side constraints like `required`, `minlength`, and `pattern` improve feedback immediately, though servers must always re-validate every field.',
          keyConcepts: [
            'Explicit `<label for="...">` bindings plus `<fieldset>` and `<legend>` for grouped controls',
            'Semantic input types and `autocomplete` attributes for mobile and autofill ergonomics',
            'Constraint validation API (`required`, `minlength`, `type="email"`, `checkValidity()`)',
            'Client validation is UX; server validation is security',
          ],
          examples: [
            {
              title: 'Accessible Registration Form',
              body: 'Grouped controls with linked error hints via `aria-describedby`.',
              language: 'html',
              code: `<form action="/api/register" method="post" novalidate>
  <fieldset>
    <legend>Create your account</legend>
    <label for="full-name">Full name</label>
    <input id="full-name" name="fullName" type="text" autocomplete="name" required minlength="2" />

    <label for="work-email">Email address</label>
    <input id="work-email" name="email" type="email" autocomplete="email" required aria-describedby="email-help" />
    <small id="email-help">Used only for sign-in and verification.</small>

    <label for="password">Password</label>
    <input id="password" name="password" type="password" autocomplete="new-password" required minlength="12" />
  </fieldset>
  <button type="submit">Create account</button>
</form>`,
              explanation:
                'Setting `name` attributes matches payload keys cleanly when reading `new FormData(form)`, and `aria-describedby` links helper text directly to the control.',
            },
          ],
          practiceTask:
            'Build a feedback form with text, email, category `<select>`, priority radio buttons inside `<fieldset>/<legend>`, message `<textarea>`, and consent checkbox. Confirm every label focuses its input when clicked.',
          commonMistakes: [
            'Using `placeholder` text instead of a visible `<label>`, destroying usability once a user types or uses autofill.',
            'Omitting `type="button"` on non-submit buttons inside a `<form>`, causing accidental form submissions.',
            'Trusting HTML `maxlength` or `min` checks as sufficient without repeating validation on the server.',
          ],
          quickRevision: [
            'Why does `<button>` inside a `<form>` default to `type="submit"`?',
            'What accessibility problem does using `placeholder` as a label create?',
            'How do `<fieldset>` and `<legend>` help screen-reader users on radio groups?',
          ],
          completionTask: 'Complete and submit the feedback form using only the keyboard (`Tab`, `Shift+Tab`, `Space`, `Enter`).',
        },
        {
          id: 'lp-s09-d07',
          orderIndex: 7,
          dayNumber: 7,
          title: 'Media, Responsive Images, Tables & Disclosure Elements',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Embed images, tabular data, and native interactive elements (`<details>`, `<dialog>`) cleanly.',
          explanation:
            'Rich web pages need crisp media, readable data tables, and lightweight interactive chrome without shipping bloated JavaScript. Adding `width`, `height`, `loading="lazy"` (for below-the-fold images), and `srcset`/`sizes` lets browsers reserve layout space and pick appropriately sized image variants. For real tabular data, `<table>` paired with `<caption>`, `<thead>`, `<tbody>`, and `<th scope="col">` preserves row-column relationships for keyboard and screen-reader navigation. Native `<details>/<summary>` and `<dialog>` elements deliver accessible disclosure panels and modal focus behavior straight from the platform.',
          keyConcepts: [
            'Meaningful `alt` text for informative images vs empty `alt=""` for decorative images',
            'Responsive image delivery with `srcset`, `sizes`, `<picture>`, and explicit dimensions',
            'Accessible data tables using `<caption>`, `<thead>`, `<tbody>`, and `scope`',
            'Native `<details>/<summary>` accordions and `<dialog>` modal semantics',
          ],
          examples: [
            {
              title: 'Data Table with Scope & Lazy Responsive Image',
              body: 'Prevent layout shift and keep tabular relationships explicit.',
              language: 'html',
              code: `<figure>
  <img
    src="/images/architecture-800.webp"
    srcset="/images/architecture-400.webp 400w, /images/architecture-800.webp 800w"
    sizes="(max-width: 600px) 100vw, 600px"
    width="800"
    height="450"
    loading="lazy"
    alt="Three-tier web architecture showing browser, API server, and PostgreSQL database"
  />
  <figcaption>Figure 1: Request flow across client, API, and database.</figcaption>
</figure>

<table>
  <caption>Module Schedule</caption>
  <thead>
    <tr><th scope="col">Module</th><th scope="col">Days</th><th scope="col">Focus</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">HTML</th><td>5–8</td><td>Semantics &amp; A11y</td></tr>
    <tr><th scope="row">CSS</th><td>9–13</td><td>Layout &amp; Tokens</td></tr>
  </tbody>
</table>`,
              explanation:
                'Providing intrinsic `width` and `height` lets the browser compute aspect ratio immediately before image bytes arrive, eliminating layout jumps.',
            },
          ],
          practiceTask:
            'Add a project spec table, a `<figure>` image with explicit aspect ratio, and a native FAQ section built from 3 `<details>/<summary>` blocks without writing any JavaScript.',
          commonMistakes: [
            'Putting `loading="lazy"` on the hero above-the-fold image, delaying Largest Contentful Paint.',
            'Using `<table>` for multi-column page layout instead of CSS Grid or Flexbox.',
            'Writing `alt="image of chart"` instead of summarizing the insight the chart actually communicates.',
          ],
          quickRevision: [
            'When should an `<img>` use `alt=""` instead of descriptive text?',
            'Why should above-the-fold hero images skip `loading="lazy"`?',
            'What native attributes associate table headers with data cells?',
          ],
          completionTask: 'Verify zero layout shift on image load and keyboard toggle of all 3 `<details>` elements.',
        },
        {
          id: 'lp-s09-d08',
          orderIndex: 8,
          dayNumber: 8,
          title: 'HTML Accessibility Audit & Mini Landing Page',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Assemble and audit a complete multi-section HTML page with zero accessibility regressions.',
          explanation:
            'Building accessible HTML is much cheaper up front than retrofitting ARIA later. Today combines landmarks, heading hierarchy, forms, tables, and media into a single unstyled content-first landing page—proving the document reads clearly even without CSS loaded. You will also learn the first rule of ARIA: prefer native HTML elements over manually bolting on `role` and keyboard listeners, and reserve `aria-live="polite"` for dynamic status updates like form confirmation messages.',
          keyConcepts: [
            'Content-first HTML ensures readability even before stylesheets load',
            'First rule of ARIA: native HTML semantics beat custom `role` hacks',
            'Visible focus indicators, logical tab order, and zero positive `tabindex` values',
            '`aria-live="polite"` announces asynchronous status messages cleanly',
          ],
          examples: [
            {
              title: 'Accessible Status Region & Skip Link Pattern',
              body: 'Notify screen readers after form submission without stealing focus.',
              language: 'html',
              code: `<main id="content">
  <h1>Study Group Sign-Up</h1>
  <form id="signup-form">
    <label for="member-email">Email</label>
    <input id="member-email" type="email" required />
    <button type="submit">Join cohort</button>
  </form>
  <p id="form-status" role="status" aria-live="polite"></p>
</main>`,
              explanation:
                'Using `role="status"` with `aria-live="polite"` lets assistive tech read the confirmation message once the user finishes their current action.',
            },
          ],
          practiceTask:
            'Build a clean semantic HTML landing page for a developer study cohort (header nav, hero, curriculum table, FAQ `<details>`, and RSVP form), then audit it strictly with keyboard navigation and DevTools Accessibility panel.',
          commonMistakes: [
            'Setting `tabindex="1"`, `tabindex="2"`, etc., which scrambles natural DOM tab order for keyboard users.',
            'Adding redundant or incorrect ARIA roles like `<button role="heading">` that conflict with native behavior.',
            'Hiding labels with `display: none`, which also hides them from screen readers (use a visually-hidden utility class instead).',
          ],
          quickRevision: [
            'What is the first rule of ARIA?',
            'Why should positive `tabindex` values be avoided?',
            'How does `display: none` differ from a visually-hidden `.sr-only` class?',
          ],
          completionTask: 'Save your semantic HTML page with zero skipped headings, zero unlabeled inputs, and clean tab flow from top to bottom.',
        },
      ],
    },
    {
      id: 'lp-s09-m03',
      orderIndex: 3,
      title: 'CSS',
      dayRange: 'Days 9–13',
      summary: 'Master the cascade, box model, custom properties, Flexbox, CSS Grid, and maintainable styling architecture.',
      estimatedMinutes: 300,
      assessmentNote: 'Style your Day 8 HTML page using design tokens, Flexbox navigation, CSS Grid sections, and clean focus states.',
      lessons: [
        {
          id: 'lp-s09-d09',
          orderIndex: 9,
          dayNumber: 9,
          title: 'Cascade, Specificity, Inheritance & Box Model',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Predict which CSS rule wins and control element sizing reliably with `box-sizing: border-box`.',
          explanation:
            'CSS resolves conflicting declarations through the cascade: origin and `!important`, cascade layers (`@layer`), inline styles, selector specificity `(ID, class/attribute/pseudo-class, element)`, and finally source order. Understanding specificity keeps you out of `!important` wars—flat single-class selectors are far easier to override and reason about than deeply nested descendant chains. Equally fundamental is the box model: setting `box-sizing: border-box` globally ensures declared widths include padding and border, preventing subtle overflow bugs across grids and forms.',
          keyConcepts: [
            'Cascade priority order: layers, inline styles, specificity tuple `(id, class, type)`, source order',
            'Inherited properties (typography, `color`) vs non-inherited layout properties (`margin`, `border`, `padding`)',
            '`box-sizing: border-box` vs default `content-box` math',
            'Vertical margin collapsing between adjacent block siblings',
          ],
          examples: [
            {
              title: 'Minimal Modern CSS Reset & Specificity Comparison',
              body: 'Predictable box sizing and sane media defaults with zero specificity bloat.',
              language: 'css',
              code: `*, *::before, *::after {
  box-sizing: border-box;
}

img, picture, svg, video {
  display: block;
  max-width: 100%;
}

/* Specificity (0, 1, 0) — easy to override */
.card {
  padding: 1.5rem;
  border: 1px solid #d4d4d8;
  border-radius: 0.5rem;
}

/* Specificity (0, 2, 0) — beats .card cleanly without !important */
.card.card--featured {
  border-color: #2563eb;
}`,
              explanation:
                'Keeping selectors flat at `(0, 1, 0)` and `(0, 2, 0)` avoids cascading surprises when a project grows past dozens of components.',
            },
          ],
          practiceTask:
            'Calculate the exact specificity tuple for 6 selectors (`p`, `.nav a`, `#header .btn`, `button[disabled]:hover`, `.card > h2`, `ul li.active a`) and confirm your predictions in DevTools Styles panel.',
          commonMistakes: [
            'Reaching for `!important` to fix a specificity battle instead of flattening selectors or adopting `@layer`.',
            'Forgetting `border-box`, causing a `width: 100%; padding: 24px` box to overflow its parent horizontally.',
            'Using IDs (`#sidebar .title`) for routine styling, making reuse and state overrides painful.',
          ],
          quickRevision: [
            'Which selector wins: `#card` `(1,0,0)` or ten chained classes `(0,10,0)`?',
            'Why does setting `width: 100%` plus `padding: 16px` overflow under `content-box`?',
            'Which CSS properties inherit by default from parent to child?',
          ],
          completionTask: 'Add the modern reset to your stylesheet and verify every card box measures its exact declared width in DevTools.',
        },
        {
          id: 'lp-s09-d10',
          orderIndex: 10,
          dayNumber: 10,
          title: 'Design Tokens, Color Contrast & Typography Scale',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Define semantic CSS custom properties, legible typographic hierarchy, and WCAG-compliant contrast.',
          explanation:
            'Hardcoding hex codes and magic pixel values across fifty selectors guarantees drift and makes dark mode painful. CSS custom properties (`--color-surface`, `--space-4`, `--text-lg`) cascade natively at runtime, letting you separate primitive palette tokens from semantic UI roles. For readability, constrain long prose lines to `60ch–72ch`, use generous line-height (`1.5–1.65` for body, `1.1–1.25` for headings), and verify text-to-background contrast meets at least 4.5:1 for normal text and 3:1 for large text and UI borders.',
          keyConcepts: [
            'Semantic CSS custom properties (`:root` tokens + runtime theme overrides)',
            'Readable measure (`max-width: 65ch`), fluid type with `clamp()`, and unitless `line-height`',
            'Relative units (`rem`, `em`, `ch`) vs rigid pixels (`px`) so user font-size preferences work',
            'WCAG contrast thresholds: 4.5:1 normal text, 3:1 large text & focus outlines',
          ],
          examples: [
            {
              title: 'Semantic Token System with Automatic Dark Mode',
              body: 'Swap surfaces and inks at the token layer without duplicating component rules.',
              language: 'css',
              code: `:root {
  --bg: #ffffff;
  --surface: #f8fafc;
  --ink: #0f172a;
  --muted: #475569;
  --accent: #1d4ed8;
  --space-sm: 0.75rem;
  --space-md: 1.5rem;
  --font-body: system-ui, -apple-system, sans-serif;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f172a;
    --surface: #1e293b;
    --ink: #f8fafc;
    --muted: #cbd5e1;
    --accent: #60a5fa;
  }
}

body {
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
  line-height: 1.6;
}

.prose p { max-width: 65ch; }
h1 { font-size: clamp(2rem, 4vw, 3.25rem); line-height: 1.15; }`,
              explanation:
                'Unitless `line-height: 1.6` scales proportionally with each element’s own `font-size`, whereas fixed `line-height: 24px` crushes large headings.',
            },
          ],
          practiceTask:
            'Author a `tokens.css` file defining colors, spacing scale, radii, font sizes, and a light/dark theme toggle using `[data-theme="dark"]`, checking every ink/background pairing for >= 4.5:1 contrast.',
          commonMistakes: [
            'Setting `html { font-size: 10px }` or fixed pixel body sizes, overriding user browser accessibility scaling.',
            'Using faint gray-on-white body copy that fails readability in bright daylight.',
            'Setting fixed pixel `line-height` that causes heading lines to collide when text wraps.',
          ],
          quickRevision: [
            'Why prefer `rem` over `px` for font sizes and spacing?',
            'What is the difference between a primitive token (`--blue-600`) and a semantic token (`--accent`)?',
            'What maximum line length keeps paragraphs effortless to scan?',
          ],
          completionTask: 'Apply `tokens.css` to your landing page and verify zero hardcoded hex values remain inside component selectors.',
        },
        {
          id: 'lp-s09-d11',
          orderIndex: 11,
          dayNumber: 11,
          title: 'One-Dimensional Layouts with Flexbox',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Align headers, toolbars, cards, and form rows predictably along main and cross axes with Flexbox.',
          explanation:
            'Flexbox excels at one-dimensional layout—distributing items along a single row or column while adapting gracefully to unknown content lengths. Knowing the difference between the main axis (`justify-content`) and cross axis (`align-items`) unlocks 90% of alignment tasks, especially when `flex-direction: column` flips them. The `flex` shorthand (`grow shrink basis`) controls how leftover space is shared or reclaimed, and setting `min-width: 0` on flex children prevents long unbroken URLs or code snippets from blowing out containers.',
          keyConcepts: [
            'Main axis (`justify-content`) vs cross axis (`align-items`, `align-self`)',
            '`flex: 1 1 0` vs `flex: 0 0 auto` and avoiding accidental shrinking of icons/badges',
            '`gap` replaces fragile sibling margins inside navbars and button rows',
            'Using `min-width: 0` so ellipsis truncation and code blocks behave inside flex items',
          ],
          examples: [
            {
              title: 'Navbar & Equal-Height Card Footer Pattern',
              body: 'Pin action links to the bottom of variable-length cards cleanly.',
              language: 'css',
              code: `.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.card-flex {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card-flex__body {
  flex: 1;         /* grows to absorb spare height */
  min-width: 0;    /* allows long text/truncation inside flex items */
}

.card-flex__cta {
  align-self: flex-start;
}`,
              explanation:
                'Setting `flex: 1` on the card body pushes the footer CTA down to a consistent baseline even when sibling cards contain two versus five lines of text.',
            },
          ],
          practiceTask:
            'Build three Flexbox patterns without absolute positioning: (1) a sticky top navbar with brand left, links center, CTA right; (2) a media object with fixed avatar and truncated title; (3) a centered empty-state card.',
          commonMistakes: [
            'Forgetting `flex-shrink: 0` on avatars or SVG icons, causing them to squish into ovals next to long text.',
            'Trying to build complex 2D dashboard grids with nested Flexbox rows and manual percentage widths.',
            'Missing `min-width: 0` on a flex child containing `overflow: hidden; text-overflow: ellipsis`.',
          ],
          quickRevision: [
            'When `flex-direction` becomes `column`, what axis does `justify-content` control?',
            'Why does `text-overflow: ellipsis` often fail inside a flex item?',
            'What advantage does `gap` have over `margin-right` on flex siblings?',
          ],
          completionTask: 'Test all 3 Flexbox layouts at 360px and 1280px viewports with extra-long text strings to verify zero clipping.',
        },
        {
          id: 'lp-s09-d12',
          orderIndex: 12,
          dayNumber: 12,
          title: 'Two-Dimensional Layouts with CSS Grid',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Compose page shells, card galleries, and asymmetric layouts using CSS Grid tracks and named areas.',
          explanation:
            'CSS Grid solves two-dimensional alignment where rows and columns coordinate simultaneously. Instead of counting columns by hand across breakpoints, `repeat(auto-fit, minmax(260px, 1fr))` produces fluid multi-column galleries that wrap naturally as space narrows. Using `grid-template-areas` makes full-page shells (header, sidebar, main, footer) self-documenting and trivial to reflow inside a media query. Remember that `1fr` shares *remaining* space and defaults to `minmax(auto, 1fr)`—write `minmax(0, 1fr)` when columns contain wide code blocks or scrolling tables.',
          keyConcepts: [
            'Explicit tracks (`grid-template-columns`, `fr` units) vs implicit auto-placed rows',
            'Fluid intrinsic grids: `repeat(auto-fit, minmax(min(100%, 260px), 1fr))`',
            '`grid-template-areas` for readable macro application shells',
            'Preventing overflow with `minmax(0, 1fr)` for scrollable/wide child content',
          ],
          examples: [
            {
              title: 'Dashboard Shell + Intrinsic Feature Grid',
              body: 'Combine named macro areas with a self-adapting card gallery.',
              language: 'css',
              code: `.app-shell {
  display: grid;
  min-height: 100dvh;
  grid-template-columns: 240px minmax(0, 1fr);
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header"
    "nav    main"
    "footer footer";
}

.app-header { grid-area: header; }
.app-nav    { grid-area: nav; }
.app-main   { grid-area: main; padding: 1.5rem; }
.app-footer { grid-area: footer; }

.card-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
}`,
              explanation:
                'Wrapping `260px`/`16rem` inside `min(100%, 16rem)` prevents horizontal overflow even on ultra-narrow 240px viewports or split-screen panes.',
            },
          ],
          practiceTask:
            'Lay out a 3-section course portal using `.app-shell` named grid areas and an intrinsic `.card-grid` displaying 7 course cards of varying content length.',
          commonMistakes: [
            'Using `1fr` instead of `minmax(0, 1fr)` when a `<pre><code>` block or wide table lives in the main column, expanding the whole page horizontally.',
            'Mixing up `auto-fit` (collapses empty tracks so items expand) and `auto-fill` (preserves empty track slots).',
            'Using `100vh` instead of `100dvh` on mobile shells, causing bottom buttons to hide under mobile browser chrome.',
          ],
          quickRevision: [
            'How do `auto-fit` and `auto-fill` behave differently when only 2 items fit in a 4-column grid?',
            'Why is `minmax(0, 1fr)` safer than bare `1fr` for dashboard main panels?',
            'When should you pick Grid over Flexbox?',
          ],
          completionTask: 'Shrink the viewport smoothly from 1440px to 320px and verify your grid wraps seamlessly with zero horizontal scrollbar.',
        },
        {
          id: 'lp-s09-d13',
          orderIndex: 13,
          dayNumber: 13,
          title: 'Positioning, Stacking Contexts, Transitions & Focus States',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Control overlays, sticky headers, z-index stacking contexts, and accessible micro-interactions.',
          explanation:
            'Most CSS `z-index` mysteries happen because developers misunderstand stacking contexts: properties like `opacity < 1`, `transform`, `filter`, or `position: fixed` create a new isolated context where `z-index: 9999` cannot escape its parent. Pair `position: sticky` with an explicit `top` offset and watch out for ancestor `overflow: hidden`, which silently disables sticky behavior. Finish every interactive control with crisp `:focus-visible` outlines, smooth hover transitions honoring `prefers-reduced-motion`, and consistent disabled states.',
          keyConcepts: [
            '`relative`, `absolute`, `fixed`, and `sticky` positioning rules',
            'How stacking contexts trap `z-index` inside transformed or translucent ancestors',
            '`:focus-visible` keeps keyboard rings sharp without cluttering pointer clicks',
            'Respecting `@media (prefers-reduced-motion: reduce)` for motion accessibility',
          ],
          examples: [
            {
              title: 'Sticky Header, Modal Layer & Motion-Safe Button',
              body: 'Centralized z-index tokens and keyboard-visible focus ring.',
              language: 'css',
              code: `:root {
  --z-sticky: 20;
  --z-backdrop: 40;
  --z-modal: 50;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: var(--bg);
}

.btn {
  transition: transform 140ms ease, background-color 140ms ease;
}
.btn:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
}`,
              explanation:
                'Declaring semantic `--z-*` tokens eliminates escalating `z-index: 99999` hacks across unrelated components.',
            },
          ],
          practiceTask:
            'Complete styling for your Day 8 landing page using `tokens.css`, sticky navigation, a badge positioned inside each card corner, a `:focus-visible` theme, and reduced-motion-safe button feedback.',
          commonMistakes: [
            'Removing outlines globally with `outline: none` without supplying an equally visible `:focus-visible` replacement.',
            'Putting `overflow: hidden` on a wrapper around a `position: sticky` sidebar, silently breaking stickiness.',
            'Escalating `z-index` to `999999` instead of moving a modal outside a parent stacking context.',
          ],
          quickRevision: [
            'Name three CSS properties besides `z-index` that create a new stacking context.',
            'Why does `position: sticky` stop working inside an `overflow: hidden` ancestor?',
            'How does `:focus-visible` improve UX over plain `:focus`?',
          ],
          completionTask: 'Run a full keyboard-only pass across your styled landing page confirming every button, link, and input displays a crisp focus ring.',
        },
      ],
    },
    {
      id: 'lp-s09-m04',
      orderIndex: 4,
      title: 'Responsive Design',
      dayRange: 'Days 14–16',
      summary: 'Design mobile-first interfaces using media queries, container queries, fluid sizing, and responsive audits.',
      estimatedMinutes: 180,
      assessmentNote: 'Verify your styled application at 360px, 768px, 1024px, and 1440px with zero horizontal overflow.',
      lessons: [
        {
          id: 'lp-s09-d14',
          orderIndex: 14,
          dayNumber: 14,
          title: 'Mobile-First Breakpoints & Fluid Typography',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Author progressive `min-width` media queries paired with `clamp()` fluid spacing and type.',
          explanation:
            'Mobile-first CSS writes the simplest single-column layout as the un-queried baseline and layers multi-column enhancements upward via `@media (min-width: ...)`. That approach keeps small-screen styles lean, avoids repeatedly undoing desktop rules, and guarantees readable defaults when a viewport sits between breakpoints. Choose breakpoints where your *content* starts feeling cramped or stretched—never blindly chase specific phone model widths—and smooth out transitions between breakpoints using `clamp(min, preferred, max)`.',
          keyConcepts: [
            'Base styles for narrow screens + progressive `min-width` enhancements',
            'Content-driven breakpoints rather than device-model sniffing',
            'Fluid sizing with `clamp()`, `min()`, `max()`, and viewport units (`dvh`, `svh`)',
            'Touch target comfort: minimum 44x44px hit areas for primary controls',
          ],
          examples: [
            {
              title: 'Mobile-First App Shell Reflow',
              body: 'Single column by default, sidebar layout once enough horizontal space exists.',
              language: 'css',
              code: `.layout {
  display: grid;
  gap: 1rem;
  padding: clamp(1rem, 3vw, 2.5rem);
  grid-template-columns: minmax(0, 1fr);
}

@media (min-width: 48rem) {
  .layout {
    grid-template-columns: 16rem minmax(0, 1fr);
    gap: 2rem;
  }
}`,
              explanation:
                'Using `rem`-based breakpoints (`48rem` ≈ 768px at default zoom) ensures the layout also respects users who enlarge base browser font size.',
            },
          ],
          practiceTask:
            'Refactor your Day 13 page styles so all base rules target 360px first and only two `min-width` media queries enhance it for tablet and desktop widths.',
          commonMistakes: [
            'Forgetting `<meta name="viewport" content="width=device-width, initial-scale=1">`, causing mobile browsers to render a zoomed-out 980px desktop view.',
            'Writing desktop-first `max-width` overrides that undo padding, widths, and flex directions across 4 breakpoints.',
            'Using `px` buttons shorter than 32px tall that are frustrating to tap on touchscreens.',
          ],
          quickRevision: [
            'Why is `<meta name="viewport" ...>` mandatory for responsive CSS?',
            'What advantage do `rem` breakpoints have over `px` breakpoints?',
            'Explain the three arguments of `clamp(min, preferred, max)`.',
          ],
          completionTask: 'Confirm your layout smoothly adapts across 360px, 640px, 768px, 1024px, and 1440px without cramped lines or awkward gaps.',
        },
        {
          id: 'lp-s09-d15',
          orderIndex: 15,
          dayNumber: 15,
          title: 'Container Queries & Component-Level Responsiveness',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Make reusable cards and widgets adapt to their parent container rather than the global viewport.',
          explanation:
            'Viewport media queries break down as soon as the same component appears both inside a narrow 300px sidebar and a wide 900px main column on a desktop screen. CSS Container Queries let you mark a parent with `container-type: inline-size` and style child layouts based on the *container’s* available width. That unlocks truly portable components you can drop anywhere in a dashboard, grid, or split-pane without writing brittle parent-context overrides.',
          keyConcepts: [
            '`container-type: inline-size` and optional `container-name` on parent wrappers',
            '`@container (min-width: ...)` switches component internal layout intrinsically',
            'When to use viewport `@media` (macro shell) vs `@container` (reusable modules)',
            'Avoiding circular sizing traps with `inline-size` containment',
          ],
          examples: [
            {
              title: 'Portable Course Card Using `@container`',
              body: 'Automatically switch from stacked mobile card to horizontal row when space permits.',
              language: 'css',
              code: `.card-slot {
  container-type: inline-size;
  container-name: course-card;
}

.course-card {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
}

@container course-card (min-width: 30rem) {
  .course-card {
    grid-template-columns: 12rem minmax(0, 1fr);
    align-items: center;
  }
}`,
              explanation:
                'Place the exact same `.course-card` inside a narrow sidebar and a wide feed: the feed instance goes horizontal automatically while the sidebar stays compact.',
            },
          ],
          practiceTask:
            'Render your course card component simultaneously inside a 280px sidebar slot and an 800px main feed slot, letting `@container` switch its internal orientation cleanly.',
          commonMistakes: [
            'Declaring `container-type: inline-size` on the `.course-card` itself and trying to query it from `.course-card` (a container queries its *descendants*).',
            'Using `container-type: size` when you only need width, collapsing height unexpectedly to zero.',
            'Trying to replace every macro page query instead of pairing viewport queries for page shell with container queries for widgets.',
          ],
          quickRevision: [
            'Why do viewport media queries struggle with reusable sidebar vs main-column widgets?',
            'Why is `inline-size` safer than `size` for `container-type`?',
            'Which element receives `@container` rules: the container itself or its children?',
          ],
          completionTask: 'Capture both side-by-side placements of `.course-card` on desktop demonstrating distinct layouts with zero modifier classes.',
        },
        {
          id: 'lp-s09-d16',
          orderIndex: 16,
          dayNumber: 16,
          title: 'Responsive Navigation, Tables & Overflow Audit',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Handle tricky responsive patterns—data tables, multi-link headers, and long tokens—without clipping.',
          explanation:
            'Wide data tables, horizontal navbars, and long API keys or emails are the top three causes of broken mobile layouts. Wrap data tables inside an `overflow-x: auto` container with `tabindex="0"` and an accessible label so keyboard users can scroll safely without forcing the whole page wide. For overflowing text strings inside cards, combine `overflow-wrap: anywhere` with proper grid/flex min-width constraints. Finish every responsive milestone with an intentional stress test using extreme viewport widths and 200% browser zoom.',
          keyConcepts: [
            'Scrollable table wrappers (`overflow-x: auto`) preserve full column comparability',
            'Progressive disclosure navigation menus with `aria-expanded` toggle state',
            'Text safety: `overflow-wrap: anywhere` and `white-space: nowrap` restraint',
            '200% zoom and landscape mobile stress testing',
          ],
          examples: [
            {
              title: 'Accessible Scrollable Table Wrapper',
              body: 'Prevent wide tables from blowing out narrow screens while staying keyboard reachable.',
              language: 'css',
              code: `.table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
}

.table-scroll table {
  width: 100%;
  min-width: 36rem;
  border-collapse: collapse;
}`,
              explanation:
                'Isolating horizontal scroll inside `.table-scroll` keeps the page header, buttons, and paragraphs pinned snugly inside the viewport.',
            },
          ],
          practiceTask:
            'Wrap your curriculum table in `.table-scroll`, add a 200% zoom check, and run a DevTools snippet checking for any DOM element whose `getBoundingClientRect().right > window.innerWidth` at 360px width.',
          commonMistakes: [
            'Slapping `overflow-x: hidden` on `body` to hide horizontal overflow, which clips content and breaks `position: sticky`.',
            'Hiding critical table columns on mobile without exposing their data inside row details or cards.',
            'Testing only at 390px and 1440px while skipping 768px tablet portrait and 200% zoom.',
          ],
          quickRevision: [
            'Why is `body { overflow-x: hidden }` a poor fix for horizontal scrollbars?',
            'How can you detect which element causes horizontal overflow in 1 line of JS?',
            'Why should a scrollable region wrap only the wide table instead of the entire page?',
          ],
          completionTask: 'Pass the zero-overflow bounding-rect check at 360px, 768px, 1024px, and 1440px plus 200% zoom.',
        },
      ],
    },
    {
      id: 'lp-s09-m05',
      orderIndex: 5,
      title: 'JavaScript Fundamentals',
      dayRange: 'Days 17–22',
      summary: 'Master values vs references, scope, closures, prototypes, higher-order array transforms, and clean ES modules.',
      estimatedMinutes: 360,
      assessmentNote: 'Build a pure functional shopping-cart reducer module tested across edge cases without mutating inputs.',
      lessons: [
        {
          id: 'lp-s09-d17',
          orderIndex: 17,
          dayNumber: 17,
          title: 'Bindings, Types, Coercion & Equality',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Use `const`/`let` safely, distinguish primitive vs reference values, and eliminate coercion bugs.',
          explanation:
            'JavaScript has seven primitive types (`string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`) that copy by value, while objects, arrays, and functions copy by reference—so mutating a shared reference silently alters every variable pointing to it. Always default to `const` (which locks the binding, not object contents), use `let` only when reassigning, and retire `var` because function scoping and hoisting invite subtle loop bugs. Prefer strict equality (`===`) and explicit conversions (`Number()`, `String()`, `Boolean()`) over `==`, whose abstract coercion rules surprise even experienced engineers.',
          keyConcepts: [
            '`const` locks reference binding; use `let` for reassignment; avoid `var`',
            'Value copying (primitives) vs shared heap references (objects/arrays)',
            'Strict equality (`===`) vs tricky `==` coercion (`"" == 0`, `null == undefined`)',
            'Nullish coalescing (`??`) vs logical OR (`||`) for `0`, `""`, and `false`',
          ],
          examples: [
            {
              title: 'Nullish Coalescing vs Logical OR Pitfall',
              body: 'Handle legitimate zero or empty-string settings without overwriting them.',
              language: 'javascript',
              code: `const userSettings = { retries: 0, label: '' };

// Bug: || treats 0 and "" as falsy and substitutes defaults
const badRetries = userSettings.retries || 3;   // 3 (wrong!)

// Fix: ?? falls back ONLY on null or undefined
const safeRetries = userSettings.retries ?? 3;  // 0
const safeLabel = userSettings.label ?? 'Home'; // ""

console.log({ badRetries, safeRetries, safeLabel });`,
              explanation:
                'Using `??` prevents classic bugs around pagination page `0`, free price `0`, or cleared input fields.',
            },
          ],
          practiceTask:
            'Write a config normalizer function `normalizePrefs(raw)` using `??`, `===`, and explicit `Number.isFinite()` checks that handles `0`, `""`, `false`, `NaN`, `null`, and `undefined` correctly.',
          commonMistakes: [
            'Thinking `const user = { name: "A" }` makes `user.name` immutable (it does not).',
            'Checking `if (count)` when `count === 0` is a valid numeric value.',
            'Comparing values with `==`, causing `"0" == false` and `"" == 0` to evaluate to `true`.',
          ],
          quickRevision: [
            'What is the difference between `??` and `||`?',
            'Why does `typeof null === "object"` exist in JS, and how should you check for `null`?',
            'Does `const arr = []` allow `arr.push(1)`? Why?',
          ],
          completionTask: 'Pass 6 manual test cases on `normalizePrefs` covering every falsy JS value.',
        },
        {
          id: 'lp-s09-d18',
          orderIndex: 18,
          dayNumber: 18,
          title: 'Functions, Scope, Hoisting & Closures',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Predict lexical scope resolution and harness closures cleanly for encapsulated state and factories.',
          explanation:
            'Every function in JavaScript remembers the lexical environment in which it was *defined*—not where it is later called. That preserved link is a closure: it powers private counters, memoizers, event handlers, middleware factories, and React hooks. Knowing how the Temporal Dead Zone (`let`/`const` hoisted but uninitialized) differs from function declarations prevents `ReferenceError` surprises. Keep an eye on stale closures too: if a callback captures a primitive variable snapshot, it continues reading that snapshot unless it references live state or re-subscribes.',
          keyConcepts: [
            'Lexical scoping and the scope chain lookup rules',
            'Closures capture live variable bindings from enclosing scopes',
            'Function declarations hoist fully; `let`/`const` live in the Temporal Dead Zone until initialized',
            'Building private encapsulated state with factory closures',
          ],
          examples: [
            {
              title: 'Rate-Limited Counter Factory with Closure',
              body: 'Keep internal state completely unreachable from external mutation.',
              language: 'javascript',
              code: `function createCounter(initial = 0, step = 1) {
  let count = initial;
  return {
    inc() { count += step; return count; },
    dec() { count -= step; return count; },
    value() { return count; },
  };
}

const score = createCounter(10, 5);
console.log(score.inc());   // 15
console.log(score.value()); // 15
// score.count is undefined — cannot be corrupted externally`,
              explanation:
                'Each call to `createCounter` creates a brand-new closed-over `count` binding, keeping multiple counters completely isolated.',
            },
          ],
          practiceTask:
            'Implement `createOnce(fn)` (runs `fn` at most once and caches its return value) and `createDebounce(fn, delayMs)` using closures and timers.',
          commonMistakes: [
            'Using `var` inside a `for` loop with `setTimeout`, causing every callback to print the final loop index.',
            'Holding large DOM trees or arrays accidentally inside long-lived global closures, causing memory leaks.',
            'Confusing parameter shadowing with mutating the outer variable of the same name.',
          ],
          quickRevision: [
            'What is a closure in one clear sentence?',
            'Why does `for (let i = 0; i < 3; i++)` behave differently from `var i` inside `setTimeout`?',
            'What is the Temporal Dead Zone?',
          ],
          completionTask: 'Verify `createOnce` executes `fn` exactly once across 5 calls and `createDebounce` collapses rapid calls cleanly.',
        },
        {
          id: 'lp-s09-d19',
          orderIndex: 19,
          dayNumber: 19,
          title: 'Objects, Arrays & Pure Immutable Transforms',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Transform collections cleanly using `map`, `filter`, `reduce`, destructuring, and non-mutating updates.',
          explanation:
            'Modern frontend and backend JavaScript leans heavily on immutable data updates—never mutating shared arrays or state objects directly, because UI libraries detect changes via reference equality. Master `map`, `filter`, `find`, `some`, `every`, `reduce`, and newer non-mutating helpers like `toSorted()` (or `[...arr].sort()`). Pair those with object/array destructuring, rest/spread syntax, and optional chaining (`?.`). Remember that spread (`{ ...obj }`) creates a *shallow* copy; nested objects remain shared unless explicitly copied at each modified depth.',
          keyConcepts: [
            'Pure array pipelines: `map`, `filter`, `reduce`, `find`, `some`, `every`',
            'Shallow copy (`{ ...a }`, `[...arr]`) vs deep copy (`structuredClone`)',
            'Destructuring with defaults, renaming, and rest/spread properties',
            'Non-mutating sorting with `toSorted()` or `[...items].sort(cmp)`',
          ],
          examples: [
            {
              title: 'Grouping & Summarizing Orders Immutably',
              body: 'Aggregate revenue by category without mutating the source array.',
              language: 'javascript',
              code: `const orders = [
  { id: 1, category: 'books', total: 400, paid: true },
  { id: 2, category: 'courses', total: 1200, paid: true },
  { id: 3, category: 'books', total: 600, paid: false },
  { id: 4, category: 'books', total: 500, paid: true },
];

const paidRevenueByCategory = orders
  .filter((o) => o.paid)
  .reduce((acc, o) => ({
    ...acc,
    [o.category]: (acc[o.category] ?? 0) + o.total,
  }), {});

console.log(paidRevenueByCategory); // { books: 900, courses: 1200 }`,
              explanation:
                'Filtering before reducing keeps the reducer logic crisp and ensures the original `orders` array stays completely untouched.',
            },
          ],
          practiceTask:
            'Write 4 pure functions for a task list (`addTask`, `toggleTask`, `removeTask`, `sortByPriority`) ensuring `Object.freeze()` on inputs never throws a mutation error.',
          commonMistakes: [
            'Calling `.sort()` or `.reverse()` directly on a prop/state array—both mutate the array in place!',
            'Expecting `{ ...user }` to clone nested `user.address` independently (it only copies the reference).',
            'Using `reduce` for a simple transform where `map` or `Object.fromEntries` is far easier to read.',
          ],
          quickRevision: [
            'Which array methods mutate in place versus return a fresh array?',
            'When does `{ ...obj }` fail to prevent shared mutation bugs?',
            'How does `Object.freeze` help test purity?',
          ],
          completionTask: 'Run all 4 task-list functions against deep-frozen input arrays with zero errors.',
        },
        {
          id: 'lp-s09-d20',
          orderIndex: 20,
          dayNumber: 20,
          title: 'The `this` Keyword, Prototypes & Classes',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Predict `this` binding rules across methods, arrow functions, and callbacks, and understand prototypes.',
          explanation:
            'Unlike lexically scoped variables, `this` in regular functions is determined dynamically at the *call site*: method call (`obj.fn()`), explicit binding (`call`/`apply`/`bind`), constructor (`new Fn()`), or bare call (`undefined` in strict mode). Arrow functions break that rule intentionally—they have no `this` of their own and inherit it lexically from their enclosing scope, which makes them ideal for callbacks inside methods. Under the hood, ES6 `class` syntax is syntactic sugar over JavaScript’s prototype chain, where instances delegate shared method lookups to `ClassName.prototype`.',
          keyConcepts: [
            'Four call-site rules for `this`: `new`, `call/apply/bind`, method receiver, default (`undefined`)',
            'Arrow functions inherit `this` lexically and cannot be used as constructors',
            'Prototype delegation chain and `Object.getPrototypeOf()`',
            'Modern ES classes with private `#fields` for real encapsulation',
          ],
          examples: [
            {
              title: 'Fixing Detached Method `this` Loss',
              body: 'Why passing `obj.greet` directly as a callback loses its receiver.',
              language: 'javascript',
              code: `class Timer {
  #label;
  constructor(label) { this.#label = label; }
  log() { return \`Timer: \${this.#label}\`; }
}

const t = new Timer('Study');
const detached = t.log;
// detached(); -> TypeError: cannot read private member #label of undefined

const bound = t.log.bind(t);
console.log(bound()); // "Timer: Study"`,
              explanation:
                'Passing `() => t.log()` or `t.log.bind(t)` preserves the receiver object when handing methods to timers or event listeners.',
            },
          ],
          practiceTask:
            'Build a `Ledger` class with private `#entries` array, `deposit()`, `withdraw()` (throws on overdraft), and read-only `balance` getter. Test detaching `ledger.deposit` with `.bind()`.',
          commonMistakes: [
            'Using an arrow function for an object method that expects `this` to point at the object.',
            'Passing `service.save` straight into `array.forEach(service.save)` without binding `this`.',
            'Mutating built-in prototypes (`Array.prototype.foo = ...`), risking global name collisions.',
          ],
          quickRevision: [
            'How does `this` inside an arrow function differ from a regular function?',
            'What happens to `this` when a class method is detached in strict mode?',
            'Where are class methods actually stored in memory?',
          ],
          completionTask: 'Run unit assertions verifying private `#entries` cannot be mutated externally and bound callbacks work.',
        },
        {
          id: 'lp-s09-d21',
          orderIndex: 21,
          dayNumber: 21,
          title: 'Errors, Guard Clauses & ES Modules',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Structure code with ES `import`/`export` modules and throw/handle explicit custom error classes.',
          explanation:
            'Well-structured JavaScript splits logic into cohesive ES modules (`export function`, `import { ... } from "./file.js"`) with explicit dependencies rather than sprawling global scripts. Error handling matters just as much: silently swallowing exceptions in empty `catch {}` blocks hides outages and corrupts state. Throw rich `Error` subclasses with semantic `code` properties, guard invalid inputs early at function boundaries, and catch errors only where you can meaningfully recover, log context, or present a helpful message.',
          keyConcepts: [
            'Named exports (explicit, refactor-friendly) vs default exports',
            'Static ES module dependency graphs enable tree-shaking in bundlers',
            'Custom `Error` subclasses with `{ cause }` error chaining',
            'Guard clauses keep core logic flat and eliminate empty `catch` blocks',
          ],
          examples: [
            {
              title: 'Domain Error Class with Cause Chaining',
              body: 'Preserve root stack traces while surfacing clear application semantics.',
              language: 'javascript',
              code: `export class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

export function parsePort(raw) {
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new ValidationError('Port must be an integer between 1 and 65535.', 'port');
  }
  return port;
}`,
              explanation:
                'Typed error classes let API middleware map `ValidationError` to HTTP `400` automatically while letting unexpected bugs trigger `500` alerts.',
            },
          ],
          practiceTask:
            'Split your previous pure utilities into 3 ES modules (`cart.js`, `errors.js`, `format.js`) wired cleanly from `index.js`, throwing `ValidationError` on negative quantities or missing prices.',
          commonMistakes: [
            'Throwing raw strings (`throw "bad input"`) instead of `new Error(...)`, losing stack traces.',
            'Writing `catch (e) {}` which swallows bugs completely and returns silent `undefined`.',
            'Creating circular module imports where `a.js` and `b.js` depend on each other’s top-level values.',
          ],
          quickRevision: [
            'Why prefer named exports over default exports in growing codebases?',
            'Why throw `new Error()` subclasses instead of strings?',
            'What does passing `{ cause: err }` preserve when rethrowing?',
          ],
          completionTask: 'Run `index.js` under Node with `"type": "module"` and verify clean validation error reporting.',
        },
        {
          id: 'lp-s09-d22',
          orderIndex: 22,
          dayNumber: 22,
          title: 'JavaScript Fundamentals Checkpoint: Pure Cart Reducer',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Synthesize scope, closures, pure transforms, errors, and ES modules into one clean state reducer.',
          explanation:
            'A pure reducer `(state, action) => nextState` is the exact mental model powering modern state managers and predictable backend workflows. Because every transition takes frozen data in and returns brand-new data out (throwing explicit errors on invalid actions or quantities), bugs become 100% reproducible by replaying the action sequence. Today consolidates Module 5 before stepping into the browser DOM.',
          keyConcepts: [
            'State transitions as pure `(state, action) => nextState` functions',
            'Exhaustive `switch (action.type)` handling with explicit invalid-action errors',
            'Derived totals computed cleanly instead of storing redundant out-of-sync fields',
            'Testing edge cases: empty cart, duplicate SKU, quantity hitting zero, invalid coupon',
          ],
          examples: [
            {
              title: 'Pure Cart Reducer Pattern',
              body: 'Immutable updates and derived subtotal calculation.',
              language: 'javascript',
              code: `export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((i) => i.sku === action.item.sku);
      const items = existing
        ? state.items.map((i) => (i.sku === action.item.sku ? { ...i, qty: i.qty + 1 } : i))
        : [...state.items, { ...action.item, qty: 1 }];
      return { ...state, items };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => i.sku !== action.sku) };
    default:
      throw new Error(\`Unknown action: \${action.type}\`);
  }
}

export const getSubtotalCents = (state) =>
  state.items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);`,
              explanation:
                'Computing `getSubtotalCents` on demand guarantees the total can never drift out of sync with the `items` array.',
            },
          ],
          practiceTask:
            'Extend `cartReducer` with `SET_QTY` (remove if `qty === 0`, throw if negative) and `APPLY_COUPON`, then write a Node assertion script verifying immutability and edge cases.',
          commonMistakes: [
            'Storing both `items` and `subtotal` inside mutable state and forgetting to recompute `subtotal` in one branch.',
            'Using floating-point dollars (`0.1 + 0.2 === 0.30000000000000004`) instead of integer cents.',
            'Returning `state` silently for misspelled action types instead of failing loudly in tests.',
          ],
          quickRevision: [
            'Why store money as integer cents rather than floating-point decimals?',
            'Why compute derived totals with a selector rather than duplicating them in state?',
            'What makes a reducer "pure"?',
          ],
          completionTask: 'Pass 8+ `node:assert` checks on `cartReducer` using deep-frozen input states.',
        },
      ],
    },
    {
      id: 'lp-s09-m06',
      orderIndex: 6,
      title: 'DOM & Browser APIs',
      dayRange: 'Days 23–26',
      summary: 'Query and update the DOM safely, delegate events efficiently, handle forms, and persist state in browser APIs.',
      estimatedMinutes: 240,
      assessmentNote: 'Build an interactive vanilla JS task filter app with event delegation, localStorage persistence, and XSS-safe rendering.',
      lessons: [
        {
          id: 'lp-s09-d23',
          orderIndex: 23,
          dayNumber: 23,
          title: 'Querying, Creating & Safely Updating DOM Nodes',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Render dynamic content securely with `textContent` and `DocumentFragment` while avoiding XSS.',
          explanation:
            'The Document Object Model (DOM) represents parsed HTML as a live tree of JavaScript objects. Query elements explicitly with `querySelector` / `querySelectorAll` (prefer `data-*` hooks over fragile styling classes), batch repeated insertions using `DocumentFragment` or `replaceChildren()` to minimize layout thrashing, and *never* pass untrusted user text into `innerHTML`. Using `textContent` escapes HTML characters automatically, blocking Cross-Site Scripting (XSS) injection of `<script>` or `<img onerror=...>` payloads straight out of the box.',
          keyConcepts: [
            '`querySelector` / `querySelectorAll` and `data-*` selectors decoupled from CSS classes',
            'XSS prevention: `textContent` for user strings; avoid `innerHTML` with untrusted data',
            'Batching DOM writes with `DocumentFragment` / `element.replaceChildren()`',
            'Manipulating classes cleanly with `element.classList`',
          ],
          examples: [
            {
              title: 'XSS-Safe List Rendering with DocumentFragment',
              body: 'Render user-supplied notes efficiently without interpreting HTML tags.',
              language: 'javascript',
              code: `function renderNotes(listEl, notes) {
  const frag = document.createDocumentFragment();
  for (const note of notes) {
    const li = document.createElement('li');
    li.dataset.id = note.id;
    li.textContent = note.title; // safely escapes <script> or <img> payloads
    frag.append(li);
  }
  listEl.replaceChildren(frag);
}`,
              explanation:
                'Even if `note.title` contains `<img src=x onerror=alert(1)>`, `textContent` renders the literal characters harmlessly.',
            },
          ],
          practiceTask:
            'Write a script that renders 50 items into a `<ul>` including one hostile test string `"<img src=x onerror=alert(1)>"`, proving it renders harmlessly as plain text.',
          commonMistakes: [
            'Building markup with ``list.innerHTML += `<li>${userInput}</li>` ``, exposing users to XSS and destroying existing event listeners.',
            'Interleaving DOM reads (`offsetHeight`) and writes (`style.height`) inside loops, forcing synchronous layout thrashing.',
            'Coupling JS selectors to visual utility classes like `.text-blue-500` that designers later rename.',
          ],
          quickRevision: [
            'Why is `innerHTML` dangerous with user-submitted text?',
            'What benefit does `DocumentFragment` + `replaceChildren()` provide?',
            'Why prefer `data-testid` / `data-role` hooks over styling class names in JS?',
          ],
          completionTask: 'Confirm your note renderer displays the XSS test payload safely as literal text.',
        },
        {
          id: 'lp-s09-d24',
          orderIndex: 24,
          dayNumber: 24,
          title: 'Events, Bubbling, Capturing & Event Delegation',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Attach efficient listeners using event bubbling and `closest()` while respecting default browser behavior.',
          explanation:
            'Browser events travel down during the capturing phase, fire at `event.target`, and bubble back up through ancestor elements to `document`. Instead of binding 500 individual click listeners onto dynamically rendered table rows, attach a single listener to their shared parent and match `event.target.closest("[data-action]")`—that pattern is event delegation, saving memory and automatically covering newly inserted rows. Call `event.preventDefault()` selectively (e.g., handling SPA form submits) and avoid `stopPropagation()` unless you truly intend to break global Escape/click-outside handlers.',
          keyConcepts: [
            'Event phases: capture -> target -> bubble',
            '`event.target` (clicked leaf node) vs `event.currentTarget` (element with listener)',
            'Event delegation using `event.target.closest(selector)`',
            'Selective `preventDefault()` and cleaning up listeners with `AbortController`',
          ],
          examples: [
            {
              title: 'Delegated Action List with AbortController Cleanup',
              body: 'One listener handles delete/toggle actions for dynamically added rows.',
              language: 'javascript',
              code: `const controller = new AbortController();

document.querySelector('[data-task-list]').addEventListener(
  'click',
  (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const item = btn.closest('li[data-id]');
    if (!item) return;
    console.log(btn.dataset.action, item.dataset.id);
  },
  { signal: controller.signal }
);

// Later on teardown: controller.abort();`,
              explanation:
                'Using `closest("button[data-action]")` works even when the user clicks an `<svg>` icon nested inside the button.',
            },
          ],
          practiceTask:
            'Wire a dynamic list where clicking nested SVG/span buttons triggers toggle or delete via one delegated listener, plus an `Escape` key handler that closes a preview drawer.',
          commonMistakes: [
            'Checking `event.target.matches("button")` instead of `closest("button")`, silently failing when clicking an icon inside the button.',
            'Calling `event.stopPropagation()` casually, which breaks analytics or click-outside menu closing.',
            'Leaking `window` resize/keydown listeners in single-page views without removing them via `AbortController`.',
          ],
          quickRevision: [
            'Explain the difference between `event.target` and `event.currentTarget`.',
            'Why does event delegation work for elements inserted after page load?',
            'How does `AbortController` simplify removing multiple listeners at once?',
          ],
          completionTask: 'Test adding a new row dynamically and clicking an icon inside its button to verify delegation fires accurately.',
        },
        {
          id: 'lp-s09-d25',
          orderIndex: 25,
          dayNumber: 25,
          title: 'FormData, Live Validation & Web Storage APIs',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Extract structured payloads via `FormData` and persist non-sensitive preferences in `localStorage` safely.',
          explanation:
            'Reading every input via separate `getElementById` calls scales poorly and misses checkboxes or radio groups. Passing the `<form>` element to `new FormData(event.currentTarget)` extracts named controls cleanly in one step. For persisting client-side preferences like sidebar state or draft filters across refreshes, `localStorage` stores string key-value pairs synchronously per origin—always wrap `JSON.parse` in `try/catch` because corrupted data or private-browsing quota limits throw. Crucially, never store passwords, raw API keys, or high-privilege session tokens in `localStorage`, where any XSS payload can read them.',
          keyConcepts: [
            '`new FormData(form)` and `Object.fromEntries()` (plus `getAll()` for multi-selects)',
            '`localStorage` (persists across tabs/restarts) vs `sessionStorage` (tab-scoped)',
            'Defensive `try/catch` around `JSON.parse` and storage writes (quota / privacy mode)',
            'Security rule: zero secrets or sensitive session tokens in Web Storage',
          ],
          examples: [
            {
              title: 'Safe JSON Persistence Helper',
              body: 'Survive corrupt entries, schema changes, and blocked storage gracefully.',
              language: 'javascript',
              code: `export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or disabled — degrade gracefully without crashing UI
  }
}`,
              explanation:
                'Wrapping both read and write protects your app from crashing inside strict browser privacy contexts or when an older version leaves malformed JSON.',
            },
          ],
          practiceTask:
            'Build a preferences form using `FormData` that validates email/name cleanly, saves theme + default filter into `localStorage` via `writeStorage`, and restores values on reload.',
          commonMistakes: [
            'Forgetting `name` attributes on inputs, causing `FormData` to silently omit those fields.',
            'Calling `JSON.parse(localStorage.getItem("x"))` unguarded, crashing the entire app on malformed data.',
            'Saving JWTs or sensitive user PII in `localStorage`, making them trivial to steal via XSS.',
          ],
          quickRevision: [
            'How does `sessionStorage` differ from `localStorage`?',
            'Why use `formData.getAll("tags")` instead of `Object.fromEntries(formData)` for checkboxes?',
            'Why should high-privilege auth tokens stay out of `localStorage`?',
          ],
          completionTask: 'Corrupt the saved `localStorage` key manually in DevTools and confirm the app recovers gracefully to defaults.',
        },
        {
          id: 'lp-s09-d26',
          orderIndex: 26,
          dayNumber: 26,
          title: 'Browser APIs Mini-App: Persistent Task Tracker',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Combine safe DOM updates, delegation, `FormData`, URL query sync, and `localStorage` into one app.',
          explanation:
            'URL query parameters (`URLSearchParams` + `history.replaceState`) are an underrated browser API: storing active search and filter state in the URL lets users bookmark views and share filtered links cleanly while keeping `localStorage` strictly for actual drafts or user preferences. Building a compact vanilla JS task tracker today shows you exactly which ergonomic pain points (manual re-rendering, DOM synchronization, keeping event targets valid) motivate component frameworks like React in Module 9.',
          keyConcepts: [
            'Single state source rendered deterministically via one `render()` function',
            'Syncing filter state to URL query strings with `history.replaceState()`',
            'Rebuilding UI from state prevents DOM-vs-data drift bugs',
            'Keyboard focus restoration after deleting or adding items',
          ],
          examples: [
            {
              title: 'Syncing Filter State to the Browser URL',
              body: 'Make filtered views refresh-safe and shareable without full page reloads.',
              language: 'javascript',
              code: `function setFilterInUrl(filter) {
  const url = new URL(window.location.href);
  if (filter === 'all') {
    url.searchParams.delete('status');
  } else {
    url.searchParams.set('status', filter);
  }
  window.history.replaceState({}, '', url);
}`,
              explanation:
                'Using `replaceState` updates the address bar cleanly without polluting the browser Back button with every keystroke.',
            },
          ],
          practiceTask:
            'Build a vanilla HTML/CSS/JS task tracker supporting add, toggle done, delete, status filter (synced to `?status=`), live count, `localStorage` persistence, and empty state.',
          commonMistakes: [
            'Patching individual DOM nodes manually instead of deriving DOM from one central `tasks` array.',
            'Calling `history.pushState` on every filter click or search keypress, breaking Back navigation.',
            'Dropping focus silently onto `<body>` when deleting a task row instead of restoring focus nearby.',
          ],
          quickRevision: [
            'When should you prefer `history.replaceState` over `history.pushState`?',
            'What advantages come from rendering the UI purely from a single state array?',
            'Why does rebuilding DOM manually motivate libraries like React?',
          ],
          completionTask: 'Refresh your task tracker with `?status=done` and confirm both filtered list and persisted tasks restore identically.',
        },
      ],
    },
    {
      id: 'lp-s09-m07',
      orderIndex: 7,
      title: 'Async JavaScript',
      dayRange: 'Days 27–30',
      summary: 'Reason accurately about the event loop, Promises, `async/await`, concurrency combinators, retries, and cancellation.',
      estimatedMinutes: 240,
      assessmentNote: 'Build a resilient `fetchJson` helper with timeout, `AbortController`, HTTP status checking, and parallel batching.',
      lessons: [
        {
          id: 'lp-s09-d27',
          orderIndex: 27,
          dayNumber: 27,
          title: 'The Event Loop, Call Stack, Microtasks & Macrotasks',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Predict execution order across synchronous code, Promise microtasks, and timer macrotasks.',
          explanation:
            'JavaScript executes application code on a single main thread, relying on the event loop to schedule asynchronous callbacks without blocking user input. Whenever the call stack empties, the runtime drains *every* queued microtask (`Promise.then`, `queueMicrotask`) before pulling the next macrotask (`setTimeout`, UI events, I/O callbacks) or painting the next frame. Knowing this priority order explains why a `setTimeout(fn, 0)` runs *after* resolved Promises, and why heavy synchronous loops starve clicks, scroll frames, and timers alike.',
          keyConcepts: [
            'Call stack runs synchronous frames to completion (run-to-completion guarantee)',
            'Microtask queue (`Promise.then`, `await` continuations) drains completely after each task',
            'Macrotask queue (`setTimeout`, `setInterval`, I/O events) runs one task per turn',
            'Blocking the main thread freezes rendering, scroll, and incoming timers',
          ],
          examples: [
            {
              title: 'Event Loop Ordering Trace',
              body: 'Predict output before running in Node or DevTools.',
              language: 'javascript',
              code: `console.log('1: sync start');

setTimeout(() => console.log('2: timeout (macrotask)'), 0);

Promise.resolve()
  .then(() => console.log('3: promise 1 (microtask)'))
  .then(() => console.log('4: promise 2 (microtask)'));

console.log('5: sync end');
// Output: 1, 5, 3, 4, 2`,
              explanation:
                'Synchronous code (`1`, `5`) finishes first, then the entire microtask chain (`3`, `4`) drains before the `setTimeout` callback (`2`) gets its turn.',
            },
          ],
          practiceTask:
            'Write 3 tricky snippets mixing nested `Promise.resolve().then()`, `setTimeout(..., 0)`, and synchronous logs; predict each output on paper first, then verify in Node.',
          commonMistakes: [
            'Assuming `setTimeout(fn, 100)` guarantees execution at *exactly* 100ms (it sets a *minimum* wait time).',
            'Creating infinite recursive microtasks that freeze the browser tab completely without ever painting.',
            'Running multi-hundred-millisecond synchronous loops on the main thread during typing or scroll.',
          ],
          quickRevision: [
            'Which queue drains first after synchronous code ends: microtasks or macrotasks?',
            'Why does `setTimeout(fn, 0)` not execute immediately?',
            'What happens if a microtask schedules another microtask forever?',
          ],
          completionTask: 'Score 3/3 on your paper-predicted event loop execution traces.',
        },
        {
          id: 'lp-s09-d28',
          orderIndex: 28,
          dayNumber: 28,
          title: 'Promises, Chaining & `async/await` Error Handling',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Replace nested callbacks with flat `async/await` flows and disciplined rejection handling.',
          explanation:
            'A Promise represents a future result in one of three immutable states: `pending`, `fulfilled`, or `rejected`. `async/await` builds cleanly on Promises—every `async` function always returns a Promise, and `await` suspends only that function while yielding control back to the event loop. Always handle rejections with `try/catch` at meaningful boundaries, and remember that throwing inside a `.then()` or `async` block rejects the returned Promise rather than crashing synchronously.',
          keyConcepts: [
            'Promise lifecycle: `pending` -> settled (`fulfilled` or `rejected`) once forever',
            '`async/await` compiles to Promise chains and never blocks the main thread',
            'Always `return` or `await` Promises inside `try/catch` so rejections are caught',
            'Avoiding the anti-pattern of wrapping already-Promise APIs in `new Promise(...)`',
          ],
          examples: [
            {
              title: 'Returning vs Awaiting Inside `try/catch`',
              body: 'A subtle bug where omitted `await` lets a rejection escape `try/catch`.',
              language: 'javascript',
              code: `// Bug: returns the rejected Promise immediately; catch NEVER runs!
async function loadUserBuggy(id) {
  try {
    return fetch(\`/api/users/\${id}\`).then((r) => r.json());
  } catch (err) {
    return null;
  }
}

// Fix: await inside try so rejection enters catch block
async function loadUserSafe(id) {
  try {
    const res = await fetch(\`/api/users/\${id}\`);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.warn('Failed to load user:', err.message);
    return null;
  }
}`,
              explanation:
                'Only `return await` pauses inside `try` long enough for a rejection to trigger `catch` in the same function.',
            },
          ],
          practiceTask:
            'Refactor a 3-level nested callback flow (validate -> fetch profile -> fetch permissions) into clean `async/await` with proper `try/catch/finally` loading-state cleanup.',
          commonMistakes: [
            'Writing `try { return somePromise(); } catch {}`, which fails to catch rejections.',
            'Leaving unhandled rejections from fire-and-forget async calls without `.catch()`.',
            'Using `array.forEach(async (x) => ...)` expecting the surrounding function to wait (it does not!).',
          ],
          quickRevision: [
            'What does an `async` function always return?',
            'Why does `forEach(async () => ...)` fail to wait for async iterations?',
            'Why must you explicitly check `res.ok` when using `fetch`?',
          ],
          completionTask: 'Run your refactored async pipeline on success, network failure, and non-200 failure paths.',
        },
        {
          id: 'lp-s09-d29',
          orderIndex: 29,
          dayNumber: 29,
          title: 'Parallel Concurrency: `Promise.all`, `allSettled` & `race`',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Eliminate sequential async waterfalls and pick the right Promise combinator for partial failures.',
          explanation:
            'Awaiting three independent requests one after another turns 300ms of parallel latency into 900ms of needless waterfall delay. Launch independent operations together using `Promise.all` when every result is required (fails fast on first error), `Promise.allSettled` when partial results are acceptable (e.g., loading independent dashboard widgets), or `Promise.any` / `Promise.race` for first-success or timeout racing. Remember to bound concurrency when processing hundreds of items so you never overwhelm downstream APIs or database pools.',
          keyConcepts: [
            '`Promise.all`: fail-fast parallel execution preserving output order',
            '`Promise.allSettled`: inspects `{ status, value | reason }` for partial resilience',
            '`Promise.race` (first settled) vs `Promise.any` (first fulfilled)',
            'Fixing accidental sequential `await` waterfalls inside loops',
          ],
          examples: [
            {
              title: 'Waterfall Fix with `Promise.allSettled`',
              body: 'Load dashboard widgets concurrently without one slow error hiding everything else.',
              language: 'javascript',
              code: `async function loadDashboard() {
  const [profileRes, statsRes, noticesRes] = await Promise.allSettled([
    fetchJson('/api/profile'),
    fetchJson('/api/stats'),
    fetchJson('/api/notices'),
  ]);

  return {
    profile: profileRes.status === 'fulfilled' ? profileRes.value : null,
    stats: statsRes.status === 'fulfilled' ? statsRes.value : { total: 0 },
    notices: noticesRes.status === 'fulfilled' ? noticesRes.value : [],
  };
}`,
              explanation:
                'Even if `/api/notices` fails temporarily, the user still sees their profile and stats immediately.',
            },
          ],
          practiceTask:
            'Compare elapsed wall time of 3 simulated 200ms tasks run sequentially versus with `Promise.all`, then handle 1 simulated failure cleanly via `Promise.allSettled`.',
          commonMistakes: [
            'Awaiting independent fetches one by one when none depends on the previous response.',
            'Running `Promise.all(urls.map(fetch))` over 5,000 URLs at once, triggering socket exhaustion or `429` bans.',
            'Confusing `Promise.race` (rejects if the first settler rejects) with `Promise.any` (ignores rejections until all fail).',
          ],
          quickRevision: [
            'When choose `Promise.allSettled` over `Promise.all`?',
            'Does `Promise.all` preserve input array order or completion order?',
            'How do you prevent `Promise.all` from firing 1,000 simultaneous API calls?',
          ],
          completionTask: 'Log timing proof showing ~3x speedup from parallelizing 3 independent async calls.',
        },
        {
          id: 'lp-s09-d30',
          orderIndex: 30,
          dayNumber: 30,
          title: 'Resilient `fetch`, Timeouts & `AbortController` Cancellation',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Prevent stuck UI requests and out-of-order search races using `AbortController` and timeout signals.',
          explanation:
            'In real networks, `fetch()` does *not* reject on HTTP `404` or `500`—it only rejects on network failures or aborts—and it has no short default timeout. Rapid typeahead queries also create nasty race conditions where an older, slower request resolves *after* a newer one and overwrites fresh results. Build a tiny typed `fetchJson` wrapper combining `res.ok` checks, `AbortSignal.timeout(ms)`, and caller-supplied `AbortController` signals so stale requests cancel cleanly.',
          keyConcepts: [
            '`fetch` resolves on `4xx`/`5xx`; always check `res.ok` explicitly',
            'Canceling obsolete searches/unmounted component calls via `AbortController`',
            'Combining timeouts with caller signals using `AbortSignal.timeout()` / `AbortSignal.any()`',
            'Exponential backoff retries strictly for idempotent `GET` or safe `5xx`/`429` responses',
          ],
          examples: [
            {
              title: 'Production-Style `fetchJson` Wrapper',
              body: 'Explicit status checking, JSON error parsing, and clean cancellation support.',
              language: 'javascript',
              code: `export async function fetchJson(url, { signal, timeoutMs = 8000, ...init } = {}) {
  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  const combined = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;

  const res = await fetch(url, {
    ...init,
    signal: combined,
    headers: { Accept: 'application/json', ...init.headers },
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(\`Request failed (\${res.status}): \${detail || res.statusText}\`);
  }
  return res.status === 204 ? null : res.json();
}`,
              explanation:
                'Handling `204 No Content` avoids crashing `res.json()` on empty `DELETE` responses, while `AbortSignal.any` honors both caller cancellation and deadline timeout.',
            },
          ],
          practiceTask:
            'Wire `fetchJson` into a simulated search input where typing a new query aborts the previous in-flight request and ignores `AbortError` instead of displaying a fake error banner.',
          commonMistakes: [
            'Treating `AbortError` as a network crash and flashing a scary error alert every time a user types fast.',
            'Calling `res.json()` unconditionally on `204 No Content` or HTML `502` gateway error bodies.',
            'Retrying non-idempotent `POST` payments blindly on timeout, risking duplicate charges.',
          ],
          quickRevision: [
            'Does `fetch()` throw on HTTP `404` or `500` responses?',
            'Why ignore `err.name === "AbortError"` in search/cleanup handlers?',
            'Why is retrying a timed-out `POST` unsafe without an idempotency key?',
          ],
          completionTask: 'Verify rapid simulated searches cancel prior signals and never render stale out-of-order results.',
        },
      ],
    },
    {
      id: 'lp-s09-m08',
      orderIndex: 8,
      title: 'TypeScript',
      dayRange: 'Days 31–35',
      summary: 'Leverage static types, narrowing, discriminated unions, generics, and runtime schema inference to prevent bugs at compile time.',
      estimatedMinutes: 300,
      assessmentNote: 'Convert your async task client and reducer to strict TypeScript (`strict: true`) with zero `any` types.',
      lessons: [
        {
          id: 'lp-s09-d31',
          orderIndex: 31,
          dayNumber: 31,
          title: 'Strict TypeScript Setup, Primitives & Object Types',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Configure `tsconfig.json` strictly and model objects cleanly with `interface`, `type`, and `readonly`.',
          explanation:
            'TypeScript’s value comes from turning runtime typo and null-reference bugs into instant editor feedback—but only when `"strict": true` (including `strictNullChecks` and `noImplicitAny`) is enabled. Let TypeScript *infer* obvious local types instead of annotating everything noisily, and annotate function boundaries (parameters and important return types) explicitly. Use `unknown` for untrusted external data like JSON responses or caught errors rather than `any`, which silently disables the entire type checker across every value it touches.',
          keyConcepts: [
            '`strict: true`, `noUncheckedIndexedAccess: true`, and avoiding `any`',
            '`unknown` forces safe runtime narrowing; `any` turns off checking',
            'Structural typing: compatibility depends on shape, not class name',
            '`readonly` properties and arrays prevent accidental state mutation',
          ],
          examples: [
            {
              title: 'Replacing `any` with Safe `unknown` Narrowing',
              body: 'Handle unknown error objects cleanly under strict TypeScript.',
              language: 'typescript',
              code: `export interface Task {
  readonly id: string;
  title: string;
  completed: boolean;
}

export function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === 'string') return err;
  return 'Unexpected error occurred';
}`,
              explanation:
                'Enabling `useUnknownInCatchVariables` (part of `strict: true`) stops code from blindly reading `err.message` when a library throws a string or plain object.',
            },
          ],
          practiceTask:
            'Initialize a strict `tsconfig.json` (`strict: true`, `noUncheckedIndexedAccess: true`), model `Task` and `TaskFilter` types, and eliminate every `any` from one JS utility file.',
          commonMistakes: [
            'Disabling `strictNullChecks` to silence errors, re-introducing `"Cannot read properties of undefined"` crashes.',
            'Using `as SomeType` type assertions on raw `fetch().json()` without validating the payload shape.',
            'Annotating redundant obvious types (`const count: number = 0`) while omitting return types on exported API functions.',
          ],
          quickRevision: [
            'Why is `unknown` always safer than `any` for external data?',
            'What extra bug does `noUncheckedIndexedAccess` catch on `arr[0]`?',
            'What does "structural typing" mean in TypeScript?',
          ],
          completionTask: 'Run `npx tsc --noEmit` cleanly with zero errors and zero `any` occurrences.',
        },
        {
          id: 'lp-s09-d32',
          orderIndex: 32,
          dayNumber: 32,
          title: 'Unions, Type Narrowing & Discriminated Unions',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Make impossible UI and API states unrepresentable using discriminated unions and exhaustive `never` checks.',
          explanation:
            'Modeling async state with loose booleans (`isLoading`, `isError`, `data`, `error`) permits impossible combinations like `isLoading: true` AND `isError: true` at the exact same moment. A discriminated union tags every valid state with a shared literal `status` field so TypeScript narrows available properties automatically inside `if`/`switch` blocks. Adding an exhaustive `never` check guarantees that adding a new status later produces a compile-time error in every handler you forgot to update.',
          keyConcepts: [
            'Discriminated unions eliminate impossible boolean flag combinations',
            'Control-flow narrowing via `typeof`, `in`, `instanceof`, and custom type guards',
            'Exhaustive `switch` using `const _exhaustive: never = state;`',
            'Literal union types (`"idle" | "loading" | "error"`) beat broad `string`',
          ],
          examples: [
            {
              title: 'Impossible-State-Free Async State Machine',
              body: 'TypeScript proves `state.data` only exists when `status === "success"`.',
              language: 'typescript',
              code: `type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export function renderSummary(state: AsyncState<number>): string {
  switch (state.status) {
    case 'idle': return 'Ready';
    case 'loading': return 'Loading…';
    case 'success': return \`Loaded \${state.data} items\`;
    case 'error': return \`Error: \${state.message}\`;
    default: {
      const unreachable: never = state;
      return unreachable;
    }
  }
}`,
              explanation:
                'If you later add `{ status: "stale"; data: T }`, TypeScript immediately flags the `default` branch until every screen handles it.',
            },
          ],
          practiceTask:
            'Rewrite your Day 22 `cartReducer` action types as a discriminated union in TypeScript with an exhaustive `never` default branch, then prove removing a `case` breaks `tsc`.',
          commonMistakes: [
            'Using `{ loading: boolean; error?: string; data?: T }` instead of mutually exclusive union variants.',
            'Writing custom type predicates (`x is User`) that lie about runtime checks without actually validating fields.',
            'Omitting the `never` default check, letting new union variants fail silently at runtime.',
          ],
          quickRevision: [
            'How do discriminated unions prevent impossible UI state combinations?',
            'What happens at compile time when an exhaustive `never` check misses a new case?',
            'When is `in` narrowing preferable to `typeof`?',
          ],
          completionTask: 'Compile the discriminated-union reducer cleanly and verify the exhaustive check catches a missing action.',
        },
        {
          id: 'lp-s09-d33',
          orderIndex: 33,
          dayNumber: 33,
          title: 'Generics, Constraints & Built-In Utility Types',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Write reusable type-safe helpers using generic parameters, constraints (`extends`), and utility types.',
          explanation:
            'Generics let you write one function or container that preserves the caller’s exact type instead of erasing it to `any` or duplicating overloads. Pair generic parameters with constraints (`<T extends { id: string }>`) whenever your function reads a required property, and derive variations cleanly from existing models using built-in utility types (`Partial`, `Pick`, `Omit`, `Record`, `Required`, `ReturnType`) so fields never drift apart when a schema evolves.',
          keyConcepts: [
            'Generic type parameters `<T>` preserve caller types end-to-end',
            'Constraints (`<T extends { id: string }>`) document minimum shape requirements',
            'Utility types: `Pick`, `Omit`, `Partial`, `Record`, `Readonly`, `ReturnType`',
            'Deriving DTOs (`CreateUserInput = Omit<User, "id" | "createdAt">`) from core models',
          ],
          examples: [
            {
              title: 'Type-Safe `indexBy` Helper & Derived DTO Types',
              body: 'Zero duplication and full IntelliSense on dictionary lookups.',
              language: 'typescript',
              code: `export function indexBy<T, K extends string | number>(
  items: readonly T[],
  keyOf: (item: T) => K
): Partial<Record<K, T>> {
  const map: Partial<Record<K, T>> = {};
  for (const item of items) {
    map[keyOf(item)] = item;
  }
  return map;
}

interface Course { id: string; title: string; published: boolean; createdAt: string; }
type CreateCourseDto = Omit<Course, 'id' | 'createdAt'>;
type CoursePatchDto = Partial<Pick<Course, 'title' | 'published'>>;`,
              explanation:
                'Returning `Partial<Record<K, T>>` honestly communicates that looking up an arbitrary key may return `undefined`.',
            },
          ],
          practiceTask:
            'Implement generic helpers `groupBy<T, K>(items, fn)` and `fetchTyped<T>(url)` plus `CreateTaskDto` and `UpdateTaskDto` derived via `Omit`/`Partial`.',
          commonMistakes: [
            'Typing dictionary maps as `Record<string, T>` under default settings and forgetting missing keys are `undefined` at runtime.',
            'Adding pointless generic parameters `<T>` used only once in a parameter position.',
            'Copy-pasting `interface CreateUser` manually instead of deriving it with `Omit<User, ...>`, causing silent drift.',
          ],
          quickRevision: [
            'When should you derive a DTO with `Pick`/`Omit` instead of duplicating an interface?',
            'What does `<T extends { id: string }>` enforce?',
            'Why is `Partial<Record<string, T>>` safer than `Record<string, T>` for lookups?',
          ],
          completionTask: 'Compile `groupBy` and DTO types cleanly and verify invalid patch fields fail typechecking.',
        },
        {
          id: 'lp-s09-d34',
          orderIndex: 34,
          dayNumber: 34,
          title: 'Runtime Validation & Static Type Inference',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Bridge the compile-time vs runtime gap by validating external JSON with a schema library and inferring types.',
          explanation:
            'TypeScript vanishes completely after compilation—it *cannot* inspect an HTTP response, query string, or `localStorage` payload arriving in the browser at runtime. Whenever untrusted JSON crosses an application boundary, parse it through a runtime schema validator (such as Zod or a small hand-written validator function) and *infer* the static TypeScript type directly from that single source of truth. That guarantees your API assumptions and TypeScript types can never silently diverge.',
          keyConcepts: [
            'Compile-time erasure: TypeScript types do not exist at runtime',
            'Single source of truth: define validation schema once, infer static type via `z.infer<typeof Schema>`',
            'Validating both incoming API requests and untrusted third-party responses',
            'Fail loudly at the edge with clean contextual error messages',
          ],
          examples: [
            {
              title: 'Zero-Dependency Runtime Type Guard for External JSON',
              body: 'Even without external packages, validate shapes explicitly before trusting them.',
              language: 'typescript',
              code: `export interface UserSummary {
  id: string;
  email: string;
  role: 'MEMBER' | 'ADMIN';
}

export function parseUserSummary(raw: unknown): UserSummary {
  if (typeof raw !== 'object' || raw === null) {
    throw new Error('Expected user object');
  }
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.id !== 'string' ||
    typeof obj.email !== 'string' ||
    (obj.role !== 'MEMBER' && obj.role !== 'ADMIN')
  ) {
    throw new Error('Invalid user payload shape');
  }
  return { id: obj.id, email: obj.email, role: obj.role };
}`,
              explanation:
                'With Zod this shrinks to 5 lines (`z.object({...})`), and the principle is identical: validate `unknown` at the boundary before propagating typed data inward.',
            },
          ],
          practiceTask:
            'Wrap your `fetchJson` helper so callers pass a `parser: (raw: unknown) => T` function, ensuring bad server payloads throw cleanly instead of passing corrupt shapes into UI state.',
          commonMistakes: [
            'Assuming `const user: User = await res.json()` actually checks whether `user.email` is a string.',
            'Ignoring backend payload changes that turn a number field into a string silently.',
            'Validating every internal helper repeatedly instead of parsing once at the I/O boundary.',
          ],
          quickRevision: [
            'Why can TypeScript not catch a renamed JSON field coming from an external API?',
            'What does "parse, don’t validate" mean at system boundaries?',
            'How does `z.infer` eliminate schema-vs-interface drift?',
          ],
          completionTask: 'Test `parseUserSummary` against a valid object, a missing field, and an invalid role string.',
        },
        {
          id: 'lp-s09-d35',
          orderIndex: 35,
          dayNumber: 35,
          title: 'TypeScript Refactor Checkpoint',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Consolidate strict TS patterns across your task client, storage helper, and reducer with zero `any`.',
          explanation:
            'Refactoring existing working JavaScript into strict TypeScript reveals hidden nullability assumptions, misspelled string keys, and unclear function contracts immediately. Today you convert your Module 6/7 async helpers and Module 5 reducer into one clean, strict TypeScript package ready to power your React application in Module 9.',
          keyConcepts: [
            'Incremental migration: type leaf modules first, then wire callers upward',
            'Using `satisfies` to validate config literals without widening literal keys',
            'Zero `// @ts-ignore` shortcuts without written justification',
            'Running `tsc --noEmit` alongside tests as a mandatory verification step',
          ],
          examples: [
            {
              title: 'Using `satisfies` to Preserve Exact Literal Types',
              body: 'Check dictionary values against an interface while preserving autocomplete on keys.',
              language: 'typescript',
              code: `interface RouteMeta { title: string; requiresAuth: boolean; }

const ROUTES = {
  home: { title: 'Home', requiresAuth: false },
  dashboard: { title: 'Dashboard', requiresAuth: true },
} satisfies Record<string, RouteMeta>;

// ROUTES.dashboard.title compiles AND ROUTES.typo errors immediately!`,
              explanation:
                'Unlike `: Record<string, RouteMeta>`, `satisfies` validates every entry while keeping the exact literal keys `"home" | "dashboard"`.',
            },
          ],
          practiceTask:
            'Compile your migrated `cartReducer`, `fetchJson`, and `readStorage<T>` modules under `strict: true` with `ROUTES` config using `satisfies` and verify zero `any` or `@ts-ignore`.',
          commonMistakes: [
            'Slapping `// @ts-ignore` or `as any` to silence compiler errors instead of fixing the underlying type mismatch.',
            'Typing config maps with `: Record<string, T>` when `satisfies` preserves narrow literal keys.',
            'Skipping `noEmit` checks because the bundler transpiles TS without full typechecking.',
          ],
          quickRevision: [
            'Why does Vite/esbuild stripping types not guarantee your TypeScript actually typechecks?',
            'What advantage does `satisfies` give over a variable type annotation?',
            'In what order should you migrate a multi-file JS project to TS?',
          ],
          completionTask: 'Run `npx tsc --noEmit` and your unit assertion suite cleanly with exit code 0.',
        },
      ],
    },
    {
      id: 'lp-s09-m09',
      orderIndex: 9,
      title: 'React Fundamentals',
      dayRange: 'Days 36–41',
      summary: 'Think declaratively in components, JSX, props, state, controlled forms, list reconciliation keys, and side effects.',
      estimatedMinutes: 360,
      assessmentNote: 'Build a typed React task board supporting create, filter, toggle, delete, and side-effect cleanup.',
      lessons: [
        {
          id: 'lp-s09-d36',
          orderIndex: 36,
          dayNumber: 36,
          title: 'Components, JSX & Typed Props',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Author pure, declarative React function components with explicit TypeScript prop interfaces.',
          explanation:
            'React treats UI as a pure projection of state: `UI = f(state)`. Instead of imperatively hunting DOM nodes with `querySelector` and mutating `.textContent`, you describe *what* the screen should look like for the current props and state, and React’s reconciliation updates the real DOM minimally. JSX compiles into plain JavaScript calls, which means expressions (`{cond && <Badge />}` or ternaries) work naturally while statements (`if`) stay outside JSX braces. Always keep render functions pure—never trigger network calls or mutate external variables directly during render.',
          keyConcepts: [
            'Pure declarative render functions: same props + state always yield same JSX',
            'Explicit TypeScript prop interfaces and `children: React.ReactNode`',
            'Conditional rendering pitfall: `count > 0 && ...` instead of `count && ...` (which renders literal `0`!)',
            'JSX attributes follow DOM camelCase (`className`, `htmlFor`, `aria-label`)',
          ],
          examples: [
            {
              title: 'Typed Card Component with Clean Conditional Rendering',
              body: 'Prevent rendering stray `0`s and keep props minimal and explicit.',
              language: 'tsx',
              code: `interface CourseCardProps {
  title: string;
  lessonsCount: number;
  tag?: string;
}

export function CourseCard({ title, lessonsCount, tag }: CourseCardProps) {
  return (
    <article className="card">
      {tag ? <span className="badge">{tag}</span> : null}
      <h3>{title}</h3>
      {lessonsCount > 0 && <p>{lessonsCount} lessons</p>}
    </article>
  );
}`,
              explanation:
                'Writing `lessonsCount > 0 && ...` evaluates to boolean `false` instead of rendering the digit `0` into the page when a course is empty.',
            },
          ],
          practiceTask:
            'Create three typed React components (`Badge`, `CourseCard`, `SectionHeader`) and render them cleanly with optional props and `children`.',
          commonMistakes: [
            'Writing `{items.length && <List items={items} />}`, printing a stray `0` on screen when `items` is empty.',
            'Passing an entire giant object prop when the component only reads two primitive fields.',
            'Calling `fetch()` or mutating module-level arrays straight inside the component render body.',
          ],
          quickRevision: [
            'Why does `0 && <Banner />` render `0` in React?',
            'Why must component render functions remain pure?',
            'Why use `htmlFor` and `className` in JSX?',
          ],
          completionTask: 'Render all 3 components cleanly with `lessonsCount={0}` verifying zero stray `0` appears.',
        },
        {
          id: 'lp-s09-d37',
          orderIndex: 37,
          dayNumber: 37,
          title: 'Local State with `useState` & Immutable Updates',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Manage local component state cleanly using updater callbacks and new object/array references.',
          explanation:
            'React decides whether a state change needs a re-render using `Object.is` reference equality—mutating `items.push(newItem)` and calling `setItems(items)` passes the *exact same reference*, so React skips re-rendering completely. State updates are also asynchronous and batched within an event handler: calling `setCount(count + 1)` three times in a row reads the same stale snapshot `count` all three times. Whenever the next value depends on the previous one, pass a functional updater `setCount((prev) => prev + 1)` to guarantee accuracy.',
          keyConcepts: [
            'State snapshots per render: mutations do not trigger re-renders',
            'Functional updater `setCount((c) => c + 1)` avoids stale batched reads',
            'Updating arrays/objects immutably via spread, `map`, and `filter`',
            'Avoid duplicating derived state—compute filtered lists and totals during render',
          ],
          examples: [
            {
              title: 'Functional Updater & Immutable Toggle',
              body: 'Reliable updates even when triggered multiple times inside one handler.',
              language: 'tsx',
              code: `import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  return <button onClick={addThree}>Count: {count}</button>;
}`,
              explanation:
                'React passes the queued latest value into each updater callback so one click increments accurately by 3 instead of 1.',
            },
          ],
          practiceTask:
            'Build an interactive checklist component supporting add, toggle, remove, and a derived `"X of Y completed"` counter without storing `completedCount` in separate `useState`.',
          commonMistakes: [
            'Calling `items.push(x); setItems(items);` (same reference, UI never updates).',
            'Storing `filteredItems` in `useState` and trying to keep it synced manually with `useEffect`.',
            'Reading `count` immediately after `setCount(count + 1)` and wondering why it still logs the old value.',
          ],
          quickRevision: [
            'Why does mutating an array in place fail to trigger a React re-render?',
            'When must you use `setState(prev => ...)` instead of `setState(next)`?',
            'Why should `filteredItems` usually be computed during render instead of stored in `useState`?',
          ],
          completionTask: 'Confirm checklist updates cleanly and `"X of Y completed"` stays exact through rapid toggles.',
        },
        {
          id: 'lp-s09-d38',
          orderIndex: 38,
          dayNumber: 38,
          title: 'Events, Controlled Forms & Lifting State Up',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Build accessible controlled forms and share state cleanly between sibling components via their common parent.',
          explanation:
            'A controlled input makes React state the single source of truth (`value={email}` + `onChange={(e) => setEmail(e.target.value)}`), unlocking live character counts, instant clearing, and coordinated validation. When two sibling components (such as `<SearchBar>` and `<ResultsList>`) both need the same query string, lift that state up to their nearest shared parent and pass value + setter callback down as props. Avoid over-lifting unrelated state to the very top `App`, which forces unnecessary tree re-renders.',
          keyConcepts: [
            'Controlled inputs (`value` + `onChange`) vs uncontrolled `FormData` submission',
            'Typed React event handlers (`React.FormEvent<HTMLFormElement>`, `React.ChangeEvent<HTMLInputElement>`)',
            'Lifting state up to the nearest common ancestor of sibling consumers',
            'Passing semantic callbacks (`onFilterChange`) instead of leaking raw `setState` everywhere',
          ],
          examples: [
            {
              title: 'Controlled Form with Clean Submit Handler',
              body: 'Prevent default navigation, validate trimmed input, and notify parent cleanly.',
              language: 'tsx',
              code: `import { useState, type FormEvent } from 'react';

export function AddTaskForm({ onAdd }: { onAdd: (title: string) => void }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const clean = title.trim();
    if (clean.length < 3) {
      setError('Enter at least 3 characters.');
      return;
    }
    setError(null);
    onAdd(clean);
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="task-title">New task</label>
      <input id="task-title" value={title} onChange={(e) => setTitle(e.target.value)} />
      {error && <p role="alert">{error}</p>}
      <button type="submit">Add task</button>
    </form>
  );
}`,
              explanation:
                'Resetting `title` right after `onAdd(clean)` keeps React state and DOM input synchronized instantaneously.',
            },
          ],
          practiceTask:
            'Compose `<AddTaskForm>`, `<FilterBar>`, and `<TaskList>` inside one parent `<TaskBoard>` lifting `tasks` and `filter` state cleanly.',
          commonMistakes: [
            'Switching an input from `value={undefined}` to `value="abc"`, causing React’s uncontrolled-to-controlled warning.',
            'Lifting *every* tiny input keystroke into top-level `App`, lagging unrelated heavy widgets.',
            'Attaching `onClick` to the `<button type="submit">` instead of `onSubmit` on the `<form>` (breaks pressing Enter!).',
          ],
          quickRevision: [
            'Why attach submit logic to `<form onSubmit>` instead of `<button onClick>`?',
            'What causes React’s uncontrolled-to-controlled input warning?',
            'How high up the component tree should shared state be lifted?',
          ],
          completionTask: 'Verify submitting with Enter works, short titles show `role="alert"`, and filtering updates sibling list immediately.',
        },
        {
          id: 'lp-s09-d39',
          orderIndex: 39,
          dayNumber: 39,
          title: 'Lists, Stable Keys & Reconciliation',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Use stable entity keys so React preserves component state, focus, and DOM identity across reordering.',
          explanation:
            'When rendering arrays, React relies on the `key` prop to match elements across previous and next renders. If you pass the array index (`key={index}`) on a list where items can be inserted at the top, filtered, or deleted, React pairs old DOM inputs and checkbox states with the *wrong* data row—creating notoriously confusing bugs! Always use a stable, unique identifier coming from the data (`key={item.id}`), and never generate random keys like `key={Math.random()}` during render, which destroys and remounts every row on every keystroke.',
          keyConcepts: [
            'Keys identify sibling items across renders inside the same parent list',
            'Why `key={index}` breaks stateful rows during insert, delete, filter, or sort',
            'Never use `Math.random()` or `Date.now()` as keys during render',
            'Intentional `key={userId}` resets a child component’s local state cleanly when switching records',
          ],
          examples: [
            {
              title: 'Intentional Key-Based Form Reset Pattern',
              body: 'Reset draft form state automatically when switching the selected user record.',
              language: 'tsx',
              code: `// Whenever selectedId changes, React unmounts old form & mounts clean draft state
<ProfileEditor
  key={selectedUser.id}
  initialName={selectedUser.name}
  onSave={handleSave}
/>`,
              explanation:
                'Using `key={selectedUser.id}` eliminates fragile `useEffect(() => setName(initialName), [initialName])` syncing bugs completely.',
            },
          ],
          practiceTask:
            'Build a tiny demo comparing `key={index}` vs `key={item.id}` on a list containing an uncontrolled note `<input>` inside each row, then delete the first row to witness the index bug firsthand.',
          commonMistakes: [
            'Using array index as `key` on dynamic, reorderable, or deletable lists.',
            'Generating `key={crypto.randomUUID()}` inside `.map()`, wiping focus and cursor position on every keypress.',
            'Expecting `props.key` to be readable inside the child component (React reserves `key` internally).',
          ],
          quickRevision: [
            'When is `key={index}` acceptable, and when does it break UI correctness?',
            'What happens if you pass `key={Math.random()}` during render?',
            'How can `key={record.id}` replace a `useEffect` state-reset hack?',
          ],
          completionTask: 'Observe the deleted-row bug with `key={index}` and confirm `key={item.id}` preserves each row’s exact note.',
        },
        {
          id: 'lp-s09-d40',
          orderIndex: 40,
          dayNumber: 40,
          title: 'Synchronizing with External Systems: `useEffect` & Cleanup',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Use `useEffect` strictly for external synchronization—fetching, timers, subscriptions—with proper cleanup.',
          explanation:
            '`useEffect` is an escape hatch for synchronizing your component with systems *outside* React: HTTP APIs, timers, browser event listeners, WebSockets, or `document.title`. It is *not* meant for computing derived values or handling button click actions (those belong in render and event handlers respectively). Always list every reactive value read inside the effect in its dependency array, and return a cleanup function that aborts fetches, clears intervals, or removes listeners so React Strict Mode double-mounting and navigation never leak.',
          keyConcepts: [
            'When *not* to use `useEffect`: derived state and user-initiated event handlers',
            'Honest dependency arrays—never silence the exhaustive-deps lint rule blindly',
            'Cleanup functions cancel timers, listeners, and `AbortController` fetches',
            'Why React Strict Mode mounts/cleans/remounts effects in dev to expose missing cleanups',
          ],
          examples: [
            {
              title: 'Clean Data-Fetching Effect with Abort Cleanup',
              body: 'Prevent stale network responses and memory leaks on rapid prop changes.',
              language: 'tsx',
              code: `useEffect(() => {
  const controller = new AbortController();
  setState({ status: 'loading' });

  fetch(\`/api/courses/\${courseId}\`, { signal: controller.signal })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(\`HTTP \${r.status}\`))))
    .then((data) => setState({ status: 'success', data }))
    .catch((err) => {
      if (err.name === 'AbortError') return;
      setState({ status: 'error', message: err.message });
    });

  return () => controller.abort();
}, [courseId]);`,
              explanation:
                'If `courseId` changes from `"1"` to `"2"` mid-flight, React invokes the cleanup immediately to cancel course `"1"` before requesting course `"2"`.',
            },
          ],
          practiceTask:
            'Add a live keyboard shortcut listener (`/` focuses search input) and a `document.title` sync showing remaining tasks inside your `<TaskBoard>`, ensuring cleanup restores listeners on unmount.',
          commonMistakes: [
            'Leaving an empty `[]` dependency array when the effect reads `courseId` or `query` (classic stale closure bug!).',
            'Forgetting `clearInterval` / `removeEventListener` cleanup, doubling listeners on every re-mount.',
            'Using `useEffect` to compute `fullName = firstName + " " + lastName` instead of a plain variable during render.',
          ],
          quickRevision: [
            'Name two situations where you should *not* use `useEffect`.',
            'Why does React Strict Mode intentionally run effects twice during development?',
            'What bug occurs if you omit a reactive prop from the `useEffect` dependency array?',
          ],
          completionTask: 'Confirm unmount/remount leaves exactly one keydown listener and rapid `courseId` switches never display stale data.',
        },
        {
          id: 'lp-s09-d41',
          orderIndex: 41,
          dayNumber: 41,
          title: 'Refs (`useRef`), Focus Management & Fundamentals Review',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Use `useRef` for DOM focus and mutable non-render values without breaking declarative React rules.',
          explanation:
            '`useRef` gives you a mutable `{ current }` box that persists across renders *without* triggering a re-render when updated. It serves two distinct roles: holding references to DOM elements (moving focus into a search box or calling `dialog.showModal()`) and storing non-UI instance values like timer IDs or previous scroll offsets. Never read or write `ref.current` during render to pass data between components—use props and state for anything that affects rendered JSX.',
          keyConcepts: [
            'DOM refs for focus management, scrolling, and native `<dialog>` APIs',
            'Mutable value refs (timeout IDs) persist without triggering re-renders',
            '`useState` (triggers UI update) vs `useRef` (silent box across renders)',
            'Module 9 synthesis: typed components, state, forms, keys, effects, refs',
          ],
          examples: [
            {
              title: 'Focus Search Input via `useRef` on Shortcut',
              body: 'Reach directly for imperative focus without storing DOM state in `useState`.',
              language: 'tsx',
              code: `import { useRef, useEffect } from 'react';

export function SearchBox({ query, onChange }: { query: string; onChange: (v: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return <input ref={inputRef} aria-label="Search tasks" value={query} onChange={(e) => onChange(e.target.value)} />;
}`,
              explanation:
                'Always guard `inputRef.current?.focus()` with optional chaining and verify the user is not already typing inside another input before intercepting `/`!',
            },
          ],
          practiceTask:
            'Polish your `<TaskBoard>` with `/` focus shortcut, native `<dialog>` confirmation modal via ref, `useState` persistence, derived counts, stable `id` keys, and zero lint/type warnings.',
          commonMistakes: [
            'Mutating `ref.current` expecting the component JSX to re-render automatically.',
            'Intercepting global keyboard shortcuts even while focus sits inside `<textarea>` or `<input>`.',
            'Using refs to imperatively overwrite text that React already manages via JSX props.',
          ],
          quickRevision: [
            'What is the key difference between `useRef` and `useState`?',
            'Give two valid use cases for `useRef`.',
            'Why check `document.activeElement` before firing a global `/` shortcut?',
          ],
          completionTask: 'Run full keyboard walkthrough on `<TaskBoard>` verifying `/` focus, Escape close, and strict `tsc --noEmit`.',
        },
      ],
    },
    {
      id: 'lp-s09-m10',
      orderIndex: 10,
      title: 'Component Architecture',
      dayRange: 'Days 42–45',
      summary: 'Design composable React trees, custom hooks, render performance habits, and fault-tolerant error boundaries.',
      estimatedMinutes: 240,
      assessmentNote: 'Refactor `<TaskBoard>` into cohesive feature components, custom hooks, and an error boundary with clean props.',
      lessons: [
        {
          id: 'lp-s09-d42',
          orderIndex: 42,
          dayNumber: 42,
          title: 'Composition Over Prop Drilling & Compound Components',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Replace tangled boolean-flag mega-components with clean `children` composition slots.',
          explanation:
            'When a single `<Card>` grows 18 boolean props (`showHeader`, `hasFooterDivider`, `iconPosition`, `compactBadge`), every new requirement risks breaking three old screens. Passing JSX through `children` or named slot props (`header`, `actions`, `footer`) flattens prop drilling dramatically because the top caller renders the leaf component directly—intermediate wrappers never need to forward props they do not use. Compound patterns (`<Tabs><Tabs.List>...</Tabs.List></Tabs>`) extend this cleanly for tightly related widgets.',
          keyConcepts: [
            'Composition via `children` and named slots eliminates intermediate prop drilling',
            'Avoiding boolean-prop explosion (`isCompact`, `hideFooter`, `withBorder`)',
            'Splitting components around clear responsibilities rather than arbitrary line counts',
            'Colocating domain components inside `features/<name>/` directories',
          ],
          examples: [
            {
              title: 'Flexible Slot Layout Component',
              body: 'Eliminate 10 optional string/boolean props with explicit composition.',
              language: 'tsx',
              code: `interface PanelProps {
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export function Panel({ title, actions, children }: PanelProps) {
  return (
    <section className="panel">
      <header className="panel__header">
        <h2>{title}</h2>
        {actions ? <div className="panel__actions">{actions}</div> : null}
      </header>
      <div className="panel__body">{children}</div>
    </section>
  );
}`,
              explanation:
                'Callers can place a filter dropdown, badge, or link button in `actions` without `<Panel>` ever knowing what those controls do.',
            },
          ],
          practiceTask:
            'Refactor `<TaskBoard>` to use a composable `<Panel>` wrapper, `<EmptyState>` slot component, and separate `features/tasks/` module files.',
          commonMistakes: [
            'Wrapping trivial 2-line JSX expressions in 5 single-use wrapper files that obscure control flow.',
            'Adding `variant="special-modal-v2"` flags instead of letting callers compose `children`.',
            'Forwarding 6 untouched props through 3 intermediate layout shells when `children` eliminates them.',
          ],
          quickRevision: [
            'How does `children` composition fix prop drilling without adding React Context?',
            'What code smell signals a component should switch to composition slots?',
            'When is a separate component *not* worth extracting yet?',
          ],
          completionTask: 'Verify zero prop-drilled unused props remain in your `features/tasks/` tree.',
        },
        {
          id: 'lp-s09-d43',
          orderIndex: 43,
          dayNumber: 43,
          title: 'Extracting Reusable Custom Hooks',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Encapsulate stateful workflows (`useDebouncedValue`, `useLocalStorageState`) cleanly inside custom hooks.',
          explanation:
            'Custom hooks (`use*`) let you share stateful behavior and effect lifecycles across unrelated components without duplicate boilerplate. Good custom hooks solve a single cohesive problem, return a crisp tuple or object, manage their own cleanup, and stay free of JSX markup. Resist writing premature generic abstractions like `useDoEverything`; extract a hook the second time two views need identical debouncing, pagination, media-query tracking, or persistence logic.',
          keyConcepts: [
            'Naming rule `use*` lets React lint Rules of Hooks statically',
            'Each component calling a custom hook receives completely *isolated* state',
            'Returning clean typed objects or `as const` tuples',
            'Extracting hooks for timers, storage sync, media queries, and async queries',
          ],
          examples: [
            {
              title: 'Typed `useDebouncedValue` Custom Hook',
              body: 'Prevent firing API requests on every single keystroke.',
              language: 'ts',
              code: `import { useEffect, useState } from 'react';

export function useDebouncedValue<T>(value: T, delayMs = 250): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}`,
              explanation:
                'Clearing the timer on every keystroke guarantees `debounced` updates only after typing pauses for `delayMs`.',
            },
          ],
          practiceTask:
            'Extract `useDebouncedValue` and `useLocalStorageState<T>(key, initial)` inside `src/hooks/` and integrate both cleanly into your `<TaskBoard>`.',
          commonMistakes: [
            'Assuming two components using `useLocalStorageState` automatically share live in-memory state (each call owns separate React state unless synced via Context/store/storage event).',
            'Calling a custom hook conditionally inside an `if` block, breaking React’s hook call-order invariant.',
            'Hiding side-effect mutations inside a hook whose name sounds like a pure getter.',
          ],
          quickRevision: [
            'Do two sibling components calling the same custom hook share the same state instance?',
            'Why must hooks always be called at the top level unconditionally?',
            'What does returning `[value, setValue] as const` fix in TypeScript?',
          ],
          completionTask: 'Confirm search filtering debounces cleanly by 250ms and storage hook restores state across reloads.',
        },
        {
          id: 'lp-s09-d44',
          orderIndex: 44,
          dayNumber: 44,
          title: 'React Rendering Performance & Targeted Memoization',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Diagnose wasteful re-renders first and apply state colocation, `useMemo`, `useCallback`, and `React.memo` selectively.',
          explanation:
            'When a parent component re-renders, React re-renders its children recursively by default—usually in microseconds, which is completely fine! Optimize *after* measuring with React DevTools Profiler rather than wrapping every arrow function in `useCallback`. Your biggest wins are structural: colocate rapidly changing state (like typing in a search input) close to the component that uses it, pass stable `children`, and reserve `useMemo` + `React.memo` strictly for genuinely expensive calculations (sorting thousands of rows) or memoized heavy subtrees.',
          keyConcepts: [
            'Measure first with React DevTools Profiler—avoid premature memoization clutter',
            'State colocation pushes fast-changing inputs down into isolated leaf components',
            '`useMemo` caches expensive derived values; `useCallback` stabilizes function refs',
            'Why `React.memo` breaks silently when passed fresh inline objects/arrays',
          ],
          examples: [
            {
              title: 'Memoizing Expensive Derived Filtering Cleanly',
              body: 'Skip re-sorting a large table when unrelated modal state toggles.',
              language: 'tsx',
              code: `import { useMemo } from 'react';

export function TaskStats({ tasks, query }: { tasks: Task[]; query: string }) {
  const visibleTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? tasks.filter((t) => t.title.toLowerCase().includes(q)) : tasks;
  }, [tasks, query]);

  return <p>Showing {visibleTasks.length} of {tasks.length} tasks</p>;
}`,
              explanation:
                'Wrapping the filter pass in `useMemo` ensures toggling an unrelated sidebar or dialog never recomputes large list filtering.',
            },
          ],
          practiceTask:
            'Profile `<TaskBoard>` with React DevTools Profiler while typing into the search input; colocate draft input state so sibling summary panels stop re-rendering needlessly.',
          commonMistakes: [
            'Wrapping trivial additions (`a + b`) in `useMemo`, adding dependency overhead that costs more than the math.',
            'Wrapping a child in `React.memo` while still passing `style={{ color: "red" }}` inline on every parent render.',
            'Assuming `useMemo` guarantees permanent caching (React treats it as a performance hint).',
          ],
          quickRevision: [
            'Why is state colocation often cleaner and faster than `React.memo`?',
            'What breaks `React.memo` optimization on a child component?',
            'Should you memoize every function by default? Why not?',
          ],
          completionTask: 'Record before/after Profiler render notes showing eliminated wasted renders during typing.',
        },
        {
          id: 'lp-s09-d45',
          orderIndex: 45,
          dayNumber: 45,
          title: 'Error Boundaries, Suspense & Resilient UI Recovery',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Catch unexpected render crashes gracefully with Error Boundaries and code-split lazy routes.',
          explanation:
            'Without an Error Boundary, a single unhandled `TypeError` inside one widget tears down the entire React tree and leaves users staring at a blank white page. Wrapping route outlets or fragile widgets in a class-based `ErrorBoundary` isolates failures to that section, logs diagnostic details, and shows a calm `"Reload section"` fallback. Remember that Error Boundaries catch *render/lifecycle* errors only—async `fetch` rejections and event-handler exceptions still need explicit `try/catch` handling. Pair boundaries with `React.lazy` + `<Suspense>` to split heavy secondary views out of the initial JS bundle.',
          keyConcepts: [
            'Class-based `ErrorBoundary` (`getDerivedStateFromError`, `componentDidCatch`)',
            'What Error Boundaries miss: async promises, timers, and click event handlers',
            'Placing boundaries strategically around route outlets and independent widgets',
            'Route-level code splitting with `React.lazy` + `<Suspense fallback={...}>`',
          ],
          examples: [
            {
              title: 'Minimal Reusable Error Boundary Component',
              body: 'Isolate unexpected render errors and offer a clean recovery button.',
              language: 'tsx',
              code: `import { Component, type ReactNode } from 'react';

interface State { hasError: boolean; }
export class ErrorBoundary extends Component<{ children: ReactNode; fallbackTitle?: string }, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError(): State { return { hasError: true }; }
  componentDidCatch(error: Error) { console.error('UI boundary caught:', error); }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          <h2>{this.props.fallbackTitle ?? 'This section ran into an error.'}</h2>
          <button onClick={() => this.setState({ hasError: false })}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}`,
              explanation:
                'Resetting `hasError` lets users recover locally after transient errors without losing context across the rest of the shell.',
            },
          ],
          practiceTask:
            'Wrap your `<TaskBoard>` main panel in `<ErrorBoundary>`, add a temporary button that throws during render to confirm fallback isolation, then verify `"Try again"` recovers cleanly.',
          commonMistakes: [
            'Expecting `<ErrorBoundary>` to catch errors inside `onClick` handlers or unawaited `fetch` calls.',
            'Putting only one boundary at the very root so one broken chart hides the entire sidebar navigation.',
            'Forgetting to pass a clean skeleton fallback into `<Suspense>` around `React.lazy` routes.',
          ],
          quickRevision: [
            'Which types of errors does a React Error Boundary *not* catch?',
            'Why place Error Boundaries around individual routes instead of only at `App` root?',
            'How does `React.lazy` reduce initial page-load JavaScript?',
          ],
          completionTask: 'Verify a deliberate child render crash stays isolated inside `<ErrorBoundary>` while header/nav remain interactive.',
        },
      ],
    },
    {
      id: 'lp-s09-m11',
      orderIndex: 11,
      title: 'Routing & State',
      dayRange: 'Days 46–50',
      summary: 'Implement client-side routing, URL-driven state, Context + `useReducer`, and clean server-state caching separation.',
      estimatedMinutes: 300,
      assessmentNote: 'Add multi-route navigation, URL-synced filters, a reducer-powered Context store, and async cache invalidation to your React app.',
      lessons: [
        {
          id: 'lp-s09-d46',
          orderIndex: 46,
          dayNumber: 46,
          title: 'Client-Side Routing, Layouts & Dynamic Parameters',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Configure nested layouts, dynamic `:id` route parameters, active nav links, and explicit `404` catch-all routes.',
          explanation:
            'Single-page applications swap view components dynamically via the History API without triggering full document reloads, preserving shell navigation and in-memory state. Nested route layouts let shared headers and sidebars stay mounted around an `<Outlet />` while child pages change cleanly. Always handle missing routes with a real `404` fallback screen, read dynamic parameters like `:courseId` defensively (they arrive as `string | undefined`), and use `<Link>` / `<NavLink>` instead of `<a>` tags with manual click handlers so middle-click open-in-new-tab keeps working.',
          keyConcepts: [
            'Nested layout routes render shared chrome around `<Outlet />`',
            'Dynamic path params (`:id`) vs query search params (`?status=open&page=2`)',
            '`<Link>` and `<NavLink>` preserve browser history, keyboard, and new-tab UX',
            'Explicit catch-all `*` 404 route and SPA host rewrite considerations',
          ],
          examples: [
            {
              title: 'Nested Route Layout Sketch',
              body: 'Keep navigation mounted cleanly across sibling pages with a real 404 fallback.',
              language: 'tsx',
              code: `import { Routes, Route, Outlet, NavLink } from 'react-router-dom';

function AppLayout() {
  return (
    <div className="shell">
      <nav aria-label="Primary">
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
      </nav>
      <main><Outlet /></main>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CourseListPage />} />
        <Route path="/courses/:courseId" element={<CourseDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}`,
              explanation:
                'Using `<NavLink>` applies `aria-current="page"` automatically on the active route, giving assistive tech clear orientation.',
            },
          ],
          practiceTask:
            'Wire nested routes for `/`, `/tasks`, `/tasks/:taskId`, and `*` (404 page) with `<NavLink>` active styling and a working Back link.',
          commonMistakes: [
            'Using `<div onClick={() => navigate("/tasks")}>` instead of `<Link to="/tasks">`, breaking Ctrl/Cmd-click and screen-reader link announcements.',
            'Forgetting the `*` fallback route so unknown URLs render a blank screen.',
            'Using `window.location.href = "/tasks"` for internal links, triggering full page reloads and wiping React state.',
          ],
          quickRevision: [
            'Why prefer `<Link>` over `onClick={() => navigate(...)}` for navigation?',
            'When should state live in path params (`/tasks/:id`) versus query params (`?sort=due`)?',
            'What happens on static hosts if you refresh `/tasks/42` without SPA fallback rewrite rules?',
          ],
          completionTask: 'Test navigating via `<Link>`, refreshing `/tasks/42`, and opening an unknown URL to verify the 404 screen.',
        },
        {
          id: 'lp-s09-d47',
          orderIndex: 47,
          dayNumber: 47,
          title: 'URL Search Params as Shareable UI State',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Store filters, search queries, tabs, and pagination inside URL search params instead of ephemeral `useState`.',
          explanation:
            'The browser URL is one of the best state stores on the web: users can bookmark filtered results, hit Back/Forward naturally, share exact views with teammates, and refresh without losing context. Moving `status`, `q`, `sort`, and `page` from local `useState` into `useSearchParams` eliminates sync bugs immediately because the URL becomes the single source of truth. Validate every parameter defensively—someone can manually edit `?page=-5` or `?status=banana` in the address bar.',
          keyConcepts: [
            'URL as single source of truth for filters, pagination, sorting, and active tabs',
            'Validating and sanitizing untrusted query string values to safe defaults',
            'Resetting `page=1` whenever search text or filters narrow results',
            'Using `{ replace: true }` for rapid keystroke updates vs push for discrete navigation',
          ],
          examples: [
            {
              title: 'Defensive Query-Param Reader Helper',
              body: 'Parse user-editable URL strings safely back into typed filters.',
              language: 'ts',
              code: `export type StatusFilter = 'all' | 'open' | 'done';

export function parseTaskParams(params: URLSearchParams) {
  const rawStatus = params.get('status');
  const status: StatusFilter =
    rawStatus === 'open' || rawStatus === 'done' ? rawStatus : 'all';
  const rawPage = Number(params.get('page'));
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const q = params.get('q') ?? '';
  return { status, page, q };
}`,
              explanation:
                'Treating URL query params like untrusted external input keeps pagination math and filter enums completely safe.',
            },
          ],
          practiceTask:
            'Migrate your `<TaskBoard>` filter, search query, and page number into `useSearchParams` using `parseTaskParams`, resetting `page` to `1` on filter changes.',
          commonMistakes: [
            'Mirroring `useSearchParams` into a second duplicate `useState` and fighting endless sync effects.',
            'Leaving `page=4` in the URL when the user switches to a filter that only has 1 page of results.',
            'Pushing a new history entry on every single keystroke inside a search bar.',
          ],
          quickRevision: [
            'Why is keeping filters in the URL better than `useState`?',
            'Why must `?page=` and `?status=` be validated defensively?',
            'When should updating query params use `replace: true`?',
          ],
          completionTask: 'Copy a filtered URL, open it in a fresh tab, and verify identical filtered results render immediately.',
        },
        {
          id: 'lp-s09-d48',
          orderIndex: 48,
          dayNumber: 48,
          title: 'React Context + `useReducer` for Predictable Shared State',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Share cohesive app-wide state (auth, theme, notifications) without prop drilling or sluggish re-renders.',
          explanation:
            'React Context teleports values straight down the tree without passing props through untouched intermediates—making it ideal for low-frequency global concerns like current user, theme, or toast queue. Pairing Context with `useReducer` centralizes complex state transitions inside one pure, unit-testable function. Watch Context’s main performance caveat: whenever a provider’s value object reference changes, *every* consumer re-renders, so split unrelated domains (e.g., `AuthContext` vs `ToastContext`) and memoize the provider value object.',
          keyConcepts: [
            'Context solves dependency injection across distant layers—not high-frequency global state',
            'Splitting state and dispatch contexts reduces unnecessary consumer re-renders',
            'Custom consumer guard hook (`useAuth()`) throws clearly if used outside `<AuthProvider>`',
            'Pairing `useReducer` with discriminated-union actions for clean state transitions',
          ],
          examples: [
            {
              title: 'Safe Typed Context Hook Pattern',
              body: 'Eliminate null checks at every consumer call site.',
              language: 'tsx',
              code: `import { createContext, useContext, useReducer, type Dispatch } from 'react';

type Toast = { id: string; message: string };
type Action = { type: 'PUSH'; toast: Toast } | { type: 'DISMISS'; id: string };

const ToastContext = createContext<{ toasts: Toast[]; dispatch: Dispatch<Action> } | null>(null);

function toastReducer(state: Toast[], action: Action): Toast[] {
  if (action.type === 'PUSH') return [...state, action.toast];
  return state.filter((t) => t.id !== action.id);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, dispatch] = useReducer(toastReducer, []);
  return <ToastContext.Provider value={{ toasts, dispatch }}>{children}</ToastContext.Provider>;
}

export function useToasts() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToasts must be used inside <ToastProvider>.');
  return ctx;
}`,
              explanation:
                'Failing fast when `<ToastProvider>` is missing gives developers an immediate explicit error rather than confusing `null` reads.',
            },
          ],
          practiceTask:
            'Build `ToastProvider` + `useToasts` and trigger accessible toast notifications whenever tasks are added, completed, or deleted.',
          commonMistakes: [
            'Dumping auth, theme, live form typing, and fetched server arrays into one giant `AppContext`.',
            'Providing an inline `{ state, setState }` default value so forgetting the Provider fails silently instead of throwing.',
            'Using Context to avoid passing props down just 1 or 2 levels where simple props are clearer.',
          ],
          quickRevision: [
            'Why split unrelated data into separate Context providers?',
            'What benefit does throwing inside `useToasts()` when `ctx === null` provide?',
            'Why is Context a poor fit for rapidly mutating state like mouse coordinates?',
          ],
          completionTask: 'Trigger push + dismiss toasts from deeply nested components cleanly with zero prop drilling.',
        },
        {
          id: 'lp-s09-d49',
          orderIndex: 49,
          dayNumber: 49,
          title: 'Client State vs Server State & Caching Basics',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Separate local UI state cleanly from asynchronous cached server state, stale times, and invalidation.',
          explanation:
            'A major architectural leap in React happens when you stop stuffing API responses into manual global stores alongside `isModalOpen`. Server state behaves completely differently from UI state: it is owned remotely, shared by other users, can go stale instantly, needs deduplication, background refresh, error retries, and cache invalidation after writes. Whether you write a clean small cache hook or adopt a dedicated query library later, always understand cache keys (`["tasks", filter]`), invalidation after mutations, and rollback on optimistic failures.',
          keyConcepts: [
            'UI state (modal open, active tab) vs Server state (remote DB snapshot)',
            'Structured cache keys (`["tasks", { status, page }]`) avoid cross-filter collisions',
            'Invalidating affected queries after `POST`/`PATCH`/`DELETE` mutations',
            'Avoiding stale duplicate copies between Context and backend responses',
          ],
          examples: [
            {
              title: 'Cache Key + Post-Mutation Invalidation Flow',
              body: 'Conceptual model behind every reliable server-state layer.',
              language: 'ts',
              code: `// Cache key mirrors every input parameter that changes the server response
const tasksKey = (status: string, page: number) => \`tasks:status=\${status}:page=\${page}\`;

// After POST /api/tasks succeeds:
// 1. Delete/invalidate all keys starting with "tasks:"
// 2. Re-fetch currently mounted task queries so lists stay truthful to SQL`,
              explanation:
                'Prefix invalidation ensures updating a task on page 1 also keeps counts and page 2 fresh instead of showing stale cached data.',
            },
          ],
          practiceTask:
            'Classify every piece of state inside your current app into three buckets: `URL State`, `Local UI State`, and `Server State` in a short Markdown architecture table.',
          commonMistakes: [
            'Copying fetched server lists into global state and writing 60 lines of manual syncing logic after every edit.',
            'Keying cache strictly by `"/api/tasks"` while ignoring `?status=done`, mixing unrelated results together.',
            'Forgetting to invalidate cached lists after creating or deleting a record in another tab/view.',
          ],
          quickRevision: [
            'List three ways server state differs from client UI state.',
            'Why must every filter parameter appear inside a query cache key?',
            'What happens if a mutation skips invalidating related list queries?',
          ],
          completionTask: 'Save your 3-bucket state classification table and remove at least one duplicated state field.',
        },
        {
          id: 'lp-s09-d50',
          orderIndex: 50,
          dayNumber: 50,
          title: 'Routing & State Checkpoint: Protected Multi-View App',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Combine routing, URL params, reducer Context, and simulated async cache into one clean multi-view SPA.',
          explanation:
            'Today ties Modules 9–11 together: your React app supports nested layouts, dynamic detail routes, shareable URL search filters, toast notifications via Context + `useReducer`, error boundaries, and clean mock-adapter server state waiting to connect to real Express endpoints in Module 14. Clean boundaries now make swapping the simulated adapter for real `fetch()` take minutes instead of a rewrite.',
          keyConcepts: [
            'Swappable repository/adapter boundary between UI hooks and transport layer',
            'Protecting routes cleanly with `<RequireAuth>` wrapper preserving `?next=`',
            'Keyboard-friendly navigation with page titles updated per route',
            'Explicit loading/error/empty views across every routed page',
          ],
          examples: [
            {
              title: 'Minimal `<RequireAuth>` Route Guard',
              body: 'Redirect guests cleanly while remembering where they wanted to go.',
              language: 'tsx',
              code: `import { Navigate, useLocation } from 'react-router-dom';

export function RequireAuth({ isAuthenticated, isLoading, children }: {
  isAuthenticated: boolean;
  isLoading: boolean;
  children: React.ReactNode;
}) {
  const location = useLocation();
  if (isLoading) return <p role="status">Checking session…</p>;
  if (!isAuthenticated) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={\`/login?next=\${next}\`} replace />;
  }
  return <>{children}</>;
}`,
              explanation:
                'Using `replace` keeps `/login` from trapping the user in a redirect loop if they press the browser Back button.',
            },
          ],
          practiceTask:
            'Wire `<RequireAuth>`, nested routes, URL search filters, toast Context, and `<ErrorBoundary>` across your app, confirming `tsc --noEmit` and production build succeed.',
          commonMistakes: [
            'Forgetting `replace` on `<Navigate to="/login" />`, trapping users in a Back-button loop.',
            'Redirecting during `isLoading` before session restoration resolves.',
            'Hardcoding `fetch` logic straight inside page JSX rather than behind a thin API module.',
          ],
          quickRevision: [
            'Why pass `replace` to `<Navigate>` inside `<RequireAuth>`?',
            'Why encode `location.pathname + location.search` into `?next=`?',
            'What advantage does isolating API calls behind an adapter module bring?',
          ],
          completionTask: 'Build passes cleanly with zero TypeScript errors and all route transitions, 404s, and redirects verified.',
        },
      ],
    },
    {
      id: 'lp-s09-m12',
      orderIndex: 12,
      title: 'APIs & HTTP',
      dayRange: 'Days 51–54',
      summary: 'Design clean REST contracts, resource URLs, pagination, CORS headers, idempotency, and real-time trade-offs.',
      estimatedMinutes: 240,
      assessmentNote: 'Author a complete REST API specification covering methods, status codes, CORS, pagination, and error envelopes.',
      lessons: [
        {
          id: 'lp-s09-d51',
          orderIndex: 51,
          dayNumber: 51,
          title: 'REST Principles, Resource Naming & CRUD Mapping',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Design intuitive, noun-oriented RESTful URLs paired with accurate HTTP methods and status codes.',
          explanation:
            'REST models an API around *resources* (plural nouns such as `/api/courses`, `/api/tasks/:id`) manipulated through uniform HTTP verbs (`GET` read, `POST` create, `PUT` full replace, `PATCH` partial update, `DELETE` remove). Consistent conventions let teammates predict endpoint paths without reading a manual every time. For actions that do not map neatly to pure CRUD—like approving a request or canceling a booking—prefer an explicit sub-resource transition endpoint (`POST /api/bookings/:id/cancel`) rather than overloading vague query strings.',
          keyConcepts: [
            'Plural resource nouns and clean nesting (max 2 levels deep)',
            'Method mapping: `GET` (200), `POST` (201), `PATCH`/`PUT` (200), `DELETE` (204)',
            'Versioning strategy (`/api/v1/...`) for breaking contract evolution',
            'Consistent camelCase JSON field naming and envelope discipline',
          ],
          examples: [
            {
              title: 'Clean REST Resource Table',
              body: 'Predictable contracts for a full-stack task tracker.',
              language: 'http',
              code: `GET    /api/v1/projects                 -> 200 OK   { items, pagination }
POST   /api/v1/projects                 -> 201 Created { project }
GET    /api/v1/projects/:id             -> 200 OK   { project } | 404
PATCH  /api/v1/projects/:id             -> 200 OK   { project } | 400 | 404
DELETE /api/v1/projects/:id             -> 204 No Content | 404
GET    /api/v1/projects/:id/tasks       -> 200 OK   { items }`,
              explanation:
                'Keeping nesting shallow prevents unwieldy URLs like `/api/orgs/1/teams/2/projects/3/boards/4/tasks/5`.',
            },
          ],
          practiceTask:
            'Design a complete REST endpoint spec in Markdown for a study-group platform (users, groups, sessions, RSVPs), checking every route uses plural nouns and accurate success/error codes.',
          commonMistakes: [
            'Putting verbs in paths (`/api/createTask`, `/api/getAllUsers`).',
            'Nesting URLs 4–5 levels deep when the child ID is already globally unique.',
            'Using `POST` for read-only search queries solely out of habit instead of `GET` with query parameters (unless payload is huge/sensitive).',
          ],
          quickRevision: [
            'What is the difference between `PUT` and `PATCH`?',
            'Why cap nested REST routes at roughly 2 levels deep?',
            'How do you cleanly model non-CRUD domain actions like "archive" or "approve"?',
          ],
          completionTask: 'Save your study-group REST spec covering 10+ endpoints with status codes and auth requirements.',
          refLessonId: 'csf-rest-api-rest-principles',
          resources: [
            { type: 'lesson', label: 'REST Principles & Constraints', refId: 'csf-rest-api-rest-principles' },
            { type: 'lesson', label: 'HTTP Methods & CRUD Mapping', refId: 'csf-rest-api-http-methods' },
          ],
        },
        {
          id: 'lp-s09-d52',
          orderIndex: 52,
          dayNumber: 52,
          title: 'Same-Origin Policy, CORS & Preflight Requests',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Diagnose and configure Cross-Origin Resource Sharing safely without disabling browser protections.',
          explanation:
            'An *origin* is the exact tuple `(scheme, host, port)`—so `http://localhost:5173` and `http://localhost:4000` are *different origins*. Browsers enforce the Same-Origin Policy to stop malicious tabs from silently reading responses from another signed-in site. CORS lets a server explicitly allow trusted origins via `Access-Control-Allow-Origin`. Non-simple requests (e.g., `application/json` `POST`, custom `Authorization` headers, `DELETE`) trigger an automatic `OPTIONS` preflight check first. Importantly, CORS is enforced *by browsers*—it never replaces server authentication against `curl` or scripts.',
          keyConcepts: [
            'Origin = scheme + host + port (`https://app.example.com` ≠ `https://api.example.com`)',
            '`OPTIONS` preflight checks allowed origins, methods, and headers before sending writes',
            'Never combine `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true`',
            'CORS is a browser safeguard, *not* server-side API authorization',
          ],
          examples: [
            {
              title: 'Explicit Origin Allowlist Headers',
              body: 'Echo only trusted configured origins and include `Vary: Origin` for caches.',
              language: 'ts',
              code: `const ALLOWED_ORIGINS = new Set([
  'http://localhost:5173',
  'https://app.example.com',
]);

export function applyCorsHeaders(origin: string | undefined, res: { setHeader: (k: string, v: string) => void }) {
  res.setHeader('Vary', 'Origin');
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }
}`,
              explanation:
                'Setting `Vary: Origin` stops CDNs or proxies from caching an `Access-Control-Allow-Origin` header granted to one domain and serving it to another.',
            },
          ],
          practiceTask:
            'Inspect a real `OPTIONS` preflight exchange in DevTools Network tab (or simulate with `curl -X OPTIONS -H "Origin: ..."`) and verify every CORS header returned.',
          commonMistakes: [
            'Blindly reflecting `req.headers.origin` back as allowed without checking an allowlist (lets *any* site read credentialed responses!).',
            'Assuming CORS stops attackers using `curl` or Python scripts.',
            'Forgetting `Vary: Origin` when dynamically matching multiple allowed origins.',
          ],
          quickRevision: [
            'Which three parts define a browser origin?',
            'Why does a `POST` with `Content-Type: application/json` trigger an `OPTIONS` preflight?',
            'Why is blindly echoing `req.headers.origin` dangerous?',
          ],
          completionTask: 'Document exact `OPTIONS` preflight request/response headers confirming an allowed vs blocked origin.',
          refLessonId: 'csf-rest-api-cors',
          resources: [
            { type: 'lesson', label: 'CORS Handling', refId: 'csf-rest-api-cors' },
            { type: 'lesson', label: 'HTTP Headers In REST APIs', refId: 'csf-rest-api-http-headers' },
          ],
        },
        {
          id: 'lp-s09-d53',
          orderIndex: 53,
          dayNumber: 53,
          title: 'Pagination, Idempotency & Standard Error Envelopes',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Design scalable list endpoints, duplicate-safe write retries, and predictable machine-readable errors.',
          explanation:
            'APIs live on flaky mobile networks where clients retry timed-out requests and lists grow past ten thousand rows. Offset pagination (`?page=2&limit=20`) is simple for small jumped-page tables, while cursor pagination (`?cursor=<lastId>&limit=20`) stays fast and immune to duplicate/skipped rows during live inserts. For payments or critical writes, an `Idempotency-Key` header lets servers return the original response instead of executing a duplicate mutation. Always pair endpoints with one stable error envelope carrying a machine-readable `code`, human `message`, and optional `fieldErrors`.',
          keyConcepts: [
            'Offset pagination (simple, slow at deep offsets) vs keyset/cursor pagination (stable & O(log n))',
            'Idempotency keys make retried `POST` requests safe against duplicate writes',
            'Standard JSON error envelope `{ error: { code, message, fieldErrors, requestId } }`',
            'Rate-limiting headers (`429 Too Many Requests`, `Retry-After`)',
          ],
          examples: [
            {
              title: 'Cursor Pagination Response Shape',
              body: 'Fetch `limit + 1` rows to detect `hasMore` without running an extra `COUNT(*)`.',
              language: 'json',
              code: `{
  "items": [
    { "id": "tsk_105", "title": "Add rate limiter", "createdAt": "2026-12-20T10:00:00Z" },
    { "id": "tsk_104", "title": "Verify CORS headers", "createdAt": "2026-12-20T09:45:00Z" }
  ],
  "nextCursor": "2026-12-20T09:45:00Z_tsk_104",
  "hasMore": true
}`,
              explanation:
                'Tie-breaking cursors with `(createdAt, id)` guarantees no row is ever skipped or duplicated even when two items share the exact same timestamp.',
            },
          ],
          practiceTask:
            'Add cursor pagination, idempotency-key behavior notes, and a unified error envelope to your Module 12 API specification.',
          commonMistakes: [
            'Paginating strictly on `created_at` without a unique tie-breaker like `id`.',
            'Running `SELECT COUNT(*)` on million-row tables on every infinite-scroll request.',
            'Changing error JSON keys between routes so frontend error handlers break randomly.',
          ],
          quickRevision: [
            'Why does `limit + 1` avoid an extra `COUNT(*)` query?',
            'Why must a cursor include a unique tie-breaker alongside `created_at`?',
            'How does an `Idempotency-Key` header prevent double charges on retry?',
          ],
          completionTask: 'Confirm your API spec covers pagination, `429` handling, and one uniform error schema.',
          refLessonId: 'csf-rest-api-idempotency',
          resources: [
            { type: 'lesson', label: 'Idempotency', refId: 'csf-rest-api-idempotency' },
            { type: 'lesson', label: 'Pagination Strategies', refId: 'csf-rest-api-pagination-strategies' },
          ],
        },
        {
          id: 'lp-s09-d54',
          orderIndex: 54,
          dayNumber: 54,
          title: 'Polling, SSE, WebSockets & Webhooks Trade-Offs',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Choose the simplest real-time or server-push transport that actually matches the workload.',
          explanation:
            'Do not default straight to WebSockets every time a UI needs updated status—they add stateful connection scaling, heartbeat pings, and reconnection complexity. For infrequent updates, short polling every few seconds is dead simple; for one-way live feeds (progress logs, AI token streaming, notifications), Server-Sent Events (SSE) ride smoothly over standard HTTP with automatic browser reconnection; reserve bidirectional WebSockets strictly for low-latency two-way features like chat or collaborative canvases. For server-to-server events, signed webhooks decouple providers cleanly.',
          keyConcepts: [
            'Polling: simplest stateless HTTP trade-off for low-frequency status checks',
            'SSE (`text/event-stream`): native one-way HTTP streaming with auto-reconnect',
            'WebSockets: full-duplex stateful TCP upgrade for chat/games/presence',
            'Webhooks: server-to-server callbacks requiring HMAC signature verification + replay protection',
          ],
          examples: [
            {
              title: 'Transport Selection Matrix',
              body: 'Pick the simplest mechanism meeting actual latency and directionality needs.',
              language: 'markdown',
              code: `| Use Case | Best Transport | Why |
|---|---|---|
| Build job status (every 5s) | Polling | Stateless, cache-friendly, zero sticky sessions |
| Live notification / log stream | SSE | Unidirectional HTTP, built-in browser retry |
| Multiplayer board / live chat | WebSocket | True bidirectional low-latency messaging |
| Payment gateway settled event | Webhook | Async server-to-server push (verify HMAC!) |`,
              explanation:
                'Matching complexity to the actual direction of data flow saves days of operational maintenance.',
            },
          ],
          practiceTask:
            'Pick 5 product features (order tracking, collaborative editor, stock ticker, payment confirmation, daily digest) and write a 2-line justification for each chosen transport.',
          commonMistakes: [
            'Setting up sticky-session WebSocket infrastructure just to poll a job status once every 10 seconds.',
            'Accepting inbound webhooks without verifying the provider’s HMAC signature using constant-time comparison.',
            'Skipping exponential reconnect jitter on client sockets, triggering thundering-herd spikes after restarts.',
          ],
          quickRevision: [
            'When is SSE simpler and better than WebSockets?',
            'Why must incoming webhook handlers verify an HMAC signature?',
            'Why add random jitter to client reconnection backoff?',
          ],
          completionTask: 'Save your 5-feature transport decision table noting one trade-off per row.',
          refLessonId: 'csf-rest-api-real-time-communication',
          resources: [
            { type: 'lesson', label: 'Long Polling vs WebSockets vs SSE', refId: 'csf-rest-api-real-time-communication' },
            { type: 'lesson', label: 'Webhooks', refId: 'csf-rest-api-webhooks' },
          ],
        },
      ],
    },
    {
      id: 'lp-s09-m13',
      orderIndex: 13,
      title: 'Node.js',
      dayRange: 'Days 55–58',
      summary: 'Build efficient backend scripts and servers using Node runtime architecture, streams, config hygiene, and raw HTTP.',
      estimatedMinutes: 240,
      assessmentNote: 'Build a zero-framework Node.js HTTP server supporting JSON routing, graceful SIGTERM shutdown, and env validation.',
      lessons: [
        {
          id: 'lp-s09-d55',
          orderIndex: 55,
          dayNumber: 55,
          title: 'Node.js Runtime, Event Loop & Non-Blocking I/O',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Explain how Node handles thousands of concurrent I/O requests on a single JS thread via libuv.',
          explanation:
            'Node.js pairs the V8 JavaScript engine with libuv’s asynchronous I/O loop and background worker pool. That makes Node remarkably strong for I/O-bound web APIs waiting on databases, caches, or HTTP calls—yet fragile when a single request runs heavy CPU work like synchronous image resizing, giant JSON parsing, or `bcrypt` with blocking calls. Because all incoming requests share one JS thread, blocking the event loop for 500ms pauses *every single connected user* at once.',
          keyConcepts: [
            'V8 JS thread + libuv non-blocking OS sockets + small thread pool (DNS/crypto/fs)',
            'Asynchronous `fs/promises` vs event-loop-blocking `*Sync` APIs',
            'Why CPU-intensive tasks belong in Worker Threads or background queues',
            'Measuring event-loop lag when diagnosing sudden API tail latency',
          ],
          examples: [
            {
              title: 'Async File Read with `node:fs/promises`',
              body: 'Never block incoming requests with `readFileSync` inside route handlers.',
              language: 'ts',
              code: `import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function loadConfigFile(filename: string): Promise<Record<string, unknown>> {
  const safePath = join(process.cwd(), 'config', filename);
  const content = await readFile(safePath, 'utf8');
  return JSON.parse(content) as Record<string, unknown>;
}`,
              explanation:
                'Note: in real user-facing endpoints, also confirm the resolved path stays inside `config/` to block `../` path traversal attacks!',
            },
          ],
          practiceTask:
            'Write a small Node script demonstrating how a synchronous 1-second busy loop delays a simultaneous `setTimeout(..., 10)` timer by ~1,000ms, then compare against async `fs/promises`.',
          commonMistakes: [
            'Calling `fs.readFileSync()` or `crypto.pbkdf2Sync()` inside an active HTTP request handler.',
            'Joining raw user filenames with `path.join(dir, req.query.file)` without verifying resolved path containment.',
            'Assuming Node runs every `async` JS function in parallel across multiple CPU cores.',
          ],
          quickRevision: [
            'Why does Node handle 1,000 concurrent DB queries well yet stall on one heavy CPU loop?',
            'When is `readFileSync` acceptable (startup) versus harmful (request handler)?',
            'What vulnerability arises from unvalidated `path.join(base, userInput)`?',
          ],
          completionTask: 'Run your blocking-loop timing demo and log the delayed timer delta.',
        },
        {
          id: 'lp-s09-d56',
          orderIndex: 56,
          dayNumber: 56,
          title: 'Environment Variables, Secrets & Process Lifecycle',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Manage runtime config safely via `process.env` and shut down cleanly on `SIGINT`/`SIGTERM`.',
          explanation:
            'Cloud orchestrators and containers control your app using environment variables and POSIX signals: when deploying a new version, the platform sends `SIGTERM` expecting your server to stop accepting new connections, finish in-flight requests, close database pools cleanly, and exit `0`. Validate all required environment variables immediately at startup so misconfigured deployments fail loudly in 50ms instead of crashing on the first user checkout request hours later.',
          keyConcepts: [
            'Twelve-Factor config: read secrets/URLs strictly from `process.env`',
            'Fail-fast startup validation with zero insecure fallback defaults',
            'Graceful shutdown on `SIGTERM`/`SIGINT`: `server.close()` + `db.end()`',
            'Handling `unhandledRejection` / `uncaughtException` safely (log and exit)',
          ],
          examples: [
            {
              title: 'Graceful Shutdown Listener',
              body: 'Finish active requests cleanly during deployments without dropping responses.',
              language: 'ts',
              code: `import type { Server } from 'node:http';

export function registerShutdown(server: Server, cleanup: () => Promise<void>) {
  const shutdown = (signal: string) => {
    console.log(\`Received \${signal}, closing server…\`);
    server.close(async () => {
      await cleanup();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}`,
              explanation:
                'Calling `.unref()` on the forced-exit timer guarantees the timer itself never holds Node open after `server.close` finishes promptly.',
            },
          ],
          practiceTask:
            'Create `config/env.ts` + `registerShutdown()` in a Node TypeScript starter, run it, send `SIGINT` (`Ctrl+C`), and confirm clean shutdown logging.',
          commonMistakes: [
            'Exiting immediately on `SIGTERM` and aborting active database writes mid-transaction.',
            'Forgetting `.unref()` on fallback shutdown timeouts so processes hang unnecessarily.',
            'Catching `uncaughtException` and trying to keep running with corrupted memory state.',
          ],
          quickRevision: [
            'What happens during a rolling deploy if your server ignores `SIGTERM`?',
            'Why call `.unref()` on the forced-shutdown fallback timer?',
            'Why should `config/env.ts` crash immediately if `DATABASE_URL` is missing?',
          ],
          completionTask: 'Verify `Ctrl+C` runs cleanup callbacks and exits cleanly with status 0.',
        },
        {
          id: 'lp-s09-d57',
          orderIndex: 57,
          dayNumber: 57,
          title: 'Buffers, Streams & Bounded Memory Processing',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Process large files and request bodies incrementally using Node streams with backpressure and size caps.',
          explanation:
            'Calling `readFile()` on a 2GB export loads all 2GB into RAM instantly, crashing containers with Out-Of-Memory kills once two users download together. Node streams process chunks incrementally using constant memory while honoring *backpressure*—pausing fast reads whenever slow network writes catch up. Prefer `pipeline()` from `node:stream/promises` over raw `.pipe()` because `pipeline()` propagates errors and destroys dangling file descriptors cleanly when clients disconnect midway.',
          keyConcepts: [
            'Constant-memory chunked I/O with Readable, Transform, and Writable streams',
            'Backpressure prevents fast producers from overflowing slow consumer RAM',
            '`pipeline()` cleans up failed/aborted streams automatically unlike `.pipe()`',
            'Enforcing byte-size caps while buffering JSON request bodies',
          ],
          examples: [
            {
              title: 'Safe Bounded JSON Request Body Reader',
              body: 'Prevent giant payload attacks when reading raw `node:http` streams.',
              language: 'ts',
              code: `import type { IncomingMessage } from 'node:http';

export async function readJsonBody(req: IncomingMessage, maxBytes = 100_000): Promise<unknown> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) throw new Error('Payload Too Large');
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}`,
              explanation:
                'Counting bytes *before* concatenating lets you reject oversized payloads immediately without exhausting server heap memory.',
            },
          ],
          practiceTask:
            'Write a Node script using `pipeline(createReadStream(...), transform, createWriteStream(...))` to filter/transform a multi-megabyte CSV/text log line by line without loading it fully into RAM.',
          commonMistakes: [
            'Using `a.pipe(b)` without attaching error handlers to *every* stream, crashing or leaking descriptors silently.',
            'Buffering arbitrary uploaded files completely in RAM instead of streaming to disk/object storage.',
            'Measuring `raw.length` characters instead of `Buffer` byte length when enforcing payload limits.',
          ],
          quickRevision: [
            'Why prefer `stream/promises` `pipeline()` over `.pipe()`?',
            'What problem does stream backpressure solve?',
            'Why enforce byte caps *during* chunk reading instead of after `JSON.parse()`?',
          ],
          completionTask: 'Run your streaming transform script and confirm it handles missing input files with clean error cleanup.',
        },
        {
          id: 'lp-s09-d58',
          orderIndex: 58,
          dayNumber: 58,
          title: 'Raw `node:http` Server Checkpoint',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Build a minimal HTTP JSON server directly on `node:http` so frameworks like Express never feel like magic.',
          explanation:
            'Before adopting Express, writing one small `http.createServer` handler reveals exactly what web frameworks automate for you: parsing `req.url`, matching methods and paths, streaming bounded JSON bodies, setting `Content-Type` headers, sending status codes, and guarding against unexpected exceptions. With that mental model solid, every middleware and router abstraction in Module 14 will make crystal-clear sense.',
          keyConcepts: [
            'Inspecting `req.method`, `new URL(req.url, base)`, and `req.headers` directly',
            'Setting explicit `Content-Type` and `res.writeHead(status)` responses',
            'Returning `404` for unknown routes and `405` for unsupported methods',
            'Binding `server.listen(port, "127.0.0.1")` for local-only dev safety',
          ],
          examples: [
            {
              title: 'Minimal `node:http` JSON Server',
              body: 'Zero dependencies, crystal-clear request/response flow.',
              language: 'ts',
              code: `import { createServer } from 'node:http';

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && url.pathname === '/api/health') {
    res.writeHead(200).end(JSON.stringify({ ok: true }));
    return;
  }
  res.writeHead(404).end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(4000, '127.0.0.1', () => console.log('Listening on :4000'));`,
              explanation:
                'Notice how Express simply layers clean routing tables, middleware pipelines, and helper methods right on top of this exact core API.',
            },
          ],
          practiceTask:
            'Extend your raw `node:http` server with `GET /api/notes` and `POST /api/notes` (using `readJsonBody` + `registerShutdown`), testing `200`, `201`, `400`, `404`, and oversized `413` via `curl`.',
          commonMistakes: [
            'Forgetting `return;` after `res.end()`, triggering `"Cannot set headers after they are sent to the client"`.',
            'Passing untrusted `req.url` straight into file reads without normalizing and containment checks.',
            'Leaving unhandled JSON syntax errors crashing the process on malformed `POST` bodies.',
          ],
          quickRevision: [
            'What causes `"ERR_HTTP_HEADERS_SENT"`?',
            'Name three things Express adds on top of `node:http`.',
            'Why catch `SyntaxError` around `JSON.parse` on inbound request bodies?',
          ],
          completionTask: 'Test all 5 curl paths (`200`, `201`, `400`, `404`, `413`) cleanly against your raw Node server.',
        },
      ],
    },
    {
      id: 'lp-s09-m14',
      orderIndex: 14,
      title: 'Express',
      dayRange: 'Days 59–63',
      summary: 'Architect modular Express APIs with middleware pipelines, strict validation, layered services, central error handling, and logging.',
      estimatedMinutes: 300,
      assessmentNote: 'Deliver a clean Express + TypeScript REST API for tasks/projects passing curl smoke tests across all status codes.',
      lessons: [
        {
          id: 'lp-s09-d59',
          orderIndex: 59,
          dayNumber: 59,
          title: 'Express App Setup, Routers & Middleware Pipeline',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Understand middleware execution order (`next()`) and organize feature routes with `express.Router()`.',
          explanation:
            'Express models every request as a linear pipeline of middleware functions `(req, res, next)`. Order matters absolutely: security headers, request ID/logging, CORS, and `express.json({ limit: "100kb" })` must register *before* routes, while the 404 handler and 4-argument error handler `(err, req, res, next)` must register *last*. Group domain endpoints inside modular `express.Router()` files mounted under `/api/v1/<resource>` so your entry file reads cleanly like a table of contents.',
          keyConcepts: [
            'Strict middleware ordering: headers -> logger -> CORS -> body parser -> routes -> 404 -> error handler',
            'Calling `next()` passes control forward; sending a response terminates the chain',
            'Modular `express.Router()` mounted cleanly per resource domain',
            'App factory `createApp()` exported separately from `app.listen()` for easy testing',
          ],
          examples: [
            {
              title: 'Testable Express `createApp()` Factory',
              body: 'Separate wiring from socket binding so integration tests never collide on ports.',
              language: 'ts',
              code: `import express from 'express';
import { tasksRouter } from './modules/tasks/routes.ts';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => res.json({ ok: true }));
  app.use('/api/v1/tasks', tasksRouter);

  app.use((_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } }));
  return app;
}`,
              explanation:
                'Calling `app.disable("x-powered-by")` drops a gratuitous framework fingerprint header, and exporting `createApp()` makes ephemeral `listen(0)` testing effortless.',
            },
          ],
          practiceTask:
            'Scaffold `createApp()` + `server.ts` entry point + modular `tasksRouter` (`GET`, `POST`, `GET /:id`, `PATCH /:id`, `DELETE /:id`) backed temporarily by an in-memory Map.',
          commonMistakes: [
            'Registering `express.json()` *after* mounting routes, leaving `req.body` as `undefined`.',
            'Calling `next()` *after* already calling `res.json()`, risking double-send errors.',
            'Running `app.listen()` directly inside `app.ts`, making automated API tests bind duplicate ports.',
          ],
          quickRevision: [
            'Why does middleware registration order matter in Express?',
            'Why export `createApp()` separately from `app.listen()`?',
            'How does Express distinguish an error-handling middleware from a normal one?',
          ],
          completionTask: 'Hit `/api/health`, `/api/v1/tasks`, and an unknown route verifying JSON `404` response.',
        },
        {
          id: 'lp-s09-d60',
          orderIndex: 60,
          dayNumber: 60,
          title: 'Request Validation Middleware (Body, Params & Query)',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Enforce strict allowlisted schemas on every Express input boundary before controllers run.',
          explanation:
            'Route handlers should never guess whether `req.body.title` is a string, array, or object, nor trust raw strings inside `req.query.limit`. Write reusable schema-validation middleware (using Zod or explicit parsers) that checks `params`, `query`, and `body`, strips or rejects unexpected fields to stop mass-assignment, and returns a crisp `400 Bad Request` listing exact field errors. That leaves downstream services confident they only ever receive valid typed DTOs.',
          keyConcepts: [
            'Validating `req.body`, `req.params`, and `req.query` independently',
            'Allowlist parsing defeats mass-assignment (`{ isAdmin: true }`)',
            'Coercing string query parameters safely (`?page=2`) with min/max bounds',
            'Uniform `400` response carrying per-field validation messages',
          ],
          examples: [
            {
              title: 'Clean Express Input Validation Pattern',
              body: 'Parse explicit allowed fields and return structured errors on mismatch.',
              language: 'ts',
              code: `export function parseCreateTask(body: unknown) {
  if (typeof body !== 'object' || body === null) return { ok: false as const, error: 'Body must be an object' };
  const raw = body as Record<string, unknown>;
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  if (title.length < 3 || title.length > 120) {
    return { ok: false as const, error: 'Title must be 3–120 characters.' };
  }
  const priority = raw.priority === 'high' || raw.priority === 'low' ? raw.priority : 'normal';
  return { ok: true as const, data: { title, priority } };
}`,
              explanation:
                'Returning strictly `{ title, priority }` ignores any malicious injected fields such as `ownerId` or `role`.',
            },
          ],
          practiceTask:
            'Add strict validation checks to all `POST`/`PATCH` task endpoints plus UUID/ID format checks on `:id`, returning clear `400` errors on malformed input.',
          commonMistakes: [
            'Spreading `...req.body` directly into DB insert/update calls.',
            'Checking `!req.body.title` without trimming whitespace (`"   "` passes!).',
            'Forgetting to bound string lengths, allowing 90KB titles to pollute tables and UI layouts.',
          ],
          quickRevision: [
            'Why must you reject or strip extra fields from `req.body`?',
            'Why enforce max string lengths even on plain text fields like `title`?',
            'Where do `req.params` and `req.query` values always start in terms of JS type?',
          ],
          completionTask: 'Test sending blank whitespace titles, 500-char titles, and injected `ownerId` fields confirming safe `400`/strip.',
          refLessonId: 'csf-rest-api-data-validation',
          resources: [
            { type: 'lesson', label: 'Data Validation', refId: 'csf-rest-api-data-validation' },
          ],
        },
        {
          id: 'lp-s09-d61',
          orderIndex: 61,
          dayNumber: 61,
          title: 'Controllers, Services & Repository Layering',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Decouple HTTP plumbing from domain logic and data persistence for clean testing and future DB swaps.',
          explanation:
            'When routes talk directly to an ORM or SQL client, swapping storage or unit-testing business rules without spinning up HTTP servers becomes painful. Split each feature module into three slim pieces: `routes.ts` (HTTP verb + path + middleware), `service.ts` (business rules, state transitions, ownership checks — zero Express imports!), and `repo.ts` (reads/writes data). Tomorrow in Module 15 you will swap your in-memory `repo.ts` for real SQL without changing a single line of HTTP routing.',
          keyConcepts: [
            '`routes.ts` translates HTTP <-> DTOs; never embeds business rules',
            '`service.ts` owns invariants, permissions, and throws typed domain errors',
            '`repo.ts` abstracts persistence cleanly (memory map today -> PostgreSQL tomorrow)',
            'Easier unit testing and minimal ripple radius when changing libraries',
          ],
          examples: [
            {
              title: 'Framework-Agnostic Service Method',
              body: 'Pure domain logic testable in milliseconds without Express.',
              language: 'ts',
              code: `export function ensureCanModifyTask(actor: { id: string; role: string }, task: { ownerId: string }) {
  if (actor.role !== 'ADMIN' && task.ownerId !== actor.id) {
    throw new AppError(403, 'FORBIDDEN', 'You do not have permission to edit this task.');
  }
}`,
              explanation:
                'Extracting `ensureCanModifyTask` lets you assert owner/admin authorization directly in fast unit tests and reuse it across `PATCH` and `DELETE`.',
            },
          ],
          practiceTask:
            'Refactor your `tasks` module into `routes.ts`, `service.ts`, and `repo.ts` (interface + in-memory implementation), keeping zero `req`/`res` references inside `service.ts`.',
          commonMistakes: [
            'Passing the entire Express `req` object straight down into service and repo functions.',
            'Duplicating ownership checks inconsistently across `PATCH` vs `DELETE`.',
            'Creating hollow pass-through layers for unrelated 1-line constants that add noise without isolation value.',
          ],
          quickRevision: [
            'Why should `service.ts` avoid importing Express `Request` and `Response`?',
            'How does `repo.ts` ease moving from in-memory tests to PostgreSQL?',
            'Which layer enforces ownership and state-transition invariants?',
          ],
          completionTask: 'Verify `service.ts` runs in a standalone unit test without starting Express.',
        },
        {
          id: 'lp-s09-d62',
          orderIndex: 62,
          dayNumber: 62,
          title: 'Centralized Async Error Handling & Structured Logging',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Catch sync and async errors uniformly in one middleware and correlate failures with request IDs.',
          explanation:
            'In Express 4, thrown errors inside `async` route handlers become unhandled rejections unless wrapped and passed to `next(err)` (Express 5 handles rejected promises automatically, though explicit error helpers remain crystal clear). Register one final 4-parameter error handler `(err, req, res, next)` that translates expected `AppError` instances cleanly to their exact HTTP status while logging unexpected errors with a `requestId` and returning a safe generic `500` message.',
          keyConcepts: [
            '4-argument error middleware `(err, req, res, next)` must be mounted last',
            'Forwarding async errors cleanly (`asyncHandler` in Express 4 / native in Express 5)',
            'Attaching a correlation `requestId` to logs and `5xx` error responses',
            'Structured JSON logging without leaking passwords, cookies, or stack traces',
          ],
          examples: [
            {
              title: 'Request-ID Logger & `asyncHandler` Utility',
              body: 'Guarantee async exceptions never hang HTTP connections open.',
              language: 'ts',
              code: `import { randomUUID } from 'node:crypto';
import type { RequestHandler } from 'express';

export const requestLogger: RequestHandler = (req, res, next) => {
  const id = randomUUID().slice(0, 8);
  const start = performance.now();
  res.setHeader('X-Request-Id', id);
  res.on('finish', () => {
    console.log(JSON.stringify({ id, method: req.method, path: req.path, status: res.statusCode, ms: Math.round(performance.now() - start) }));
  });
  next();
};

export const asyncHandler = (fn: RequestHandler): RequestHandler =>
  (req, res, next) => { Promise.resolve(fn(req, res, next)).catch(next); };`,
              explanation:
                'Logging on `res.on("finish")` captures exact final HTTP status and elapsed milliseconds across both success and error paths.',
            },
          ],
          practiceTask:
            'Add `requestLogger`, `asyncHandler`, and the final 4-arg error middleware to your Express app; trigger one deliberate async throw and verify clients receive clean JSON `500` with `X-Request-Id`.',
          commonMistakes: [
            'Writing only 3 parameters `(err, req, res)`—Express stops recognizing it as an error middleware!',
            'Using `console.log(req)` or printing `Authorization` headers in logs.',
            'Returning `err.stack` directly inside JSON responses when `NODE_ENV === "production"`.',
          ],
          quickRevision: [
            'Why does omitting `_next` from `(err, req, res, _next)` break Express error handling?',
            'What happens in Express 4 if an `async` route rejects without `next(err)`?',
            'Why use `res.on("finish")` to log latency and status code?',
          ],
          completionTask: 'Trigger an async `AppError(404)` and an unexpected throw, verifying clean JSON envelopes and request IDs.',
          refLessonId: 'csf-rest-api-error-handling',
          resources: [
            { type: 'lesson', label: 'Error Handling & Response Formats', refId: 'csf-rest-api-error-handling' },
          ],
        },
        {
          id: 'lp-s09-d63',
          orderIndex: 63,
          dayNumber: 63,
          title: 'Express API Checkpoint: Rate Limiting, Headers & Smoke Test',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Harden Express basics (CORS allowlist, security headers, body limits, rate limit) and verify every route.',
          explanation:
            'Before connecting a real relational database in Module 15, finish hardening your HTTP boundary: add `helmet`-style security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy`), restrict CORS to your frontend dev origin, enforce `express.json({ limit: "100kb" })`, and apply basic rate limiting on write/auth routes. Exercise every endpoint via automated HTTP checks so Module 15 swaps only the `repo.ts` layer seamlessly.',
          keyConcepts: [
            'Baseline security headers (`nosniff`, `Referrer-Policy`, `X-Frame-Options` / CSP)',
            'Explicit CORS origin allowlist matching frontend host + `credentials: true`',
            'Rate limiting protects expensive queries and auth endpoints from abuse',
            'Automated HTTP smoke test verifying `200`, `201`, `204`, `400`, `404`, `413`',
          ],
          examples: [
            {
              title: 'Lightweight Sliding-Window Rate Limiter Concept',
              body: 'Understand what libraries like `express-rate-limit` do under the hood.',
              language: 'ts',
              code: `export function createRateLimiter(maxRequests: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (key: string): boolean => {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= maxRequests) return false;
    recent.push(now);
    hits.set(key, recent);
    return true;
  };
}`,
              explanation:
                'In production across multiple server instances, move rate-limit counters into a shared store like Redis so attackers cannot bypass limits per replica.',
            },
          ],
          practiceTask:
            'Wire security headers, strict CORS allowlist, and rate-limiting middleware on your Express API, then write a Node/curl test script checking all CRUD + failure codes.',
          commonMistakes: [
            'Running an in-memory `Map` rate limiter forever without pruning expired keys (slow memory leak!).',
            'Forgetting to configure `app.set("trust proxy", 1)` when rate-limiting behind a reverse proxy (everyone shares the proxy’s IP!).',
            'Leaving CORS completely wide open while sending credentialed cookies.',
          ],
          quickRevision: [
            'Why does an in-memory `Map` rate limiter break across 2+ API server replicas?',
            'What happens to IP rate limiting behind a proxy if `trust proxy` is misconfigured?',
            'Which security header prevents browsers from MIME-sniffing text responses as JS?',
          ],
          completionTask: 'Run your Express smoke suite passing every status code assertion including `429` rate limiting.',
          refLessonId: 'csf-rest-api-rate-limiting',
          resources: [
            { type: 'lesson', label: 'Rate Limiting', refId: 'csf-rest-api-rate-limiting' },
          ],
        },
      ],
    },
    {
      id: 'lp-s09-m15',
      orderIndex: 15,
      title: 'Databases & SQL',
      dayRange: 'Days 64–70',
      summary: 'Model normalized relational schemas, query accurately with JOINs, aggregations, CTEs, and window functions, and prevent SQLi and N+1 bugs.',
      estimatedMinutes: 420,
      assessmentNote: 'Pass the linked SQL Sandbox challenges and replace your Express API in-memory repository with parameterized SQL queries.',
      lessons: [
        {
          id: 'lp-s09-d64',
          orderIndex: 64,
          dayNumber: 64,
          title: 'Relational Schema Design, Keys & Normalization',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Translate application entities into normalized tables with primary keys, foreign keys, and integrity constraints.',
          explanation:
            'Relational databases store facts once and connect them through explicit keys so updates never leave contradictory copies behind. Follow First through Third Normal Form (1NF atomic values, 2NF full key dependency, 3NF no transitive dependency on non-key columns) to prevent insertion, update, and deletion anomalies. Reinforce invariants directly inside DDL using `NOT NULL`, `UNIQUE`, `CHECK`, and `FOREIGN KEY` constraints so application bugs or concurrent scripts cannot corrupt your core dataset.',
          keyConcepts: [
            'Primary keys (surrogate UUID/identity) and foreign keys enforcing referential integrity',
            '1NF, 2NF, and 3NF eliminate duplicated mutable text and update anomalies',
            'Join tables cleanly model many-to-many (`M:N`) relationships',
            'Storage-level constraints (`NOT NULL`, `UNIQUE`, `CHECK`, `ON DELETE`)',
          ],
          examples: [
            {
              title: 'Normalized Users, Projects & Tasks DDL',
              body: 'Explicit constraints guarantee valid relational state.',
              language: 'sql',
              code: `CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'MEMBER' CHECK (role IN ('MEMBER', 'ADMIN')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tasks (
  id UUID PRIMARY KEY,
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  title TEXT NOT NULL CHECK (char_length(trim(title)) >= 3),
  done BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);`,
              explanation:
                'Using `ON DELETE RESTRICT` prevents accidentally erasing a user while active tasks still point to them.',
            },
          ],
          practiceTask:
            'Design the normalized DDL for a course tracker (users, courses, enrollments join table, lessons, completions) up to 3NF with explicit `CHECK` and `ON DELETE` rules.',
          commonMistakes: [
            'Storing comma-separated tags (`"js,react,sql"`) in a single column, breaking indexing and joins.',
            'Duplicating `owner_email` inside every `tasks` row so changing an email updates thousands of rows or goes stale.',
            'Skipping `NOT NULL` and `CHECK` constraints because "our React form already checks that."',
          ],
          quickRevision: [
            'What anomaly does Third Normal Form (3NF) prevent?',
            'How do you represent a many-to-many relationship in SQL?',
            'When choose `ON DELETE RESTRICT` over `ON DELETE CASCADE`?',
          ],
          completionTask: 'Run your DDL cleanly on SQLite or PostgreSQL and test inserting an invalid role to confirm the `CHECK` rejects it.',
          refLessonId: 'csf-dbms-normalization',
          resources: [
            { type: 'lesson', label: 'Normalization', refId: 'csf-dbms-normalization' },
            { type: 'lesson', label: 'Database Keys', refId: 'csf-dbms-database-keys' },
            { type: 'lesson', label: 'ER Diagrams', refId: 'csf-dbms-er-diagrams' },
          ],
        },
        {
          id: 'lp-s09-d65',
          orderIndex: 65,
          dayNumber: 65,
          title: 'Core SQL Querying: `SELECT`, `WHERE`, `DISTINCT`, `COALESCE` & `CASE`',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Filter, sort, deduplicate, handle `NULL` three-valued logic, and categorize rows inside SQL cleanly.',
          explanation:
            'SQL is declarative: you describe *what* rows you want, and the query planner picks *how* to fetch them. Remember SQL’s crucial `NULL` trap—`NULL` means *unknown*, so `phone = NULL` always evaluates to `UNKNOWN` (filtered out!); use `IS NULL`, `IS NOT NULL`, and `COALESCE(phone, fallback)` instead. Always project explicit column names rather than `SELECT *` in production APIs so schemas evolve safely without accidentally shipping sensitive columns like `password_hash` to clients.',
          keyConcepts: [
            'Explicit column projection over `SELECT *` for performance and security',
            'Three-valued `NULL` logic (`IS NULL` / `IS NOT NULL`, `COALESCE`)',
            'Deduplicating with `DISTINCT`, deterministic sorting with `ORDER BY` + `LIMIT`',
            'Conditional expressions using `CASE WHEN ... THEN ... ELSE ... END`',
          ],
          examples: [
            {
              title: 'Safe Filtering, NULL Fallback & Categorization',
              body: 'Combine filtering, `COALESCE`, and `CASE` in one readable query.',
              language: 'sql',
              code: `SELECT
  name,
  COALESCE(phone, 'Not Provided') AS contact,
  CASE
    WHEN cgpa >= 9.0 THEN 'Distinction'
    WHEN cgpa >= 8.0 THEN 'First Class'
    ELSE 'Standard'
  END AS standing
FROM students
WHERE cgpa >= 7.5
ORDER BY cgpa DESC, name ASC;`,
              explanation:
                'Always add a deterministic tie-breaker (`name ASC`) after `cgpa DESC` so pagination order never shuffles randomly across equal scores.',
            },
          ],
          practiceTask:
            'Solve the linked SQL Sandbox problems: High-Performing Students, Unique Active Branches, Missing Phone Numbers Fallback, and Classify Placement Readiness Tiers.',
          commonMistakes: [
            'Writing `WHERE phone = NULL` or `WHERE phone != "x"` (which silently drops `NULL` rows!).',
            'Shipping `SELECT * FROM users` inside Express endpoints, accidentally leaking `password_hash`.',
            'Forgetting `ORDER BY` before `LIMIT`, returning arbitrary rows across runs.',
          ],
          quickRevision: [
            'Why does `WHERE col = NULL` never match any row in SQL?',
            'Why avoid `SELECT *` in backend API queries?',
            'What does `COALESCE(a, b, c)` return?',
          ],
          completionTask: 'Get `ACCEPTED` verdicts on all 4 linked SQL Sandbox exercises.',
          refLessonId: 'csf-dbms-basic-sql-queries',
          resources: [
            { type: 'lesson', label: 'Basic SQL Queries', refId: 'csf-dbms-basic-sql-queries' },
            { type: 'sql', label: 'High-Performing Students', refId: 'sql-high-cgpa' },
            { type: 'sql', label: 'Unique Active Branches', refId: 'sql-distinct-order' },
            { type: 'sql', label: 'Missing Phone Numbers Fallback', refId: 'sql-null-coalesce' },
            { type: 'sql', label: 'Classify Placement Readiness Tiers', refId: 'sql-case-grade' },
          ],
        },
        {
          id: 'lp-s09-d66',
          orderIndex: 66,
          dayNumber: 66,
          title: 'Aggregations: `GROUP BY`, `HAVING` & Logical Execution Order',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Compute accurate group summaries and know why row filters (`WHERE`) differ from group filters (`HAVING`).',
          explanation:
            'Even though SQL reads top-to-bottom starting with `SELECT`, the engine logically evaluates `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`. That explains immediately why `WHERE COUNT(*) >= 2` is invalid (groups do not exist yet!) and why `SELECT` aliases cannot be referenced in `WHERE`. Also know the subtle `COUNT(*)` vs `COUNT(col)` rule: `COUNT(*)` counts every row in the group, whereas `COUNT(col)` skips `NULL` values.',
          keyConcepts: [
            'Logical evaluation order: `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT`',
            '`WHERE` filters individual rows before grouping; `HAVING` filters groups after aggregation',
            '`COUNT(*)` includes NULL rows; `COUNT(col)` counts non-NULL values only',
            'Every non-aggregated `SELECT` column must appear in `GROUP BY`',
          ],
          examples: [
            {
              title: 'Branch Count Summary with `HAVING`',
              body: 'Filter groups with at least 2 rows and sort deterministically.',
              language: 'sql',
              code: `SELECT
  branch,
  COUNT(*) AS cnt,
  ROUND(AVG(cgpa), 2) AS avg_cgpa
FROM students
WHERE cgpa IS NOT NULL
GROUP BY branch
HAVING COUNT(*) >= 2
ORDER BY cnt DESC, branch ASC;`,
              explanation:
                'Filtering `WHERE cgpa IS NOT NULL` first shrinks the rows entering aggregation, keeping `HAVING` strictly for the group-level threshold.',
            },
          ],
          practiceTask:
            'Complete Departments With Multiple Students in the SQL Sandbox, then write one custom query comparing `COUNT(*)` vs `COUNT(phone)` on a table containing NULLs.',
          commonMistakes: [
            'Putting `COUNT(*) > 1` inside `WHERE` instead of `HAVING`.',
            'Putting a group-independent filter like `branch = "CSE"` in `HAVING` instead of `WHERE` (wastes work aggregating discarded branches).',
            'Selecting an ungrouped column like `name` alongside `GROUP BY branch`, causing errors or random values.',
          ],
          quickRevision: [
            'State the logical execution order of SQL clauses from `FROM` to `LIMIT`.',
            'How do `COUNT(*)` and `COUNT(email)` behave differently when `email` is NULL?',
            'Why should row-level filters live in `WHERE` rather than `HAVING`?',
          ],
          completionTask: 'Get `ACCEPTED` on `sql-dept-counts` in the SQL Sandbox.',
          refLessonId: 'csf-dbms-group-by-having-order',
          resources: [
            { type: 'lesson', label: 'GROUP BY, HAVING, ORDER BY', refId: 'csf-dbms-group-by-having-order' },
            { type: 'lesson', label: 'Aggregate Functions', refId: 'csf-dbms-aggregate-functions' },
            { type: 'sql', label: 'Departments With Multiple Students', refId: 'sql-dept-counts' },
          ],
        },
        {
          id: 'lp-s09-d67',
          orderIndex: 67,
          dayNumber: 67,
          title: 'SQL Joins: `INNER`, `LEFT`, Self Joins & Anti-Joins',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Combine normalized tables accurately without losing unmatched rows or multiplying totals unexpectedly.',
          explanation:
            'Joins reconstruct rich application views from normalized tables. `INNER JOIN` keeps only matched pairs, `LEFT JOIN` keeps every left-hand row (filling right-hand columns with `NULL` when unmatched), and self joins link a table to itself (e.g., student-to-mentor). Watch the notorious `LEFT JOIN` trap: putting a filter on the *right* table inside `WHERE` (like `WHERE o.year = 2026`) silently converts the `LEFT JOIN` back into an `INNER JOIN` by discarding NULL rows! Move optional right-table conditions into the `ON` clause instead.',
          keyConcepts: [
            '`INNER JOIN` (matches only) vs `LEFT JOIN` (preserve left) vs self join',
            'Anti-join pattern: `LEFT JOIN ... WHERE right.id IS NULL` finds missing child rows',
            'Right-table filters in `ON` preserve left rows; in `WHERE` they discard unmatched rows',
            'Preventing accidental fan-out multiplication when joining two `1:N` tables before `SUM()`',
          ],
          examples: [
            {
              title: 'Safe Anti-Join vs `LEFT JOIN` Filter Trap',
              body: 'Find unplaced students cleanly without dropping unmatched rows by mistake.',
              language: 'sql',
              code: `-- Anti-join: keeps students with ZERO matching offers
SELECT s.name
FROM students s
LEFT JOIN offers o ON s.id = o.student_id
WHERE o.id IS NULL
ORDER BY s.name ASC;`,
              explanation:
                'Filtering `WHERE o.id IS NULL` *deliberately* isolates the unmatched rows produced by `LEFT JOIN`.',
            },
          ],
          practiceTask:
            'Solve all 4 join challenges in the SQL Sandbox: Placed Students & Companies, Students Without Offers (LEFT JOIN), Student-Mentor Pairs (Self Join), and Average Offer Package By Branch.',
          commonMistakes: [
            'Adding `WHERE o.status = "ACCEPTED"` after a `LEFT JOIN`, silently deleting every student with zero offers.',
            'Forgetting an `ON` condition (creating a massive accidental Cartesian cross join).',
            'Joining `orders` to both `items` and `payments` simultaneously, multiplying `SUM(order_total)` inaccurately.',
          ],
          quickRevision: [
            'How do you find rows in table A that have *no* matching row in table B?',
            'Why does filtering a right-table column in `WHERE` break a `LEFT JOIN`?',
            'What happens if you join two separate `1:N` tables and run `SUM()`?',
          ],
          completionTask: 'Score `ACCEPTED` on all 4 linked SQL Sandbox join exercises.',
          refLessonId: 'les-sql-joins',
          resources: [
            { type: 'lesson', label: 'Joins, GROUP BY & HAVING', refId: 'les-sql-joins' },
            { type: 'sql', label: 'Placed Students & Companies', refId: 'sql-join-placements' },
            { type: 'sql', label: 'Students Without Offers (LEFT JOIN)', refId: 'sql-left-join-unplaced' },
            { type: 'sql', label: 'Student-Mentor Pairs (Self Join)', refId: 'sql-self-join-mentor' },
            { type: 'sql', label: 'Average Offer Package By Branch', refId: 'sql-multi-table-offers' },
          ],
        },
        {
          id: 'lp-s09-d68',
          orderIndex: 68,
          dayNumber: 68,
          title: 'Subqueries, CTEs & Window Functions',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Write readable multi-step SQL using Common Table Expressions and ranking/analytics window functions.',
          explanation:
            'When a single query mixes filtering, grouping, and comparing rows against group averages or previous days, deeply nested subqueries quickly become unreadable. CTEs (`WITH cte AS (...)`) turn complex transformations into top-to-bottom named steps, while Window Functions (`ROW_NUMBER()`, `DENSE_RANK()`, `LAG()`, `SUM() OVER (...)`) compute rankings and running deltas *without collapsing rows* the way `GROUP BY` does. That unlocks "top 2 latest submissions per user" and "day-over-day growth" in a single fast database pass.',
          keyConcepts: [
            'Scalar and correlated subqueries (`WHERE score > (SELECT AVG(...) ...)`)',
            'CTEs (`WITH ... AS`) organize complex queries into readable stages',
            'Window functions preserve individual rows: `ROW_NUMBER()`, `DENSE_RANK()`, `LAG()`',
            'Top-N per group idiom: `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)` inside CTE',
          ],
          examples: [
            {
              title: 'Top 2 Latest Submissions Per Student',
              body: 'A classic backend query solved cleanly in one pass with `ROW_NUMBER()`.',
              language: 'sql',
              code: `WITH ranked AS (
  SELECT
    student_id,
    problem_title,
    submitted_at,
    ROW_NUMBER() OVER (PARTITION BY student_id ORDER BY submitted_at DESC) AS rn
  FROM submissions
)
SELECT student_id, problem_title, submitted_at
FROM ranked
WHERE rn <= 2
ORDER BY student_id ASC, submitted_at DESC;`,
              explanation:
                'Window functions run *after* `WHERE`, so wrapping `ROW_NUMBER()` inside a CTE lets the outer query filter `rn <= 2` cleanly.',
            },
          ],
          practiceTask:
            'Solve all 4 analytical SQL Sandbox challenges: Above Average Scorers, Branch Average With CTE, Top Scorer Per Branch (DENSE_RANK), and Top 2 Latest Submissions Per Student.',
          commonMistakes: [
            'Trying to write `WHERE ROW_NUMBER() OVER (...) <= 2` directly in the same `SELECT` block (not allowed in SQL!).',
            'Confusing `RANK()` (leaves gaps `1, 1, 3`) with `DENSE_RANK()` (`1, 1, 2`) and `ROW_NUMBER()` (`1, 2, 3`).',
            'Using `NOT IN (subquery)` when the subquery can return even one `NULL` (returns zero rows! Use `NOT EXISTS` instead).',
          ],
          quickRevision: [
            'How does `GROUP BY` differ from `OVER (PARTITION BY ...)`?',
            'Compare `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` on tied scores `[95, 95, 90]`.',
            'Why prefer `NOT EXISTS` over `NOT IN` on nullable subqueries?',
          ],
          completionTask: 'Get `ACCEPTED` verdicts on all 4 linked SQL Sandbox analytical exercises.',
          refLessonId: 'les-sql-window',
          resources: [
            { type: 'lesson', label: 'CTEs & Window Functions', refId: 'les-sql-window' },
            { type: 'sql', label: 'Above Average Scorers', refId: 'sql-above-avg' },
            { type: 'sql', label: 'Branch Average With CTE', refId: 'sql-cte-top-branch' },
            { type: 'sql', label: 'Top Scorer Per Branch', refId: 'sql-window-rank' },
            { type: 'sql', label: 'Top 2 Latest Submissions Per Student', refId: 'sql-window-row-number' },
          ],
        },
        {
          id: 'lp-s09-d69',
          orderIndex: 69,
          dayNumber: 69,
          title: 'Transactions, ACID, B-Tree Indexes & N+1 Prevention',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Guarantee atomic multi-row updates, design targeted B-Tree indexes, and eliminate N+1 query loops.',
          explanation:
            'Transactions group dependent SQL statements into one ACID unit (`BEGIN` -> writes -> `COMMIT`, or `ROLLBACK` on any failure) so funds transfers or bookings never land half-written. For read performance, B-Tree indexes keep lookups `O(log N)` instead of full sequential table scans—always verify query plans with `EXPLAIN ANALYZE` rather than guessing. Finally, watch out for the infamous **N+1 query bug**: fetching 50 projects in 1 query and looping 50 extra queries to load each project’s tasks destroys API latency; replace the loop with one `JOIN` or `WHERE project_id = ANY($1)`.',
          keyConcepts: [
            'ACID properties and explicit `BEGIN`/`COMMIT`/`ROLLBACK` transaction blocks',
            'B-Tree indexes, composite leftmost-prefix ordering, and `EXPLAIN ANALYZE`',
            'N+1 query anti-pattern and fixing it with `JOIN` or batched `IN`/`ANY($1)`',
            'Parameterized queries (`$1`, `$2`) defeat SQL injection structurally',
          ],
          examples: [
            {
              title: 'Atomic Balance Transfer Transaction',
              body: 'Prevent money disappearing if the second `UPDATE` throws midway.',
              language: 'sql',
              code: `BEGIN;

UPDATE accounts
SET balance_cents = balance_cents - 5000
WHERE id = $1 AND balance_cents >= 5000;

-- Check affected rows == 1 in application code before crediting!
UPDATE accounts
SET balance_cents = balance_cents + 5000
WHERE id = $2;

COMMIT; -- Otherwise ROLLBACK`,
              explanation:
                'Checking `balance_cents >= 5000` right inside the `UPDATE` predicate blocks race-condition double-spends atomically.',
            },
          ],
          practiceTask:
            'Inspect one multi-table lookup in your API/notes: replace any loop-per-row query with a single `JOIN`, add the matching composite index DDL, and run `EXPLAIN` to confirm index usage.',
          commonMistakes: [
            'Forgetting `ROLLBACK` inside a `catch` block before returning a pooled connection (leaves an open aborted transaction!).',
            'Creating an index on `(created_at, user_id)` when queries filter strictly by `WHERE user_id = $1` (violates leftmost-prefix!).',
            'Using ORM lazy-loading inside `.map()` loops, quietly firing 101 queries for one page render.',
          ],
          quickRevision: [
            'What does each letter of ACID stand for?',
            'Why does index `(a, b)` help `WHERE a = 1` but rarely `WHERE b = 2`?',
            'How do you spot and fix an N+1 query bug?',
          ],
          completionTask: 'Document one before/after N+1 fix and one `EXPLAIN` index note.',
          refLessonId: 'les-cs-dbms',
          resources: [
            { type: 'lesson', label: 'Normalization, Transactions & B+ Tree', refId: 'les-cs-dbms' },
            { type: 'lesson', label: 'ACID Properties', refId: 'csf-dbms-acid-properties' },
            { type: 'lesson', label: 'Query Optimization', refId: 'csf-dbms-query-optimization' },
          ],
        },
        {
          id: 'lp-s09-d70',
          orderIndex: 70,
          dayNumber: 70,
          title: 'Wiring Express to Parameterized SQL + Migrations',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Swap your Express in-memory repository for real parameterized SQL queries, migrations, and connection pooling.',
          explanation:
            'Because Module 14 isolated persistence inside `repo.ts`, swapping in PostgreSQL (via `pg` Pool or Prisma/Drizzle) or SQLite leaves your route handlers and services untouched! Use a single shared connection pool sized appropriately (never create a new DB client per HTTP request!), run strictly parameterized queries (`$1, $2`), map unique-violation error codes (`23505` in Postgres) to clean `409 Conflict` errors, and manage every schema change through versioned forward migrations.',
          keyConcepts: [
            'Singleton connection pool shared across the Express app lifecycle',
            'Strictly parameterized queries (`pool.query(sql, [params])`)—zero string interpolation',
            'Versioned migrations + idempotent seed script for reproducible environments',
            'Mapping DB constraint codes (`23505` unique, `23503` FK) cleanly to `409`/`400`',
          ],
          examples: [
            {
              title: 'Parameterized Express Repository Method',
              body: 'SQL injection is structurally impossible because query text and data travel separately.',
              language: 'ts',
              code: `export async function findTasksByOwner(pool: Pool, ownerId: string, limit: number, offset: number) {
  const { rows } = await pool.query(
    \`SELECT id, title, done, created_at
     FROM tasks
     WHERE owner_id = $1
     ORDER BY created_at DESC, id DESC
     LIMIT $2 OFFSET $3\`,
    [ownerId, limit, offset]
  );
  return rows;
}`,
              explanation:
                'Notice explicit column projection and deterministic `(created_at DESC, id DESC)` sorting.',
            },
          ],
          practiceTask:
            'Implement the SQL-backed `tasks` repository with initial migration + seed script, swap it into your Express app, and verify persistence survives server restarts.',
          commonMistakes: [
            'Calling `new Client(); await client.connect()` on every HTTP request, exhausting database connections under tiny load.',
            "Writing `` `WHERE title LIKE '%${q}%'` `` instead of binding `` [`%${q}%`] ``.",
            'Leaking raw Postgres driver error messages containing table/column names directly to clients.',
          ],
          quickRevision: [
            'Why use a connection pool instead of opening one TCP DB connection per HTTP request?',
            'Why do parameterized queries stop SQL injection even if input contains `\'; DROP TABLE users;--`?',
            'Which HTTP status fits PostgreSQL unique violation error `23505`?',
          ],
          completionTask: 'Create a task via `POST`, restart Express, and confirm `GET` still returns it from SQL.',
        },
      ],
    },
    {
      id: 'lp-s09-m16',
      orderIndex: 16,
      title: 'Authentication & Authorization',
      dayRange: 'Days 71–75',
      summary: 'Implement password hashing, secure session cookies, JWT trade-offs, CSRF defenses, RBAC, and IDOR prevention.',
      estimatedMinutes: 300,
      assessmentNote: 'Wire full register/login/logout/me auth with HttpOnly cookies, role guard, and cross-user ownership test.',
      lessons: [
        {
          id: 'lp-s09-d71',
          orderIndex: 71,
          dayNumber: 71,
          title: 'Password Hashing (Argon2/bcrypt) & Timing-Safe Auth',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Store user credentials safely with slow salted hashes and avoid user-enumeration leaks.',
          explanation:
            'Never store plaintext passwords, reversible encryption, or fast hashes like MD5/SHA-256—modern GPUs crack billions of SHA-256 hashes per second. Use a dedicated memory-hard/slow password KDF (`Argon2id`, `scrypt`, or `bcrypt` with cost >= 12) that embeds a unique cryptographic salt per user automatically so identical passwords never produce identical hashes. On login failures, always return the same generic `"Invalid email or password."` message so attackers cannot probe which email addresses exist in your database.',
          keyConcepts: [
            'Password hashing (`Argon2id`/`scrypt`/`bcrypt`) vs fast checksums (SHA-256) vs encryption',
            'Unique random per-user salt defeats rainbow tables automatically',
            'Never log, echo, or project `password_hash` inside API JSON responses',
            'Generic login error prevents email/account enumeration',
          ],
          examples: [
            {
              title: 'Zero-Dependency `node:crypto` `scrypt` Hash & Verify',
              body: 'Random 16-byte salt + constant-time `timingSafeEqual` verification.',
              language: 'ts',
              code: `import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex');
  const derived = (await scryptAsync(password, salt, 64)) as Buffer;
  return \`\${salt}:\${derived.toString('hex')}\`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, expectedHex] = stored.split(':');
  if (!salt || !expectedHex) return false;
  const derived = (await scryptAsync(password, salt, 64)) as Buffer;
  const expected = Buffer.from(expectedHex, 'hex');
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}`,
              explanation:
                'Using async `scrypt` keeps the Node event loop unblocked while `timingSafeEqual` prevents timing side-channel leaks.',
            },
          ],
          practiceTask:
            'Add `hashPassword` / `verifyPassword` to your auth module, verify two identical passwords generate distinct hashes, and ensure `GET /api/auth/me` never returns `password_hash`.',
          commonMistakes: [
            'Using SHA-256 or MD5 for passwords (trivially brute-forced!).',
            'Returning `"Email not found"` vs `"Wrong password"`, letting attackers harvest registered user emails.',
            'Comparing secret digests using `===` instead of `crypto.timingSafeEqual()`.',
          ],
          quickRevision: [
            'Why are fast hashes like SHA-256 terrible for password storage?',
            'What problem does a unique per-user salt solve?',
            'Why should login return the exact same error for unknown email and wrong password?',
          ],
          completionTask: 'Test hashing two equal passwords (distinct strings), verifying right/wrong passwords, and checking zero hash leaks.',
          refLessonId: 'csf-system-design-encryption',
          resources: [
            { type: 'lesson', label: 'Data Encryption', refId: 'csf-system-design-encryption' },
          ],
        },
        {
          id: 'lp-s09-d72',
          orderIndex: 72,
          dayNumber: 72,
          title: 'Sessions & `HttpOnly` Cookies vs Stateless JWTs',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Choose between server-side opaque sessions and short-lived JWTs and configure cookie flags strictly.',
          explanation:
            'Server-side opaque session IDs stored in PostgreSQL/Redis remain the cleanest, safest default for standard web apps: logging out or suspending a compromised account takes effect *immediately*, and nothing readable by JavaScript ever sits in `localStorage`. Deliver session IDs strictly via `HttpOnly; Secure; SameSite=Lax` cookies (`HttpOnly` hides tokens from XSS; `Secure` restricts to HTTPS; `SameSite=Lax` blunts cross-site CSRF POSTs). Understand JWT trade-offs too: stateless JWTs avoid a DB lookup on verification, *yet* cannot easily be revoked before expiration—so keep access JWTs short-lived and pair them with rotated server-tracked refresh tokens.',
          keyConcepts: [
            'Cookie flags: `HttpOnly`, `Secure` (prod HTTPS), `SameSite=Lax`/`Strict`, `Path=/`',
            'Opaque DB sessions: instant revocation & simple logout',
            'JWTs are *signed* (base64-readable!), *not* encrypted—never store secrets inside payload',
            'Store only a SHA-256 hash of opaque session tokens in DB so a DB dump cannot hijack live sessions',
          ],
          examples: [
            {
              title: 'Hardened Session Cookie & Token Hashing',
              body: 'Send raw random token in cookie; store strictly its hash in SQL.',
              language: 'ts',
              code: `import { createHash, randomBytes } from 'node:crypto';

export function generateSessionToken() {
  const rawToken = randomBytes(32).toString('base64url');
  const tokenHash = createHash('sha256').update(rawToken).digest('hex');
  return { rawToken, tokenHash };
}

export const cookieOptions = (isProd: boolean) => ({
  httpOnly: true,
  secure: isProd,
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});`,
              explanation:
                'Hashing a high-entropy 256-bit random session token with SHA-256 is completely safe (unlike low-entropy human passwords) and renders leaked DB rows unusable.',
            },
          ],
          practiceTask:
            'Create a `sessions` table migration storing `token_hash`, `user_id`, and `expires_at`, then implement `POST /api/auth/login`, `POST /api/auth/logout`, and `GET /api/auth/me`.',
          commonMistakes: [
            'Putting sensitive data or passwords inside a JWT payload (anyone can base64-decode it!).',
            'Saving session tokens in `localStorage`, exposing them to any XSS script.',
            'Leaving `Set-Cookie` missing `HttpOnly` or `Secure` in production.',
          ],
          quickRevision: [
            'Are JWT payloads encrypted by default? What protects them from tampering?',
            'What attack does the `HttpOnly` cookie flag mitigate?',
            'Why hash high-entropy session tokens before storing them in SQL?',
          ],
          completionTask: 'Log in via curl/browser, inspect cookie flags, call `/api/auth/me`, log out, and verify `/me` now returns `401`.',
          refLessonId: 'csf-cn-cookies-vs-sessions',
          resources: [
            { type: 'lesson', label: 'Cookies Vs Sessions', refId: 'csf-cn-cookies-vs-sessions' },
            { type: 'lesson', label: 'JWT & Token-Based Auth', refId: 'csf-rest-api-jwt-tokens' },
          ],
        },
        {
          id: 'lp-s09-d73',
          orderIndex: 73,
          dayNumber: 73,
          title: 'Authorization: RBAC, Ownership Checks & Stopping IDOR',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Enforce deny-by-default server authorization so users can never view or mutate another user’s resources.',
          explanation:
            'Authentication answers *"who are you?"* (`401 Unauthorized` when missing/invalid); Authorization answers *"are you allowed to do this?"* (`403 Forbidden`). The #1 real-world API vulnerability is **IDOR / BOLA** (Insecure Direct Object Reference / Broken Object Level Authorization)—checking that the user is logged in, then forgetting `WHERE id = $1 AND owner_id = $2`! Always enforce ownership or role permissions (`MEMBER` vs `ADMIN`) inside the backend service/SQL query itself, defaulting to deny.',
          keyConcepts: [
            'Authentication (`401`) vs Authorization (`403`) distinction',
            'RBAC (`role === "ADMIN"`) vs resource ownership checks (`owner_id === actor.id`)',
            'Default-deny pattern: require explicit `requireAuth` and `requireRole` middleware',
            'Embedding ownership predicates directly in SQL (`WHERE id = $1 AND owner_id = $2`)',
          ],
          examples: [
            {
              title: 'IDOR-Safe Delete Query in Express Service',
              body: 'Prevent User A from deleting User B’s task just by guessing its ID.',
              language: 'ts',
              code: `export async function deleteTask(pool: Pool, actor: { id: string; role: string }, taskId: string) {
  const result = actor.role === 'ADMIN'
    ? await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING id', [taskId])
    : await pool.query('DELETE FROM tasks WHERE id = $1 AND owner_id = $2 RETURNING id', [taskId, actor.id]);

  if (result.rowCount === 0) {
    throw new AppError(404, 'TASK_NOT_FOUND', 'Task not found.');
  }
}`,
              explanation:
                'Returning `404` for unauthorized/missing IDs avoids even confirming to an attacker whether another user’s task UUID exists!',
            },
          ],
          practiceTask:
            'Add `requireAuth` + ownership guards to every `GET /:id`, `PATCH /:id`, and `DELETE /:id` route, plus one `ADMIN`-only route protected by `requireRole("ADMIN")`.',
          commonMistakes: [
            'Hiding an `"Edit"` button in React while leaving `PATCH /api/tasks/:id` unchecked on the server.',
            'Trusting `req.body.role` or `req.body.userId` sent by the client instead of reading `req.user.id` from the verified session.',
            'Forgetting ownership checks on single-record `GET /api/tasks/:id` endpoints.',
          ],
          quickRevision: [
            'What is IDOR (Broken Object Level Authorization) and how do you stop it?',
            'Where must `actor.id` come from on every authenticated mutation?',
            'Why might returning `404` instead of `403` on non-owned IDs avoid enumeration leaks?',
          ],
          completionTask: 'Register User A and User B; verify User A gets `403`/`404` when reading, editing, or deleting User B’s task.',
          refLessonId: 'csf-system-design-auth',
          resources: [
            { type: 'lesson', label: 'Authentication & Authorization', refId: 'csf-system-design-auth' },
            { type: 'lesson', label: 'Auth Methods Overview', refId: 'csf-rest-api-authentication-authorization' },
          ],
        },
        {
          id: 'lp-s09-d74',
          orderIndex: 74,
          dayNumber: 74,
          title: 'CSRF Protection, OAuth 2.0 Basics & Auth Edge Cases',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Defend cookie-authenticated APIs from CSRF attacks and understand OAuth 2.0 authorization code flow.',
          explanation:
            'Because browsers attach cookies automatically to cross-site requests, Cross-Site Request Forgery (CSRF) can trick a signed-in user’s browser into submitting a hidden form to your API. Pair `SameSite=Lax` cookies with an `Origin`/`Referer` allowlist check on state-changing requests (and CSRF tokens for stricter cross-site setups). When integrating "Sign in with Google/GitHub" via OAuth 2.0, always use the Authorization Code flow with PKCE and a verified random `state` parameter to prevent login CSRF and code interception.',
          keyConcepts: [
            'CSRF defense-in-depth: `SameSite=Lax` + `Origin` verification + anti-CSRF token where needed',
            'Never mutate state on `GET` requests (allows `<img>` / link CSRF triggers)',
            'OAuth 2.0 Authorization Code + PKCE + random `state` verification',
            'Session fixation prevention: mint a brand-new session ID on login & privilege elevation',
          ],
          examples: [
            {
              title: 'Origin Verification Guard for State-Changing Requests',
              body: 'A crisp additional layer alongside `SameSite=Lax` cookies.',
              language: 'ts',
              code: `export function checkMutationOrigin(allowedOrigins: Set<string>) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    const origin = req.headers.origin;
    if (origin && !allowedOrigins.has(origin)) {
      return res.status(403).json({ error: { code: 'CSRF_ORIGIN_BLOCKED', message: 'Forbidden origin.' } });
    }
    return next();
  };
}`,
              explanation:
                'Combining `SameSite=Lax`, explicit `Origin` checks, and JSON `Content-Type` requirements blocks classic HTML form CSRF cleanly.',
            },
          ],
          practiceTask:
            'Add `checkMutationOrigin` middleware to your Express app and rotate/mint a fresh session token on login (never reusing any pre-login cookie value).',
          commonMistakes: [
            'Sending OAuth access tokens straight through URL `#hash` implicit flow (legacy and insecure).',
            'Skipping OAuth `state` validation, allowing attackers to bind their account to a victim’s session (login CSRF).',
            'Allowing password changes or account deletion without checking the user’s current password or recent re-auth.',
          ],
          quickRevision: [
            'Why does `SameSite=Lax` alone not replace keeping `GET` strictly read-only?',
            'What attack does the OAuth `state` parameter prevent?',
            'What is session fixation and how does minting a new session on login defeat it?',
          ],
          completionTask: 'Test sending a `POST` with a spoofed `Origin: https://evil.example` header and confirm `403 CSRF_ORIGIN_BLOCKED`.',
          refLessonId: 'csf-rest-api-oauth2',
          resources: [
            { type: 'lesson', label: 'OAuth 2.0', refId: 'csf-rest-api-oauth2' },
          ],
        },
        {
          id: 'lp-s09-d75',
          orderIndex: 75,
          dayNumber: 75,
          title: 'End-to-End Auth Integration Checkpoint',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Connect React login/signup/logout/me screens to Express + SQL sessions and pass security checks.',
          explanation:
            'Today wires Module 11’s `<RequireAuth>` frontend shell straight into Module 16’s real database-backed session API. Test every sensitive edge case deliberately: hard-refreshing a protected page, invalid password retry, duplicate email sign-up (`409`), logout clearing client caches, guest hitting `/admin`, and User A trying to hit User B’s task endpoint via curl.',
          keyConcepts: [
            'Full round-trip cookie session flow (`credentials: "include"` / Vite dev proxy)',
            'Safe relative `?next=` redirect after sign-in',
            'Immediate client cache/state purge on logout',
            'Verified RBAC and IDOR rejection at the API layer (not merely UI hiding)',
          ],
          examples: [
            {
              title: 'Auth Security Verification Matrix',
              body: 'Every row must pass before moving past Module 16.',
              language: 'markdown',
              code: `- [ ] Duplicate signup returns 409 (no raw DB error leak)
- [ ] Wrong email & wrong password return identical generic 401 message
- [ ] Cookie carries HttpOnly + SameSite=Lax (+ Secure in prod)
- [ ] /api/auth/me omits password_hash
- [ ] User A cannot GET/PATCH/DELETE User B task (403/404)
- [ ] Member cannot access /api/v1/admin/* (403)`,
              explanation:
                'Checking these six invariants turns auth from "seems to work" into genuinely verified protection.',
            },
          ],
          practiceTask:
            'Wire React auth screens to Express sessions and execute every item inside the 6-point Auth Security Verification Matrix, saving proof notes.',
          commonMistakes: [
            'Forgetting to clear React task lists on logout so the next user briefly sees cached items.',
            'Using `localStorage.setItem("user", ...)` as the authority for whether a user is logged in instead of calling `/api/auth/me`.',
            'Leaving rate limiting off `/api/auth/login` and `/api/auth/register`.',
          ],
          quickRevision: [
            'Why ask `/api/auth/me` on app boot instead of trusting a `localStorage` flag?',
            'Why apply tighter rate limits on `/api/auth/login` than on public `GET` routes?',
            'What must happen to in-memory React data the instant logout completes?',
          ],
          completionTask: 'Check off all 6 items in the Auth Security Verification Matrix cleanly.',
        },
      ],
    },
    {
      id: 'lp-s09-m17',
      orderIndex: 17,
      title: 'Testing & Debugging',
      dayRange: 'Days 76–79',
      summary: 'Apply unit, React component, API integration, and E2E testing plus disciplined full-stack debugging techniques.',
      estimatedMinutes: 240,
      assessmentNote: 'Run a passing automated suite covering pure logic, React component interaction, DB API auth/IDOR, and 1 E2E flow.',
      lessons: [
        {
          id: 'lp-s09-d76',
          orderIndex: 76,
          dayNumber: 76,
          title: 'Testing Pyramid & Unit Testing Pure Logic',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Target high-leverage unit tests at pure reducers, validators, and authorization helpers.',
          explanation:
            'Effective test suites balance speed, confidence, and maintenance cost: many fast unit tests for tricky pure logic, strong integration tests verifying API + database + middleware contracts, and a handful of realistic end-to-end browser tests guarding core journeys. Write tests that assert *observable outcomes* rather than internal private variable names so refactoring internals never breaks green tests falsely.',
          keyConcepts: [
            'Fast unit tests for reducers, validators, date/money math, and permission helpers',
            'Testing observable contracts instead of private implementation details',
            'Arrange–Act–Assert readability and deterministic inputs (no flaky clocks/randomness)',
            'Table-driven tests for testing 6+ edge cases concisely',
          ],
          examples: [
            {
              title: 'Table-Driven Redirect Validator Tests',
              body: 'Cover hostile edge inputs thoroughly in 15 lines.',
              language: 'ts',
              code: `import assert from 'node:assert/strict';
import test from 'node:test';

const cases: Array<[string | null, string]> = [
  ['/tasks?status=open', '/tasks?status=open'],
  ['//evil.example', '/'],
  ['https://evil.example', '/'],
  ['/\\evil.example', '/'],
  [null, '/'],
];

test('getSafeNextPath blocks external and protocol-relative redirects', () => {
  for (const [input, expected] of cases) {
    assert.equal(getSafeNextPath(input, '/'), expected, \`Failed for \${String(input)}\`);
  }
});`,
              explanation:
                'Testing `//evil.example` and `/\\evil.example` catches real open-redirect bypasses immediately.',
            },
          ],
          practiceTask:
            'Write 10+ unit tests covering your task reducer, `parseTaskParams`, `getSafeNextPath`, and `ensureCanModifyTask` using `node:test` or Vitest.',
          commonMistakes: [
            'Writing trivial tests just to raise a coverage percentage badge (e.g., asserting a constant equals itself).',
            'Leaving random `Math.random()` or live wall-clock `new Date()` dependencies inside unit tests.',
            'Assert-checking internal helper call counts when final output is what users care about.',
          ],
          quickRevision: [
            'Why test observable behavior rather than private internal helper calls?',
            'What is a table-driven test?',
            'Why pass `now` as a parameter instead of calling `Date.now()` deep inside business logic?',
          ],
          completionTask: 'Run all 10+ unit tests cleanly in under 1 second.',
        },
        {
          id: 'lp-s09-d77',
          orderIndex: 77,
          dayNumber: 77,
          title: 'API Integration Testing (Express + Isolated Test DB)',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Exercise real Express routes, cookies, validation, and SQL constraints against an isolated test DB.',
          explanation:
            'Boot `createApp()` on an ephemeral port (`listen(0, "127.0.0.1")`) inside your integration suite so tests run against real HTTP parsing, CORS headers, cookie flags, Zod/manual validators, auth middleware, and SQL constraints. Always assert an isolated test database URL before cleaning tables, and close both the HTTP server and DB pool inside `finally` so test processes exit cleanly without hanging.',
          keyConcepts: [
            'Ephemeral `listen(0)` server startup prevents port collision errors in CI',
            'Explicit isolated `TEST_DATABASE_URL` safety check before any cleanup',
            'Testing real negative cases: `400`, `401`, `403`/`404` IDOR, `409` duplicate email',
            'Teardown `server.close()` + `pool.end()` prevents hanging Node test processes',
          ],
          examples: [
            {
              title: 'Ephemeral Express Server Integration Harness',
              body: 'Clean start, deterministic HTTP call, guaranteed cleanup.',
              language: 'ts',
              code: `const app = createApp(testPool);
const server = app.listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const { port } = server.address() as { port: number };
try {
  const res = await fetch(\`http://127.0.0.1:\${port}/api/v1/tasks\`);
  assert.equal(res.status, 401);
} finally {
  server.close();
}`,
              explanation:
                'Running against an ephemeral port lets CI run multiple test suites simultaneously with zero `EADDRINUSE` conflicts.',
            },
          ],
          practiceTask:
            'Write an API integration suite testing signup, duplicate email `409`, login cookie issuance, task CRUD, unauthenticated `401`, and cross-user IDOR blocking.',
          commonMistakes: [
            'Forgetting `server.close()` / `pool.end()`, forcing CI to hang until timeout.',
            'Running integration tests with a mocked SQL client that never catches invalid column names.',
            'Hardcoding port `4000` inside tests, failing whenever your dev server is already running.',
          ],
          quickRevision: [
            'Why bind integration test servers to port `0`?',
            'Why close both `server` and `pool` inside `finally`?',
            'Which HTTP statuses must your auth/CRUD integration suite verify?',
          ],
          completionTask: 'Pass every integration assertion cleanly twice consecutively.',
          refLessonId: 'csf-rest-api-api-testing',
          resources: [
            { type: 'lesson', label: 'Testing REST APIs', refId: 'csf-rest-api-api-testing' },
          ],
        },
        {
          id: 'lp-s09-d78',
          orderIndex: 78,
          dayNumber: 78,
          title: 'React Component & End-to-End Smoke Testing',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective: 'Test UI workflows the way real users interact—via accessible roles, labels, and persisted page reloads.',
          explanation:
            'User-centric component tests (e.g., Testing Library) and narrow Playwright E2E smoke tests verify forms, accessible errors, keyboard submit, loading states, and persistence across reloads without coupling to CSS class names or internal hook state. Using `getByRole("button", { name: "Add task" })` and `getByLabelText("New task")` simultaneously enforces real accessibility: if your test cannot find an input by its label, screen readers cannot either!',
          keyConcepts: [
            'Query by role and label (`getByRole`, `getByLabelText`), not styling classes',
            'Simulating realistic typing/clicks and asserting visible DOM outcomes',
            'Testing loading, empty, validation error, and API error retry states',
            'One narrow E2E flow verifying login -> create -> reload -> delete',
          ],
          examples: [
            {
              title: 'Accessible Form Test Mindset',
              body: 'Tests double as accessibility verification automatically.',
              language: 'tsx',
              code: `// Conceptual user-centric assertion pattern:
// 1. Render <AddTaskForm onAdd={spy} />
// 2. Type "hi" into getByLabelText('New task')
// 3. Click getByRole('button', { name: 'Add task' })
// 4. Expect getByRole('alert') to show 'Enter at least 3 characters.'
// 5. Expect spy not to have been called`,
              explanation:
                'Asserting both visible error text and zero invalid callback invocation protects both UX and business correctness.',
            },
          ],
          practiceTask:
            'Write 3 UI component tests for `<AddTaskForm>` / `<TaskList>` (validation alert, valid add, empty state) plus 1 E2E smoke script verifying login -> create -> reload persistence.',
          commonMistakes: [
            'Testing `wrapper.state.title` or CSS class names instead of what users actually read and click.',
            'Using brittle `waitForTimeout(1500)` sleeps instead of awaiting visible UI assertions.',
            'Skipping error-path tests (only testing happy-path responses).',
          ],
          quickRevision: [
            'How does `getByRole` / `getByLabelText` enforce accessibility automatically?',
            'Why assert both the error banner AND that the invalid request never fired?',
            'Why replace `sleep` calls with waiting on visible DOM state in E2E tests?',
          ],
          completionTask: 'Run your component tests and 1 E2E smoke journey cleanly with zero flakes.',
        },
        {
          id: 'lp-s09-d79',
          orderIndex: 79,
          dayNumber: 79,
          title: 'Full-Stack Debugging Playbook & Root-Cause Analysis',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective: 'Isolate bugs systematically across browser state, network wire, Express middleware, and SQL rows.',
          explanation:
            'Guess-and-check edits waste hours in full-stack systems because symptoms appear at the UI even when the root cause lives three layers deeper in a cookie flag, CORS header, SQL `WHERE` clause, or stale closure. Follow the layer-isolation loop strictly: (1) capture exact reproduction steps, (2) inspect DevTools Network (request URL, method, headers, body, status, response), (3) match `X-Request-Id` inside server logs, (4) reproduce the raw SQL query directly, and (5) fix the root cause plus add a regression test.',
          keyConcepts: [
            'Inspect Network tab first before editing React state or Express routes',
            'Correlating browser failures to backend JSON logs via `X-Request-Id`',
            'Using breakpoints / conditional watchpoints over scattered `console.log("here")`',
            'Binary-searching regressions rapidly with `git bisect`',
          ],
          examples: [
            {
              title: 'Full-Stack Fault-Isolation Decision Tree',
              body: 'Jump straight to the broken layer in under 2 minutes.',
              language: 'markdown',
              code: `- Request never appears in Network tab -> Frontend event/form/conditional bug
- Status 0 / CORS error in console -> Origin header, preflight, or server down
- Status 400 -> Payload/params mismatch against backend schema validator
- Status 401 -> Cookie missing/expired/Secure-over-HTTP or auth middleware
- Status 403/404 -> Role/ownership guard or wrong resource ID
- Status 500 -> Match X-Request-Id inside server logs & inspect SQL/exception`,
              explanation:
                'Reading the HTTP status and Network payload first resolves ~80% of full-stack bugs before you even open a debugger.',
            },
          ],
          practiceTask:
            'Inject 3 realistic bugs temporarily (wrong `Content-Type`, missing `credentials: "include"`, broken SQL param order), diagnose each strictly via DevTools + `X-Request-Id`, and document the fix path.',
          commonMistakes: [
            'Editing React `useEffect` dependencies repeatedly when the Network tab clearly shows a `401` or `CORS` failure.',
            'Fixing a symptom with `try/catch { return [] }` instead of diagnosing why the API returned `500`.',
            'Forgetting to add a regression test after finding a subtle bug.',
          ],
          quickRevision: [
            'What is the very first tool you should open when a button click fails to save?',
            'How does `X-Request-Id` bridge frontend bugs to backend logs?',
            'When does `git bisect` save hours?',
          ],
          completionTask: 'Save your 3-bug diagnosis notes showing exact failing layer, evidence, root cause, and regression test.',
        },
      ],
    },
    {
      id: 'lp-s09-m18',
      orderIndex: 18,
      title: 'Deployment',
      dayRange: 'Days 80–82',
      summary: 'Ship frontend, backend, and managed Postgres cleanly with environment configs, migrations, and health checks.',
      estimatedMinutes: 165,
      assessmentNote: 'Deploy your task app to live HTTPS URLs with passing `/api/health` and zero exposed secrets.',
      lessons: [
        {
          id: 'lp-s09-d80',
          orderIndex: 1,
          dayNumber: 80,
          title: 'Production Builds, Environment Variables & Secrets Hygiene',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective: 'Separate build-time public variables from server-only secrets and produce clean reproducible builds.',
          explanation:
            'Production deployment breaks most often when developers treat their local `.env` as magic infrastructure. Anything prefixed for client bundling (like `VITE_*` in Vite) is **compiled straight into public JavaScript** that anyone can read via DevTools—never store database URLs, JWT signing keys, or OAuth secrets there! Keep a documented `.env.example` committed to Git (names only, zero values), ignore `.env*` files, bind Express to `process.env.PORT` on `0.0.0.0`, and verify clean production builds (`npm run build`) before pushing.',
          keyConcepts: [
            'Client-bundled env vars (`VITE_*`) are public; server secrets stay strictly on backend hosts.',
            'Bind servers dynamically: `app.listen(Number(process.env.PORT) || 3000, "0.0.0.0")`.',
            'Commit `.env.example` with empty keys; verify `.env` is absent from Git history.',
            'Fail fast on startup when critical env vars (`DATABASE_URL`, `SESSION_SECRET`) are missing.',
          ],
          examples: [
            {
              title: 'Startup Environment Guard (TypeScript)',
              body: 'Prevent silent misconfiguration in production.',
              language: 'typescript',
              code: `export function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(\`Missing required environment variable: \${name}\`);
  }
  return value;
}

const PORT = Number(process.env.PORT) || 3000;
const DATABASE_URL = requireEnv('DATABASE_URL');`,
              explanation:
                'Failing loudly at boot catches typos in host dashboards before broken traffic ever reaches users.',
            },
          ],
          practiceTask:
            'Audit your own repo for hardcoded secrets, create an accurate `.env.example`, and inspect your built `dist/` bundle to verify zero server secrets leaked.',
          commonMistakes: [
            'Prefixing `DATABASE_URL` or API secrets with `VITE_` and leaking them into the browser bundle.',
            'Hardcoding `localhost:3000` inside production API calls or binding only to `127.0.0.1` inside containers.',
          ],
          quickRevision: [
            'Why is `VITE_DATABASE_URL` unsafe even in a private frontend repo?',
            'Why must containerized backends listen on `0.0.0.0` instead of `localhost`?',
          ],
          completionTask: 'Run a clean production build and verify `.env.example` lists every required variable accurately.',
          refLessonId: 'csf-rest-api-api-monitoring',
        },
        {
          id: 'lp-s09-d81',
          orderIndex: 2,
          dayNumber: 81,
          title: 'SPA Hosting, Same-Origin API Proxies & Database Migrations',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective: 'Configure SPA fallbacks, reliable same-origin `/api/*` proxies, and non-destructive production migrations.',
          explanation:
            'Single-page applications return 404 on browser refresh for `/tasks/42` unless the static host rewrites unknown paths back to `index.html`. When hosting frontend and backend on separate domains, cross-site cookies can be blocked by modern browsers like Safari; proxying `/api/*` through the frontend origin (`Browser → /api/* → Backend`) makes cookies cleanly first-party! Always run additive forward-only schema migrations (`migrate deploy`) against production Postgres—never destructive resets or schema-push shortcuts that wipe live user data.',
          keyConcepts: [
            'Order rewrite rules carefully: `/api/*` proxy rules MUST precede the SPA `/(.*) → /index.html` fallback.',
            'Same-origin `/api/*` proxy fixes third-party cookie blocking cleanly.',
            'Forward-only additive migrations preserve production rows and rollback safety.',
            'Set `app.set("trust proxy", 1)` behind TLS reverse proxies so `Secure` cookies and rate limits work.',
          ],
          examples: [
            {
              title: 'Rewrite Ordering Configuration (JSON)',
              body: 'Keep API traffic reaching Express while deep-linked React routes load `index.html`.',
              language: 'json',
              code: `{
  "rewrites": [
    { "source": "/api/(.*)", "destination": "https://api.example.com/api/$1" },
    { "source": "/((?!api/).*)", "destination": "/index.html" }
  ]
}`,
              explanation:
                'Putting the SPA catch-all first would return HTML instead of JSON for every API call!',
            },
          ],
          practiceTask:
            'Add rewrite rules and a safe migration check script to your project; test refreshing a nested deep-link URL directly in the browser.',
          commonMistakes: [
            'Placing the SPA fallback before `/api/*`, turning API responses into `index.html`.',
            'Running destructive `db push --force-reset` against a live database with real users.',
          ],
          quickRevision: [
            'Why does refreshing `/dashboard` return 404 without an SPA rewrite?',
            'How does proxying `/api/*` on the frontend domain solve Safari cookie drops?',
          ],
          completionTask: 'Verify deep-link refreshes and JSON `/api/health` responses both succeed cleanly.',
          refLessonId: 'csf-cn-http-https',
        },
        {
          id: 'lp-s09-d82',
          orderIndex: 3,
          dayNumber: 82,
          title: 'Health Checks, Structured Logs & Safe Rollbacks',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective: 'Implement database-aware `/api/health` probes, JSON request logging, and rollback runbooks.',
          explanation:
            'A deployment is not done when the build icon turns green—it is done when real users can hit critical journeys and operators can diagnose outages within minutes. Expose a fast `/api/health` endpoint that runs a lightweight `SELECT 1` check (returning HTTP 503 if the database is unreachable) without leaking secrets or stack traces. Log structured JSON fields (`requestId`, `method`, `path`, `status`, `latencyMs`) and never log passwords, cookies, or tokens. Keep deployments small so reverting to the last known-good commit restores service quickly.',
          keyConcepts: [
            'Readiness `/api/health` checks DB connectivity safely (`SELECT 1`) and returns 200 or 503.',
            'Structured JSON logging makes filtering latency spikes and 5xx errors instantaneous.',
            'Never write persistent user uploads or JSON DB files to ephemeral container filesystems.',
            'Smoke-test login, read, write, and logout after every production deploy.',
          ],
          examples: [
            {
              title: 'Minimal Safe Health Endpoint',
              body: 'Expose status and latency without revealing credentials.',
              language: 'typescript',
              code: `app.get('/api/health', async (_req, res) => {
  const start = Date.now();
  try {
    await db.$queryRaw\`SELECT 1\`;
    res.json({ ok: true, db: 'up', latencyMs: Date.now() - start });
  } catch {
    res.status(503).json({ ok: false, db: 'unavailable' });
  }
});`,
              explanation:
                'Returning 503 lets hosting health monitors stop routing traffic to broken instances automatically.',
            },
          ],
          practiceTask:
            'Add `/api/health` and a 5-point post-deploy smoke checklist (landing, auth, protected read, write mutation, logout) to your repo README.',
          commonMistakes: [
            'Returning `200 OK` unconditionally from `/api/health` even when Postgres is offline.',
            'Printing full `req.headers` (including `Cookie` and `Authorization`) inside request logs.',
          ],
          quickRevision: [
            'Why must persistent app state never live on a Render/container local disk?',
            'Which request fields belong in logs, and which must always be redacted?',
          ],
          completionTask: 'Run your smoke-test checklist against a live build and save the rollback command notes.',
          refLessonId: 'csf-system-design-monitoring-alerting',
        },
      ],
    },
    {
      id: 'lp-s09-m19',
      orderIndex: 19,
      title: 'Security & Performance',
      dayRange: 'Days 83–86',
      summary: 'Harden OWASP vulnerabilities, tighten authorization, eliminate N+1 queries, and optimize web vitals.',
      estimatedMinutes: 220,
      assessmentNote: 'Complete a security + performance checklist covering auth, XSS/CSRF/SQLi, caching, and bundle size.',
      lessons: [
        {
          id: 'lp-s09-d83',
          orderIndex: 1,
          dayNumber: 83,
          title: 'Preventing XSS, CSRF & Injection Flaws',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective: 'Neutralize the top browser and API injection flaws using context-aware escaping, parameterized queries, and SameSite cookies.',
          explanation:
            'Most real-world web breaches come from boring, preventable mistakes rather than movie-style hacking. **Cross-Site Scripting (XSS)** executes attacker scripts via unsafe HTML injection (`dangerouslySetInnerHTML`); prefer React’s auto-escaped JSX and strict allowlists. **SQL Injection** happens when user strings concatenate into SQL; always bind parameterized values. **CSRF** tricks a logged-in browser into submitting state-changing requests from another origin; mitigate with `SameSite=Lax`/`Strict` cookies, strict CORS origin allowlists, and `Content-Type: application/json` checks.',
          keyConcepts: [
            'Never render untrusted HTML/SVG/URLs (`javascript:` links) without explicit protocol/sanitizer allowlists.',
            'Parameterize every database query; validate URLs, IDs, and bodies via schema validators (Zod).',
            'Use `HttpOnly`, `Secure`, `SameSite=Lax` cookies plus explicit CORS allowlists (never `*` with credentials).',
            'Set security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy`, CSP where feasible).',
          ],
          examples: [
            {
              title: 'Safe External/Internal URL Guard',
              body: 'Block `javascript:` and protocol-relative open redirects (`//evil.com`).',
              language: 'typescript',
              code: `export function isSafeInternalPath(input: string): boolean {
  return (
    input.startsWith('/') &&
    !input.startsWith('//') &&
    !input.includes('://') &&
    !input.includes('\\\\')
  );
}`,
              explanation:
                'Validating redirect targets prevents phishing redirects right after sign-in.',
            },
          ],
          practiceTask:
            'Audit your task app for any raw HTML sinks, open redirects, permissive CORS wildcards, or unvalidated query parameters and patch every issue found.',
          commonMistakes: [
            'Using `Access-Control-Allow-Origin: *` alongside credentials or reflecting arbitrary `Origin` headers.',
            'Trusting hidden frontend form fields for prices, roles, or record ownership.',
          ],
          quickRevision: [
            'How does `HttpOnly` protect sessions differently from `SameSite=Lax`?',
            'Why do `javascript:` URLs bypass JSX text escaping?',
          ],
          completionTask: 'Document 3 security checks you verified on your API and UI.',
          refLessonId: 'csf-rest-api-security-best-practices',
        },
        {
          id: 'lp-s09-d84',
          orderIndex: 2,
          dayNumber: 84,
          title: 'Rate Limiting, RBAC & Broken Object-Level Authorization',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective: 'Enforce record ownership, least-privilege roles, and auth rate limits on every sensitive endpoint.',
          explanation:
            'The #1 API vulnerability worldwide is **Broken Object-Level Authorization (BOLA / IDOR)**: checking *that* a user is logged in (`requireAuth`), while forgetting to verify *whose* record they requested (`GET /api/notes/999`). Always scope reads, updates, and deletes by `req.authUser.id` (unless an explicit staff role allows access). Pair ownership checks with login/signup rate limiters to deter brute-force attacks and explicit allowlisted response DTOs so sensitive fields like `passwordHash` can never leak.',
          keyConcepts: [
            'Authentication (`who are you?`) ≠ Authorization (`may you touch record X?`).',
            'Scope SQL/ORM `WHERE` clauses with `AND userId = authUserId` on mutations and private reads.',
            'Throttle auth, password, and heavy compute routes with IP/account rate limits.',
            'Never return raw DB user rows—project explicit safe fields (`select: { id, name, role }`).',
          ],
          examples: [
            {
              title: 'Ownership-Safe Delete Handler',
              body: 'Prevent user A from deleting user B’s task even if they guess the UUID.',
              language: 'typescript',
              code: `app.delete('/api/tasks/:id', requireAuth, async (req, res) => {
  const deleted = await db.task.deleteMany({
    where: { id: req.params.id, ownerId: req.authUser.id },
  });
  if (deleted.count === 0) {
    res.status(404).json({ error: 'Task not found.' });
    return;
  }
  res.json({ ok: true });
});`,
              explanation:
                'Filtering by BOTH `id` and `ownerId` atomically closes the IDOR gap and avoids revealing whether another user’s ID exists.',
            },
          ],
          practiceTask:
            'Create two test accounts and prove with `curl` or automated tests that Account A cannot read, edit, or delete Account B’s private records or call admin routes.',
          commonMistakes: [
            'Hiding an Admin button in React while leaving the Express `/api/admin/*` route unguarded.',
            'Reading `userId` from `req.body` instead of the verified server-side session.',
          ],
          quickRevision: [
            'What is the difference between HTTP `401` and `403`?',
            'Why return `404` instead of `403` when probing someone else’s private record ID?',
          ],
          completionTask: 'Save a passing two-account cross-tenant authorization test script.',
          refLessonId: 'csf-system-design-rate-limiting',
        },
        {
          id: 'lp-s09-d85',
          orderIndex: 3,
          dayNumber: 85,
          title: 'Backend Performance: Indexing, Pagination & Caching',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective: 'Spot N+1 queries, enforce bounded pagination, add composite indexes, and cache hot reads safely.',
          explanation:
            'Slow APIs almost never stem from JavaScript loops—they stem from **database round-trips**. An **N+1 query** runs 1 query to load 50 orders and 50 extra queries in a loop to load each user; fix it with a `JOIN` or batched `IN (...)` lookup. Cap list endpoints with `LIMIT` pagination (`<= 100`), index columns used in `WHERE`/`ORDER BY`/`JOIN` filters, and cache expensive rarely changing aggregates (`Cache-Control` or short in-memory TTL) while keeping personalized responses private (`private, no-store`).',
          keyConcepts: [
            'Batch/join relations to collapse `N+1` database round-trips into `1–2` queries.',
            'Select only required columns; never transfer megabytes of markdown/blobs on list views.',
            'Use short TTL caches only for public/shared reads; never cache one user’s private data globally.',
            'Verify indexes match query predicates (leftmost-prefix rule on composite indexes).',
          ],
          examples: [
            {
              title: 'Fixing N+1 With Single-Pass Join/Include',
              body: 'Compare naive loops against a single relational query.',
              language: 'sql',
              code: `-- BAD: 1 query for courses + N queries for counts
-- GOOD: 1 query returning courses with aggregated counts
SELECT c.id, c.title, COUNT(l.id) AS lesson_count
FROM courses c
LEFT JOIN lessons l ON l.course_id = c.id AND l.status = 'PUBLISHED'
GROUP BY c.id, c.title
ORDER BY c.recommended_order ASC;`,
              explanation:
                'One indexed query beats 50 sequential network round-trips over cloud Postgres by an order of magnitude.',
            },
          ],
          practiceTask:
            'Measure response time and query count on your list endpoint before and after switching from unpaginated blobs to projected paginated results.',
          commonMistakes: [
            'Loading 2,000 full rows into Node memory and filtering with `.filter()` in JavaScript.',
            'Adding `Cache-Control: public` to an endpoint returning authenticated student data.',
          ],
          quickRevision: [
            'Why does fetching an entire 50 KB article body on a listing page hurt both DB and browser?',
            'What happens if a composite index is `(status, created_at)` and you query only `created_at`?',
          ],
          completionTask: 'Record before/after latency and payload size on one list API route.',
          refLessonId: 'csf-system-design-caching-strategies',
        },
        {
          id: 'lp-s09-d86',
          orderIndex: 4,
          dayNumber: 86,
          title: 'Frontend Performance: Code Splitting & Core Web Vitals',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective: 'Shrink initial JS bundles with route lazy-loading and optimize LCP, CLS, and INP.',
          explanation:
            'Fast backends feel sluggish if the browser must download 2 MB of JavaScript before rendering the first headline. Split heavy routes (`React.lazy` + `Suspense`) so landing/auth screens load fast while charts, code editors, and admin tables load on demand. Optimize **Core Web Vitals**: **LCP** (render hero text/image fast without waterfalls), **CLS** (reserve explicit width/height for images and skeletons so layout never jumps), and **INP** (debounce search inputs and avoid re-rendering 1,000-row lists on every keystroke).',
          keyConcepts: [
            'Route-level `React.lazy()` keeps the initial entry chunk lean.',
            'Debounce search queries (200–300 ms) and abort stale `fetch` calls with `AbortController`.',
            'Reserve dimensions on images/cards to keep CLS near `0.00`.',
            'Inspect Vite build chunk sizes and remove unused heavyweight dependencies.',
          ],
          examples: [
            {
              title: 'Route-Level Lazy Import Pattern',
              body: 'Keep heavy views out of the initial public landing bundle.',
              language: 'tsx',
              code: `import { lazy, Suspense } from 'react';

const AnalyticsView = lazy(() =>
  import('./components/AnalyticsView').then((m) => ({ default: m.AnalyticsView }))
);

// Inside render:
<Suspense fallback={<Skeleton className="h-48" />}>
  <AnalyticsView />
</Suspense>`,
              explanation:
                'Users visiting the login page never pay the download or parse cost of charting libraries.',
            },
          ],
          practiceTask:
            'Run `npm run build` on your app, identify your largest JS chunk, lazy-load at least one heavy view/modal, and compare chunk sizes before vs after.',
          commonMistakes: [
            'Wrapping the entire app inside a single `Suspense` boundary so route switches flash blank screens.',
            'Firing `fetch` inside `useEffect` on every keystroke without debouncing or aborting outdated responses.',
          ],
          quickRevision: [
            'What do LCP, CLS, and INP each measure from a user’s perspective?',
            'Why pair debounced search inputs with `AbortController`?',
          ],
          completionTask: 'Save before/after Vite build chunk output showing your bundle reduction.',
          refLessonId: 'les-sd-scale',
        },
      ],
    },
    {
      id: 'lp-s09-m20',
      orderIndex: 20,
      title: 'Capstone Full-Stack Project',
      dayRange: 'Days 87–90',
      summary: 'Design, build, test, harden, deploy, and document one portfolio-grade full-stack application end to end.',
      estimatedMinutes: 280,
      assessmentNote: 'Final capstone review: live URL, clean repo, tests passing, RBAC verified, and crisp README.',
      lessons: [
        {
          id: 'lp-s09-d87',
          orderIndex: 1,
          dayNumber: 87,
          title: 'Capstone Milestone 1: Scope, Schema & API Contract',
          lessonType: 'PROJECT',
          estimatedMinutes: 70,
          objective: 'Turn one real campus/developer problem into a crisp MVP spec, normalized DB schema, and REST contract.',
          explanation:
            'Great capstones are narrow, complete, and rock-solid—not bloated clones with half-broken buttons. Pick one concrete workflow (e.g., placement tracker, study sprint log, club event check-in, or internship pipeline), write 3 core user stories, sketch a 3–5 table normalized Postgres schema with clear foreign keys and unique constraints, and freeze an API contract listing method, path, auth rule, request body, and error statuses before writing UI code.',
          keyConcepts: [
            'Define an MVP achievable in 4 days: Auth + Core CRUD + Search/Filter + Analytics.',
            'Model constraints at the DB layer (`UNIQUE`, `NOT NULL`, `FOREIGN KEY`, indexes).',
            'Keep consistent JSON error contracts (`{ error: string }`) and HTTP status codes.',
            'Commit an `ARCHITECTURE.md` diagram showing Browser → API → DB boundaries.',
          ],
          examples: [
            {
              title: 'Sample Capstone API Contract Table',
              body: 'Lock endpoints before coding frontend and backend in parallel.',
              language: 'markdown',
              code: `| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | /api/auth/login | Public | Verify creds & issue HttpOnly cookie |
| GET | /api/applications?status=&q=&page= | Auth | Paginated list scoped to userId |
| POST | /api/applications | Auth | Validate with Zod & insert row |
| PATCH | /api/applications/:id | Owner | Update stage/notes safely |
| DELETE | /api/applications/:id | Owner | Delete strictly owner-scoped row |`,
              explanation:
                'Freezing the contract early eliminates mismatched field names and rushed refactors.',
            },
          ],
          practiceTask:
            'Write your capstone `ARCHITECTURE.md` (3 user stories, ER diagram in ASCII/Mermaid, API contract table, and Prisma/SQL migration) and commit Milestone 1.',
          commonMistakes: [
            'Starting with CSS animations before deciding what tables and API endpoints exist.',
            'Picking a huge scope (chat + video + payments + AI) that ends up half-finished.',
          ],
          quickRevision: [
            'Which constraints belong inside PostgreSQL instead of only React form checks?',
            'What makes an MVP easier to explain confidently in interviews?',
          ],
          completionTask: 'Commit your schema migration + `ARCHITECTURE.md` with zero unused tables.',
          refLessonId: 'csf-dbms-er-diagrams',
        },
        {
          id: 'lp-s09-d88',
          orderIndex: 2,
          dayNumber: 88,
          title: 'Capstone Milestone 2: Core Backend & React Integration',
          lessonType: 'PROJECT',
          estimatedMinutes: 75,
          objective: 'Implement end-to-end authenticated CRUD with validation, pagination, loading, empty, and error states.',
          explanation:
            'Build vertically slice-by-slice instead of writing 100% of backend then 100% of frontend. Finish Authentication → List/Create → Edit/Delete → Search/Filter so you always have a working app at every commit. Every data-fetching view must handle all four UI states intentionally: **loading skeleton**, **empty guidance**, **recoverable error with Retry**, and **populated content**—including optimistic or confirmed updates that survive a browser refresh.',
          keyConcepts: [
            'Vertical slices reduce integration surprises late in the sprint.',
            'Every protected route checks auth AND record ownership server-side.',
            'Handle loading, empty, error, and success states cleanly across desktop and mobile.',
            'Keep secrets in backend env vars; send cookies via `credentials: "include"`.',
          ],
          examples: [
            {
              title: 'Four-State Async Pattern Checklist',
              body: 'Make every screen feel intentionally engineered.',
              language: 'markdown',
              code: `- Loading: skeleton matching final row height (prevents layout shift)
- Empty: concise explanation + primary CTA ("Add your first application")
- Error: readable message + working Retry button (never blank white screen)
- Success: crisp table/cards + toast feedback + refresh persistence`,
              explanation:
                'Reviewers immediately spot portfolio projects that skip error and empty states.',
            },
          ],
          practiceTask:
            'Complete all MVP API routes and connected React screens, verifying every create/edit/delete survives a full browser refresh.',
          commonMistakes: [
            'Storing newly created items only in React `useState` so they vanish on reload.',
            'Swallowing failed `fetch` calls silently without alerting the user.',
          ],
          quickRevision: [
            'Why do vertical slices beat horizontal "all backend then all UI" sprints?',
            'What 4 async UI states should every API-backed screen render?',
          ],
          completionTask: 'Verify full CRUD + login/refresh/logout end-to-end locally with zero console errors.',
        },
        {
          id: 'lp-s09-d89',
          orderIndex: 3,
          dayNumber: 89,
          title: 'Capstone Milestone 3: Testing, Responsive QA & Security Pass',
          lessonType: 'PROJECT',
          estimatedMinutes: 70,
          objective: 'Write smoke/auth/ownership tests, verify responsive mobile layouts, and run a pre-deploy security audit.',
          explanation:
            'Quality separates a student homework submission from a production-ready engineering portfolio piece. Write focused automated tests covering your critical API contract (unauthenticated 401, cross-account 404/403, invalid payload 400, valid CRUD round-trip). Inspect desktop (`1440×900`, `1280×800`) and mobile (`390×844`) viewports for horizontal overflow, touch targets, and contrast. Confirm `git status` and diffs contain zero secrets, debug logs, or unused dead code.',
          keyConcepts: [
            'Test the unhappy paths: 400 validation, 401 unauth, 404/403 cross-account access.',
            'Check horizontal overflow, keyboard focus rings, and label associations on mobile + desktop.',
            'Verify clean TypeScript (`tsc --noEmit`), production build, and `git diff --check`.',
            'Document exact test results honestly in your repository.',
          ],
          examples: [
            {
              title: 'Minimal Pre-Launch Audit Script',
              body: 'Run these gates before deploying Milestone 4.',
              language: 'bash',
              code: `npx tsc --noEmit
npm run build
git diff --check
# Plus automated API smoke: unauth->401, userA->userB->404, valid CRUD->200`,
              explanation:
                'Automating these 4 checks catches broken imports, whitespace regressions, and type errors instantly.',
            },
          ],
          practiceTask:
            'Add automated tests for auth + ownership + validation, inspect mobile `390×844` layout in DevTools, and fix every issue surfaced.',
          commonMistakes: [
            'Testing only the happy path while signed into a single admin/demo account.',
            'Ignoring horizontal overflow caused by wide tables lacking `overflow-x-auto`.',
          ],
          quickRevision: [
            'Which HTTP status proves an endpoint is safely rejecting an unauthenticated caller?',
            'Why test cross-account isolation with two distinct user sessions?',
          ],
          completionTask: 'Save clean passing output for typecheck, build, and API authorization tests.',
        },
        {
          id: 'lp-s09-d90',
          orderIndex: 4,
          dayNumber: 90,
          title: 'Capstone Milestone 4: Live Deploy, README & Interview Walkthrough',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 65,
          objective: 'Deploy your capstone publicly, write a clear developer README, and prepare a sharp 2-minute architecture walkthrough.',
          explanation:
            'An undeployed GitHub repo rarely gets cloned by recruiters—a working live link paired with a crisp README invites exploration in seconds. Document the **problem solved**, **architecture diagram**, **key engineering trade-offs** (e.g., why same-origin proxy cookies, why composite indexes), **local setup steps**, **env var table** (names only!), and **known limitations**. Finally, practice explaining one tough bug you debugged and one performance or security improvement you measured.',
          keyConcepts: [
            'Lead README with what it does, live URL, stack, and quick architecture diagram.',
            'State real measured improvements and honest known limitations—never invent fake user metrics.',
            'Verify incognito smoke test on the live URL (landing → signup → create → refresh → logout).',
            'Prepare a 2-minute system overview + 1 trade-off + 1 root-cause debugging story.',
          ],
          examples: [
            {
              title: 'Capstone Interview Talking-Point Outline',
              body: 'Keep your project explanation crisp and engineering-focused.',
              language: 'markdown',
              code: `1. Problem (15s): Why I built it and who benefits.
2. Architecture (30s): React/TS frontend -> Express REST API -> Postgres schema.
3. Hard decision (40s): Same-origin cookie proxy + ownership-scoped queries.
4. Measurement/Debugging (35s): Eliminated N+1 list query & verified latency drop.`,
              explanation:
                'Interviewers probe depth on trade-offs and debugging far more than UI colors.',
            },
          ],
          practiceTask:
            'Deploy your capstone live, complete your README, pass an incognito smoke test, and record/rehearse your 2-minute walkthrough. Ready for Series 10!',
          commonMistakes: [
            'Leaving default template boilerplate in `README.md` or broken screenshots.',
            'Quoting features during an interview that are actually mocked or unimplemented.',
          ],
          quickRevision: [
            'What 4 elements make a 2-minute project walkthrough memorable?',
            'Why should you list known limitations honestly in your README?',
          ],
          completionTask:
            'Verify live URL, README, and smoke-test checklist are complete. Congratulations on finishing Series 09!',
          resources: [
            { type: 'placement', label: 'Explore Placement Prep Guides' },
            { type: 'sql', label: 'Drill SQL Queries in Sandbox', refId: 'sql-multi-table-offers' },
          ],
        },
      ],
    },
  ],
};





