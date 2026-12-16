# Monetización alternativa para canales faceless de Shorts (2026): rutas más allá del ad-share de YouTube Shorts

> Research notes. Date of research: 2026-12-13.
> **Method caveat:** Direct page fetches failed in this session (ppc.land, fluxnote.io, tubefilter.com and support.google.com were all unreachable because of the session's network allowlist). All findings below come from search-result summaries of the cited pages, not from full-page reads. Treat exact figures as "as reported by the source" and re-verify on the primary page before using them in public content (CLAUDE.md rule 6 / skill `fact-check-datos`).
> **Source-bias legend:** [VENDOR] = the site sells a creator/AI-video tool, course, editing service or affiliate program, so it has a stake in the numbers. [PRIMARY] = official platform page or blog. [PRESS] = trade or tech press.
> **Background vs 2026:** items marked (BG) are older than 2026 and are context only.

## 1. Affiliate marketing from Shorts (YouTube Shopping, Amazon, SaaS/AI tools)

### Takeaway
YouTube Shopping affiliate is open from 500 subscribers (YPP), but only in a limited, fast-changing list of countries. As of late 2026 that includes the US and, through Mercado Libre, Mexico and Argentina. **No reliable source shows Spain as eligible.** For a faceless B2B or automation channel, recurring SaaS/AI-tool affiliates (20–35% recurring) fit far better than Shopping product tags. Shorts clicks are low-intent, though, and every income example found comes from vendor marketing. Confidence: medium on eligibility, low on income figures.

### Cited Findings
- YouTube Shopping affiliate requires YPP membership and at least 500 subscribers. YouTube lowered the bar from 1,000 to 500 (reported as a March 2026 post). Music and official artist channels are excluded. — [YouTube blog: 500-subscriber expansion](https://blog.youtube/creator-and-artist-stories/youtube-shopping-expansion-500-subscribers/) [PRIMARY]; [Google blog India](https://blog.google/intl/en-in/products/platforms/earn-earlier-expanding-youtube-shopping-to-creators-with-500-subscribers/) [PRIMARY]; [Inc.](https://www.inc.com/annabel-burba/youtube-just-lowered-the-bar-for-affiliate-earnings-now-creators-with-500-subscribers-can-cash-in/91321914) [PRESS]. Older thresholds (10,000 subs, or 20,000 for the US per TechCrunch) are now superseded (BG).
- One source lists these covered markets: US, Korea, Indonesia, Thailand, Vietnam, Malaysia, Philippines, India, Singapore, Brazil, Taiwan and Japan. Saudi Arabia, the UAE and Egypt were added with Amazon as partner, and the UK was added later. — [Google MENA blog](https://blog.google/intl/en-mena/product-updates/connect-communicate/youtube-shopping-saudi-uae-egypt-amazon/) [PRIMARY]; [Social Media Today: UK expansion](https://www.socialmediatoday.com/news/youtube-expands-shopping-affiliate-program-to-the-uk/827294/) [PRESS]; official overview: [YouTube Help 13376398](https://support.google.com/youtube/answer/13376398?hl=en) [PRIMARY, not fetched].
- Mexico and Argentina were reportedly added on 18 June 2026 with Mercado Libre as exclusive partner, bringing the total to 14 countries. Reported counts conflict: 14, 15 (with the UK on 6 Aug 2026) or 18. YouTube reportedly plans 35 markets by year-end. — [PPC Land: Mercado Libre, 14 countries](https://ppc.land/youtube-shopping-affiliate-program-gains-mercado-libre-reaches-14-countries/) [PRESS]; [PPC Land: 35 markets by year-end](https://ppc.land/youtube-creators-in-35-markets-to-earn-shopping-commissions-by-year-end/) [PRESS]; [Abondy country list](https://abondy.app/guides/youtube-monetization-countries) (18 countries including DE/NL/PL but **not Spain**; undated).
- Spain: the more specific sources say EU countries other than those listed are not covered. The only source listing Spain is a low-quality checklist that still quotes the obsolete 10K-subscriber rule. — [Creatorblade](https://creatorblade.com/blog/youtube-shopping-affiliate-2026-eligibility-countries); [My Kitchen Income](https://mykitchenincome.com/youtube-shopping-eligibility-requirements-2026-complete-checklist-for-creators/) (unreliable).
- Reported commission ranges: YouTube Shopping 5–20%, Amazon Associates 4–10%, tech/SaaS 20–50% recurring, AI tools $20–$100 per referral. — [InReels](https://www.inreels.ai/blog/make-money-faceless-youtube-shorts) [VENDOR]. A narrower SaaS range of 20–35% recurring comes from [Virvid](https://virvid.ai/blog/cpm-vs-affiliate-marketing-faceless-creators-which-makes-more-2026) [VENDOR].
- Named AI/SaaS programs: AITuber at 30% lifetime recurring with a 90-day cookie, and Teachable at 30% for 12 months via PartnerStack. — [OutlierKit: Best AI affiliate programs 2026](https://outlierkit.com/resources/best-ai-tools-affiliate-programs/) [VENDOR].
- Income anecdotes, all unverified: one video about an AI video editor earned $847 in commissions over 3 months. The same account reports only $180 in its first 3 months, and says affiliate income was about 65% of the channel's revenue. A vendor testimonial claims $890/month from a faceless review channel. "Tech review Shorts channels earn $2,000–5,000/month." "Beginners earn $0–200 in months 1–3, then $300–2,500 in months 4–9." — [Virvid](https://virvid.ai/blog/best-affiliate-programs-faceless-ai-content-creators-2026) [VENDOR]; [Invirals](https://invirals.com/blog/affiliate-marketing-with-faceless-videos-2026) [VENDOR]; [brandID](https://brandid.app/blog/faceless-affiliate-marketing/) [VENDOR].
- One guide states that "long-form is where faceless channels quietly build the biggest income" and that Shorts link clicks are lower-intent. — [Virvid CPM vs affiliate](https://virvid.ai/blog/cpm-vs-affiliate-marketing-faceless-creators-which-makes-more-2026) [VENDOR].

### Inferences
- For this repo's active niche (IA para inmobiliarias, Spanish), YouTube Shopping product tags are mostly irrelevant. A Spain-based creator probably can't enroll. Mercado Libre physical products don't match a B2B automation audience in Mexico or Argentina. And the tools that matter (n8n, Make, CRMs, ElevenLabs) are SaaS sold outside Shopping.
- Recurring SaaS affiliates (n8n cloud, Make, CRM, AI voice/agent tools) are the natural fit: a single B2B signup at €20–100/month × 20–35% recurring is worth more than thousands of Shorts views. Expect low CTR from Shorts. Pin a comment or use the related-video link to a long-form demo, and send traffic through the long-form video before the affiliate link.
- Remember that the URL templates in `monetization/catalog.py` are placeholders (per CLAUDE.md).

### Gaps
- No primary 2026 YouTube help-page text was read, so the country list is unconfirmed. Spain's status needs checking in YouTube Studio > Earn > Shopping.
- No independent, audited conversion data (CTR or EPC) exists for affiliate links from Shorts specifically.
- Mercado Libre commission rates under YouTube Shopping were not found.

## 2. Selling own digital products / lead magnets from Shorts without a face

### Takeaway
The recommended funnel (Short → free lead magnet → email sequence → paid offer) is widely advised and plausibly works faceless, since trust comes from demonstrated competence. However, **no verified case study** tying faceless Shorts to product revenue was found. All conversion figures are vendor claims. Confidence: low.

### Cited Findings
- A TubeBuddy case study, as cited: 3.1M Shorts views earned only $99.87 in ad revenue. The advice is to use Shorts for growth and traffic, not as primary revenue. — cited via [Faceless.so](https://faceless.so/blog/9-ways-to-monetize-short-videos-beyond-ads) [VENDOR] (original TubeBuddy source not located).
- Claimed benchmarks: digital products convert at 1–3%, and an email list is worth $1–10 per subscriber per month. Generic newsletter CTAs convert at about 0.1%, while specific lead magnets convert at 5–15%. — [Virvid: email list building](https://virvid.ai/blog/email-list-building-faceless-content-convert-views-subscribers-2026) [VENDOR]; [Faceless.so](https://faceless.so/blog/9-ways-to-monetize-short-videos-beyond-ads) [VENDOR].
- Claim that a channel with 50K email subscribers makes $15K/month, $8K of it from course sales. The path to $15K/month reportedly takes 12–18 months, with digital products arriving last. — [Virvid monetization guide](https://virvid.ai/blog/monetize-faceless-ai-content-complete-guide-2026) [VENDOR, unaudited].
- Recommended sequence: short video → free lead magnet → 5–7 email welcome series → first offer within 7–10 days. — [Virvid email list](https://virvid.ai/blog/email-list-building-faceless-content-convert-views-subscribers-2026) [VENDOR].
- "Case studies" such as "$19,358/month with faceless Shorts" and "$20,789/mo posting Shorts" are blogspot or video-summary content with no verifiable dashboards. — [blogspot case study](https://success-alikadhem.blogspot.com/2026/04/case-study-how-i-made-19358month-with.html); [Lilys summary](https://lilys.ai/en/notes/shorts-monetization-20251208/copy-my-youtube-shorts-income). **Discard as evidence.**

### Inferences
- For a B2B niche (real-estate agents), a highly specific lead magnet fits well and needs no face. Examples: an n8n template "responde leads de Idealista en 60s" or a WhatsApp follow-up workflow JSON. The product is the screencast itself, which is the human-made "30% manual" the project already protects.
- The low-ticket product (templates, €19–49) and the high-ticket upsell (setup service, see Q6) are likely to outperform course sales at small scale. This is an inference, not measured.

### Gaps
- No independent data on lead-magnet opt-in rates from Shorts traffic specifically (versus long-form or Reels).
- No verifiable faceless-Shorts → digital-product revenue example with a dashboard screenshot was found.

## 3. Shorts as a funnel to long-form (2026 evidence)

### Takeaway
2026 data shows that channels mixing Shorts with long-form have more subscribers than long-form-only channels in most niches (business is about +39%), but the data is correlational. **No reliable 2026 figure exists for the percentage of Shorts viewers who go on to watch long-form.** Shorts RPM is only about 3–14% of long-form RPM, so the economic case for Shorts rests on funneling. Confidence: medium on the correlation, low on conversion rates.

### Cited Findings
- AIR Media-Tech analysed 18,000 channels. Mixing Shorts with long-form correlates with more subscribers in most niches: fitness +41%, business +39%. Gaming is the exception, where long-form-only channels have 85% more subscribers. — [AIR: Do Shorts help long-form? 18,000 channels](https://air.io/en/audience-growth/do-youtube-shorts-help-your-long-form-videos-grow-data-from-18000-channels) [VENDOR-ish: AIR is an MCN/partner network].
- Shorts RPM is 3–14% of long-form RPM in almost every niche (274-channel dataset). Partner data puts US Shorts RPM at about $0.328 and Australia at about $0.193. — [AIR: Shorts RPM vs long-form](https://air.io/en/air-data-findings/youtube-shorts-rpm-vs-long-form-how-much-do-shorts-earn-in-2026); [AIR: Shorts RPM by country](https://air.io/en/monetization/what-rpm-can-you-expect-from-shorts-in-2026).
- One music-industry blog claims Shorts viewers convert to active subscribers at about 2–5%, versus 8–15% for long-form viewers. Its methodology is undocumented. — [Chartlex](https://www.chartlex.com/blog/marketing/youtube-shorts-vs-long-form-musicians-2026) (low confidence).
- Little Dot Studios' 2026 whitepaper found that average views per video evened out across short, long and ultra-long formats, and that long-form draws more watch time from Premium subscribers. — [Tubefilter, Feb 2026](https://tubefilter.com/2026/02/12/little-dot-youtube-video-length-whitepaper-viewer-habits-2026) [PRESS].
- Metricool's 2026 study (799,718 videos): viewers watch more long-form videos but skip on quickly, with lower average watch time. — [Tubefilter, Aug 2026](https://www.tubefilter.com/2026/08/03/youtube-shorts-long-form-study-metricool/) [PRESS]; [Metricool YouTube Trends](https://metricool.com/youtube-trends/) [VENDOR: analytics tool].
- Later data: 33% of daily Shorts users and 30% of daily long-form viewers report buying right after seeing brand content. This is purchase intent, not subscriber conversion. — [Later](https://later.com/blog/the-data-behind-youtubes-full-funnel-advantage-and-what-to-do-with-it/) [VENDOR].
- YouTube's official guide on related-video traffic (the Shorts → long-form link feature). — [YouTube blog](https://blog.youtube/creator-and-artist-stories/youtube-related-videos-traffic-guide/) [PRIMARY, not read].
- 2025 background: over 75% of YouTube views came from Shorts (Tubular). — [TVREV](https://www.tvrev.com/news/tube-trends-over-75-of-youtube-views-came-from-shorts-in-2025-tubular) (BG).

### Inferences
- The project's long-form screencast tutorials should remain the revenue core. Shorts should be cut from those screencasts, which also avoids "mass-produced" flags, and each Short should link to its full long-form video.
- Business is one of the niches where Shorts correlate with growth, which supports adding Shorts to this niche.

### Gaps
- The vidIQ July 2026 "First 10 Videos" study was surfaced, but its findings could not be read: [vidIQ research](https://vidiq.com/research/youtube-first-10-videos-study/).
- No platform-level figure for Shorts viewer → long-form viewer conversion was found.

## 4. Cross-posting: TikTok, Instagram Reels, Facebook, Snapchat (eligibility, payouts, AI policies)

### Takeaway
For a **Spain-based** faceless creator, TikTok Creator Rewards is probably **not available**: the most specific source lists only US, UK, DE, FR, JP, KR, MX and BR. It also requires videos of at least 1 minute, 10K followers and 100K views in 30 days, and pays roughly $0.40–1.00 per 1,000 qualified views in top markets. Meta's Facebook Content Monetization is invite-only with unpublished rates. Instagram has no open bonus program in 2026. Snapchat is invite-only with high thresholds. All platforms penalise unoriginal or mass-produced content. Cross-posting is cheap reach, but in Spanish it is a poor direct-revenue source. Confidence: medium on eligibility, low on rates.

### Cited Findings
**TikTok Creator Rewards Program (CRP)**
- Requirements reported across sources: 18+, 10,000 followers, 100,000 views in the last 30 days, and only videos ≥1 minute count. — [OneStream](https://onestream.live/blog/what-is-the-tiktok-creator-rewards-program/); [Mubert](https://mubert.com/blog/tiktok-creator-rewards-pay-per-1000-views) [VENDOR].
- Countries: Fluxnote (10 Sep 2026) says TikTok's Creator Academy lists only US, UK, Germany, Japan, South Korea, France, Mexico and Brazil, and that **Spain and Italy are not eligible**. — [Fluxnote: TikTok earnings Europe 2026](https://fluxnote.io/guides/tiktok-earnings-europe-2026) [VENDOR]. This is contradicted by guides listing Spain: [Miracamp](https://www.miracamp.com/learn/tiktok/how-to-join-the-creator-program), [d3mfollow](https://d3mfollow.com/en/blog/tiktok-creator-rewards-program), [Multilogin](https://multilogin.com/blog/tiktok-creator-rewards-program/) and [ttcalculator](https://ttcalculator.net/data/reference/creator-fund-countries). **Spain is UNCONFIRMED**; check in TikTok Studio.
- Rates: TikTok publishes no official RPM. Estimates are $0.36–1.04, $0.40–1.00 or $0.50–2.00 per 1,000 qualified views. One June 2026 analysis found $362–1,035 per 1M qualified views (about $0.80 average RPM). Finance is estimated at $1.50–3.00 per 1K and food/lifestyle at $0.50–1.20. Outside the US, UK and Western Europe, an unverified estimate is $0.02–0.06 per 1K. — [Influencer Marketing Hub](https://influencermarketinghub.com/tiktok-creator-rewards/); [Soundstripe](https://www.soundstripe.com/blogs/how-much-does-tiktok-pay-per-view); [Stack Influence](https://stackinfluence.com/blog/tiktok-pay-per-view-what-creators-earn-in-2026); [Mubert](https://mubert.com/blog/tiktok-creator-rewards-pay-per-1000-views).
- Reported European RPMs: UK about £1.30, DE about €0.80, FR about €0.70 per 1K. — [Linkdash](https://linkdash.eu/en/blog/tiktok-creator-rewards-europe-2026-realistic-earnings-by-country-uk-13) [VENDOR].
- AI content in CRP: **contested.** Some vendor blogs claim fully AI-generated content is excluded and show an "Unoriginal or synthetic content" ineligibility notice of uncertain authenticity. Others say the CRP terms never mention AI. The consistent points are: realistic AI content needs an AI label; reuploads, watermarks and light edits of others' clips count as "unoriginal"; and since May 2026 there are reports of original creators being disqualified for "unoriginal content". — [Lilach Bullock](https://www.lilachbullock.com/ai-generated-videos-monetised-tiktok/); [Virvid: AI content ban](https://virvid.ai/blog/tiktok-monetization-alternatives-2026-ai-content-ban) [VENDOR]; [Clippie](https://clippie.ai/blog/tiktok-creator-rewards-faceless-ai-videos) [VENDOR]; [Baller Alert](https://balleralert.com/tiktok-creator-rewards-disqualification/); [Uppbeat](https://uppbeat.io/blog/creator-news/tiktok-cracks-down-on-ai-spam-so-real-creators-can-stand-out-more).

**Facebook (Meta) Content Monetization**
- Unified program covering Reels, photos, stories and text. It is **invite-only** as of December 2026, and creators can express interest from the professional dashboard's Monetization tab. Reels must be public, original and ≥10 s, and content under 5 s of watch time does not qualify. No official per-view rate is published. One unverified blog estimate is $0.02–0.20 per view (median about $0.05), which is very likely a per-1K figure misreported. Reels made up about 60% of Facebook creator payouts in 2025. Nothing in the rules requires a face. — [Neal Schaffer](https://nealschaffer.com/facebook-content-monetization/); [Buffer](https://buffer.com/resources/how-to-make-money-on-facebook/); [ClipSpeed](https://www.clipspeed.ai/blog/facebook-reels-monetization-2026.html) [VENDOR]; [FaceLoom](https://faceloom.com/blog/monetize-faceless-videos-tiktok-reels-facebook) [VENDOR].
- Creator Fast Track (March 2026): Meta pays established creators from other platforms who are new to Facebook a monthly bonus (Tubefilter's headline says "$3,000") with no usual waiting period, if they post at least 15 Reels on Facebook per 30 days. Reported tiers conflict: one source says $1,000/month for 3 months at 100K+ followers. This targets creators with existing audiences, not beginners. — [Tubefilter, 18 Mar 2026](https://www.tubefilter.com/2026/03/18/meta-creator-fast-track-payouts/) [PRESS]; [Fluxnote](https://fluxnote.io/blog/facebook-reels-monetization-guide-2026) [VENDOR].
- "$35K/month Reels Play bonus" figures come from the 2021 program, which has been folded into Content Monetization (BG, ignore).

**Instagram Reels**
- No open 2026 Reels bonus. The Play Bonus effectively ended in 2023; any bonuses are invite-only, with undisclosed formulas. Meta has tested performance-based "Ads on Reels" payouts (TechCrunch, undated) and earlier paid media companies to post Reels. — [Influencer Marketing Hub](https://influencermarketinghub.com/instagram-reels-monetization/); [ManyChat](https://manychat.com/blog/instagram-play-bonus-update/) [VENDOR]; [TechCrunch](https://techcrunch.com/?p=2539547); [Digiday](https://digiday.com/future-of-tv/instagram-is-paying-media-companies-to-post-reels) (BG).

**Snapchat**
- The unified Monetization Program is invite-only, and Snap reportedly looks for 50,000 followers plus 15,000 hours of view time in 28 days (≥3,000 from Spotlight). Payout country lists differ per program, with a $100 minimum cash-out. Creator Subscriptions launched in the US in February 2026 and later expanded to all eligible creators, with testers receiving about 60% of revenue. — [Lilach Bullock](https://www.lilachbullock.com/how-to-get-paid-on-snapchat/); [TechCrunch, Feb 2026](https://www.techcrunch.com/2026/02/17/snapchat-launches-creator-subscription-in-the-u-s/) [PRESS]; [MediaPost](https://www.mediapost.com/publications/article/414049/all-eligible-snap-creators-can-now-offer-subscript.html) [PRESS]; [Snap newsroom](https://newsroom.snap.com/snapchat-launches-creator-subscriptions?lang=ru-RU) [PRIMARY]; [PhoneArena](https://www.phonearena.com/news/snap-unified-monetization-program-creators_id165948) (BG country list).

**YouTube's own AI/inauthentic policy (context for all platforms)**
- July 2026: YouTube clarified that its "inauthentic content" policy is not new. Three non-monetizable types are now named: generic, repetitive or template-based content; off-putting or distressing content; and AI personas discussing sensitive topics. The policy traces to the 15 July 2025 update on mass-produced or repetitious content. In January 2026, 16 channels with 35M subscribers and 4.7B views were reportedly terminated. Coverage says AI-labelled videos aren't penalised for the label itself; the target is low-effort, templated output. — [TechCrunch, 20 Jul 2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/) [PRESS]; [Tubefilter, 13 Jul 2026](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/) [PRESS]; [Metricool](https://metricool.com/youtube-ai-content-rules-monetization/).
- Counterpoint: The Next Web reports collateral damage to human faceless creators who don't use AI. — [The Next Web](https://thenextweb.com/news/youtube-ai-slop-crackdown-faceless-creators-collateral-damage) [PRESS].

### Inferences
- For a Spanish-language, Spain-based faceless channel, cross-posting to TikTok, Reels and Facebook is best treated as **free distribution and lead generation**, with links to a lead magnet or service. Platform payouts are unlikely to be material: CRP is probably unavailable in Spain, Meta is invite-only, and Snapchat thresholds are high.
- TikTok's ≥1-minute rule is incompatible with typical sub-60s Shorts. You would need 60–90s cuts, which the screencast format supports.
- On every platform, the defensible position is visibly human-made work: real screencasts, original scripts, and AI voice disclosed. This matches the repo's anti-purga philosophy.

### Gaps
- TikTok's official CRP country list and current AI clause were not read; Spain needs checking in-app.
- No primary Meta page with 2026 Facebook rates or Spain/LatAm availability was read.
- No credible Spanish-language RPM data for TikTok or Facebook was found.

## 5. Brand deals / sponsorships for faceless channels

### Takeaway
Sponsorships are reachable for small channels, but Shorts command roughly 30–50% of long-form rates. Rates for 1–10K follower Shorts are about $25–150 per video. Faceless status is debated: some say it lowers deal access, others say information-led content converts well. For a B2B niche, fit (reaching real-estate agents) matters more than subscriber count. Confidence: low (all vendor rate cards).

### Cited Findings
- Rate cards: 1K–10K followers earn $25–150 per YouTube Short, versus $50–250 on TikTok. Nano creators (10K–50K subs) earn $100–1,000 per sponsorship, and small creators (50K–500K) $500–3,000. Shorts earn about 30–50% of standard rates, and bundles (e.g. 5 Shorts + 1 integration) command a premium. — [Vexub: sponsorship rates for faceless creators](https://vexub.com/blog/sponsorship-rates-faceless-creators) [VENDOR]; [dev.to/tryspansa](https://dev.to/tryspansa/youtube-sponsorship-rates-in-2026-what-brands-pay-1dh0) [VENDOR]; [CreatorsJet](https://www.creatorsjet.com/blog/how-much-do-brands-pay-for-youtube-sponsorships) [VENDOR].
- Reported figure that 62% of brands are increasing Shorts budgets in 2026, while only 3% of Shorts are sponsored. — [GhostShorts](https://ghostshorts.com/blog/why-brands-are-paying-millions-for-short-form-video-creators-2026) [VENDOR, unverified].
- Faceless debate: one source says faceless content converts well because the focus is on information; another says channels showing a face get more deals. — [Vexub](https://vexub.com/blog/sponsorship-rates-faceless-creators) [VENDOR]; [vidIQ brand deals](https://vidiq.com/blog/post/brand-deal-youtube/) [VENDOR].
- Sponsors weigh audience fit and recent performance over subscriber count. — [Learning Revolution](https://www.learningrevolution.net/youtube-sponsorships/); [vidIQ: matching companies](https://vidiq.com/blog/post/companies-matching-youtubers-with-brand-deals/) [VENDOR].
- YouTube itself has pushed Shorts monetization including brand tools. — [Digiday](https://digiday.com/media/the-shorts-play-youtube-steps-up-creator-monetization/) [PRESS].

### Inferences
- In this niche, the natural sponsors are proptech and CRM vendors (Spanish real-estate CRMs, WhatsApp automation tools) who already pay affiliates. Early "deals" will probably be affiliate or hybrid arrangements rather than flat fees. Plan for sponsorship income only after there is a long-form catalog.

### Gaps
- No Spanish or LatAm-specific sponsorship rate data was found.
- No independent survey of faceless versus on-camera sponsorship rates was found.

## 6. Selling the service (making Shorts or automations for businesses)

### Takeaway
Selling the skill is the fastest, most reliable income per hour for a beginner. Per-Short rates are $15–150 for simple edits and $100–500 for branded work, and monthly retainers range from about $750 to $3,500. In this niche the content doubles as a portfolio for the higher-value service, which is setting up AI and n8n automations for agencies. Confidence: medium on rate ranges (many vendor sources, but consistent order of magnitude).

### Cited Findings
- Short-form editing pricing: simple edits $30–100 per video, branded $100–300+. Other sources give $20–500 per clip, or $15–150 per YouTube Short. Tiers: beginner $25–75, intermediate $75–200, senior $200–500. Short-form is usually priced per clip, not hourly. — [ManyPixels](https://www.manypixels.co/blog/get-a-designer/video-editing-rates) [VENDOR]; [Vidpros](https://vidpros.com/how-much-do-youtube-editors-charge/) [VENDOR]; [Fiverr guide](https://www.fiverr.com/resources/guides/video-animation/video-editor-cost) [VENDOR/marketplace]; [Fluxnote: paying a Shorts editor](https://fluxnote.io/guides/how-much-to-pay-video-editor-youtube-shorts) [VENDOR].
- Retainers: plans from $899/month ($749/month billed annually); another source gives $1,700–3,500/month for 4 videos. US freelance editors charge about $25–150+ per hour in 2026. — [Vidico](https://vidico.com/news/video-editor-cost/) [VENDOR]; [Pixflow](https://pixflow.net/blog/?p=92296) [VENDOR]; [Proshoot](https://proshoot.io/blog/video-editing-cost-guide-2026/) [VENDOR].

### Inferences
- Rough hourly maths (estimate): with an AI-assisted pipeline (script → ElevenLabs → template edit), a beginner might make a 30–60s business Short in 1–2 hours. At €50–100 per Short that is about €25–100/hour, earned immediately. By contrast, 100K Shorts views at about $0.05–0.33 RPM earn roughly $5–33, plus months of growth before YPP.
- For this repo's niche, an even better upsell is selling the automation itself (an n8n lead-response bot for an agency) rather than video. The channel acts as proof of competence. This is a strategic inference; no rate data was gathered here for automation-agency setups.
- Spanish-speaking providers can sell to US or UK businesses in English at US rates, while their own content stays in Spanish.

### Gaps
- No data specific to Spain or LatAm on what SMEs or real-estate agencies pay for short-form video or automation setup.
- No data on close rates when using a faceless channel as a sales funnel for services.

## 7. Language and market: income per view (English vs Spanish), and do Spanish speakers target English?

### Takeaway
English audiences earn materially more per view. One undated source puts English RPM at about $5.64 versus about $1.65 for Spanish (CPM $10.26 vs $3.00), likely long-form, because Spanish audiences skew to lower-CPM LatAm markets. Niche weighs as much as language, though: finance, insurance and business can outweigh it. No rigorous study compares Spanish creators who switch to English. Confidence: medium on direction, low on exact ratios.

### Cited Findings
- By-language CPM and RPM: English $10.26 / $5.64, Spanish $3.00 / $1.65 (format unspecified). Spanish CPMs are lower because much of the audience is in LatAm. — [Milx](https://milx.app/ua/trends/how-much-does-youtube-pay-in-different-languages) [VENDOR]; [Lenostube](https://www.lenostube.com/en/youtube-cpm/) [VENDOR].
- Shorts RPM by audience geography: US about $0.328, Australia about $0.193 per 1K. Spain and Mexico are not reported. Dubbed Spanish Shorts show longer average view duration than English. — [AIR](https://air.io/en/monetization/what-rpm-can-you-expect-from-shorts-in-2026); [AIR Shorts strategy](https://air.io/en/creators-spotlight/still-doubting-shorts-in-2026-were-not-heres-why).
- Tier-1 audiences command higher RPM, but no public country-by-country RPM exists, and high-value audiences don't compensate for poor retention or trust. — [GoFaceless](https://www.gofaceless.ai/es/blog/faceless-youtube-long-form-video-rpm) [VENDOR].
- Spanish-language anecdote (unverifiable): a 50K-subscriber finance channel can out-earn a 500K-subscriber entertainment channel. — [Youviral](https://youviral.app/blog/canal-faceless-youtube-cuanto-gana) [VENDOR].
- Existing repo note: the RPM tables in docs and skills are sector-blog ranges, not official (CLAUDE.md).

### Inferences
- For a Spanish B2B niche, ad RPM is a weak lever whatever the language. Revenue per viewer comes from affiliates and services, where a Spanish real-estate agency is worth as much as a US one at the price of a €500–2,000 setup. Spanish also has much lower competition (the repo found 0 big-fish).
- English would raise ad RPM roughly 2–4× (directional) but means entering a saturated "AI automation" English market. A plausible hybrid is to keep Spanish content and use AI dubbing or multi-language audio for English reach later. AIR's dubbing retention data hints this is viable; this is an inference.

### Gaps
- No study quantifies how many Spanish-speaking creators target English audiences, or what results they get.
- No Shorts-specific Spanish versus English RPM data was found, and none for Spain versus Mexico.

## 8. Which routes pay best per hour for a beginner (synthesis)

### Takeaway
Ranked by expected € per hour in months 0–6 for a small faceless Spanish Shorts channel (estimates built from the cited ranges above; confidence low to medium):
1. **Service: done-for-you automation or Shorts for businesses.** About €25–100+/hour, paid from day one.
2. **Recurring SaaS affiliate links** (n8n, Make, CRMs, AI voice) via long-form plus Shorts. Near €0 early, compounding later.
3. **Own low-ticket digital product or lead magnet** (templates). Needs an audience and an email list first.
4. **Sponsorships.** Small, and only after there is traction.
5. **Platform payouts** (Shorts ad-share, TikTok CRP, Meta). Cents per thousand views, with Spanish eligibility doubtful.

### Cited Findings
- 3.1M Shorts views earned $99.87, as cited. — [Faceless.so](https://faceless.so/blog/9-ways-to-monetize-short-videos-beyond-ads) [VENDOR].
- Shorts RPM is 3–14% of long-form RPM, and about $0.33 for US audiences. — [AIR](https://air.io/en/air-data-findings/youtube-shorts-rpm-vs-long-form-how-much-do-shorts-earn-in-2026).
- TikTok CRP pays about $0.40–1.00 per 1K qualified views in top markets, only for videos ≥1 min. — [Influencer Marketing Hub](https://influencermarketinghub.com/tiktok-creator-rewards/).
- Short-form editing service: $15–500 per clip, retainers $750–3,500/month. — [ManyPixels](https://www.manypixels.co/blog/get-a-designer/video-editing-rates); [Pixflow](https://pixflow.net/blog/?p=92296).
- Affiliate beginners: $0–200 in months 1–3. — [brandID](https://brandid.app/blog/faceless-affiliate-marketing/) [VENDOR].

### Inferences
- The best per-hour play is to use the same pipeline for two purposes: the public channel (portfolio and lead generation), and paid client work for real-estate agencies, either automations or their own Shorts. This fits the repo's niche and its anti-purga constraint, since every piece is a real human-made screencast.
- Do not optimise for platform payouts in year one.

### Gaps
- No primary-source verification of any income example. Every "$X/month" figure in this note comes from parties selling tools, courses or services.
- Hourly production time per Short with this repo's pipeline was not measured. It should be timed on the first 5 videos before the hourly estimates are trusted.
