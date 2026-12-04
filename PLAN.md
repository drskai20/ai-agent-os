# AI Agent OS: plan

Status: waiting for your yes. No app code has been written.

## 0. Read first: where the brief and the real world differ

| # | The brief says | What I found | What I propose |
|---|---|---|---|
| 1 | Members plug in the AIs they already pay for | Apps like this normally connect with an API key, which is billed apart from a chat subscription. Anthropic is reported to bar subscription logins in other apps. OpenAI offers plan usage only to open source partners and approved clients. | Version 1 uses API keys. Say so on the Connections page. Look at OpenAI plan sign in later. Gemini text models have a free API tier, but Google uses that data to improve its products. |
| 2 | Grok Bot is an engine | Grok Bot is xAI's own agent product. I found no public API for it in what I read. | Label the adapter "Grok" and call the xAI API. |
| 3 | Skool webhooks for new, cancelling, declined, churned, with signatures | Skool's help pages show a Zapier plugin on the Pro plan only, with new paid member and membership questions. No cancel, decline or churn event, and no signatures. A third party page says Skool sends no webhooks at all. | Build our own signed event intake. Feed "new member" from Zapier. Mark cancel and decline by hand in Admin. Find churn with a member list import and the two miss rule. |
| 4 | Host on Vercel | Vercel's terms limit the free Hobby plan to personal or non commercial use. A members community that charges is commercial. | Cloudflare Workers free plan (see section 6). |
| 5 | SQLite local, Postgres hosted, move with a driver swap | Drizzle uses different schema code for SQLite and Postgres, and SQLite has no row level security. | Use PGlite (Postgres that runs inside the app, no Docker) locally. One schema, and security rules are tested on a laptop. **Needs your yes: it changes your stack.** |
| 6 | Free services | The code libraries are open source. Hosted free tiers mostly are not, and have limits. | Table in section 6. |
| 7 | Thumbnail Studio with the member's image key | The Gemini API lists no free tier for image models. | Fake renderer until a member adds a paid key. |
| 8 | Sign in codes by Resend | Without your own verified domain Resend only sends to your own address. A domain costs money. | Local build writes mail to a screen only the developer sees. Buy a domain only when you go live. |

Other costs outside this app: Skool Pro (needed for Zapier), each member's AI keys, and possibly a paid Zapier plan to forward events (not checked).

## 1. Checked before building

- Workspace: empty. Your old projects are not reachable from this session.
- Kiranism/next-shadcn-dashboard-starter (MIT): good shell, but built around Clerk sign in and billing. Borrow layout ideas, do not fork.
- AgentDock (MIT badge): an agent framework, heavier than four small adapters need.
- Better Auth (MIT): has email code and link sign in. Spike it in milestone 2. Keep it only if it meets hashed single use codes, session cap and neutral replies; else write about 300 lines of our own.
- Reuse: shadcn and Radix, cmdk (command palette), Lucide (icons), Vercel AI SDK (streaming adapters), next-themes.

## 2. Stack

| Part | Choice | Licence (npm) | Why |
|---|---|---|---|
| App | Next.js App Router, React | MIT | Asked for |
| Language | TypeScript strict | Apache 2.0 | Asked for |
| Style | Tailwind with CSS variables, shadcn, Radix | MIT | Asked for |
| Icons | Lucide | ISC | One line set |
| Checks | Zod | MIT | Server input checks |
| Data | Drizzle with PGlite locally, Neon hosted | Apache 2.0 | One Postgres schema |
| AI streaming | Vercel AI SDK | Apache 2.0 | One adapter shape |
| Tests | Vitest, Playwright, ESLint | MIT, Apache 2.0 | Asked for |
| Packages | pnpm | MIT | Asked for |
| Fonts | Self hosted Inter | OFL 1.1 | Free to self host |
| Cloud build | OpenNext for Cloudflare | MIT | Runs Next.js on Workers |

Brand logos are trademarks, not open source. Use each company's official brand kit, follow its rules, never recolour. Icon packs that redraw logos are out.

One command: `pnpm start:local` installs, creates the database, seeds fake people (@example.test) and starts.

## 3. Architecture

```
Browser (screens, live stream)
   |
Next.js server: session check > Zod > rate limit > handler
   |            |              |                |
 Database     Key vault     Engine router    Approval queue
 (Postgres,   (AES-256-GCM)   |                |
  RLS)                    Grok Claude       Senders (locked)
                          Gemini Codex
   |
 Live hub (one per member): pushes agent and board changes
 Outside in: membership events, scheduled reconcile
 Outside out: email, GitHub Brain sync, errors (all faked locally)
```

Every outside service sits behind a small interface with a fake. Tests never call the real thing.

## 4. Data model

members holds email, role, status, access ends at and misses. All ids are text, all times are numbers, foreign keys on. Every member table carries member_id with forced row level security. The app connects as a database role that cannot bypass it.

| Group | Tables |
|---|---|
| Access | members, sign_in_codes, sign_in_links, sessions, sync_runs, webhook_events, audit_log |
| Engines | engine_connections, engine_preferences, routing_picks, tool_flags |
| Work | runs, run_steps, approvals, usage_events, agents, board_tasks |
| Brain | brain_notes, brain_links |
| Challenge | challenge_enrolments, outreach_logs |
| Studio and money | suite_projects, thumbnail_renders, subscriptions |
| Safety | confirm_codes |

Typed code registries, not tables: engines, services, tools, categories.

## 5. Design system and screens

Calm deep background, glass tiles, soft shadows, light and dark with a toggle top right. Purple = main action. Pink = new, once per screen at most. Orange = waiting on you. Red = errors. Green = only the small Connected dot. Tabular numbers. One motion moment: an agent sets off in Bot City when a run starts; off with reduced motion.

| Screen | One key idea |
|---|---|
| Public front page | What this is, and one button: sign in |
| Sign in | Your Skool email is your key |
| Hub | One box: ask anything |
| Connections | Paste a key once |
| Bot City | See who is working |
| Board | The same work as cards |
| Brain | What every AI knows about you |
| Tools and tool page | Find it, run it |
| Product Suite | Build, find buyers, launch |
| 100 Day Challenge | Today's outreach |
| Thumbnail Studio | Make one image, see the cost first |
| Subscriptions | What you pay each month |
| Runs | What happened |
| Mission control | What needs you now |
| Approvals | Nothing leaves without your yes |
| Settings | Your account and safety |
| Admin | Who has access |

The brief asks for a website and an app. The public front page is the website; it holds no member data.

## 6. Hosting: free tiers

| Job | Service | Free limits seen on 4 Dec 2026 | Open source? |
|---|---|---|---|
| App | Cloudflare Workers | 100,000 requests a day, 10 ms CPU per request | Service no, OpenNext yes |
| Live updates and schedules | Durable Objects, Cron Triggers | SQLite backed objects only; 5 cron triggers | No |
| Database | Neon | 1 GB per project, 100 compute hours a month, sleeps after 5 idle minutes | Hosted service free tier |
| Email | Resend | 100 a day, 3,000 a month | No |
| Rate limits | Upstash Redis | 500,000 commands a month | Service no |
| Errors | Sentry developer plan | Limits not confirmed on the official page | Check licence; GlitchTip is the open alternative |
| Brain sync | GitHub private repo | Free | No |

Risks
- **10 ms CPU may be too small for Next.js pages.** Milestone 1 measures it on a preview (needs your yes to deploy). Fallbacks: Cloudflare paid, Vercel Pro, or your own server.
- 100 sign in emails a day caps a big launch day. Keep sessions long (sliding).
- I have not read Cloudflare's, Neon's or the others' terms on commercial use. Do that before launch.

## 7. Security

- Sign in: 6 digit code and one time link, hashed, 10 minute life, 5 tries, same reply for unknown emails and similar timing.
- Sessions: hashed token, secure cookie, sliding life, cap of 3 per member, member row checked at most 60 seconds old.
- Keys: AES-256-GCM, fresh nonce, member id bound in, master key only as a server secret, last 4 shown.
- Database: forced row level security plus filtered queries.
- Web: strict content security policy with nonces, no framing, origin check on writes.
- Spend and send: approval row plus single use expiring confirm code. Send lock on by default.
- Logs: scrub keys and emails. Secret scan before each commit.
- Brain and web text are untrusted input to the engines: they can never approve, send or spend.
- Attack tests: other members' rows, replayed events, forged sessions, script injection, code guessing.

Limit to know: whoever runs the server and holds the master key can decrypt member keys. Tell members.

## 8. Membership rules

Cancelling keeps access to period end. Declined keeps access to last retry plus one day. Churned removes sessions and keys at once, keeps work 14 days, drafts a rejoin email. Reconcile never removes on one miss; it stops and alerts if the list is empty, totals differ, or more than 5% would go.

## 9. Milestones

1. Skeleton, 8 gates, themes, one command start, CPU spike
2. Sign in and member gate
3. Membership events, import, reconcile, admin
4. Key vault and Connections
5. Four engine adapters (fakes first), Auto routing, Hub, credits, stop switch
6. Approvals and confirm codes
7. Agents, Bot City, Board, live updates
8. Brain and fake GitHub sync, export
9. Tools registry, tool pages, command palette
10. Product Suite
11. 100 Day Challenge
12. Thumbnail Studio
13. Subscriptions, Runs, Mission control, Settings
14. Attack suite, polish, preview deploy

One local commit per working step. Nothing is pushed, deployed, sent or bought without your written yes. Then the QA loops from step 20.

8 gates before each commit: typecheck, lint (zero warnings), unit tests, copy check, scope check, no green check, secret scan (gitleaks), browser tests.

## 10. Questions for you

Please answer these three with your yes:
1. PGlite in place of SQLite? (I recommend yes.)
2. Cloudflare in place of Vercel? (I recommend yes, subject to the milestone 1 test.)
3. Is the Skool community yours, and is it on the Pro plan?

Defaults I will use unless you change them: sub agents at most 3 per agent and 2 levels deep; 14 day grace; 5% removal stop; the product name "AI Agent OS".
