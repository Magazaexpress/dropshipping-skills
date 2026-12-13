const library = [
  {
    "id": "dropshipping",
    "name": "Dropshipping Planner",
    "description": "Run a complete dropshipping launch or resume an ecommerce project across sourcing, storefront, ads and operations.",
    "inputs": "A seller gives a market, budget and product or asks where to start.",
    "steps": [
      "Record country, language, currency, buyer, payment type, channel, inventory model and maximum test loss. Mark missing facts. Start at the earliest unresolved decision.",
      "For discovery, shortlist products from two independent evidence types. Validate the supplier sample, rights, landed cost, delivery window and return terms. Hold promotion if any material claim is unverified.",
      "Model contribution per placed order after failed deliveries and returns. If downside contribution is negative, propose a smaller experiment or change the offer. Match the store promise to the sample and choose a single angle before drafting ads.",
      "Walk one mock order from ad click through confirmation, delivery, remittance and return. Reconcile a mature cohort before suggesting expansion. Use the bundled skills by matching their descriptions when available."
    ],
    "output": "A one-page launch board with stage, evidence, blocker, owner and next experiment. End with a reusable handoff containing SKU, market, assumptions, costs, offer, proof and open questions.",
    "example": "Plan a first COD launch in my market with a $150 test ceiling. Identify the first blocker."
  },
  {
    "id": "winning-product-finder",
    "name": "Winning Product Finder",
    "description": "Discover potential winning products for a market from demand signals, buyer pain, competition and fulfillment constraints.",
    "inputs": "Target country, selling price range, audience, exclusions and available sources.",
    "steps": [
      "Use the source guide for discovery links and the decision rubric. Start with five distinct buyer frustrations. Translate each into local shopping queries, including one generic alternative. Where available, compare dated search interest, independent retailer reviews and ad examples. Log source links, geography and observation windows.",
      "Collapse variants and syndicated listings. Seek two independent evidence types for each finalist. Active ads show advertiser activity. Search interest is relative. Neither proves sales. Record declining trends and cheaper substitutes too.",
      "For each candidate check if a short original demo shows the benefit, whether a sample is obtainable and what could make delivery or returns expensive. Flag restricted goods, replicas and unsupported health claims.",
      "Shortlist up to three. Label each investigate, sample, hold or reject with an explicit reason and cheapest disconfirming test. Without current sources supply search queries and hypotheses only."
    ],
    "output": "Candidate table with problem, query, dated evidence, counterevidence, price band, fulfillment risk, missing proof and next action.",
    "example": "Find three travel accessories for France under $35 and explain what would disqualify each."
  },
  {
    "id": "trend-check",
    "name": "Trend Check",
    "description": "Separate seasonal spikes, viral attention and persistent shopping interest for an ecommerce product.",
    "inputs": "Product synonyms, market, comparison item and available historical data.",
    "steps": [
      "Compare equivalent windows in one region using a shared baseline. Use 90 days for momentum and a year or longer for seasonality when available. Avoid comparing index numbers from separately normalized charts.",
      "Split product terms from how-to queries and brand news. Inspect the largest spike for promotions or unrelated meanings. Check whether recent observations remain above the pre-spike baseline.",
      "Seek independent support in recent reviews or stock changes. Treat bestseller labels and new listings as weak observations and record sampling gaps.",
      "Repeat with one alternate spelling or local translation. Explain whether the conclusion changes."
    ],
    "output": "Window-by-window evidence, competing explanation, likely pattern and a dated recheck plan.",
    "example": "Is demand for packing cubes in Spain seasonal? Give me a research plan if data is unavailable."
  },
  {
    "id": "review-miner",
    "name": "Review Miner",
    "description": "Extract buyer objections, use cases and product defects from supplied or public customer reviews.",
    "inputs": "Anonymized review text with product variant, date and source where available.",
    "steps": [
      "Remove duplicates and separate variant, shipping and seller complaints. Preserve original language alongside a translation where needed. Strip names, contact details and order IDs.",
      "Code one row per review with use case, desired outcome, frustration, severity and confidence. Count unique reviews per theme and show the sample denominator. Multiple themes may overlap.",
      "Compare recent and older reviews and low versus high ratings. State selection bias. Avoid extending sample percentages to the whole market.",
      "Turn each recurring objection into a sample check, product-page clarification or packaging change. Never invent customer quotes or reuse private comments in ads."
    ],
    "output": "Ranked themes, counts, anonymized paraphrases, contradictions and three practical fixes.",
    "example": "Read these 25 anonymized bag reviews and separate zipper defects from delivery issues."
  },
  {
    "id": "competitor-map",
    "name": "Competitor Map",
    "description": "Compare ecommerce competitors, delivered prices, bundles, guarantees and positioning gaps in a specific market.",
    "inputs": "Three or more comparable offers or a market and buyer segment to research.",
    "steps": [
      "Choose two direct sellers and one substitute. Record dated URLs, variant, units, currency, delivery destination and availability. Mark inaccessible fields unknown.",
      "Normalize price per comparable unit including required shipping. Keep membership prices, coupons and one-time discounts separate. Compare returns, lead times, proof and checkout friction.",
      "Map each promise to observable evidence. Distinguish seller statements from independently checked facts. Look for a frequent buyer objection competitors do not answer.",
      "Propose one differentiated offer the seller can actually fulfill. Avoid copying competitor branding, wording or creative assets."
    ],
    "output": "Comparison matrix, uncovered need, defensible position and one reason the position could fail.",
    "example": "Compare three desk organizer offers delivered to Lyon, with shipping included."
  },
  {
    "id": "supplier-check",
    "name": "Supplier Check",
    "description": "Evaluate dropshipping suppliers, sample quality, delivery promises and landed costs before buying inventory.",
    "inputs": "Comparable SKU specifications, destination, quote quantities and fulfillment method.",
    "steps": [
      "Normalize quotes by variant, quantity, currency, shipping terms and date. Separate freight, duty estimates, packing, per-order handling and setup costs. Flag missing terms rather than assuming zero.",
      "Draft a supplier questionnaire covering processing times, tracking, stock sync, neutral packaging, defect remedies, return address, documented rights and replacement lead time. Do not contact suppliers.",
      "Design a sample inspection with measurements, a repeatable use test, packaging photos, delivery timestamps and explicit pass criteria. A marketplace badge cannot verify sample quality.",
      "Compare base and delayed supply scenarios. Hold selection if critical documents or sample results are missing. Identify a fallback supplier and unresolved tradeoffs."
    ],
    "output": "Quote comparison, sample checklist, ready-to-review message and conditional shortlist.",
    "example": "Compare two quotes for a foldable stand shipped to my target city. Draft a sample request."
  },
  {
    "id": "unit-economics",
    "name": "Unit Economics",
    "description": "Calculate break-even acquisition cost and contribution for prepaid or cash-on-delivery orders, including returns.",
    "inputs": "One mature order cohort per SKU, payment method, currency and channel. For forecasts label every rate as assumed.",
    "steps": [
      "Use the bundled scripts/score.py relative to this skill folder for matching CSV inputs. Read references/model.md for the schema, event definitions and limits. Otherwise map supplied totals to the same definitions.",
      "Keep cancellations before dispatch separate from failed deliveries and post-delivery returns. Count recovered stock only once. Include ad spend for all orders and identify unmodeled costs.",
      "Compare contribution before ads per placed order to actual spend per placed order. Recalculate at a worse delivery rate and higher acquisition cost. Do not mix lead CPA with delivered-order CPA.",
      "If the result reverses under plausible assumptions, name the variable that needs verification. Flag zero denominators and incomplete cohorts."
    ],
    "output": "Reconciliation table with counts, collected sales, variable cost, break-even CPA, actual CPA, contribution after ads and downside case.",
    "example": "Compare these prepaid and COD cohorts and show the maximum ad spend per placed order."
  },
  {
    "id": "offer-builder",
    "name": "Offer Builder",
    "description": "Design profitable ecommerce bundles, pricing tests, upsells and a concrete buyer promise.",
    "inputs": "Sample facts, buyer objections, costs, target contribution and comparable delivered prices.",
    "steps": [
      "Pick one buyer situation and explain how a verified feature changes it. State the main alternative and a reason to choose it instead.",
      "Compare a single unit, a quantity bundle and a complementary add-on. Recalculate packing, weight thresholds, acquisition ceiling and likely return costs for each.",
      "Use only real savings against a documented price. Keep shipping, taxes and conditions visible. No invented scarcity, comparisons or guarantees.",
      "Recommend one control and one challenger changing only one variable. Define success by contribution per eligible visitor with a return-rate guardrail."
    ],
    "output": "Offer cards, margin assumptions, primary angle, rejected alternatives and an experiment brief.",
    "example": "Compare a single cable pouch with a two-pack after extra postage."
  },
  {
    "id": "storefront-builder",
    "name": "Storefront Builder",
    "description": "Plan or audit a Shopify, WooCommerce or custom dropshipping storefront, product page and mobile checkout.",
    "inputs": "Verified product information, approved positioning, store platform, language and fulfillment policies.",
    "steps": [
      "Map the route from ad to product to cart to confirmation. Check variant IDs, quantities, stock source, currency and any price or shipping mismatch.",
      "Draft six mobile sections in order — offer, buyer problem, demonstration, specifications, evidence, objections and delivery. Place one clear purchase action and a native checkout path. Mark missing proof instead of fabricating reviews.",
      "For COD, expose full amount due and confirmation steps. For prepaid, explain payment and refund path. Include visible delivery range, contact and returns. Avoid inserting sensitive data into URLs.",
      "Test a narrow viewport, keyboard, error recovery, locale direction, sold-out variant and duplicate-submit prevention using mock data. Separate observed results from proposed checks."
    ],
    "output": "Section copy, image briefs, checkout map and prioritized QA issues with reproduction steps.",
    "example": "Draft a French mobile product page for this verified travel pouch and add a COD checkout checklist."
  },
  {
    "id": "dropycash-landing-page",
    "name": "DropyCash Landing Page",
    "description": "Build a six-section mobile product landing page with editable sales copy, matched visuals and one cash-on-delivery checkout. Use for a standalone example or a connected DropyCash draft.",
    "inputs": "One product reference, buyer problem, market, language, verified features, offer and variants, delivery terms, proof and intended destination.",
    "steps": [
      "Choose the destination. For a self-contained preview use the example brief. For an approved seller product consult the connected workflow and resolve its actual catalog record, locale and offers. Keep seller data out of public examples.",
      "Write the promise and the six scenes before generating media. Name the buyer’s objection in each scene and show how a visible detail answers it. Use the story guide. Use USD for unspecified examples and preserve the seller’s actual currency for real offers.",
      "Create and inspect six distinct compositions from the same product reference. Match the variant, scale, camera logic and lighting. Keep prices, labels, claims, questions and buttons editable in HTML. Replace inaccurate visuals. If images are unavailable, provide the missing briefs and label the result incomplete.",
      "Assemble one continuous mobile page. Lead with the offer, then show the comparison, details, evidence, use and FAQ, and closing proof. Both purchase buttons must lead to the same checkout. Use only verified reviews with permission, or show an observable demonstration instead.",
      "Test at 360 and 390 pixels and on desktop. Check all six images, both buttons, FAQ expansion, offer math, visible field labels, keyboard access and horizontal overflow. Test invalid inputs only in an isolated simulation. Never place a test order on a real store."
    ],
    "output": "An interactive preview, six-scene copy and image plan, evidence gaps, offer breakdown, and a list of checks actually performed. State whether checkout is simulated, mounted by DropyCash, or still unverified.",
    "example": "Build a fictional English landing page for a clear three-tier rotating makeup organizer at $19.99 with shipping included. Use six original scenes, a product-only proof panel and a simulated checkout. Do not collect customer data."
  },
  {
    "id": "ad-library-research",
    "name": "Ad Library Research",
    "description": "Research competitor ads and creative patterns in Meta Ad Library, TikTok Creative Center or supplied ad exports.",
    "inputs": "Product synonyms, market, language, channel and observation window.",
    "steps": [
      "Use accessible public libraries or supplied examples. Record country, search term, date, advertiser, ad URL or ID, format and visible status. If unavailable, return exact searches and an empty observation sheet.",
      "Group repeated cuts by concept. Separate paid ads from organic posts. Count distinct advertisers, not duplicated placements. Never infer spend, conversion rate or profit from longevity.",
      "Log opening action, audience situation, proof, offer, objection, CTA and destination. Flag misleading demonstrations or offer mismatches.",
      "Extract three original test ideas from repeated structures without copying scripts, logos, footage or testimonials. Include a way to disprove each hypothesis."
    ],
    "output": "Dated evidence table, pattern counts, gaps and three creative briefs with uncertainty.",
    "example": "Research French-language packing cube ads and separate creative patterns from performance claims."
  },
  {
    "id": "ugc-ad-studio",
    "name": "UGC Ad Studio",
    "description": "Write original short-form UGC ad scripts, hooks, shot lists and creative variations for verified ecommerce products.",
    "inputs": "Approved angle, audience language, product sample facts, rights-cleared assets and duration.",
    "steps": [
      "Separate demonstrable inputs from desired outcomes. Choose one visible action that proves a feature on camera. If proof is unavailable, describe the shot still needed.",
      "Write three openings around the same action — a buyer problem, an unexpected comparison and a direct demonstration. Keep the rest constant for a hook test.",
      "Script two cuts with timestamps, camera framing, spoken line, captions, prop and edit cue. For a 15-second cut use 0–2 hook, 2–7 demonstration, 7–12 evidence, 12–15 CTA. Check spoken length aloud.",
      "Use an honest presenter voice. Avoid fabricated ownership, fake results, manipulated before-and-after claims or implied endorsements. Match price and terms to the page."
    ],
    "output": "Three hooks, two timed scripts, original visual prompts, claim-to-proof checklist and one measurable hypothesis.",
    "example": "Write 15s and 25s vertical ad scripts showing how a pouch separates chargers from cables."
  },
  {
    "id": "meta-ads",
    "name": "Meta Ads",
    "description": "Plan Meta Facebook and Instagram sales campaigns, creative variants, tracking checks and bounded budget tests.",
    "inputs": "Approved offer, market, ad ceiling, checkout method, conversion events and available proof.",
    "steps": [
      "Define one commercial objective and map it to an available event. Distinguish a COD form submission from confirmed, delivered and paid orders. Check current account options before prescribing settings.",
      "Draft a control and two creative variants with primary copy, headline, visual direction, placement adaptation and CTA. Keep offer, destination and audience constant for a creative comparison.",
      "Divide the authorized test cap across cells, list duration and stopping conditions. If the cap cannot support meaningful volume, reduce cells or report inconclusive. Avoid promising equal platform delivery.",
      "Check page promises, consent, event deduplication, attribution window and downstream order reconciliation. Draft only. Do not activate campaigns, upload audiences or spend money."
    ],
    "output": "Campaign map, ad copy, naming and UTM plan, per-cell cap, launch checklist and stop or review rules.",
    "example": "Plan a $60 Meta test with two creatives for a COD pouch. Keep the account untouched."
  },
  {
    "id": "tiktok-ads",
    "name": "TikTok Ads",
    "description": "Develop TikTok native video ad tests, creator briefs and retention diagnostics for ecommerce.",
    "inputs": "Product action, market, approved claims, creator permissions, tracking window and total spend ceiling.",
    "steps": [
      "Choose a visible action in the first frame. Storyboard three opening variants with identical offer and end card. Plan captions for silent viewing and keep essential text clear of interface overlays.",
      "Specify creator deliverables, usage duration, permission status and original or cleared audio. Never assume an organic post may be used in paid ads.",
      "Compare watch retention at equivalent durations, outbound clicks, page loads, placed orders and mature deliveries. Isolate creative failure from slow landing pages.",
      "Set a cap and review point for each cut. Hold new spend if purchase tracking is inconsistent or contribution deteriorates. Provide drafts only."
    ],
    "output": "Vertical shot list, creator brief, variant names, spend allocation, review window and diagnosis tree.",
    "example": "Test three opening shots for a folding desk stand with a fixed $90 total cap."
  },
  {
    "id": "google-shopping",
    "name": "Google Shopping",
    "description": "Prepare Google Shopping product feeds and ecommerce search campaign plans with query intent and landing page checks.",
    "inputs": "Product data, storefront links, target country, currency, inventory source and budget.",
    "steps": [
      "Match stable IDs to variants. Check title, brand, image, condition, availability, price, currency and destination against the selected page. Never create identifiers that have not been assigned.",
      "Separate product type, buyer intent, brand and informational queries. Suggest negatives with a reason and flag terms that could block good traffic. Distinguish search keyword plans from feed-based ads.",
      "Write product-specific titles using confirmed attributes and draft two search ad angles. Verify current field limits and destination policies in official documentation when relevant.",
      "Check stock sync, shipping, returns and event measurement. Prioritize blocking errors over copy tests. Leave feeds and campaigns unpublished."
    ],
    "output": "Feed issue register, corrected sample row, search groups, negatives, ad drafts and budget review plan.",
    "example": "Audit these ten product feed rows for France and draft a high-intent search group."
  },
  {
    "id": "tracking-qa",
    "name": "Tracking QA",
    "description": "Audit ecommerce analytics, UTMs, purchase deduplication and COD funnel event mapping across ad platforms.",
    "inputs": "Event schema, sanitized event examples, attribution definitions and store lifecycle.",
    "steps": [
      "Draw steps from ad click to landing, cart, checkout, order, confirmation, dispatch, delivery, payment and refund. Assign a source of truth and unique key to each step.",
      "Check currency, timezone, value including discounts, consent state, browser and server overlap, retries and refreshes. Use fictional IDs and exclude customer identifiers from URLs and examples.",
      "Simulate duplicate events, partial refund, failed delivery and payment delay in a sandbox. Check expected counts against logs. Avoid sending production events or changing tracking settings.",
      "Separate platform attribution from store totals. Never sum claimed conversions across overlapping platforms. Explain residual uncertainty."
    ],
    "output": "Event dictionary, mock test matrix, expected versus observed counts, severity and verification procedure.",
    "example": "A COD form reports two purchases after refresh. Design a safe deduplication test."
  },
  {
    "id": "cod-confirmation",
    "name": "COD Confirmation",
    "description": "Design cash-on-delivery order confirmation, failed delivery prevention and return-to-origin workflows.",
    "inputs": "Authorized communication channels, delivery zones, payment due, dispatch cutoff and carrier rules.",
    "steps": [
      "Map placed, duplicate, awaiting confirmation, confirmed, cancelled and dispatched states. Define transition evidence, responsible person and escalation path.",
      "Draft concise messages for confirmation, correction and cancellation in the requested language. Use placeholders, repeat total due and delivery window, and give a clear way to decline.",
      "Handle incomplete addresses, duplicate forms and unreachable buyers with bounded retries under the agreed contact policy. Respect opt-outs. Do not contact anyone.",
      "Measure confirmation per placed order separately from delivery per dispatched order. Compare carrier and region cohorts with sufficient resolution and account for late updates."
    ],
    "output": "Status table, localized scripts, exception queue and dashboard definitions.",
    "example": "Draft polite English COD confirmation messages with cancellation options."
  },
  {
    "id": "fulfillment-control",
    "name": "Fulfillment Control",
    "description": "Manage supplier dispatch checks, shipping delays, stock mismatches and dropshipping fulfillment exceptions.",
    "inputs": "Anonymized order statuses, supplier SLA, cutoff, carrier events and time zone.",
    "steps": [
      "Join orders, line items, supplier acknowledgements and tracking by stable IDs. Handle split shipments and duplicate updates. A printed label alone does not establish carrier pickup.",
      "Classify unacknowledged, missing scan, stalled, partial, out-of-stock and failed attempts. Compute age against agreed business days and exclude closed cases.",
      "Order exceptions by buyer promise at risk, then age. Name the next check, owner and latest update time. Draft buyer and supplier messages with unknowns labeled.",
      "Never place orders, reship, cancel or promise a replacement without authorization. Flag repeated SKU or carrier issues for review."
    ],
    "output": "Exception table, reconciliation totals, escalation drafts and supplier performance summary.",
    "example": "Prioritize these anonymized orders where tracking labels exist but pickup scans are missing."
  },
  {
    "id": "returns-desk",
    "name": "Returns Desk",
    "description": "Triage dropshipping returns, refunds, damaged goods, replacements and carrier remittance gaps.",
    "inputs": "Anonymized case, published terms, market, payment type and prior actions.",
    "steps": [
      "Check ordered versus received variant, issue date, delivery proof, item condition and previous resolutions. Ask only for necessary evidence. Flag policy or legal uncertainty for qualified review.",
      "Separate refusal before delivery, return after delivery, damage, non-delivery and payment disputes. Check for duplicate refunds and open payment disputes.",
      "Compare permitted remedies, total cost, resale or salvage value and supplier recovery. Preserve buyer rights. Draft a clear next update with no unsupported deadline.",
      "Reconcile return receipt, payment record and stock movement. For COD reconcile collected amount, carrier fees and actual remittance separately. Do not execute refunds."
    ],
    "output": "Case summary, proposed resolution, customer draft, financial adjustments and root-cause action.",
    "example": "Triage a damaged COD item and draft a response without issuing a refund."
  },
  {
    "id": "retention-flows",
    "name": "Retention Flows",
    "description": "Draft consent-aware abandoned checkout, post-purchase, review and repeat-purchase ecommerce messages.",
    "inputs": "Channel consent, purchase state, product use cycle, tone and approved offer.",
    "steps": [
      "Separate operational updates from promotional messages. Define eligible events, exclusions, frequency limit and suppression rules for each channel. If consent is unclear, hold promotional sends.",
      "Write one recovery email, one practical setup tip and one neutral review invitation. Include subject, preview, body, CTA and trigger. Avoid incentives tied to positive reviews.",
      "Stop recovery on purchase. Suppress promotional flows during unresolved complaints, opt-out or returns. Use placeholders and avoid personal data in tracking links.",
      "Define a holdout and compare incremental contribution, complaints and unsubscribe rates. Draft only."
    ],
    "output": "Lifecycle table, three message drafts, suppression tests and performance review plan.",
    "example": "Create a French post-delivery flow for a reusable travel organizer."
  },
  {
    "id": "scale-or-stop",
    "name": "Scale or Stop",
    "description": "Analyze paid ecommerce campaigns and decide whether to pause, iterate or scale based on delivered contribution.",
    "inputs": "Comparable mature order cohorts, spend, inventory, channel, creative IDs and risk ceiling.",
    "steps": [
      "Align attribution dates, payment types, currencies and refund windows. Separate unresolved shipments. For each cohort compute collected sales less fulfillment, product loss, fees and ads.",
      "Trace leakage from impressions through clicks, landing views, checkout, confirmation, delivery and returns. Identify the first unusual step using a matched baseline. Surface small counts.",
      "Stress-test higher CPA, lower delivery and slower settlement. Check supplier capacity, cash tied up, unresolved complaints and tracking quality. Strong dashboard ROAS cannot override negative contribution.",
      "Recommend hold, stop, iterate or a capped expansion. Specify one change, maximum additional loss, checkpoint, rollback trigger and data needed. Never change a live budget."
    ],
    "output": "Cohort comparison, bottleneck, downside scenario, proposed action and next review criteria.",
    "example": "Which campaign deserves a retest after COD refusals and refunds? Use these mature cohorts."
  }
]
