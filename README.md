# Dropshipping Skills for Claude Code & Codex

Built by **Ecomhelp**. If a skill helped you, [★ star the repository on GitHub](https://github.com/ecomhelpclub-byte/dropshipping-skills) to help other sellers discover it.

**Find product ideas, check the numbers, draft ads and follow orders all the way to collected cash.** A collection of 21 open-source skills for ecommerce sellers working with prepaid and cash-on-delivery (COD) orders.

[**Live demo**](https://ecomhelp-dropshipping-skills.vercel.app/) · [Download ZIP](https://github.com/ecomhelpclub-byte/dropshipping-skills/archive/refs/heads/main.zip) · [Install](#install) · [Browse skills](#skill-directory) · [21 prompts](docs/prompts.md) · [Full example](examples/launch.md) · [Contribute](CONTRIBUTING.md)

**Worldwide currency support** · USD ($) by default. Choose from 165 ISO currency codes in the offline calculator or use a different code for each CSV cohort. Changing the currency changes formatting only. Enter all costs and revenue in the chosen unit. No exchange rates are fetched.

## Interactive skills demo

[![Browse the skills demo, featuring an illustrated parcel filled with research, creative and analytics tools](docs/demo.jpg)](https://ecomhelp-dropshipping-skills.vercel.app/)

Explore all 21 skills, switch between Claude Code and Codex prompts, and test shipping and returns in a USD case study. The demo combines advertised prices with editable fulfillment assumptions. No account or API key is required to explore it.

**Run locally** — Extract the ZIP and open `demo/index.html` in your browser. Keep the [demo folder](demo) together. The page copies prompts for your AI agent. It does not execute them or access a store.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fecomhelpclub-byte%2Fdropshipping-skills%2Ftree%2Fmain%2Fdemo)

### Build a six-section product landing page

[![Preview of the $99.99 dog seat extender landing page](docs/landing.jpg)](https://ecomhelp-dropshipping-skills.vercel.app/landing.html)

[Open the $99.99 dog seat extender example](https://ecomhelp-dropshipping-skills.vercel.app/landing.html) · [Read the skill](skills/dropycash-landing-page/SKILL.md) · [View the creative brief](skills/dropycash-landing-page/references/example.md)

Use `/dropycash-landing-page` in Claude Code or `$dropycash-landing-page` in Codex. The skill adapts the DropyCash workflow for a standalone preview. It covers the offer, comparison, features, pack contents, usage with FAQ and a closing demonstration. Both calls to action lead to one simulated checkout. The sample uses fictional details and AI imagery. It takes no orders.

For real seller drafts, [the connected guide](skills/dropycash-landing-page/references/connected.md) explains the separate plugin, language and native checkout requirements. Installing the skill alone does not grant access to DropyCash.

### Which campaign would you keep?

In this fictional USD example, 100 orders at $20 look like $2,000 in sales. Only 50 stay with buyers. After dispatch, failed delivery, returns, product costs, fees and ads, the campaign loses $290.

![Offline calculator showing a fictional COD campaign with 4x placed ROAS and negative $290 contribution](docs/preview.png)

| Fictional campaign | Placed ROAS | Kept orders | Contribution after ads |
|---|---:|---:|---:|
| Cash on delivery | 4.00× | 50/100 | −$290 |
| Prepaid | 3.20× | 95/100 | +$162.50 |

**Try it in 30 seconds.** Download and extract the ZIP, open [calculator.html](calculator.html) in a browser, then switch between COD and Prepaid. Change delivery counts or ad spend. It runs offline without an account. These scenarios have different costs and delivery outcomes. Payment method alone does not explain the difference.

## Install

Start in the root of an existing project where you want the skills. With Git and Python 3.9+ installed, run the following in Terminal or PowerShell. On Windows you can use `py` instead of `python`.

```sh
git clone https://github.com/ecomhelpclub-byte/dropshipping-skills.git ../dropshipping-skills
python ../dropshipping-skills/install.py --project . --dry-run
python ../dropshipping-skills/install.py --project .
```

The installer copies the same skills to [Claude Code](https://code.claude.com/docs/en/skills) in `.claude/skills/` and [Codex](https://developers.openai.com/codex/skills/) in `.agents/skills/`. It needs no Python packages. It skips identical copies and stops on conflicting files. Check your Git changes before committing project skills.

For one agent or just a few skills, use this **instead of** the full install.

```sh
python ../dropshipping-skills/install.py --project . --agent codex --only winning-product-finder unit-economics meta-ads
```

Choose `--agent claude` for Claude Code. For manual installation copy complete folders from [skills](skills) into your agent's project skills directory. To update, review upstream changes and back up any edited copies before replacing them. To uninstall, remove only the skill folders you added.

### First request

Start a fresh agent session in the target project. Try one of these prompts.

**Claude Code**

```text
/winning-product-finder Find three small home organization products for my target country.
Use local-language queries, a $15–$30 selling price, and cash on delivery.
Show dated sources, the biggest objection and one reason to reject each idea.
If you cannot browse, give me the exact searches instead.
```

**Codex**

```text
$dropshipping I have a travel pouch and a $60 ad test ceiling.
Check missing evidence, model returns, then draft a mobile product page,
two Meta ad variants and a COD confirmation flow. Drafts only.
```

**No agent installed?** Open any SKILL.md below and paste its workflow into a chat with your [seller brief](templates/brief.md). Available research, browser and file tools depend on the host.

## Skill directory

Start with [dropshipping](skills/dropshipping/SKILL.md) for the full process or use any skill independently. The skills are instructions an agent follows. They do not add marketplace data access, connect stores, or automatically chain across projects.

### 01 · Product research and sourcing

| Skill | When to use it |
|---|---|
| [dropshipping](skills/dropshipping/SKILL.md) | Run a complete dropshipping launch or resume an ecommerce project across sourcing, storefront, ads and operations. |
| [winning-product-finder](skills/winning-product-finder/SKILL.md) | Discover potential winning products for a market from demand signals, buyer pain, competition and fulfillment constraints. |
| [trend-check](skills/trend-check/SKILL.md) | Separate seasonal spikes, viral attention and persistent shopping interest for an ecommerce product. |
| [review-miner](skills/review-miner/SKILL.md) | Extract buyer objections, use cases and product defects from supplied or public customer reviews. |
| [competitor-map](skills/competitor-map/SKILL.md) | Compare ecommerce competitors, delivered prices, bundles, guarantees and positioning gaps in a specific market. |
| [supplier-check](skills/supplier-check/SKILL.md) | Evaluate dropshipping suppliers, sample quality, delivery promises and landed costs before buying inventory. |

A “winning product” is a hypothesis to test. [Start with public sources](skills/winning-product-finder/references/sources.md), check independent signals and record contradictory evidence. Ad visibility alone cannot establish a seller's revenue.

### 02 · Economics, offer and storefront

| Skill | When to use it |
|---|---|
| [unit-economics](skills/unit-economics/SKILL.md) | Calculate break-even acquisition cost and contribution for prepaid or cash-on-delivery orders, including returns. |
| [offer-builder](skills/offer-builder/SKILL.md) | Design profitable ecommerce bundles, pricing tests, upsells and a concrete buyer promise. |
| [dropycash-landing-page](skills/dropycash-landing-page/SKILL.md) | Create a mobile campaign with six visual scenes, FAQs and one COD checkout. |
| [storefront-builder](skills/storefront-builder/SKILL.md) | Plan or audit a Shopify, WooCommerce or custom dropshipping storefront, product page and mobile checkout. |

### 03 · Ads and measurement

| Skill | When to use it |
|---|---|
| [ad-library-research](skills/ad-library-research/SKILL.md) | Research competitor ads and creative patterns in Meta Ad Library, TikTok Creative Center or supplied ad exports. |
| [ugc-ad-studio](skills/ugc-ad-studio/SKILL.md) | Write original short-form UGC ad scripts, hooks, shot lists and creative variations for verified ecommerce products. |
| [meta-ads](skills/meta-ads/SKILL.md) | Plan Meta Facebook and Instagram sales campaigns, creative variants, tracking checks and bounded budget tests. |
| [tiktok-ads](skills/tiktok-ads/SKILL.md) | Develop TikTok native video ad tests, creator briefs and retention diagnostics for ecommerce. |
| [google-shopping](skills/google-shopping/SKILL.md) | Prepare Google Shopping product feeds and ecommerce search campaign plans with query intent and landing page checks. |
| [tracking-qa](skills/tracking-qa/SKILL.md) | Audit ecommerce analytics, UTMs, purchase deduplication and COD funnel event mapping across ad platforms. |

The ad skills prepare research, shot lists, copy, experiment caps and measurement checks. They do not publish campaigns, buy media or guarantee platform approval.

### 04 · Operations and repeat sales

| Skill | When to use it |
|---|---|
| [cod-confirmation](skills/cod-confirmation/SKILL.md) | Design cash-on-delivery order confirmation, failed delivery prevention and return-to-origin workflows. |
| [fulfillment-control](skills/fulfillment-control/SKILL.md) | Manage supplier dispatch checks, shipping delays, stock mismatches and dropshipping fulfillment exceptions. |
| [returns-desk](skills/returns-desk/SKILL.md) | Triage dropshipping returns, refunds, damaged goods, replacements and carrier remittance gaps. |
| [retention-flows](skills/retention-flows/SKILL.md) | Draft consent-aware abandoned checkout, post-purchase, review and repeat-purchase ecommerce messages. |
| [scale-or-stop](skills/scale-or-stop/SKILL.md) | Analyze paid ecommerce campaigns and decide whether to pause, iterate or scale based on delivered contribution. |

## Run a complete example

Follow a [fictional USD cable pouch launch](examples/launch.md) from multilingual shopping queries to supplier sampling, two video hooks, a mobile page, localized confirmation messages and a decision about ad spend.

For the CLI, run these commands from the downloaded repository folder.

```sh
python skills/unit-economics/scripts/score.py examples/cohorts.csv
python skills/unit-economics/scripts/score.py examples/cohorts.csv --json
python -m unittest discover -s tests -v
```

The [calculation guide](skills/unit-economics/references/model.md) explains every field. Use one settled cohort per row. The CLI requires the currency code in each row, such as USD, EUR, CAD, INR or JPY. The calculator estimates contribution before overhead and taxes. It assumes fixed-price orders and full refunds. Keep real data in a private workspace.

## Copyable resources

| Resource | What you'll get |
|---|---|
| [Five workflows](docs/recipes.md) | Which skills to use together and what to pass between them |
| [Prompt library](docs/prompts.md) | A starter request for every skill |
| [Seller brief](templates/brief.md) | Country, buyer, budget, evidence and open decisions |
| [Evidence sheet](templates/evidence.csv) | Dates, independent sources, objections and next checks |
| [Supplier comparison](templates/suppliers.csv) | Comparable quotes, dispatch and sample results |
| [Campaign tests](templates/ad-tests.csv) | Variants, limits, stop rules and downstream results |
| [Operations log](templates/operations.csv) | Dispatch, delivery, returns and remittances |
| [Cohort inputs](examples/cohorts.csv) | Three fictional calculator scenarios |

## Scope and privacy

- The browser and Python calculators work locally. Information pasted into an AI service is handled by that service. Use anonymized examples and redact business secrets.
- Review drafts, supplier evidence, local requirements and current advertising rules before launch. Live actions need separate authorization and suitable tools.
- No store credentials, paid subscriptions or API keys are required for the examples. Using an AI host may require an account.
- Independent community project. No affiliation with Anthropic, OpenAI or advertising platforms.

## Contribute

Have a realistic example from your market? [Contribute a scenario](CONTRIBUTING.md) with fictional inputs and an expected decision. Especially useful examples include multilingual product searches, carrier fee structures and tracking edge cases.

Released under the [MIT license](LICENSE).
