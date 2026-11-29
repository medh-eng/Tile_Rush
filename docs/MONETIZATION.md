# Medhaneeka Games: how the games earn

Written 2026-11-29. This plan applies to every Medhaneeka Games title. Tile Rush is the worked example.

- **Publisher:** Medhaneeka Healthcare Private Limited (organization account; D-U-N-S applied for)
- **Support email (all games):** support@medhaneekahealthcare.in
- **Website (all games):** https://games.medhaneekahealthcare.in. The game pages, privacy policy, terms, support and `app-ads.txt` live in `website/` in this repo.

The model: **free to download, with three ways to earn.** Rewarded ads are first, cosmetic purchases second, and interstitial ads at natural breaks third.

---

## 1. Revenue streams, ranked for a rhythm game in India

| # | Stream | Why it fits | Share of revenue we should expect early on |
|---|---|---|---|
| 1 | **Rewarded video ads** (player chooses to watch for a reward) | Highest eCPM, players like them, allowed with no frequency worries, and they still earn from players who never pay. That is most players in India. | Largest |
| 2 | **Interstitial ads at level end** | Steady income from every session. Must be capped (see section 3). | Large |
| 3 | **In-app purchases: cosmetics and convenience** | A few percent of players pay, and each pays more. Skins suit a neon game well. | Medium, and grows with content |
| 4 | **Remove Ads (one-time)** | Converts players who are annoyed by ads into payers. This is the most-bought item in casual games. | Medium |
| 5 | **Subscription pass** (later) | Recurring income once there is a steady flow of new content. | Small at first |
| 6 | **Web portals and other stores** | Tile Rush is already an HTML5 game. Web portals pay a revenue share on ads. | Bonus |
| 7 | **Sponsorships and brand tracks** | Indian music labels or brands can sponsor a themed world or track pack. | Opportunistic |

## 2. What to sell in Tile Rush (IAP catalogue)

Use **sachet pricing** for India: many small, cheap items rather than a few expensive ones. Set prices in INR in Play Console and let Google convert them for other countries.

| Item | Type | Suggested price | Notes |
|---|---|---|---|
| Remove Ads | Non-consumable | ₹199–₹299 | Removes interstitials and banners. Rewarded ads stay available as an option. |
| Ball skins (neon, fire, diya, cricket ball, planet…) | Non-consumable | ₹29–₹79 each | The core cosmetic. Indian-flavoured skins are a differentiator. |
| Trails and landing effects | Non-consumable | ₹29–₹49 | |
| World and tile themes (Holi, Diwali, Ganpati, monsoon) | Non-consumable | ₹49–₹99 | Festival drops make good sale moments. |
| Starter pack (skin + trail + 500 gems + Remove Ads) | Non-consumable, one-time offer | ₹99–₹149 | Show after the third session. This is the best first purchase. |
| Gem packs (soft currency) | Consumable | ₹10 / ₹49 / ₹99 / ₹249 / ₹499 | Gems buy skins, extra continues and early unlocks. Use the ₹10 pack to get a first purchase from new payers. |
| New genre / song pack (e.g. Bollywood party, Lo-fi) | Non-consumable | ₹49–₹99 | Charge for new packs; keep the original 65 tracks free. |
| **Rush Pass** (monthly) | Auto-renewing subscription | ₹99–₹149 per month | No ads, a monthly exclusive skin, double gems, early access to new tracks. Add it once we release content monthly. |

**Earned currency loop:** players earn coins from stars, daily login and missions, and can earn every skin slowly for free. Paying only makes it faster. This keeps the game fair and inside store rules.

**Avoid:**
- **Loot boxes and gacha.** Google Play requires published odds for randomised paid items, and they attract regulatory risk. Sell items directly instead.
- **Pay-to-win.** Never sell easier charts or score boosts that affect leaderboards.
- **Fake urgency.** Use no misleading countdown timers. Indian consumer-protection guidelines on dark patterns apply to apps.

## 3. Ads: where, how often, and what's allowed

The idea of "an ad between each level" is right in spirit, but showing one after *every* level breaks policy and drives players away. Google Play and AdMob rules allow interstitials at natural breaks, such as after a level ends. They do not allow ads at the start of a level, during gameplay, or after consecutive user actions. Full-screen ads must be closeable within 15 seconds; rewarded ads are exempt.

**Placement plan for Tile Rush:**

| Placement | Format | Rule |
|---|---|---|
| Failed run → "Continue?" | **Rewarded** | First continue is free (as now); the second continue is "watch ad". |
| Results screen → "×2 coins" | **Rewarded** | Optional, shown on every result. |
| Locked track → "Try it once" | **Rewarded** | Unlocks one play of a locked track. |
| Daily free gift / spin | **Rewarded** | Once a day. |
| After the results screen, before the menu | **Interstitial** | Only after a level **ends**, never as the next level starts. |
| Menus only | Banner (optional) | **Never during gameplay**: accidental taps on a dragging game cause both policy problems and angry players. |

**Interstitial frequency caps** (code these as remote-config values so they can be tuned without an update):
- No interstitials in the first session, or until the player has finished 3 levels.
- At most one every 2–3 completed levels, **and** at least 3 minutes apart.
- Never right after a rewarded ad, never after a purchase screen, and never two in a row.
- Turned off completely for Remove Ads and Rush Pass owners.

**Ad stack:** Start with **Google AdMob** alone, which is simplest under the company's Google account. Once there are about 1,000 daily players, add mediation (AdMob mediation or Unity LevelPlay) with 2–3 networks to raise eCPM. Turn on the **Google UMP consent form** for EU and UK players and use the **age screen** described in section 5.

## 4. Other places to earn

- **Web version (already built):** submit Tile Rush to HTML5 portals such as CrazyGames and Poki, which share ad revenue, or apply for YouTube Playables. Check each portal's current terms and SDK requirements before submitting. The web build can also earn through Google's AdSense for Games / H5 Games Ads, if approved.
- **Other Android stores:** Samsung Galaxy Store, Amazon Appstore and India's Indus Appstore reach extra players with the same APK. Review each store's current commission and billing rules.
- **Google Play Pass:** Google invites selected games into Play Pass, which pays by engagement. Apply once the game has good ratings.
- **Sponsored content:** a "presented by" festival world, or a track pack from an indie Indian artist or label (revenue share or a flat fee).
- **Cross-promotion:** every Medhaneeka game promotes the others for free, using house ads in AdMob.

## 5. Rules we must follow (checklist before launch)

**Google Play Console (organization account)**
- [ ] Get the D-U-N-S number, then create the Play Console account as an **organization** under Medhaneeka Healthcare Private Limited. Organization accounts don't need the 12-tester, 14-day closed test that new personal accounts must run.
- [ ] Set up a payments profile (merchant account) in the company's name with the company bank account, PAN and GST details. Set the "Website" field to `https://games.medhaneekahealthcare.in`.
- [ ] Set the developer email to `support@medhaneekahealthcare.in` and the privacy policy URL to `https://games.medhaneekahealthcare.in/privacy/`.
- [ ] Data safety form: declare the advertising ID, device and other IDs, approximate location (from ads), app interactions and crash logs, and purchase history. Mark data as encrypted in transit; there is no account, so no account-deletion requirement. Deletion is handled by the data deletion request link at `/support/#delete`.
- [ ] Ads declaration: "Contains ads" = Yes. Content rating questionnaire (IARC). Target audience: **13+** (choose 13–15, 16–17 and 18+; do not tick under-13 age groups). Ticking under 13 triggers the Families policy and its Families-certified ad SDK requirements.
- [ ] Choose the 15% service fee tier where available (it applies to the first US$1M of earnings a year for enrolled developers). Subscriptions are 15%.

**AdMob**
- [ ] Create an AdMob account under the company, link it to Play Console, and paste the AdMob `app-ads.txt` line into `website/app-ads.txt` so the ads are verified.
- [ ] Set up the UMP consent message for the EEA, UK and Switzerland, plus US state regulations messaging.

**India: DPDP Act 2023 and DPDP Rules 2025**
- [ ] The DPDP Rules were notified on 14 November 2025 and phase in over 18 months. Most duties for app publishers (notice, consent, children, breach reporting, grievances) apply from **13 May 2027**. Build them in now so the games launch compliant.
- [ ] The DPDP Act treats anyone **under 18** as a child. Tracking, behavioural monitoring and targeted ads aimed at children are not allowed. Implementation: a neutral age screen before ads load. Under-18 players get non-personalised ads only (AdMob's `tagForUnderAgeOfConsent` / max ad content rating G or PG) and no behavioural analytics.
- [ ] In-game Settings → Privacy: show the consent notice, offer personalised/non-personalised ads and withdraw consent, and include **Restore purchases**, plus Privacy, Terms and Support links. The links are already in the web build's home screen.

**Tax and accounts** (confirm with the company's CA)
- [ ] Google pays out monthly to the company's bank account in INR. Book ad revenue and IAP revenue as company income. GST on Google Play sales to Indian users is generally collected by Google, but confirm how the company should report these export-of-service and domestic receipts.
- [ ] Keep purchase and payout records for the statutory period.

**Music**
- [ ] Before monetising, confirm commercial rights for any AI-generated songs (for example from Gemini) under the generator's current terms. The original synthesised tracks in the game are already owned outright.

## 6. Order of work

1. **Now:** website live at games.medhaneekahealthcare.in (privacy, terms, support, app-ads.txt). Set up the support mailbox.
2. **Part 4 (Android package):** wrap the web game for Android (Capacitor or a TWA), add AdMob (rewarded first) and Google Play Billing (Remove Ads plus 5 starter skins), and build the Settings → Privacy screen and age screen.
3. **Part 5 (store release):** fill in the Play Console forms above, run internal testing, then roll out to production in India first.
4. **After launch:** add interstitials with the caps above and watch retention. Add gem packs, festival themes and the Rush Pass once updates are monthly. Then submit the web build to portals.

**Metrics to watch:** day-1 and day-7 retention, ARPDAU (average revenue per daily active user), rewarded-ad views per player per day, payer conversion %, and interstitial-to-uninstall correlation. If retention drops after adding interstitials, loosen the cap.
