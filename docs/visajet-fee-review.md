# VisaJet — government fee review (December 2026)

Government fees, visa types and checklists on `/visa` were researched from official government, embassy and official visa-partner sources on 1 Dec 2026 (`src/lib/visaData.ts`). Every visa adds the flat **USD 44** service fee. Fees marked *on quote* could not be confirmed and show "On quote" on the site.

**Before launch, the visa team should confirm the countries marked `secondary` and the items under “Check these”.** Corrections are made in Admin → VisaJet → Countries; they override this data without a code change.

## Check these first

- **USA** — USD 185 MRV fee confirmed only via search excerpts (official site blocked). Visa Integrity Fee (USD 250) not yet confirmed as collected.
- **Brazil, Egypt, Morocco, Philippines, Oman** — government fee not confirmed; showing *on quote*.
- **Tanzania** — national guidelines say USD 50/100, but several embassies list a USD 200 rate for Pakistanis; showing *on quote*.
- **Ireland, Azerbaijan, Cambodia, Qatar** — fees from secondary sources only.
- **UAE** — visas issued only via registered agents/airlines; channel charge and insurance extra. Restrictions on Pakistani applicants changed through 2025–26.
- **Saudi Arabia** — Umrah/visit SAR 300 from the 2019 unified fee; Tasheer charges and insurance extra.
- **Turkey** — Anatolia total (embassy fee + service charge combined), GST extra.
- **China / Japan** — visa fee free for Pakistanis, but the visa centre charges PKR 13,200 (China, regular) / PKR 3,500 (Japan).
- **Greece** — visa centre says under-12s free; EU rule is €45 for ages 6–11.
- **Mexico** — no embassy in Pakistan (Tehran covers Pakistan); confirm the application route.
- **South Africa** — new ETA system (Aug 2026); Pakistan's inclusion unconfirmed.

## Ways in (routes) to confirm

Each country page now lists every route for Pakistanis, with a “what's in your passport” checker. These routes rest on secondary sources or conflicting official pages. Please confirm them before relying on them:

- **Saudi Arabia**: eVisa / visa on arrival for holders of used US, UK or Schengen visas. The 96-hour stopover visa is marked unconfirmed for Pakistan routes.
- **Qatar**: Hayya A3 for US/UK/Schengen/Canada/Australia/NZ visa holders. Pakistanis must book the hotel through Discover Qatar (sources conflict).
- **Jordan**: entry without prior approval for GCC, US, Europe and similar residents (Arab News, Mar 2025).
- **Egypt**: visa on arrival with a used US, UK or Schengen visa (unconfirmed for Pakistanis).
- **Turkey**: the conditional eVisa is confirmed by the Turkish Foreign Ministry. Its fee (about USD 50–60) and whether electronic visas count are unconfirmed.
- **Georgia**: the GCC permit must be valid for at least 1 year (news reports).
- **Mexico**: the main route is the Embassy in Tehran. Whether a UK eVisa (no sticker) counts for visa-free entry is unconfirmed.
- **China**: 24-hour transit, with reported exclusions at Urumqi and Xiamen.
- **Japan**: eVISA for residents of the US, UK, Canada, Australia and Saudi Arabia (taken from search excerpts of MOFA pages).
- **South Africa**: whether the new ETA covers Pakistan is unconfirmed.
- **Kyrgyzstan**: some agencies say the eVisa needs a Gulf resident card. The official portal shows an open path.
- **Morocco**: list of qualifying visas for the conditional eVisa (partly from Wikipedia); eVisa fee unknown.
- **Brazil**: applying from your country of residence is unconfirmed.
- **Ireland**: transit and processing office details. irishimmigration.ie blocked automated access.

Residence-based routes use separate options for US, UK and EU residence, because they open different routes. For example, only an EU/Schengen permit allows visa-free Schengen visits.

## All countries

| Country | Kind | Confidence | Government fees |
|---|---|---|---|
| australia | eVisa | official | Visitor visa (subclass 600) – Tourist stream (apply outside Australia): 250 AUD, Visitor visa (subclass 600) – Sponsored Family stream: 250 AUD, Visitor visa (subclass 600) – Business Visitor stream: 250 AUD, Transit visa (subclass 771): 0 AUD |
| bahrain | eVisa | official | Visit eVisa - two weeks, single entry: 13 BHD, Visit eVisa - 3 months, multiple entry: 29 BHD, Visit eVisa - 1 year, multiple entry: 44 BHD, Family Visit eVisa: 39 BHD, 3-month multiple entry eVisa for GCC residents: 29 BHD |
| canada | Embassy visa | official | Visitor visa (Temporary Resident Visa) - single entry: 100 CAD, Visitor visa (Temporary Resident Visa) - multiple entry: 100 CAD, Super Visa (parents and grandparents): 100 CAD, Transit visa: 0 CAD |
| france | Embassy visa | official | Schengen C visa: Tourism: 90 EUR, Schengen C visa: Visiting family or friends: 90 EUR, Schengen C visa: Business: 90 EUR, Schengen C visa: Multiple entry (frequent travellers): 90 EUR, Airport transit visa (A visa): 90 EUR |
| georgia | eVisa | official | e-Visa – Tourism: 20 USD, e-Visa – Visiting friends and relatives: 20 USD, e-Visa – Business/Professional: 20 USD, Visa-free entry with a qualifying visa or residence permit: 0 USD |
| germany | Embassy visa | official | Schengen C visa: Tourism: 90 EUR, Schengen C visa: Visiting family or friends: 90 EUR, Schengen C visa: Business: 90 EUR, Schengen C visa: Multiple entry (frequent travellers): 90 EUR, Airport transit visa (A visa): 90 EUR |
| hong-kong | Embassy visa | official | Visit Visa (ordinary visa / e-Visa): 330 HKD, Transit Visa: 170 HKD |
| indonesia | eVisa | official | C1 Tourism Visitor Visa (Single Entry): 1000000 IDR, D1 Tourism Visitor Visa (Multiple Entry): 3000000 IDR, C2 Business Visitor Visa (Single Entry): 2000000 IDR, D2 Business Visitor Visa (Multiple Entry): 3000000 IDR |
| italy | Embassy visa | official | Schengen C visa: Tourism: 90 EUR, Schengen C visa: Visiting family or friends: 90 EUR, Schengen C visa: Business: 90 EUR, Schengen C visa: Multiple entry (frequent travellers): 90 EUR, Airport transit visa (A visa): 90 EUR |
| jordan | Embassy visa | official | Tourist / Visit Visa - single entry (with MOI prior approval): 40 JOD, Visit Visa - double entry: *on quote*, Visit Visa - multiple entry: *on quote* |
| kazakhstan | Embassy visa | official | Tourist Visa B12: 60 USD, Tourist Visa B12 (multiple entry): 90 USD, Private Visit Visa B10 (family/friends): 80 USD, Business Visa B3: 80 USD, Business e-Visa B3 (vmp.gov.kz): *on quote*, Transit Visa B13: 20 USD |
| kenya | ETA | official | Standard eTA: 30 USD, One Year Multi-Entry eTA: 300 USD, Transit eTA: 20 USD |
| kyrgyzstan | eVisa | official | Tourist e-Visa (TS): 4503.68 KGS, Relatives Visa (RL) - family visit: 4503.68 KGS, Business e-Visa (B): 5404.41 KGS, Transit e-Visa (TR): 2251.84 KGS |
| malaysia | eVisa | official | eVISA Single Entry (Social Visit): 20 MYR, eVISA Multiple Entry: 20 MYR, Transit Visa: 20 MYR |
| maldives | On arrival | official | Tourist Visa on Arrival: 0 USD, Business Visa (eVisa via Business Portal): *on quote* |
| mexico | Embassy visa | official | Visitor visa without permission to work (Visa de Visitante sin permiso para realizar actividades remuneradas): 56 USD, Long-term visitor visa without permission to work (10 years): 54 USD |
| netherlands | Embassy visa | official | Schengen C visa: Tourism: 90 EUR, Schengen C visa: Visiting family or friends: 90 EUR, Schengen C visa: Business: 90 EUR, Schengen C visa: Multiple entry (frequent travellers): 90 EUR, Airport transit visa (A visa): 90 EUR |
| new-zealand | eVisa | official | Visitor Visa: 441 NZD, Business Visitor Visa: 341 NZD, Parent and Grandparent Visitor Visa: 441 NZD, Transit Visa: 235 NZD |
| oman | eVisa | official | Tourist Visa (sponsored, type 6): *on quote*, Family Visit Visa (type 4): *on quote*, Business Visit Visa (type 5) / Express Visa (type 8): *on quote*, GCC Resident Visa (types 29A/29B, unsponsored): 5 OMR, Airport Transit Visa (type 23): *on quote* |
| schengen | Embassy visa | official | Schengen C visa: Tourism: 90 EUR, Schengen C visa: Visiting family or friends: 90 EUR, Schengen C visa: Business: 90 EUR, Schengen C visa: Multiple entry (frequent travellers): 90 EUR, Airport transit visa (A visa): 90 EUR |
| singapore | Embassy visa | official | Singapore Entry Visa (Social / Tourist Visit): 30 SGD, Singapore Entry Visa (Business Visit): 30 SGD |
| south-africa | Embassy visa | official | Visitor's visa – Section 11(1) (tourism / family or friends visit): 425 ZAR, Visitor's visa – Section 11(1) for business purposes (business visitor): 425 ZAR, Transit visa – Section 10B: 425 ZAR |
| south-korea | Embassy visa | official | C-3-9 General Tourist (Short-term Visit): 12000 PKR, C-3-1 Short-term General Visit (family / friends / events): 12000 PKR, C-3-4 Short-term Business Visit: 12000 PKR |
| sri-lanka | ETA | official | Tourist ETA (free scheme for 40 countries incl. Pakistan): 0 USD, Business ETA: 30 USD, Transit ETA: 0 USD |
| switzerland | Embassy visa | official | Schengen C visa: Tourism: 90 EUR, Schengen C visa: Visiting family or friends: 90 EUR, Schengen C visa: Business: 90 EUR, Schengen C visa: Multiple entry (frequent travellers): 90 EUR, Airport transit visa (A visa): 90 EUR |
| tanzania | eVisa | official | Ordinary Visa (single entry): *on quote*, Multiple Entry Visa (family visit / company director / government consultancy): *on quote*, Business Visa: 250 USD, Transit Visa: 30 USD |
| thailand | eVisa | official | Tourist Visa (TR) - Single Entry: 13000 PKR, Tourist Visa (TR) - Multiple Entry: 65000 PKR, Non-Immigrant Visa B (Business visit) - Single Entry: 26000 PKR, Transit Visa (TS): 11000 PKR |
| uk | Embassy visa | official | Standard Visitor visa (up to 6 months): 135 GBP, Long-term Standard Visitor visa (2 years): 506 GBP, Long-term Standard Visitor visa (5 years): 903 GBP, Long-term Standard Visitor visa (10 years): 1128 GBP, Direct Airside Transit visa (DATV): 41.5 GBP, Visitor in Transit visa: 74.5 GBP |
| uzbekistan | Embassy visa | official | Tourist Visa (T), single entry, up to 15 days: 50 USD, Tourist Visa (T), single entry, up to 30 days: 60 USD, Tourist / Visitor Visa, multiple entry, up to 6 months: 150 USD, Private Visitor Visa (PV) - family/friends visit: *on quote*, Business Visa (B-1/B-2): *on quote*, Transit Visa (TRAN): 40 USD |
| vietnam | eVisa | official | E-Visa Single Entry: 25 USD, E-Visa Multiple Entry: 50 USD |
| china | Embassy visa | partner | L Visa (Tourism, group): 0 PKR, M Visa (Commercial trade / business): 0 PKR, Q2 Visa (Short-term family visit): 0 PKR, S2 Visa (Short-term visit to foreign family member / private matters): 0 PKR, F Visa (Exchanges, visits, study tours): 0 PKR, G Visa (Transit): 0 PKR |
| greece | Embassy visa | partner | Schengen C visa: Tourism: 90 EUR, Schengen C visa: Visiting family or friends: 90 EUR, Schengen C visa: Business: 90 EUR, Schengen C visa: Multiple entry (frequent travellers): 90 EUR, Airport transit visa (A visa): 90 EUR |
| japan | Embassy visa | partner | Temporary Visitor Visa – Tourism (Sightseeing): 0 PKR, Temporary Visitor Visa – Visiting Relatives / Friends / Acquaintances: 0 PKR, Temporary Visitor Visa – Short-term Business: 0 PKR, Transit Visa: 0 PKR |
| saudi-arabia | eVisa | partner | Tourist eVisa - Package Visa: 402.21 SAR, Umrah Visa: 300 SAR, Family Visit Visa (single or multiple entry): 300 SAR, Business Visit Visa: 300 SAR, Tourist eVisa / Visa on Arrival (holders of used US, UK or Schengen visas, or US/UK/EU residents): *on quote*, Tourist eVisa for GCC residents: *on quote* |
| spain | Embassy visa | partner | Schengen C visa: Tourism: 90 EUR, Schengen C visa: Visiting family or friends: 90 EUR, Schengen C visa: Business: 90 EUR, Schengen C visa: Multiple entry (frequent travellers): 90 EUR, Airport transit visa (A visa): 90 EUR |
| turkey | Embassy visa | partner | Sticker Visa – Tourism, Single Entry (3 months): 52200 PKR, Sticker Visa – Business, Single Entry: 52200 PKR, Sticker Visa – Multiple Entry (12 months): 98600 PKR, Sticker Visa – Transit (single / double): 52200 PKR, Conditional e-Visa (evisa.gov.tr): *on quote* |
| uae | eVisa | partner | Tourist Visa, 30 days, single entry: 200 AED, Tourist Visa, 60 days, single entry: 300 AED, Tourist Visa, 30 or 60 days, multiple entry: *on quote*, Visit Visa for relatives/friends (sponsored by UAE resident or citizen): *on quote*, Transit Visa (48 or 96 hours): *on quote* |
| azerbaijan | eVisa | secondary | ASAN e-Visa – Standard: 20 USD, ASAN e-Visa – Urgent: *on quote* |
| brazil | Embassy visa | secondary | Visit visa - VIVIS (tourism/family visit): *on quote*, Visit visa - VIVIS (business): *on quote* |
| cambodia | eVisa | secondary | e-Visa T (Tourist): 30 USD, e-Visa E (Ordinary / Business): 35 USD |
| egypt | Embassy visa | secondary | Tourist Visa - single entry (embassy): *on quote*, Tourist Visa - multiple entry (embassy): *on quote*, Business / Family Visit Visa (embassy): *on quote* |
| ireland | Embassy visa | secondary | Short Stay 'C' Visit Visa: Tourist (single entry): 60 EUR, Short Stay 'C' Visit Visa: Visit family/friends (single entry): 60 EUR, Short Stay 'C' Business Visa (single entry): 60 EUR, Short Stay 'C' Visa: Multiple entry: 100 EUR, Transit visa: 25 EUR |
| morocco | Embassy visa | secondary | Short-stay Tourist Visa (Embassy): *on quote*, Family/Friends Visit Visa (Embassy): *on quote*, Business Visa (Embassy): *on quote*, Conditional e-Visa (acces-maroc.ma): *on quote* |
| philippines | eVisa | secondary | 9(a) Temporary Visitor e-Visa - Single Entry: *on quote*, 9(a) Temporary Visitor Visa - Multiple Entry (6 months): *on quote*, 9(a) Temporary Visitor Visa - Multiple Entry (1 year): *on quote* |
| qatar | On arrival | secondary | Visa on Arrival (tourist, with Discover Qatar hotel booking): 0 QAR, Hayya A1 Tourist e-Visa: 100 QAR, Family Visit Visa (sponsored by Qatar resident): *on quote*, Business Visit Visa: *on quote*, Transit Visa (Qatar Airways passengers): *on quote* |
| usa | Embassy visa | secondary | B1/B2 Visitor visa (business/tourism): 185 USD, C1 Transit visa: 185 USD |

Sources for each country are listed in `src/lib/visaData.ts` and on each country page.
