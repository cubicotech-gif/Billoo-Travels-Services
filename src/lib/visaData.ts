import type { DocGroup, DocItem, VisaKind, VisaRoute, VisaType } from "@/lib/visa";

// Researched from official government / embassy / official visa-partner
// sources in December 2026 — see `sources` on each entry. Admin edits
// (Admin → VisaJet) override these values without touching this file.
export interface VisaResearch {
  slug: string;
  kind: VisaKind;
  processing: string;
  types: VisaType[];
  documents: string[];
  notes: string[];
  sources: string[];
  checkedOn: string;
  routes?: VisaRoute[];
  docGroups?: DocGroup[];
  typeExtras?: Record<string, DocItem[]>;
}

export const VISA_RESEARCH: VisaResearch[] = [
  {
    "slug": "china",
    "kind": "Embassy visa",
    "processing": "About 4 working days (regular) or 3 working days (express) at the Chinese Visa Application Service Center (CVASC) once the file is complete",
    "types": [
      {
        "name": "L Visa (Tourism, group)",
        "purpose": "Tourism. Pakistani nationals must travel as part of a tourist group arranged through an authorised Chinese travel agency.",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy (usually 3 months from issue)",
        "stay": "As endorsed on the visa",
        "entries": "Single",
        "feeNote": "The Chinese visa fee is PKR 0 for Pakistani citizens (single, double and multiple entry). The CVASC application service fee is still payable: PKR 13,200 regular or PKR 19,800 express (GST included, non-refundable). Optional extras include a premium lounge (PKR 13,200), courier (PKR 6,600) and door-to-door service (PKR 39,600). Fees are paid in cash.",
        "processing": "4 working days regular; 3 working days express"
      },
      {
        "name": "M Visa (Commercial trade / business)",
        "purpose": "Business and trade activities, trade fairs (e.g. Canton Fair) and other commercial visits",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy",
        "stay": "As endorsed on the visa",
        "entries": "Single",
        "feeNote": "Visa fee PKR 0 for Pakistani citizens for single, double and multiple entry (6-month or 1-year). The Embassy decides whether to issue a double or multiple-entry visa. CVASC service fee PKR 13,200 regular or PKR 19,800 express.",
        "processing": "4 working days regular; 3 working days express"
      },
      {
        "name": "Q2 Visa (Short-term family visit)",
        "purpose": "Visiting relatives who are Chinese citizens or foreigners with Chinese permanent residence, for up to 180 days",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy",
        "stay": "Up to 180 days, as endorsed on the visa",
        "entries": "Single",
        "feeNote": "Visa fee PKR 0 for Pakistani citizens. CVASC service fee PKR 13,200 regular or PKR 19,800 express."
      },
      {
        "name": "S2 Visa (Short-term visit to foreign family member / private matters)",
        "purpose": "Visiting a family member who is a foreigner working or studying in China, or private matters such as litigation or medical treatment, for up to 180 days",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy",
        "stay": "Up to 180 days, as endorsed on the visa",
        "entries": "Single",
        "feeNote": "Visa fee PKR 0 for Pakistani citizens. CVASC service fee PKR 13,200 regular or PKR 19,800 express."
      },
      {
        "name": "F Visa (Exchanges, visits, study tours)",
        "purpose": "Non-commercial visits for academic, cultural, religious or NGO exchanges, or volunteering of 90 days or less",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy",
        "stay": "As endorsed on the visa",
        "entries": "Single",
        "feeNote": "Visa fee PKR 0 for Pakistani citizens. CVASC service fee PKR 13,200 regular or PKR 19,800 express. Requires an invitation letter from the Chinese host institution."
      },
      {
        "name": "G Visa (Transit)",
        "purpose": "Transit through mainland China. The CVASC Islamabad checklist is written for seafarers joining ships in China.",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy",
        "stay": "As endorsed on the visa",
        "entries": "Single",
        "feeNote": "Visa fee PKR 0 for Pakistani citizens. CVASC service fee PKR 13,200 regular or PKR 19,800 express. Pakistan is not eligible for China's visa-free transit schemes, so ordinary transit passengers who leave the airport need a visa."
      }
    ],
    "documents": [
      "Passport valid for more than 6 months with at least one blank visa page.",
      "Copy of the passport's personal information page.",
      "Printout of the online China Visa Application Form (COVA) with its confirmation page and a digital ID photo (white background).",
      "Copy of the front and back of the Pakistani CNIC.",
      "Valid Police Character Certificate covering the period from birth to date for every applicant aged 10 or over. If it has no QR code, it must be apostilled by the Ministry of Foreign Affairs of Pakistan.",
      "If your name has changed from the one in an earlier passport, an official name-change certificate apostilled by MOFA Pakistan.",
      "L (tourism): a tourist group invitation letter issued by the authorised tourism office in China (usually the local Culture and Tourism Bureau) at the request of the Chinese travel agency.",
      "M (business): an Invitation Letter (TE) or a Verification Letter of Invitation together with an ordinary invitation letter, OR a Canton Fair or China International Import Expo invitation letter, OR an ordinary invitation letter from a real Chinese entity.",
      "M without a TE or verification letter: 6 months of personal bank statements with a closing balance of at least USD 100 per day of stay (or the PKR equivalent), plus a recommended return flight booking and hotel reservation.",
      "Q2: an invitation letter from the relative in China, a copy of the inviter's Chinese ID card (or passport and permanent residence card), proof of family relationship (apostilled by MOFA if issued in Pakistan), and a return flight booking.",
      "S2: an invitation letter from the foreign family member in China, a copy of their passport and residence permit or visa, proof of family relationship (apostilled by MOFA if issued in Pakistan), and a return flight booking. Medical-treatment cases need the relevant medical documents.",
      "G (seafarer transit): original seaman's book and a copy, a letter from the ship-owning company, and a confirmation letter from Pakistan's Ministry of Maritime Affairs."
    ],
    "notes": [
      "Ordinary passport holders must apply in person at CVASC Islamabad, Lahore or Karachi. Diplomatic and official passport holders apply at the Embassy consular office.",
      "Pakistan is not on China's unilateral visa-free list or in its 240-hour visa-free transit scheme. Ordinary Pakistani passport holders need a visa for every visit.",
      "Individual tourism is not available to Pakistanis. L visas are issued only for tourist groups arranged through an authorised Chinese travel agency.",
      "Apply about one month before travel and no earlier than three months before travel.",
      "Submission hours are 09:00 to 15:00 (arrive before 12:00 for express) and collection hours are 09:00 to 16:00, Monday to Friday.",
      "The CVASC also accepts Hong Kong and Macao SAR visa applications. Its service fee covers those applications too.",
      "The Embassy may ask for additional documents depending on the case."
    ],
    "sources": [
      "https://bio.visaforchina.cn/ISB4_EN/qianzhengyewu/jichuzhishi/feiyongbiaozhunjishixian",
      "https://bio.visaforchina.cn/ISB4_EN/qianzhengyewu/jichuzhishi/changjianwenti",
      "https://bio.visaforchina.cn/ISB4_EN/qianzhengyewu/jichuzhishi/banliliucheng/551667251015716871.html",
      "https://bio.visaforchina.cn/ISB4_EN/qianzhengyewu/jichuzhishi/banliliucheng/551667251007328264.html",
      "https://bio.visaforchina.cn/ISB4_EN/qianzhengyewu/jichuzhishi/banliliucheng/551667250998939668.html",
      "https://bio.visaforchina.cn/ISB4_EN/qianzhengyewu/jichuzhishi/banliliucheng/551667251015716872.html",
      "https://bio.visaforchina.cn/ISB4_EN/qianzhengyewu/jichuzhishi/banliliucheng/551667251007328277.html",
      "https://bio.visaforchina.cn/ISB4_EN/vipservice",
      "https://pdf.visaforchina.cn/ISB4_EN/tongzhigonggao/551667250998939674.html",
      "https://www.dawn.com/news/1924360/fact-check-china-has-not-removed-pakistan-from-list-of-countries-with-visa-free-entry-pakistan-was-never-part-of-the-list",
      "https://visaforchina.cn/ISB3_EN/tanchuanggonggao/296172328121929785.html",
      "https://en.nia.gov.cn/n147418/n147463/c156086/content.html",
      "https://www.travelchinaguide.com/embassy/visa/free-transit-24hour.htm"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "embassy-visa-cvasc",
        "name": "Chinese visa through CVASC (Islamabad, Lahore, Karachi)",
        "kind": "Embassy visa",
        "summary": "Ordinary Pakistani passport holders need a visa for every visit to mainland China. You apply in person at the Chinese Visa Application Service Center (CVASC), and the Embassy or Consulate decides. Individual tourism is not available: tourist (L) visas are issued only for groups arranged through an authorised Chinese travel agency.",
        "requiresAny": [],
        "conditions": [
          "Passport valid for more than 6 months with at least one blank visa page",
          "Police Character Certificate for every applicant aged 10 or over",
          "Tourism only as part of a tour group invited through a Chinese travel agency (L visa)",
          "Ordinary passport holders apply at the CVASC in their country of lawful residence. Pakistanis living in the GCC, UK, US or EU apply at the CVASC or Chinese mission where they live"
        ],
        "fee": null,
        "main": true,
        "feeNote": "The visa fee is PKR 0 for Pakistani citizens. The CVASC service fee is charged per application; see each visa type.",
        "stay": "As endorsed on the visa",
        "validity": "As issued by the Embassy or Consulate",
        "processing": "About 4 working days (regular) or 3 working days (express) once the file is complete",
        "howToApply": "Fill in the online China Visa Application Form (COVA), print it with the confirmation page, then submit it in person with your documents at CVASC Islamabad, Lahore or Karachi (Monday to Friday, 09:00 to 15:00). Apply about one month before travel and no earlier than 3 months before."
      },
      {
        "id": "24-hour-direct-transit",
        "name": "24-hour visa-free direct transit",
        "kind": "Visa-free",
        "summary": "China's National Immigration Administration says all foreign nationals can pass through any open port of entry without a visa if they stay no more than 24 hours and stay inside the port, continuing to a third country or region. Pakistan is not in the 240-hour visa-free transit scheme, so a longer layover or leaving the airport needs a visa.",
        "requiresAny": [],
        "conditions": [
          "Total time in China must not exceed 24 hours",
          "Must hold a connecting international ticket with a confirmed seat to a third country or region (not back to the country you came from)",
          "Must stay within the port (airport). To leave it you need a temporary entry permit from the border inspection authority, which is not guaranteed",
          "Unconfirmed: travel-guide sites say some airports (e.g. Urumqi, Xiamen) do not apply this to Pakistani nationals. Check with your airline before booking"
        ],
        "fee": {
          "amount": 0,
          "currency": "CNY"
        },
        "feeNote": "No visa or fee.",
        "stay": "Up to 24 hours, inside the port",
        "validity": "For the transit only",
        "processing": "None; checked by the airline and at the border",
        "howToApply": "No application. Show your passport and confirmed onward ticket to the airline and to border officers.",
        "documents": [
          {
            "name": "Passport",
            "detail": "Valid international travel document"
          },
          {
            "name": "Onward ticket",
            "detail": "Connecting ticket with a confirmed seat leaving China within 24 hours to a third country or region"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Valid for more than 6 months, with at least one blank visa page"
          },
          {
            "name": "Passport copy",
            "detail": "Copy of the passport's personal information (bio-data) page"
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of the front and back of your Pakistani CNIC"
          },
          {
            "name": "Name-change certificate (if applicable)",
            "detail": "If your name differs from your earlier passport, an official name-change certificate apostilled (or attested) by the Ministry of Foreign Affairs of Pakistan"
          },
          {
            "name": "Police Character Certificate",
            "detail": "Required for every applicant aged 10 or over, covering the period from birth to date. If it has no QR code it must be apostilled by the Ministry of Foreign Affairs of Pakistan. Not needed for children under 10"
          },
          {
            "name": "Former Chinese nationals (if applicable)",
            "detail": "If you were a Chinese national and are applying for a Chinese visa for the first time, bring your original Chinese passport and a copy of its personal information page"
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application form (COVA)",
            "detail": "Fill in online, then print the form together with its confirmation page"
          },
          {
            "name": "Digital ID photo",
            "detail": "Uploaded in the online form: recent, white or near-white background. If the upload fails three times, bring a suitable printed photo to the centre"
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements (business visa without TE/verification letter)",
            "detail": "Latest 6 months. Closing balance must cover your whole stay in China, at least USD 100 per day (or the PKR equivalent)"
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return flight booking",
            "detail": "Round-trip itinerary or e-ticket booking. Required for Q2 and S2 family visits; recommended for business visas without a TE/verification letter"
          },
          {
            "name": "Hotel reservation",
            "detail": "Recommended for business visas without a TE/verification letter"
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter",
            "detail": "From the inviting person or organisation in China, following the CVASC content template (Appendix 1 for business, Appendix 3 for family). Tourist groups use the group invitation from the Chinese tourism authority instead"
          },
          {
            "name": "Inviter's ID",
            "detail": "Chinese citizen: copy of Chinese ID card. Foreigner: copy of passport data page plus permanent residence card (Q2) or residence permit / valid visa (S2)"
          },
          {
            "name": "Family relationship proof",
            "detail": "Original and copy of a marriage, birth or kinship certificate (e.g. NADRA FRC). If issued by a Pakistani government office it must be apostilled by the Ministry of Foreign Affairs of Pakistan"
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Police certificate exemption",
            "detail": "Children under 10 do not need a Police Character Certificate"
          },
          {
            "name": "Family Registration Certificate (tour groups)",
            "detail": "Minors in a tourist group travelling with their parents need a Family Relationship Certificate apostilled by the Ministry of Foreign Affairs (per a CVASC Islamabad notice)"
          },
          {
            "name": "Travel consent form (tour groups)",
            "detail": "If the parents are not travelling with the minor, the parents must give a Travel Consent Form plus the apostilled Family Relationship Certificate (per a CVASC Islamabad notice)"
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Additional documents on request",
            "detail": "The Embassy may ask for more documents or an interview depending on your case"
          },
          {
            "name": "Third-country residents of Pakistan",
            "detail": "Non-Pakistanis applying in Pakistan must show proof of legal stay, such as a Pakistani visa or Pakistan Origin Card"
          }
        ]
      }
    ],
    "typeExtras": {
      "L Visa (Tourism, group)": [
        {
          "name": "Tourist group invitation letter",
          "detail": "Issued by the authorised tourism office in China (usually the local Culture and Tourism Bureau) at the request of the Chinese travel agency organising the group"
        },
        {
          "name": "Submission timing",
          "detail": "Per a CVASC Islamabad notice, submit at least 6 working days before the entry date shown on the group invitation letter"
        }
      ],
      "M Visa (Commercial trade / business)": [
        {
          "name": "Invitation (option 1)",
          "detail": "Invitation Letter of Duly Authorized Unit (TE), or a Verification Letter of Invitation together with an ordinary invitation letter from the real inviting entity"
        },
        {
          "name": "Invitation (option 2)",
          "detail": "Canton Fair or China International Import Expo (CIIE) invitation letter"
        },
        {
          "name": "Invitation (option 3)",
          "detail": "Ordinary invitation letter from a real organisation in China, plus 6 months' personal bank statements with a closing balance of at least USD 100 per day of stay, plus a recommended return flight booking and hotel reservation"
        }
      ],
      "Q2 Visa (Short-term family visit)": [
        {
          "name": "Invitation letter",
          "detail": "From the relative who is a Chinese citizen or a foreigner with Chinese permanent residence"
        },
        {
          "name": "Inviter's ID",
          "detail": "Copy of the Chinese ID card, or the foreigner's passport data page and permanent residence card"
        },
        {
          "name": "Relationship certificate",
          "detail": "Original and copy; apostilled by MOFA Pakistan if issued in Pakistan"
        },
        {
          "name": "Return flight booking",
          "detail": "Round-trip itinerary or e-ticket booking"
        }
      ],
      "S2 Visa (Short-term visit to foreign family member / private matters)": [
        {
          "name": "Invitation letter",
          "detail": "From the foreign family member working or studying in China"
        },
        {
          "name": "Inviter's documents",
          "detail": "Copy of their passport data page and residence permit or valid visa"
        },
        {
          "name": "Relationship certificate",
          "detail": "Original and copy of marriage, birth or kinship certificate; apostilled by MOFA Pakistan if issued in Pakistan"
        },
        {
          "name": "Return flight booking",
          "detail": "Round-trip itinerary or e-ticket booking"
        },
        {
          "name": "Medical documents (if applicable)",
          "detail": "For medical treatment or accompanying a patient, the relevant medical documents"
        }
      ],
      "F Visa (Exchanges, visits, study tours)": [
        {
          "name": "Invitation letter",
          "detail": "From the Chinese host institution or organisation for the academic, cultural, religious or NGO exchange"
        }
      ],
      "G Visa (Transit)": [
        {
          "name": "Seaman's book",
          "detail": "Original and a photocopy (the CVASC Islamabad checklist is written for seafarers joining a ship in China)"
        },
        {
          "name": "Ship-owning company letter",
          "detail": "Stating that you will board the ship in China"
        },
        {
          "name": "Ministry of Maritime Affairs letter",
          "detail": "Confirmation letter from Pakistan's Ministry of Maritime Affairs"
        }
      ]
    }
  },
  {
    "slug": "japan",
    "kind": "Embassy visa",
    "processing": "At least 6 business days after submission at the Japan Visa Application Centre (VFS). Some cases take several weeks or longer, and no visa is issued on the day of application.",
    "types": [
      {
        "name": "Temporary Visitor Visa – Tourism (Sightseeing)",
        "purpose": "Holiday, sightseeing and recreation",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "Usually 3 months from the date of issue for a single-entry visa",
        "stay": "Up to 90 days (15, 30 or 90 days, as granted)",
        "entries": "Single",
        "feeNote": "VFS states that Pakistani passport holders are exempt from the visa fee. The VFS service charge is PKR 3,500 (US$12.5) per application, including taxes, paid online when booking the appointment and non-refundable. Japan raised visa fees for other nationalities from 1 July 2026; VFS still lists Pakistanis as exempt.",
        "processing": "Minimum 6 business days"
      },
      {
        "name": "Temporary Visitor Visa – Visiting Relatives / Friends / Acquaintances",
        "purpose": "Visiting relatives, friends or acquaintances living in Japan",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "Usually 3 months from the date of issue for a single-entry visa",
        "stay": "Up to 90 days (15, 30 or 90 days, as granted)",
        "entries": "Single",
        "feeNote": "Visa fee exempt for Pakistani passport holders. VFS service charge PKR 3,500 per application, non-refundable.",
        "processing": "Minimum 6 business days"
      },
      {
        "name": "Temporary Visitor Visa – Short-term Business",
        "purpose": "Conferences, exhibitions, negotiations, exploratory business visits, and cultural or sports exchanges",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "Single-entry or multiple-entry, at the Embassy's discretion. Multiple-entry visas allow repeated business visits during the visa's validity.",
        "stay": "Up to 90 days per visit",
        "entries": "Multiple",
        "feeNote": "Visa fee exempt for Pakistani passport holders, including multiple-entry visas (the non-exempt reference fee VFS lists is PKR 11,320). VFS service charge PKR 3,500 per application.",
        "processing": "Minimum 6 business days"
      },
      {
        "name": "Transit Visa",
        "purpose": "Short transit through Japan to a third country",
        "fee": {
          "amount": 0,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy",
        "stay": "As granted for transit",
        "entries": "Single",
        "feeNote": "VFS lists a transit visa fee of PKR 1,320 for non-exempt nationalities and states that Pakistani passport holders are exempt from the visa fee. VFS service charge PKR 3,500. The transit document checklist was not available."
      }
    ],
    "documents": [
      "Original passport and a copy of the personal data page.",
      "One completed and signed Visa Application Form.",
      "One recent 4.5cm x 4.5cm photograph with a white background.",
      "Flight itinerary issued by a travel agency or airline (travel within 90 days).",
      "Itinerary in Japan (form available from VFS) showing places to visit and stay.",
      "Hotel booking for the same dates as the itinerary and ticket (tourism and business).",
      "Copy of CNIC on A4 paper.",
      "Family Registration Certificate (FRC) issued within the last 3 months, for family applications.",
      "Certificate of employment or a letter from your organisation, plus the last 3 months' salary slips for employees.",
      "Business profile for business owners (Chamber of Commerce membership, NTN or SECP documents).",
      "Bank statement for the last 3 months, stamped and signed by the bank. If someone else pays for the trip, proof of your relationship with that person.",
      "Copy of student card on A4 paper, if you are a student.",
      "Visiting relatives or friends: invitation letter and letter of guarantee from the host, the host's income/tax certificate, residence certificate (juminhyo), residence card and passport copy, 3 months of the host's bankbook, and proof of relationship (photos or chats for friends).",
      "Short-term business: invitation letter or letter of guarantee, the Japanese company's registration (Hojintokibotohon) or company overview, and the guarantor's passbook if a guarantee is given.",
      "Arrange documents in checklist order, attach a copy of the checklist, and use A4 photocopies."
    ],
    "notes": [
      "Pakistan is not on Japan's visa-exemption list. A visa is required for every short-term stay.",
      "Apply through the Japan Visa Application Centre (VFS Global) in Islamabad. Only residents of Sindh and Balochistan may apply at the Karachi centre.",
      "VFS only accepts and returns passports. The Embassy of Japan decides each application.",
      "The visa fee is refunded only if the Embassy does not approve the visa; Pakistanis are exempt anyway. The VFS service charge is never refunded.",
      "Short-term stay visas do not allow paid work."
    ],
    "sources": [
      "https://www.vfsglobal.com/one-pager/japan/pakistan/english/index.html",
      "https://www.vfsglobal.com/one-pager/japan/pakistan/english/pdf/Checklist-for-Tourism.pdf",
      "https://www.vfsglobal.com/one-pager/japan/pakistan/english/pdf/checklist-for-visiting-relatives_new.pdf",
      "https://www.vfsglobal.com/one-pager/japan/pakistan/english/pdf/checklist-for-short-term-business-affairs_new.pdf",
      "https://www.mofa.go.jp/j_info/visit/visa/procedure/pagewe_000001_00391.html",
      "https://www.mofa.go.jp/j_info/visit/visa/visaonline.html",
      "https://www.atlanta.us.emb-japan.go.jp/itpr_en/visa-short-term.html",
      "https://www.hk.emb-japan.go.jp/itpr_en/evisa.html",
      "https://www.uae.emb-japan.go.jp/Notice/e-visa%20notice.pdf",
      "https://www.au.emb-japan.go.jp/itpr_en/visa_transit_en.html",
      "https://www.toronto.ca.emb-japan.go.jp/itpr_en/11_000001_00781.html"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "embassy-visa-vfs",
        "name": "Temporary Visitor visa through the Japan Visa Application Centre (VFS)",
        "kind": "Embassy visa",
        "summary": "Pakistan is not on Japan's visa-exemption list, so Pakistanis need a visa for every short stay. You apply at the Japan Visa Application Centre (VFS Global), and the Embassy of Japan decides.",
        "requiresAny": [],
        "conditions": [
          "Travel date must be within 90 days of the date you submit the application",
          "Only residents of Sindh and Balochistan may apply at the Karachi centre; everyone else applies in Islamabad",
          "Short-term stay visas do not allow paid work"
        ],
        "fee": null,
        "main": true,
        "feeNote": "Pakistani passport holders are exempt from the visa fee. The VFS service charge (PKR 3,500) applies; see each visa type.",
        "stay": "Up to 90 days (15, 30 or 90 days as granted)",
        "validity": "Usually 3 months from issue for a single-entry visa",
        "processing": "At least 6 business days; some cases take several weeks. No same-day visas",
        "howToApply": "Book an appointment online with the Japan Visa Application Centre (VFS Global) and pay the service charge, then submit your passport and documents in person in Islamabad (or Karachi for Sindh and Balochistan residents). Arrange documents in checklist order with a copy of the checklist on top."
      },
      {
        "id": "japan-evisa-residents",
        "name": "JAPAN eVISA for residents of the US, UK, Canada, Australia or Saudi Arabia",
        "kind": "eVisa",
        "summary": "Japan's eVISA is open to foreign nationals who live in certain countries, whatever their nationality, if they need a visa. A Pakistani legally living in the US, UK, Canada, Australia or Saudi Arabia (among other listed places) can apply online for a single-entry tourist visa through the Japanese mission covering their place of residence.",
        "requiresAny": [
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "Must live in a country/region on MOFA's eVISA list (as of 2026 for direct online application: Australia, Brazil, Cambodia, Canada, Saudi Arabia, South Africa, Taiwan, UK, USA). Of the GCC states only Saudi Arabia is on the direct list. EU residence alone does not qualify",
          "UAE residents: MOFA lists the UAE for eVISA only through an accredited travel agency, and the Embassy in Abu Dhabi says applicants with extra document needs (families, business owners etc.) should apply in person through VFS UAE. Other GCC states are not listed",
          "Tourism only, single entry, stay up to 90 days. Visiting relatives/friends or business needs a regular visa application",
          "Ordinary passports only. Not for travel by ship (except some scheduled ferries)",
          "You must not leave your country of residence for a third country while the application is being processed"
        ],
        "fee": null,
        "feeNote": "Pakistani nationals are generally visa-fee exempt; any fee is shown in the eVISA system by the mission handling your residence country.",
        "stay": "Up to 90 days (15, 30 or 90 days as decided)",
        "validity": "3 months from issue, single entry",
        "processing": "At least 5 to 7 business days depending on the consulate",
        "howToApply": "Apply only on the official JAPAN eVISA website (evisa.mofa.go.jp) for the Japanese mission whose jurisdiction covers your address, and show the eVISA issuance notice on your phone at check-in and arrival.",
        "documents": [
          {
            "name": "Passport",
            "detail": "Valid ordinary Pakistani passport"
          },
          {
            "name": "Proof of residence",
            "detail": "Proof of legal residence in the eligible country (e.g. US green card or valid status, UK BRP/eVisa status, Saudi iqama), as asked in the eVISA system"
          },
          {
            "name": "Supporting documents",
            "detail": "Uploaded as requested by the handling mission (itinerary, funds and similar)"
          }
        ]
      },
      {
        "id": "airside-transit",
        "name": "Airside transit without a visa",
        "kind": "Visa-free",
        "summary": "If you connect between international flights at the same Japanese airport and never pass through immigration, Japanese embassies say no visa is needed.",
        "requiresAny": [],
        "conditions": [
          "You must stay airside and not pass immigration or passport control",
          "Overnight stays (some airports close airside areas at night), changing airports (e.g. Narita to Haneda) or collecting checked bags need a visa",
          "Some secondary sources say certain nationalities need a transit visa even airside; confirm with your airline"
        ],
        "fee": {
          "amount": 0,
          "currency": "JPY"
        },
        "feeNote": "No visa or fee.",
        "stay": "Airside only",
        "validity": "For the connection only",
        "howToApply": "No application. Book a through-ticket with checked bags transferred, and confirm the connection with your airline.",
        "documents": [
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight from the same airport"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Your current passport"
          },
          {
            "name": "Passport copy",
            "detail": "Copy of the personal data page, on A4 paper"
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of your CNIC on A4 paper"
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Visa application form",
            "detail": "One completed form, signed by the applicant (download from VFS)"
          },
          {
            "name": "Photograph",
            "detail": "One recent photo, 45mm x 45mm, light background (preferably white), attached to the form"
          },
          {
            "name": "Checklist copy",
            "detail": "Arrange all documents in the order of the VFS checklist and attach a copy of the checklist. All photocopies must be A4"
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "Copy of statement for the most recent 3 months, with bank stamp and signature (mandatory)"
          },
          {
            "name": "Payer relationship proof",
            "detail": "If someone else is paying for your trip, documents proving your relationship with that person"
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees",
            "detail": "Certificate of employment or letter from your organisation confirming the purpose of the visit, plus the last 3 months' salary slips"
          },
          {
            "name": "Business owners",
            "detail": "Business profile: Chamber of Commerce membership, NTN (personal info page) or SECP documents"
          },
          {
            "name": "Students",
            "detail": "Copy of student card on A4 paper (only if currently enrolled at college)"
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Flight itinerary",
            "detail": "Issued by a travel agency or airline office; travel must be within 90 days of submission"
          },
          {
            "name": "Itinerary in Japan",
            "detail": "Day-by-day plan of places to visit and stay (form available from VFS); the stay must not exceed 90 days"
          },
          {
            "name": "Hotel booking",
            "detail": "Same dates as the itinerary and air ticket (tourism and business)"
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter and Letter of Guarantee",
            "detail": "From the host in Japan, using the forms available from VFS"
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Family Registration Certificate",
            "detail": "NADRA FRC issued within the last 3 months, for family applications"
          }
        ]
      }
    ],
    "typeExtras": {
      "Temporary Visitor Visa – Visiting Relatives / Friends / Acquaintances": [
        {
          "name": "Invitation letter / Letter of Guarantee",
          "detail": "From your relative or friend in Japan"
        },
        {
          "name": "Host's income/tax certificate",
          "detail": "Latest kazei (shotoku) shomeisho showing annual income"
        },
        {
          "name": "Host's certificate of residence",
          "detail": "Juminhyo showing all family members and their relationships"
        },
        {
          "name": "Host's bankbook",
          "detail": "Copy for the most recent 3 months"
        },
        {
          "name": "Relationship proof",
          "detail": "For relatives: koseki tohon / shohon from Japan and NADRA FRC (issued within 3 months). For friends: photos or chat records"
        },
        {
          "name": "Host's residence card and passport",
          "detail": "Copy of zairyu card and passport (for foreign hosts)"
        },
        {
          "name": "Certificate of employment",
          "detail": "Applicant's employment certificate"
        }
      ],
      "Temporary Visitor Visa – Short-term Business": [
        {
          "name": "Invitation letter / Letter of Guarantee",
          "detail": "From the Japanese company or organisation"
        },
        {
          "name": "Company registration",
          "detail": "Copy of the company's register (Hojin toki bo tohon) or an overview of the company/organisation in Japan; employment certificate of the inviter if the invitation is personal. Mandatory if a guarantee is given"
        },
        {
          "name": "Guarantor's passbook",
          "detail": "Bankbook (tsucho) with account and transaction records, mandatory if a guarantee is given"
        },
        {
          "name": "Proof of funds",
          "detail": "Recent 3 months' bank statements with bank stamp and signature"
        },
        {
          "name": "Employment and business profile",
          "detail": "Certificate of employment plus Chamber / SECP / NTN documents"
        }
      ],
      "Transit Visa": [
        {
          "name": "Onward ticket",
          "detail": "Confirmed ticket to the third country; the VFS transit checklist was not available, so confirm the list with VFS"
        }
      ]
    }
  },
  {
    "slug": "south-korea",
    "kind": "Embassy visa",
    "processing": "Minimum 8 weeks from the date the Embassy receives the application",
    "types": [
      {
        "name": "C-3-9 General Tourist (Short-term Visit)",
        "purpose": "Tourism, vacation and leisure",
        "fee": {
          "amount": 12000,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy",
        "stay": "Up to 90 days",
        "entries": "Single",
        "feeNote": "PKR 12,000 for stays under 90 days, paid at submission and non-refundable even if the visa is refused. No VFS or service-centre charge applies; you apply directly at the Embassy.",
        "processing": "Minimum 8 weeks"
      },
      {
        "name": "C-3-1 Short-term General Visit (family / friends / events)",
        "purpose": "Visiting family, meetings, conferences and similar short visits on invitation",
        "fee": {
          "amount": 12000,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy",
        "stay": "Up to 90 days",
        "entries": "Single",
        "feeNote": "PKR 12,000 for stays under 90 days, non-refundable.",
        "processing": "Minimum 8 weeks"
      },
      {
        "name": "C-3-4 Short-term Business Visit",
        "purpose": "Business visits such as market research, meetings, contracts and trade",
        "fee": {
          "amount": 12000,
          "currency": "PKR"
        },
        "validity": "As issued by the Embassy",
        "stay": "Up to 90 days",
        "entries": "Single",
        "feeNote": "PKR 12,000 for stays under 90 days, non-refundable. The Embassy notice does not give a separate multiple-entry fee for Pakistan.",
        "processing": "Minimum 8 weeks"
      }
    ],
    "documents": [
      "Passport valid for at least 6 months, plus a photocopy of the data page.",
      "Visa application form, filled in personally by the applicant (correct version) and signed by hand.",
      "One recent coloured passport-size photograph.",
      "Statement of purpose for the visit (tourists).",
      "Return flight reservation and hotel reservation (tourists).",
      "Travel itinerary (tourists).",
      "At least 6 months of personal bank statements, plus company bank statements if you own a business.",
      "Identity documents such as a family relationship certificate (FRC), marriage certificate or police clearance report.",
      "Proof of employment or occupation: employment certificate, payslips, student enrolment certificate or business registration/NTN.",
      "Proof of earlier travel to other countries (copies of visas and entry/exit stamps).",
      "C-3-1 (family visit or events): invitation letter and guarantee letter notarised in Korea, proof of the visit's purpose, the inviter's alien registration card or visa copy (if the inviter is Pakistani), and the inviter's 6-month bank statements if they pay. The applicant also needs a job/income certificate, a recommendation letter, 6-month bank statements and relationship documents.",
      "C-3-4 (business): notarised invitation letter and guarantee letter from the Korean company, its business registration certificate, and proof of the business relationship (B/L, L/C, contract or invoice). The applicant also needs company/personal registration or NTN and 6 months of company and personal bank statements.",
      "Invitation and guarantee letters must be notarised in Korea and submitted as originals."
    ],
    "notes": [
      "Pakistan is not eligible for K-ETA or visa-free entry. Ordinary passport holders need a visa, and diplomatic and official passport holders are exempt for stays under 90 days.",
      "Apply in person at the Embassy in Islamabad, Monday to Friday 09:30 to 11:30. Residents of Sindh apply at the Consulate in Karachi.",
      "Pakistani passport holders are excluded from the Jeju visa-free and transit-without-visa programmes.",
      "Refused applicants may reapply after 3 months. The Embassy does not give reasons for refusal, and submitted documents are not returned.",
      "Forged documents or false statements can lead to a visa ban of up to 3 years.",
      "Check application status on the Korea Visa Portal (visa.go.kr)."
    ],
    "sources": [
      "https://overseas.mofa.go.kr/pk-en/brd/m_3158/view.do?seq=755072&page=1",
      "https://www.visa-requirements.io/visa-requirements/south-korea/tourist-visa/",
      "https://overseas.mofa.go.kr/us-en/brd/m_4502/view.do?seq=715888",
      "https://overseas.mofa.go.kr/sg-en/brd/m_2444/view.do?seq=761494&page=1"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "embassy-visa",
        "name": "Short-term visit (C-3) visa from the Korean Embassy",
        "kind": "Embassy visa",
        "summary": "Pakistani ordinary passport holders need a visa and cannot use K-ETA. You apply in person at the Embassy of the Republic of Korea in Islamabad, or at the Consulate in Karachi if you live in Sindh.",
        "requiresAny": [],
        "conditions": [
          "Passport valid for at least 6 months",
          "Apply in person; documents are not returned",
          "If refused, you can reapply only after 3 months"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See each visa type (PKR 12,000 for stays under 90 days, non-refundable).",
        "stay": "Up to 90 days",
        "validity": "As issued by the Embassy",
        "processing": "Minimum 8 weeks",
        "howToApply": "Submit in person at the Embassy in Islamabad (Sindh residents: Consulate in Karachi), Monday to Friday 09:30 to 11:30. Track the application on visa.go.kr."
      },
      {
        "id": "airside-transit",
        "name": "Airside transit without a visa",
        "kind": "Visa-free",
        "summary": "A Korean embassy notice says all nationalities except Egypt, Sudan, Syria and Yemen may transit without a visa if they do not clear immigration at Incheon. Pakistanis are therefore allowed to connect airside, but cannot leave the airport.",
        "requiresAny": [],
        "conditions": [
          "Must not pass through immigration at Incheon (stay in the transit area)",
          "Confirmed onward flight to your final destination",
          "Pakistanis are excluded from the 30-day visa-free transit (B-2) for holders of US/Canada/Australia/NZ/European visas, and from Jeju visa-free entry, so a visa is needed to enter Korea at all"
        ],
        "fee": {
          "amount": 0,
          "currency": "KRW"
        },
        "feeNote": "No visa or fee.",
        "stay": "Airside only",
        "validity": "For the connection only",
        "howToApply": "No application. Book a through-ticket and confirm with your airline.",
        "documents": [
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight out of Incheon"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Valid for at least 6 months"
          },
          {
            "name": "Passport copy",
            "detail": "Photocopy of the data page"
          },
          {
            "name": "Identity documents",
            "detail": "e.g. NADRA Family Registration Certificate, marriage certificate or police clearance report"
          },
          {
            "name": "Previous travel proof",
            "detail": "Original or copies of visas and entry/exit stamps for earlier trips to other countries"
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Visa application form",
            "detail": "Use the current form from the Embassy website or visa.go.kr. It must be filled in by the applicant personally and signed by hand"
          },
          {
            "name": "Photograph",
            "detail": "One recent coloured passport-size photo (the Embassy gives no further size specification)"
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statements",
            "detail": "Personal bank statements covering at least the 6 months before applying; business owners add 6 months of company statements"
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Proof of occupation",
            "detail": "Employment certificate and payslips, student enrolment certificate, or business registration certificate / NTN"
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Statement of purpose",
            "detail": "Letter explaining the purpose of the visit"
          },
          {
            "name": "Flight reservation",
            "detail": "Return flight reservation"
          },
          {
            "name": "Hotel reservation",
            "detail": "For the whole stay"
          },
          {
            "name": "Travel itinerary",
            "detail": "Day-by-day plan in Korea"
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Notarised invitation and guarantee letters",
            "detail": "Originals, notarised in Korea and posted to you to submit (see C-3-1 / C-3-4)"
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "False documents",
            "detail": "Forged documents or false statements can lead to a ban of up to 3 years"
          }
        ]
      }
    ],
    "typeExtras": {
      "C-3-1 Short-term General Visit (family / friends / events)": [
        {
          "name": "Invitation letter (inviter)",
          "detail": "Original, notarised in Korea, free form, describing the inviter and the purpose"
        },
        {
          "name": "Guarantee letter (inviter)",
          "detail": "Original, notarised in Korea, fixed form, with the invitee's details and purpose"
        },
        {
          "name": "Proof of the visit's purpose",
          "detail": "e.g. conference plan, activity schedule or training plan"
        },
        {
          "name": "Inviter's ID",
          "detail": "Copy of the inviter's alien registration card or visa, if the inviter is a Pakistani national"
        },
        {
          "name": "Inviter's funds",
          "detail": "If the inviter pays, proof of funds and 6 months of bank transaction statements"
        },
        {
          "name": "Applicant's job and income certificate",
          "detail": "Certificate of employment and income"
        },
        {
          "name": "Recommendation letter",
          "detail": "From the applicant's employer or organisation"
        },
        {
          "name": "Relationship documents",
          "detail": "Marriage certificate or Family Registration Certificate"
        }
      ],
      "C-3-4 Short-term Business Visit": [
        {
          "name": "Invitation letter (Korean company)",
          "detail": "Original, notarised, free form, covering the company background and business purpose"
        },
        {
          "name": "Guarantee letter (Korean company)",
          "detail": "Original, notarised, fixed form"
        },
        {
          "name": "Korean company registration",
          "detail": "Copy of its business registration certificate"
        },
        {
          "name": "Proof of business relationship",
          "detail": "B/L, L/C, export/import report, contract or invoice"
        },
        {
          "name": "Applicant's business registration",
          "detail": "Company and personal registration certificates plus taxpayer verification or NTN certificate"
        },
        {
          "name": "Bank statements",
          "detail": "6 months of company and personal statements"
        }
      ]
    }
  },
  {
    "slug": "hong-kong",
    "kind": "Embassy visa",
    "processing": "About 4 weeks after the Immigration Department (ImmD) receives all required documents",
    "types": [
      {
        "name": "Visit Visa (ordinary visa / e-Visa)",
        "purpose": "Tourism, business visits, or visiting family and friends in Hong Kong",
        "fee": {
          "amount": 330,
          "currency": "HKD"
        },
        "validity": "As stated on the visa",
        "stay": "As granted by ImmD and stated on the visa",
        "entries": "Single",
        "feeNote": "The ImmD fee for an ordinary visa is HK$330 (raised from HK$230 in September 2025), payable only after approval. ImmD also lists multiple-journey entry permits at HK$670 (1 year) and HK$1,350 (3 years). Applications lodged through the Chinese Visa Application Service Center in Pakistan also incur the CVASC service fee (PKR 13,200 regular / PKR 19,800 express, which covers Hong Kong visa applications). The PKR amount charged at CVASC for the HK visa itself was not confirmed.",
        "processing": "About 4 weeks"
      },
      {
        "name": "Transit Visa",
        "purpose": "Transit through Hong Kong to another destination, including transit that stays airside",
        "fee": {
          "amount": 170,
          "currency": "HKD"
        },
        "validity": "As stated on the visa",
        "stay": "As granted for transit",
        "entries": "Single",
        "feeNote": "ImmD fee table: transit visa HK$170. Pakistani nationals need a visa even to transit airside."
      }
    ],
    "documents": [
      "Completed form ID 1003A with a recent photograph attached to page 1.",
      "Photocopy of the passport (travel document).",
      "Proof of financial standing, such as bank statements or tax receipts, and proof of employment if employed.",
      "Proof of transport arrangements, such as a flight itinerary or onward/return ticket.",
      "Leisure: a package tour receipt or travel itinerary.",
      "Business: a letter from the employer, an invitation from a Hong Kong company, or a trade body letter.",
      "Family or friend visit: proof of your relationship with the Hong Kong sponsor.",
      "Transit: proof of travel to the next destination (onward ticket and visa if required).",
      "Optional local sponsor (recommended): form ID 1003B. A company sponsor adds its Business Registration Certificate. An individual sponsor adds a Hong Kong ID card copy, plus the passport page with the latest arrival stamp or extension label and the latest e-Visa if they are a non-permanent resident.",
      "Certified English or Chinese translations of any documents in other languages."
    ],
    "notes": [
      "Pakistan is on ImmD's 'visa required' list for all purposes, including airside transit. Diplomatic and official passport holders may visit visa-free for up to 30 days.",
      "Apply online through gov.hk, by post directly to ImmD (or through a Hong Kong sponsor), or in person at the Chinese Visa Application Service Center in Islamabad, Lahore or Karachi.",
      "Visas approved by ImmD are issued as e-Visas to download and print, or show on a device, after payment. Visas issued through a Chinese mission or CVASC are labels placed in the passport.",
      "Visitors must hold adequate funds and an onward or return ticket (unless travelling on to mainland China or Macao).",
      "Visitors may not work (paid or unpaid), start or join a business, or study.",
      "Processing starts only once a complete file is received. Approval is discretionary."
    ],
    "sources": [
      "https://www.immd.gov.hk/eng/services/visas/visit-visa-entry-permit.html",
      "https://www.immd.gov.hk/eng/services/visas/visit_transit.html",
      "https://www.immd.gov.hk/eng/services/fee-tables/index.html",
      "https://bio.visaforchina.cn/ISB4_EN/qianzhengyewu/jichuzhishi/feiyongbiaozhunjishixian",
      "https://www.legco.gov.hk/yr2025/english/subleg/negative/2025ln141-e.pdf",
      "https://www.immd.gov.hk/pdforms/ID(E)1004.pdf",
      "https://www.immd.gov.hk/eng/services/visas/visit-transit/visit-visa-entry-permit.html",
      "https://www.gov.hk/en/nonresidents/visarequire/visasentrypermits/applyvisit_transit.htm"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "immd-visit-visa",
        "name": "Hong Kong visit visa (ImmD e-Visa or CVASC label)",
        "kind": "eVisa",
        "summary": "Pakistanis need a visa for Hong Kong for any purpose, even to transit airside. You can apply online to the Hong Kong Immigration Department (ImmD), by post, or in person at the Chinese Visa Application Service Center in Pakistan. ImmD approvals are issued as an e-Visa.",
        "requiresAny": [],
        "conditions": [
          "A visa is needed even to stay airside in transit",
          "You must have enough money for your stay without working, and an onward or return ticket (unless going on to mainland China or Macao)",
          "Visitors may not work (paid or unpaid), do business or study",
          "Pakistanis living abroad (e.g. GCC, UK) can submit at the Chinese mission or CVASC where they live, or online to ImmD"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See each visa type. The ImmD fee is paid only after approval; CVASC also charges its service fee.",
        "stay": "As granted by ImmD",
        "validity": "As stated on the visa",
        "processing": "Normally 4 weeks after ImmD has all documents",
        "howToApply": "Apply online on GovHK (form ID 1003A plus uploads), post the forms to ImmD directly or through a Hong Kong sponsor, or submit in person with your passport at CVASC Islamabad, Lahore or Karachi."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport copy",
            "detail": "Copy of the pages showing personal details, date of issue, date of expiry and any re-entry visa"
          },
          {
            "name": "Original passport (CVASC only)",
            "detail": "If you apply through CVASC or a Chinese mission, the visa label is placed in your passport, so submit the passport"
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Form ID 1003A",
            "detail": "Application for Entry for Visit/Transit, completed and signed. For under-16s, signed by a parent or guardian"
          },
          {
            "name": "Photograph",
            "detail": "Recent photo stuck on page 1 of ID 1003A (uploaded for online applications)"
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Proof of financial standing",
            "detail": "Copies of bank statements, savings passbooks or tax receipts"
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Proof of employment (if employed)",
            "detail": "e.g. company leave letter or salary slips"
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Transport arrangements",
            "detail": "Copy of flight itinerary or onward/return ticket"
          },
          {
            "name": "Leisure plans",
            "detail": "Package tour receipt or itinerary (leisure visits)"
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Form ID 1003B (optional but helpful)",
            "detail": "Completed by a local sponsor: a company, or an individual aged 18 or over who is a bona fide Hong Kong resident and knows you"
          },
          {
            "name": "Company sponsor documents",
            "detail": "Copy of the Business Registration Certificate"
          },
          {
            "name": "Individual sponsor documents",
            "detail": "Copy of Hong Kong identity card. Non-permanent residents also add their passport pages with personal details, latest arrival stamp or extension label, and latest e-Visa"
          },
          {
            "name": "Relationship proof",
            "detail": "Copy of proof of your relationship with the sponsor (family visits)"
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parent signature",
            "detail": "Forms for applicants under 16 must be signed by a parent or legal guardian"
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Translations",
            "detail": "Documents not in English or Chinese need an English or Chinese translation certified by a sworn, court, authorised public, certified, expert or official translator"
          },
          {
            "name": "Further documents",
            "detail": "ImmD may ask for more documents even after a complete submission"
          }
        ]
      }
    ],
    "typeExtras": {
      "Visit Visa (ordinary visa / e-Visa)": [
        {
          "name": "Business visit proof",
          "detail": "Letter from your employer confirming the business activities, invitation from a Hong Kong company, or trade body letter confirming attendance at fairs/exhibitions"
        }
      ],
      "Transit Visa": [
        {
          "name": "Onward travel proof",
          "detail": "Copy of itinerary and proof of the visit to the next destination (onward ticket, and its visa if needed), unless the destination is mainland China or Macao"
        }
      ]
    }
  },
  {
    "slug": "turkey",
    "kind": "Embassy visa",
    "processing": "Apply 15 days to 3 months before travel. The Mission sets no fixed decision time, and all applications need approval from the Ministry in Türkiye, so allow several weeks in peak season.",
    "types": [
      {
        "name": "Sticker Visa – Tourism, Single Entry (3 months)",
        "purpose": "Tourism or visiting family and friends",
        "fee": {
          "amount": 52200,
          "currency": "PKR"
        },
        "validity": "3 months",
        "stay": "As endorsed on the visa (maximum 90 days within 180 days)",
        "entries": "Single",
        "feeNote": "PKR 52,200 total visa application fee for Pakistani passports under the 2026 Anatolia/DTV fee structure. GST is extra, payment is cash in PKR only, and the fee is non-refundable. VIP application costs PKR 4,350 extra, and applications processed after 6:00 PM cost PKR 5,600 extra. The 6-month single-entry visa is PKR 58,000 and the 12-month single-entry visa is PKR 63,800. The sheet does not split the embassy fee from the centre's service charge. The mandatory travel health insurance (from the embassy-approved insurer at Anatolia) is issued after submission; whether its cost is included was not confirmed.",
        "processing": "Variable; no expedited service"
      },
      {
        "name": "Sticker Visa – Business, Single Entry",
        "purpose": "Business meetings, trade and visits on invitation from a Turkish company",
        "fee": {
          "amount": 52200,
          "currency": "PKR"
        },
        "validity": "3, 6 or 12 months",
        "stay": "As endorsed on the visa (maximum 90 days within 180 days)",
        "entries": "Single",
        "feeNote": "Same fee structure as tourism: PKR 52,200 (3 months), PKR 58,000 (6 months) or PKR 63,800 (12 months), plus GST. Cash only and non-refundable."
      },
      {
        "name": "Sticker Visa – Multiple Entry (12 months)",
        "purpose": "Repeated short visits for tourism or business",
        "fee": {
          "amount": 98600,
          "currency": "PKR"
        },
        "validity": "12 months (3- and 6-month multiple-entry visas are not available)",
        "stay": "Maximum 90 days within any 180 days",
        "entries": "Multiple",
        "feeNote": "PKR 98,600 plus GST, cash only and non-refundable. The passport must be valid for 365 days beyond travel."
      },
      {
        "name": "Sticker Visa – Transit (single / double)",
        "purpose": "Transit through Türkiye",
        "fee": {
          "amount": 52200,
          "currency": "PKR"
        },
        "validity": "3, 6 or 12 months",
        "stay": "As endorsed for transit",
        "entries": "Single",
        "feeNote": "Single transit: PKR 52,200 (3 months), PKR 58,000 (6 months) or PKR 63,800 (12 months). Double transit: PKR 69,600, PKR 75,400 or PKR 81,200. GST is extra. Umrah transit applications are currently suspended."
      },
      {
        "name": "Conditional e-Visa (evisa.gov.tr)",
        "purpose": "Tourism or business, only for Pakistanis holding a valid Schengen, US, UK or Irish visa or residence permit",
        "fee": null,
        "validity": "As stated on the e-Visa",
        "stay": "Up to 1 month (30 days)",
        "entries": "Single",
        "feeNote": "The fee appears on evisa.gov.tr only after you select your nationality, and it could not be retrieved from the official portal. Secondary sources cite about USD 60. Use only evisa.gov.tr, not reseller sites."
      }
    ],
    "documents": [
      "Visa application form, filled and printed at the Anatolia centre, with two recent 50mm x 60mm colour biometric photos on a white background.",
      "Passport valid 180 days beyond travel (365 days for multiple entry) with at least 2 blank pages back to back, plus copies of the bio page and used pages of current and old passports (last 5 years).",
      "Police report with a notarised English translation if an old passport is lost.",
      "Typed one-page cover letter explaining the purpose, dates, places, who pays, companions and earlier visits to Türkiye (on business letterhead for businesspeople; head of family for families).",
      "NADRA Family Registration Certificate (FRC), or a marriage registration certificate for couples married within the last 90 days.",
      "Handwritten interview form, completed at the centre by every applicant aged 18 or over.",
      "Original bank statement for at least the last 3 months, stamped and signed by the bank and dated within 30 days, plus a bank account maintenance certificate.",
      "Proof of income: salary slips, FBR tax return, NTN or Active Taxpayer certificate.",
      "Employees: original job letter on company letterhead (dated within 30 days) with the last 3 months' salary slips. Government employees: leave/NOC. Retired: pension proof.",
      "Business owners: business letterhead, NTN, partnership deed, SECP or Form 29, chamber certificate and licences as applicable.",
      "Sponsored applicants: sponsor affidavit on stamp paper with CNIC copy, proof of the sponsor's income and bank statements. Overseas sponsors need their letter attested by a Pakistani mission or notarised.",
      "Minors: parents' consent/NOC on notarised stamp paper and guardianship papers where applicable.",
      "Proof of accommodation (hotel booking, or a notarised invitation from the host with ID copy) and a return ticket reservation. Do not buy paid tickets or hotels before the visa is issued.",
      "Business visas also need a notarised invitation letter from the Turkish company and proof of that company's registration (tax/trade registry or chamber membership), plus a Pakistani chamber certificate and recommendation letter.",
      "Mandatory travel health insurance covering at least USD 60,000 including repatriation, in fixed 3-, 6- or 12-month plans. Only the embassy-approved insurer at Anatolia centres is accepted.",
      "e-Visa applicants: a valid Schengen, US, UK or Irish visa or residence permit, a passport and online card payment at evisa.gov.tr."
    ],
    "notes": [
      "Ordinary Pakistani passport holders need a visa. Official passport holders are visa-exempt for up to 90 days.",
      "Sticker visa applications are accepted only through the embassy-authorised Anatolia Travel Services (DTV) centres: Islamabad, Lahore, Karachi, Peshawar, Sialkot, Gujranwala, Faisalabad and Hyderabad.",
      "Since 11 March 2026 you must apply at the centre for your province of work or CNIC address: Islamabad/Peshawar for Islamabad, Rawalpindi, KP and AJK; the Punjab centres for Punjab; Karachi/Hyderabad for Sindh and Balochistan.",
      "Centres are open 09:00 to 15:00, Monday to Friday. Biometrics are mandatory from age 12, so applicants must attend in person.",
      "Travel dates must be at least 15 days and at most 90 days after submission. There is no fast-track service.",
      "Anyone refused a Türkiye visa within the last 6 months cannot apply for a new sticker visa.",
      "Submitted documents are not returned. Forged documents are referred to Pakistan's Ministry of Foreign Affairs for legal action.",
      "A Canadian visa or residence permit does not qualify for the e-Visa.",
      "Fees are paid only in PKR cash at the centre. All fees and insurance are non-refundable."
    ],
    "sources": [
      "https://www.anatoliatravelservices.com/en/turkiye-visa-fee-structure.html",
      "https://www.anatoliatravelservices.com/ntrfiles/Turkiye-Visa-Fee-Structure.pdf",
      "https://www.anatoliatravelservices.com/en/turkiye-important-information.html",
      "https://www.anatoliatravelservices.com/en/turkiye-frequently-asked-questions.html",
      "https://www.anatoliatravelservices.com/en/travel-health-insurance.html",
      "https://www.anatoliatravelservices.com/en/turkiye-checklists-forms.html",
      "https://www.anatoliatravelservices.com/ntrfiles/checklist-form-tourism.pdf",
      "https://www.anatoliatravelservices.com/ntrfiles/checklist-form-business.pdf",
      "https://islamabad-emb.mfa.gov.tr/Mission/ShowAnnouncement/416697",
      "https://www.visa-requirements.io/visa-requirements/turkiye/fees/",
      "https://arynews.tv/turkey-single-entry-multiple-entry-visa-fee-in-pakistan-2026",
      "https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa",
      "https://www.mfa.gov.tr/frequently-asked-questions.en.mfa",
      "https://www.evisa.gov.tr/",
      "https://blog.wego.com/turkey-visa-for-pakistanis/"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "sticker-visa-anatolia",
        "name": "Sticker visa through Anatolia (DTV) visa centres",
        "kind": "Embassy visa",
        "summary": "Ordinary Pakistani passport holders need a visa for Türkiye. Most apply for a sticker visa through the embassy-authorised Anatolia Travel Services centres, giving biometrics in person.",
        "requiresAny": [],
        "conditions": [
          "Apply at the centre for the province of your work or CNIC address",
          "Submit 15 days to 3 months before travel (business: 30 days to 3 months recommended); no fast track",
          "Anyone refused a Türkiye visa in the last 6 months cannot apply again until 6 months have passed",
          "Biometrics are mandatory from age 12; every applicant aged 18+ fills in an interview form at the centre"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See each sticker visa type. Paid in PKR cash at the centre; non-refundable. Mandatory travel health insurance is bought at the centre.",
        "stay": "Maximum 90 days in any 180 days, as endorsed",
        "validity": "3, 6 or 12 months depending on the visa bought",
        "processing": "No fixed time; all applications need Ministry approval in Türkiye",
        "howToApply": "Visit an Anatolia centre (Islamabad, Lahore, Karachi, Peshawar, Sialkot, Gujranwala, Faisalabad or Hyderabad), where the form is filled in and printed for you, and submit documents and biometrics, Monday to Friday 09:00 to 15:00."
      },
      {
        "id": "conditional-evisa",
        "name": "Conditional e-Visa (with a Schengen, US, UK or Irish visa or residence permit)",
        "kind": "eVisa",
        "summary": "Türkiye's Foreign Ministry says ordinary Pakistani passport holders with a valid Schengen, US, UK or Irish visa or residence permit may get a one-month single-entry e-Visa online.",
        "requiresAny": [
          "SCHENGEN_VISA",
          "US_VISA",
          "UK_VISA",
          "IRELAND_VISA",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "The supporting visa or residence permit must be valid on the day you enter Türkiye",
          "EU residence permits qualify only if issued by a Schengen member state (or Ireland)",
          "Canadian, GCC and other visas or residence permits do not qualify",
          "Unconfirmed from the official portal: secondary sources say electronic visas/e-residence permits are not accepted as the supporting document, and that a return ticket, hotel booking and about USD 50 per day may be checked. The exact conditions show on evisa.gov.tr after you choose Pakistan"
        ],
        "fee": null,
        "feeNote": "Shown on evisa.gov.tr after selecting your nationality; not confirmed from the official portal (secondary sources cite about USD 50-60). Use only evisa.gov.tr.",
        "stay": "Up to 30 days",
        "validity": "As stated on the e-Visa, single entry",
        "processing": "Online; usually issued quickly after payment",
        "howToApply": "Apply and pay by card on the official site evisa.gov.tr, then print the e-Visa and carry it with your supporting visa or permit.",
        "documents": [
          {
            "name": "Passport",
            "detail": "Ordinary Pakistani passport"
          },
          {
            "name": "Supporting visa or residence permit",
            "detail": "Valid Schengen, US, UK or Irish visa or residence permit, valid on the date of entry"
          },
          {
            "name": "Payment card",
            "detail": "Credit or debit card for online payment"
          }
        ]
      },
      {
        "id": "airside-transit",
        "name": "Airside transit without a visa",
        "kind": "Visa-free",
        "summary": "Türkiye's Foreign Ministry says you do not need a transit visa if you do not leave the airport transit lounge.",
        "requiresAny": [],
        "conditions": [
          "You must stay in the international transit area of the airport",
          "Leaving the airport (city tour or overnight stay outside) needs a visa obtained in advance"
        ],
        "fee": {
          "amount": 0,
          "currency": "TRY"
        },
        "feeNote": "No visa or fee.",
        "stay": "Transit area only",
        "validity": "For the connection only",
        "howToApply": "No application. Book a through-ticket and confirm with your airline.",
        "documents": [
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Unimpaired passport valid 180 days beyond travel (single entry) or 365 days (multiple entry), with at least 2 blank visa pages back to back or 4 face to face"
          },
          {
            "name": "Passport copies",
            "detail": "Copies of the bio-data page and all used pages of current and old passports (last 5 years of travel), on A4 paper"
          },
          {
            "name": "Lost old passport",
            "detail": "Police report with a notarised English translation"
          },
          {
            "name": "Family Registration Certificate",
            "detail": "NADRA FRC (with spouse and children if married; with siblings if single), or a marriage registration certificate if married within the last 90 days"
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Visa application form",
            "detail": "Filled in and printed at the Anatolia centre from the details you give; check and sign it"
          },
          {
            "name": "Photos",
            "detail": "Two recent coloured biometric photos, 50mm x 60mm, white background"
          },
          {
            "name": "Interview form",
            "detail": "Filled in personally at the centre by every applicant aged 18 or over; leave no question unanswered"
          },
          {
            "name": "Cover letter",
            "detail": "Typed one-page A4 letter (mandatory for 18+): purpose, travel dates, places, who pays, companions and previous visits to Türkiye. Businesspeople use business letterhead; families need one from the head of family listing members' names, passport numbers and relationships"
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "Original statement for at least the last 3 months (employees: salary account; businesspeople: company and personal), A4, signed and stamped by the bank, dated within 30 days of submission"
          },
          {
            "name": "Account maintenance certificate",
            "detail": "Signed and stamped by your bank"
          },
          {
            "name": "Proof of income",
            "detail": "Salary slips, FBR tax return (last year), NTN (personal/business) or Active Taxpayer certificate"
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees",
            "detail": "Original job letter on company letterhead, signed by the employer with name and contact number, stating title, duration and city of employment and how salary is paid; dated within 30 days; plus last 3 months' salary slips"
          },
          {
            "name": "Government employees / retired",
            "detail": "Ex-Pakistan leave or NOC; retirement or pension proof if applicable"
          },
          {
            "name": "Business owners",
            "detail": "Business letterhead, NTN, partnership deed, SECP certificate / Form 29 / Memorandum of Association, valid chamber certificate, and any licences (e.g. DTS, DRA, Food Authority)"
          },
          {
            "name": "Professionals",
            "detail": "Professional qualification certificate (e.g. PMDC, Engineering Council, Bar) or valid skill certificate"
          },
          {
            "name": "Students",
            "detail": "Original bonafide letter, fee challan or student card copy confirming enrolment"
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Accommodation proof",
            "detail": "Hotel reservation, or a notarised invitation from the host with ID copy and residence/lease documents. Do not pay for hotels before the visa is issued"
          },
          {
            "name": "Return ticket reservation",
            "detail": "Return or onward (transit) air ticket reservation. Do not buy tickets before the visa"
          },
          {
            "name": "Travel health insurance",
            "detail": "Mandatory: at least USD 60,000 cover including repatriation, fixed 3, 6 or 12 months, bought only from the embassy-approved insurer at Anatolia centres"
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Sponsor affidavit",
            "detail": "Affidavit on stamp paper covering your expenses, with sponsor's CNIC copy and proof of income (letterhead/NTN, tax return, property deed, employment letter, salary slip, pension or foreign remittance)"
          },
          {
            "name": "Sponsor bank statement",
            "detail": "At least 3 months, A4, signed and stamped, dated within 30 days"
          },
          {
            "name": "Sponsor living abroad",
            "detail": "Sponsorship letter attested by a Pakistani mission or the sponsor's employer organisation, or notarised by a legal firm; typed, no handwritten edits"
          },
          {
            "name": "Company sponsor (Pakistan)",
            "detail": "Cover letter from the company with registration documents, 3 months' company bank statement, last tax return and NTN"
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parents travelling with child",
            "detail": "Signed declaration on plain paper for NOC and sponsorship"
          },
          {
            "name": "One parent not travelling",
            "detail": "NOC from that parent on notarised stamp paper; if a parent has died, an FRC showing this"
          },
          {
            "name": "Separated/divorced/widowed parents",
            "detail": "Guardianship papers permitting the child to travel abroad; a guardian adds a written consent and sponsorship declaration with CNIC copy"
          },
          {
            "name": "Parents living abroad",
            "detail": "Consent letter with passport/ID copies, attested by a Pakistani mission or the parent's employer, or notarised; typed"
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Companion's documents",
            "detail": "If you travel with someone who already holds a Türkiye visa, residence permit or official passport, a copy of that document and their passport"
          },
          {
            "name": "Third-country appointment",
            "detail": "If you will visit another country's mission in Türkiye, a printout of the appointment letter"
          },
          {
            "name": "Documents not returned",
            "detail": "Submitted documents are kept; forged documents are reported to Pakistan's Ministry of Foreign Affairs"
          }
        ]
      }
    ],
    "typeExtras": {
      "Sticker Visa – Business, Single Entry": [
        {
          "name": "Notarised invitation letter",
          "detail": "From the inviting Turkish company/organisation/person, with your details, signed by an authorised person with contact details"
        },
        {
          "name": "Turkish company proof",
          "detail": "Tax registration, trade registry or Chamber of Commerce membership of the inviting company"
        },
        {
          "name": "Pakistani chamber documents",
          "detail": "Certificate of the Chamber of Commerce and recommendation letter (for companies in Pakistan)"
        }
      ],
      "Sticker Visa – Multiple Entry (12 months)": [
        {
          "name": "Passport validity",
          "detail": "Valid at least 365 days beyond the travel date"
        }
      ],
      "Sticker Visa – Transit (single / double)": [
        {
          "name": "Onward travel",
          "detail": "Transit air ticket reservation to your next destination. Umrah transit applications are currently suspended"
        }
      ],
      "Conditional e-Visa (evisa.gov.tr)": [
        {
          "name": "Supporting visa or permit",
          "detail": "Valid Schengen, US, UK or Irish visa or residence permit; Canadian and GCC documents do not qualify"
        }
      ]
    }
  },
  {
    "slug": "georgia",
    "kind": "eVisa",
    "processing": "At least 5 working days for a decision on the e-Visa application",
    "types": [
      {
        "name": "e-Visa – Tourism",
        "purpose": "Tourism and leisure (short stay under 90 days)",
        "fee": {
          "amount": 20,
          "currency": "USD"
        },
        "validity": "As stated on the e-Visa",
        "stay": "As stated on the e-Visa (short stay, under 90 days)",
        "entries": "Single",
        "feeNote": "USD 20 consular fee plus a 2% service fee, paid by Visa or Mastercard within 5 hours of the notification email. After paying, you must also complete DuVerify verification within 24 hours, which costs an extra USD 15 per applicant. All fees are non-refundable. Each traveller, including children, needs a separate e-Visa.",
        "processing": "At least 5 working days"
      },
      {
        "name": "e-Visa – Visiting friends and relatives",
        "purpose": "Visiting family or friends in Georgia",
        "fee": {
          "amount": 20,
          "currency": "USD"
        },
        "validity": "As stated on the e-Visa",
        "stay": "As stated on the e-Visa (short stay, under 90 days)",
        "entries": "Single",
        "feeNote": "USD 20 + 2% service fee, plus USD 15 for DuVerify. Non-refundable."
      },
      {
        "name": "e-Visa – Business/Professional",
        "purpose": "Short business or professional visits",
        "fee": {
          "amount": 20,
          "currency": "USD"
        },
        "validity": "As stated on the e-Visa",
        "stay": "As stated on the e-Visa (short stay, under 90 days)",
        "entries": "Single",
        "feeNote": "USD 20 + 2% service fee, plus USD 15 for DuVerify. Non-refundable."
      },
      {
        "name": "Visa-free entry with a qualifying visa or residence permit",
        "purpose": "Short visits by Pakistanis holding a valid visa or residence permit of a listed country, e.g. USA, UK, Schengen/EU states, Canada, Japan, Korea, Australia, New Zealand, Israel or GCC states",
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "validity": "The qualifying visa or permit must be valid on the day of entry",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Multiple",
        "feeNote": "No Georgian visa or fee. Since the April 2025 amendment, Pakistanis using a Gulf (GCC) visa or residence permit need it to be valid for at least one year on the day of entry."
      }
    ],
    "documents": [
      "Passport issued within the last 10 years, valid at least 3 months beyond the e-Visa's validity, with at least 2 blank pages and no damage.",
      "Recent photo (taken within 6 months, facing the camera, plain background).",
      "Passport scan as a single PDF.",
      "Copy of any supporting visa or residence permit, if held.",
      "Return flight ticket reservation.",
      "Proof of accommodation for the whole stay (hotel booking, rental agreement or property document).",
      "Travel/health insurance covering the whole stay and valid throughout Georgia.",
      "Proof of financial means: bank statement for the last 3 months, an employer reference with position and income, a property document, or a signed sponsor letter.",
      "Proof of travel purpose, such as an invitation letter or a letter from the nominating organisation.",
      "All documents must be in English or Georgian.",
      "Visa or Mastercard to pay the fee (the card need not be in your name).",
      "Carry the printed e-Visa, insurance, accommodation proof and proof of funds at the border."
    ],
    "notes": [
      "Pakistani citizens can apply online at evisa.gov.ge. Apply only from outside Georgia.",
      "The verification email expires after 1 hour, and the fee must be paid within 5 hours or the application is cancelled.",
      "Mistakes cannot be corrected after submission; you must submit a new application. Refused or unused e-Visa fees are not refunded.",
      "The e-Visa is checked at the border. False information makes it invalid and leads to refused entry.",
      "Border officers may ask for health/accident insurance covering the whole stay and can refuse entry without it.",
      "Pakistan is one of 17 countries whose citizens need any GCC visa or residence permit to be valid for at least 1 year to use it for visa-free entry (rule in force since May 2025).",
      "No visa is needed if you stay in the international transit area."
    ],
    "sources": [
      "https://www.evisa.gov.ge/GeoVisa/en/VisaApp",
      "https://www.evisa.gov.ge/GeoVisa/en/Home/FAQ",
      "https://www.evisa.gov.ge/GeoVisa/en/Home/AboutVisa",
      "https://matsne.gov.ge/en/document/view/2867377",
      "https://oc-media.org/georgia-tightens-entry-rules-for-citizens-of-17-countries",
      "https://georgiatoday.ge/citizens-of-17-more-countries-granted-visa-free-entry-to-georgia/"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "e-visa",
        "name": "Georgian e-Visa (evisa.gov.ge)",
        "kind": "eVisa",
        "summary": "Pakistanis without a qualifying foreign visa or residence permit apply online for a Georgian e-Visa. It gives the same right of entry as a sticker visa and is checked at the border.",
        "requiresAny": [],
        "conditions": [
          "Apply from outside Georgia; each traveller, including children, needs a separate e-Visa on their own passport",
          "Verify your email within 1 hour and pay within 5 hours of the notification, or the application is cancelled",
          "Mistakes cannot be corrected; submit a new application",
          "Carry proof of purpose, accommodation, insurance and funds at the border"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See each e-Visa type (USD 20 + 2% service fee; non-refundable).",
        "stay": "Short stay, as stated on the e-Visa",
        "validity": "As stated on the e-Visa",
        "processing": "At least 5 working days",
        "howToApply": "Apply in English on evisa.gov.ge, upload your passport scan and photo, pay by Visa or Mastercard (card need not be yours), then print the e-Visa."
      },
      {
        "id": "visa-free-with-visa-or-permit",
        "name": "Visa-free entry with a visa or residence permit of a listed country",
        "kind": "Visa-free",
        "summary": "Under Georgian Government Ordinance No. 256, holders of a valid visa or residence permit from any of 50 listed countries can enter Georgia without a visa for up to 90 days in any 180 days. The list includes the US, UK, Schengen/EU states, Ireland, Canada, Australia, New Zealand, Japan and South Korea.",
        "requiresAny": [
          "US_VISA",
          "UK_VISA",
          "SCHENGEN_VISA",
          "CANADA_VISA",
          "AUSTRALIA_VISA",
          "NZ_VISA",
          "JAPAN_VISA",
          "IRELAND_VISA",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "The visa or residence permit must be valid on the day of entry",
          "Also accepted: South Korea, Israel, Iceland, Norway, Switzerland, Liechtenstein and listed overseas territories",
          "Carry proof of accommodation, funds and travel/health insurance; border officers decide on entry"
        ],
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "feeNote": "No Georgian visa or fee.",
        "stay": "Up to 90 days in any 180 days",
        "validity": "While the qualifying visa or permit is valid",
        "howToApply": "No application. Show your passport with the qualifying visa or residence permit at the border.",
        "documents": [
          {
            "name": "Passport",
            "detail": "Valid Pakistani passport"
          },
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Valid on the day of entry, from one of the 50 listed countries"
          }
        ]
      },
      {
        "id": "visa-free-gcc",
        "name": "Visa-free entry with a GCC visa or residence permit (1-year rule)",
        "kind": "Visa-free",
        "summary": "Visas and residence permits of the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain are on Georgia's list, but since 16 May 2025 Pakistanis (one of 17 listed nationalities) can use one only if it is valid for at least one year on the day of entry.",
        "requiresAny": [
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "The GCC multiple-entry visa or residence permit must be valid for at least 1 year on the day you cross the Georgian border",
          "Does not apply if you also hold a valid visa or permit from a non-GCC listed country"
        ],
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "feeNote": "No Georgian visa or fee.",
        "stay": "Up to 90 days in any 180 days",
        "validity": "While the GCC permit is valid",
        "howToApply": "No application. Show your passport and GCC residence permit (e.g. UAE Emirates ID/residence, Saudi iqama) at the border.",
        "documents": [
          {
            "name": "Passport",
            "detail": "Valid Pakistani passport"
          },
          {
            "name": "GCC residence permit or visa",
            "detail": "Valid for at least 1 more year on the day of entry"
          }
        ]
      },
      {
        "id": "airside-transit",
        "name": "Airside transit without a visa",
        "kind": "Visa-free",
        "summary": "The e-Visa portal says no visa is needed if you do not leave the international transit area.",
        "requiresAny": [],
        "conditions": [
          "You must stay in the international transit area"
        ],
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "feeNote": "No visa or fee.",
        "stay": "Transit area only",
        "validity": "For the connection only",
        "howToApply": "No application.",
        "documents": [
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Issued within the last 10 years, valid at least 3 months beyond the e-Visa's validity, with at least 2 blank pages, undamaged and with no unofficial marks"
          },
          {
            "name": "Passport scan",
            "detail": "Scan of the data page, uploaded in the application"
          },
          {
            "name": "Supporting visa or permit (if any)",
            "detail": "Details/copy of any other visa or residence permit you hold; leave the section blank if none"
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application",
            "detail": "Filled in English only. Middle name goes in the given-name field; a single name goes in the surname field"
          },
          {
            "name": "Photo",
            "detail": "Taken within 6 months, facing the camera, head 50-70% of image height, plain background; head covering only for daily religious use with full face visible; no copied ID photos; a child must be alone in the photo"
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Proof of funds",
            "detail": "Any of: bank statement for the past 3 months, employer reference stating position and income, property document, or a sponsor letter"
          },
          {
            "name": "Payment card",
            "detail": "Visa or Mastercard for the fee (need not be in your name)"
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employer reference",
            "detail": "Letter stating your position and income (can serve as proof of funds)"
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Proof of accommodation",
            "detail": "Hotel booking or rental agreement for the entire stay, or a property document"
          },
          {
            "name": "Travel/health insurance",
            "detail": "Must cover health costs and death for the whole stay and be valid throughout Georgia; border officers may refuse entry without it"
          },
          {
            "name": "Return ticket",
            "detail": "Return flight reservation"
          },
          {
            "name": "Proof of purpose",
            "detail": "Invitation, letter from a nominating institution/organisation, or other document showing the purpose of the trip"
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Sponsor letter",
            "detail": "Dated and signed, with sponsor's full name, address, contact details, relationship to you, destination and duration, and the costs they will cover"
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Separate passport and e-Visa",
            "detail": "A child included in a parent's passport needs their own passport and own e-Visa application"
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Language",
            "detail": "All documents in English or Georgian"
          },
          {
            "name": "At the border",
            "detail": "Carry the printed e-Visa, passport, proof of purpose, accommodation, insurance and funds"
          }
        ]
      }
    ],
    "typeExtras": {
      "e-Visa – Visiting friends and relatives": [
        {
          "name": "Invitation / host details",
          "detail": "Invitation from your host and, if they pay, a sponsor letter with the details listed above"
        }
      ],
      "e-Visa – Business/Professional": [
        {
          "name": "Invitation or nomination letter",
          "detail": "From the Georgian company or the organisation sending you"
        }
      ],
      "Visa-free entry with a qualifying visa or residence permit": [
        {
          "name": "Qualifying visa or permit",
          "detail": "Valid on the day of entry; a GCC visa/permit must be valid for at least 1 year for Pakistanis"
        }
      ]
    }
  },
  {
    "slug": "azerbaijan",
    "kind": "eVisa",
    "processing": "Standard ASAN e-Visa within 3 working days; urgent e-Visa within about 3 hours",
    "types": [
      {
        "name": "ASAN e-Visa – Standard",
        "purpose": "Tourism, visiting friends and family, or short business visits",
        "fee": {
          "amount": 20,
          "currency": "USD"
        },
        "validity": "90 days from issue (entry must be made within this period)",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "USD 20 state fee, consistent across Azerbaijani embassy pages and 2026 reports. The ASAN portal adds a service fee that sources report differently (USD 5 to USD 9, giving a total of USD 25 to USD 29). The official portal (evisa.gov.az) could not be accessed to confirm it. Non-refundable.",
        "processing": "Within 3 working days"
      },
      {
        "name": "ASAN e-Visa – Urgent",
        "purpose": "Same as standard e-Visa, with fast-track processing",
        "fee": null,
        "validity": "90 days from issue",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "Not confirmed from an official source. Reports differ: USD 50 total (ARY News, Jan 2026; also an older Azerbaijani embassy page) versus USD 60 total (USD 55 state fee + USD 5 service; Wego, Apr 2026). Confirm on evisa.gov.az at the time of applying.",
        "processing": "About 3 hours (reports say 3 to 5 hours)"
      }
    ],
    "documents": [
      "Passport valid for at least 3 months beyond the planned departure date from Azerbaijan.",
      "Online application at evisa.gov.az (ASAN Visa) with a verified email address.",
      "Name and address of your accommodation (hotel) in Azerbaijan.",
      "Visa, Mastercard or UnionPay card for payment (the card need not be in your name).",
      "Printed copy of the issued e-Visa to show on arrival.",
      "Return or onward ticket and proof of funds, recommended in case they are asked for at the border."
    ],
    "notes": [
      "Pakistani citizens have been eligible for the ASAN e-Visa since 2022. Apply only on the official portal (evisa.gov.az) and avoid third-party resellers.",
      "The e-Visa covers short visits only. Work, study and long-term business visas must be applied for at the Embassy of Azerbaijan in Islamabad.",
      "If you stay more than 15 days, you must register your address with the State Migration Service. Hotels usually do this; confirm with yours.",
      "Visa fees are non-refundable, even if the application is refused.",
      "The embassy's sticker tourist visa (USD 20 for Pakistani citizens, per the embassy page) is an alternative, but most travellers use the e-Visa."
    ],
    "sources": [
      "https://islamabad.mfa.gov.az/en/content/119/tourist-visa",
      "https://washington.mfa.gov.az/en/content/203/e-visa",
      "https://arynews.tv/azerbaijan-visit-visa-fee-in-pakistan-january-2026-update",
      "https://blog.wego.com/azerbaijan-e-visa/",
      "https://report.az/en/amp/foreign-politics/azerbaijan-launches-e-visa-service-for-pakistani-citizens",
      "https://evisa.gov.az/en/apply-faq",
      "https://evisa.gov.az/en/information",
      "https://ottawa.mfa.gov.az/en/content/136/tourist-visa",
      "https://islamabad.mfa.gov.az/en/content/115/private-visit-visa",
      "https://islamabad.mfa.gov.az/en/content/112/isguzar-viza",
      "https://islamabad.mfa.gov.az/en/content/70/visa",
      "https://www.islamabad.mfa.gov.az/en/category/state-fee",
      "https://islamabad.mfa.gov.az/en/category/documents-required-for-visa-issuance/sexsi-sefer-vizasi",
      "https://migration.gov.az/content/pdf/60ed89e2411a5_M%C9%99c%C9%99ll%C9%99%20%C4%B0ngilis.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "asan-e-visa",
        "name": "ASAN e-Visa (evisa.gov.az)",
        "kind": "eVisa",
        "summary": "Pakistani citizens can get a single-entry ASAN e-Visa online for tourism, family/friend visits or short business trips, with a standard (3 working days) or urgent (about 3 hours) option.",
        "requiresAny": [],
        "conditions": [
          "Passport must be valid at least 3 months beyond the e-Visa's expiry date",
          "Single entry, stay up to 30 days",
          "Register your address with the State Migration Service if you stay longer than the threshold (the e-Visa FAQ says more than 10 days; embassy pages say more than 15 days). Hotels usually do this"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See each e-Visa type. Non-refundable.",
        "stay": "Up to 30 days",
        "validity": "90 days from issue",
        "processing": "Standard: within 3 working days. Urgent: within about 3 hours",
        "howToApply": "Apply only on the official portal evisa.gov.az with a verified email, pay by card (Visa, Mastercard or UnionPay), then print the e-Visa to show on arrival."
      },
      {
        "id": "embassy-sticker-visa",
        "name": "Visa from the Azerbaijan Embassy in Islamabad",
        "kind": "Embassy visa",
        "summary": "For longer stays, multiple entries or purposes the e-Visa does not cover (for example a private visit on invitation), apply at the Embassy of Azerbaijan in Islamabad through its electronic appointment portal.",
        "requiresAny": [],
        "conditions": [
          "Since 1 May 2024 applications are accepted only through the appointment portal appointment.mfa.gov.az (no service charge), except extraordinary cases",
          "Applicants attend the Embassy in person",
          "Private visit visa: on invitation of an Azerbaijani citizen or a foreigner permanently living in Azerbaijan",
          "Business visa: the Embassy describes it as issued on the basis of an application by Azerbaijani government authorities",
          "The Embassy may ask for documents not on its list"
        ],
        "fee": null,
        "feeNote": "The Embassy lists USD 20 for Pakistani citizens for single-entry visas and USD 200 (instead of USD 350) for multiple-entry visas.",
        "stay": "As endorsed on the visa",
        "validity": "As issued",
        "processing": "Not stated by the Embassy",
        "howToApply": "Book and submit through appointment.mfa.gov.az, then attend the Embassy in Islamabad with your documents.",
        "documents": [
          {
            "name": "Passport and copy",
            "detail": "Valid at least 3 months beyond your planned departure from Azerbaijan"
          },
          {
            "name": "Photos",
            "detail": "Two passport-size photos"
          },
          {
            "name": "Invitation (private visit)",
            "detail": "From the Azerbaijani citizen or permanent resident inviting you"
          },
          {
            "name": "Other documents",
            "detail": "Unconfirmed from the Embassy's own pages (site unreachable): secondary sources list hotel booking, return air tickets, health insurance and proof of funds for tourist visas"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid at least 3 months beyond the expiry date of the e-Visa; scanned/entered in the online form"
          },
          {
            "name": "Separate e-Visa per person",
            "detail": "Each traveller, including children, needs their own e-Visa"
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application",
            "detail": "Completed on evisa.gov.az with a verified email address; check all passport details carefully before paying"
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Payment card",
            "detail": "Visa, Mastercard or UnionPay; the card need not be in your name"
          },
          {
            "name": "Proof of funds",
            "detail": "Not required for the online application, but carry it in case border officers ask"
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Accommodation address",
            "detail": "Name and address of your hotel or place of stay in Azerbaijan, entered in the application"
          },
          {
            "name": "Return or onward ticket",
            "detail": "Carry it for the border"
          },
          {
            "name": "Printed e-Visa",
            "detail": "Print the issued e-Visa and show it on arrival"
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Travel consent (unconfirmed)",
            "detail": "Azerbaijani embassy pages elsewhere ask minors travelling without a parent for a notarised birth certificate copy, parents' permission and their ID copies. Not confirmed for e-Visa applicants from Pakistan"
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Address registration",
            "detail": "Register with the State Migration Service if you stay past the registration threshold (10 or 15 days; sources differ). Hotels usually do it"
          },
          {
            "name": "Official portal only",
            "detail": "Use evisa.gov.az, not reseller websites; fees are non-refundable"
          }
        ]
      }
    ],
    "typeExtras": {}
  },
  {
    "slug": "schengen",
    "kind": "Embassy visa",
    "processing": "15 calendar days as standard; up to 45 days in individual cases",
    "types": [
      {
        "name": "Schengen C visa: Tourism",
        "purpose": "Holiday, sightseeing or an organised tour in the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Service-centre charges (VFS/TLS/BLS/GVCW) are extra and vary by country; see the individual country entries."
      },
      {
        "name": "Schengen C visa: Visiting family or friends",
        "purpose": "Visiting relatives or friends who live in the Schengen country",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Service-centre charges (VFS/TLS/BLS/GVCW) are extra and vary by country; see the individual country entries."
      },
      {
        "name": "Schengen C visa: Business",
        "purpose": "Meetings, trade fairs, conferences or other business visits (no paid work)",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Service-centre charges (VFS/TLS/BLS/GVCW) are extra and vary by country; see the individual country entries."
      },
      {
        "name": "Schengen C visa: Multiple entry (frequent travellers)",
        "purpose": "Repeat visits for tourism, family or business by applicants with a good visa history",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "1 year, then 2 years, then 5 years under the Visa Code cascade (Art. 24(2)) for applicants who have lawfully used earlier visas",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Multiple",
        "feeNote": "Same fee as a single-entry visa. Multiple entry is at the consulate's discretion; asking for it does not guarantee it. Service-centre charges (VFS/TLS/BLS/GVCW) are extra and vary by country; see the individual country entries."
      },
      {
        "name": "Airport transit visa (A visa)",
        "purpose": "Changing flights in the international transit area of a Schengen airport without entering the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Covers the transit dates",
        "stay": "International transit area only; holder may not leave the airport",
        "entries": "Single",
        "feeNote": "Pakistan is on the EU common list of nationalities that need an airport transit visa. Not needed if you hold a valid visa or residence permit for a Schengen/EU state, Canada, Japan or the USA (Visa Code Art. 3(5)). Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024).  Service-centre charges (VFS/TLS/BLS/GVCW) are extra and vary by country; see the individual country entries."
      }
    ],
    "documents": [
      "Schengen visa application form, fully completed and signed (a parent signs for a minor).",
      "Pakistani passport issued within the last 10 years, valid at least 3 months after leaving the Schengen area, with at least 2 blank pages.",
      "Copies of the passport data page, previous Schengen/UK/US/Canada visas and entry-exit stamps; old passports if any.",
      "Recent ICAO-standard colour passport photo (35x45 mm, white or light background).",
      "Travel medical insurance covering at least EUR 30,000 for emergency treatment and repatriation, valid in all Schengen states for the whole stay.",
      "Copy of CNIC.",
      "NADRA Family Registration Certificate (FRC) in English.",
      "Return flight reservation (do not buy the ticket before the visa is issued).",
      "Hotel booking or other proof of accommodation for the whole stay, or an invitation and accommodation proof from the host.",
      "Personal bank statements for the last 3 to 6 months, stamped and signed by the bank.",
      "FBR income tax returns (usually last 2 years) and proof of NTN.",
      "Employees: employment letter/NOC approving leave, salary slips for the last 3 months; business owners: company registration and company bank statements; students: enrolment letter; retirees: pension statements.",
      "Cover letter explaining the purpose and itinerary of the trip.",
      "Copies of any previous visa refusals.",
      "Minors: birth certificate (FRC), both parents' consent and copies of parents' CNIC/passports if travelling without one or both parents.",
      "Business trips: invitation letter from the host company and a letter from the Pakistani employer.",
      "Family/friend visits: invitation letter from the host with copy of the host's passport or residence permit, and proof of relationship.",
      "Biometrics: 10 fingerprints taken in person unless given for a Schengen visa in the last 59 months; children under 12 are exempt from fingerprints.",
      "Airport transit: visa or permit for the final destination and onward ticket."
    ],
    "notes": [
      "Apply to the consulate of the country that is your main destination (longest stay); if stays are equal, apply to the country you enter first.",
      "Apply no earlier than 6 months and normally no later than 15 days before travel; appointments in Pakistan are often scarce, so apply early.",
      "Decision normally within 15 calendar days; can be extended to 45 days if more documents or consultation are needed.",
      "The visa fee and the service-centre charge are non-refundable if the visa is refused.",
      "Book appointments only through the official embassy or outsourcing-partner website; embassies warn that no agent can sell appointments.",
      "A visa does not guarantee entry; border guards can ask for proof of purpose, funds and accommodation.",
      "Schengen short-stay fee is EUR 90 for adults since 11 June 2024 (was EUR 80). No 2026 change found; the EUR 120 'higher fee' under Visa Code Art. 25a does not currently apply to Pakistan.",
      "Pakistani nationals need an airport transit (A) visa even when only changing planes in a Schengen airport, unless they hold a valid visa or residence permit for a Schengen/EU state, Canada, Japan or the USA.",
      "Fees are charged in PKR at the mission's current exchange rate, so the rupee amount changes every few months.",
      "The EU Entry/Exit System (EES) registers fingerprints and a facial image at the Schengen border on first entry.",
      "Schengen C visas are for non-work visits only; work, study over 90 days and residence need national D visas (not covered here)."
    ],
    "sources": [
      "https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en",
      "https://www.auswaertiges-amt.de/en/-/2658682",
      "https://pakistan.diplo.de/pk-en/service/2208622-2208622",
      "https://www.netherlandsworldwide.nl/consular-fees/pakistan",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf",
      "https://eur-lex.europa.eu/eli/reg/2009/810/2024-06-11",
      "https://eur-lex.europa.eu/eli/reg/2012/154/oj",
      "https://www.nyidanmark.dk/-/media/Files/US/Lovstof/Visumkodeks/Visumhaandbogen/annex_18.pdf",
      "https://pakistan.diplo.de/pk-en/service/4-transit-visa-seite-1673124",
      "https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan",
      "https://www.exteriores.gob.es/Embajadas/islamabad/en/ServiciosConsulares/Paginas/Consular/Visados-Schengen.aspx"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "schengen-c-visa",
        "name": "Schengen short-stay (C) visa",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders need a Schengen visa for any visit to the Schengen area. It allows up to 90 days in any 180-day period across the whole Schengen area for tourism, family visits or business (no work).",
        "requiresAny": [],
        "conditions": [
          "the Schengen area must be your main destination (longest stay), or your first point of entry if the time spent in each country is equal.",
          "Apply no earlier than 6 months and no later than 15 calendar days before travel.",
          "You must apply in the consular district where you legally live (in Pakistan, by province as set by the mission)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the visa fee (EUR 90 adult, EUR 45 child 6 to under 12, free under 6). Service-centre charge is extra where an outsourcing partner is used.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate to match the trip; multiple-entry visas of 1 to 5 years can be issued to applicants with a good visa history",
        "processing": "15 calendar days as standard; up to 45 days in individual cases",
        "howToApply": "Apply at the embassy, consulate or official visa centre (VFS, TLS, BLS, GVCW) of the country that is your main destination, using its online form and appointment system."
      },
      {
        "id": "use-existing-schengen-visa",
        "name": "Travel on a valid Schengen visa you already hold",
        "kind": "Visa-free",
        "summary": "A uniform Schengen visa issued by any Schengen state is valid for the whole Schengen area, so a valid visa you already hold can be used to visit the Schengen area without a new application.",
        "requiresAny": [
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The visa must be a uniform Schengen (C) visa valid for all Schengen states; a visa with limited territorial validity (LTV) cannot be used for states it excludes.",
          "The trip dates must fall inside the visa's validity, and the visa must still have entries left (a used single-entry visa cannot be reused).",
          "You must still have days left under the 90-days-in-any-180-days rule.",
          "Border guards can ask for proof of purpose, accommodation, funds and return; travelling for a purpose very different from the one the visa was issued for can lead to questions or refusal of entry."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No new visa fee.",
        "stay": "Whatever remains of the 90 days in any 180-day period, within the visa's validity",
        "validity": "As printed on your existing visa",
        "howToApply": "No application. Carry your passport with the visa, return ticket, accommodation proof, travel insurance and proof of funds for the border check.",
        "documents": [
          {
            "name": "Passport with valid Schengen visa",
            "detail": "Visa must cover the full travel dates and have entries remaining."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Shown on request at the border."
          },
          {
            "name": "Proof of accommodation and funds",
            "detail": "Hotel booking or host's invitation, and bank statement or cash/cards for the stay."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Cover of at least EUR 30,000 for the trip."
          }
        ]
      },
      {
        "id": "schengen-residence-permit",
        "name": "Visa-free visit with a Schengen-state residence permit or long-stay (D) visa",
        "kind": "Visa-free",
        "summary": "Pakistanis who hold a valid residence permit or national long-stay (D) visa issued by a Schengen state can visit the Schengen area without a visa for up to 90 days in any 180-day period.",
        "requiresAny": [
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Only a residence permit or D visa issued by a Schengen state qualifies. A UK or US residence permit, or one issued by Ireland or Cyprus (not full Schengen members), does NOT give visa-free entry.",
          "The permit and your passport must be valid for the whole trip.",
          "Short stay only (no work); maximum 90 days in any 180-day period outside the issuing state."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "While the residence permit or D visa is valid",
        "howToApply": "No application. Travel with your passport and your Schengen residence card or D visa.",
        "documents": [
          {
            "name": "Valid passport",
            "detail": "Valid for the whole stay."
          },
          {
            "name": "Schengen-state residence permit or D visa",
            "detail": "Original card or visa, valid for the whole stay."
          }
        ]
      },
      {
        "id": "airport-transit-without-visa",
        "name": "Airport transit without an airport transit visa",
        "kind": "Visa-free",
        "summary": "Pakistan is on the EU list of nationalities needing an airport transit (A) visa just to change planes, but you are exempt if you hold certain visas or residence permits. You must stay in the international transit area.",
        "requiresAny": [
          "SCHENGEN_VISA",
          "IRELAND_VISA",
          "US_VISA",
          "CANADA_VISA",
          "JAPAN_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Exempt: holders of a valid Schengen visa or a residence permit issued by an EU/Schengen state (Visa Code Art. 3(5)).",
          "Exempt: holders of a valid visa for an EU state not fully in Schengen (e.g. Ireland), an EEA state, Canada, Japan or the USA, when travelling to the issuing country or another third country, or when returning from the issuing country after having used the visa (Visa Code Art. 3(5), as amended by Reg. 154/2012).",
          "Exempt: holders of a residence permit issued by Andorra, Canada, Japan, San Marino or the USA (as listed by the EU).",
          "UK residence permits are not on the EU-wide list; Germany says it also exempts UK residence-permit holders and family members of EU or UK citizens. Check the transit country's own rule.",
          "GCC residence permits do NOT exempt you.",
          "You must not leave the international transit area. Not every airport has one (Germany: generally only Frankfurt and Munich are open 24 hours); changing airports or collecting bags needs a full Schengen C visa."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "International transit area only",
        "validity": "Single transit",
        "howToApply": "No application. Carry the qualifying visa or permit, the onward boarding pass/ticket and the visa for your final destination. The airline will check this before boarding.",
        "documents": [
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Original, valid on the transit date (US/Canada/Japan/Irish visa: only when travelling to or, after use, returning from that country)."
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight from the same airport."
          },
          {
            "name": "Visa or permit for final destination",
            "detail": "If the final destination requires one."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply from your country of residence (GCC, UK, USA or elsewhere)",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad apply for the Schengen visa to the Schengen area's embassy, consulate or visa centre in their country of residence rather than in Pakistan.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be a legal resident of the country where you apply (Visa Code Art. 6); visitors without residence may be refused unless the consulate accepts a justified reason.",
          "Most missions require your residence permit to remain valid for at least 3 months after your planned return; check the local checklist.",
          "Same visa type, fee, insurance and core documents as in Pakistan, plus your residence permit (original and copy); proof of finances usually comes from your country of residence."
        ],
        "fee": null,
        "feeNote": "Same EUR visa fee; the local service-centre charge differs by country.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Usually 15 calendar days; up to 45 days",
        "howToApply": "Book through the official the Schengen area visa partner in your country of residence (for example in the UAE, Saudi Arabia, UK or USA) and follow that mission's local checklist.",
        "documents": [
          {
            "name": "Residence permit / Emirates ID / iqama / BRP / green card",
            "detail": "Original and copy, valid normally 3+ months beyond return."
          },
          {
            "name": "Local employment letter and bank statements",
            "detail": "From your country of residence, per the local checklist."
          }
        ]
      },
      {
        "id": "eu-family-member-visa",
        "name": "Free fast-track visa for family members of EU/EEA/Swiss citizens",
        "kind": "Embassy visa",
        "summary": "The spouse, children or dependent parents of an EU, EEA or Swiss citizen who travel with or join that citizen in the Schengen area still need a Schengen visa, but it is free and processed on an accelerated basis.",
        "requiresAny": [],
        "conditions": [
          "The EU/EEA/Swiss family member must be travelling with you or already be in a Schengen state other than their own country of nationality (free-movement rules); visiting your relative in their own home country follows normal rules.",
          "Proof of the family relationship (Nikah Nama/marriage registration certificate, birth certificate or FRC) and the EU citizen's passport copy are required.",
          "Fewer documents are needed (no proof of funds or of return is normally required for free-movement cases)."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "Visa fee waived; the service-centre charge may still apply.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Accelerated (as soon as possible, normally within 15 days)",
        "howToApply": "Apply through the same embassy or visa centre as the standard visa, choosing the EU/EEA family-member category.",
        "documents": [
          {
            "name": "EU/EEA/Swiss citizen's passport or ID copy",
            "detail": "Of the family member you travel with or join."
          },
          {
            "name": "Proof of family relationship",
            "detail": "Apostilled/attested Nikah Nama or marriage registration certificate, child's birth certificate or FRC, in English."
          },
          {
            "name": "Proof the EU citizen is travelling or residing in the Schengen state",
            "detail": "e.g. their travel booking or registration/residence proof."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Issued within the last 10 years, valid at least 3 months after you leave the Schengen area, with at least 2 blank visa pages; must be signed."
          },
          {
            "name": "Passport copies",
            "detail": "Copy of the bio-data page plus all previous Schengen/UK/US/Canada visas and entry-exit stamps; bring old passports if you have them."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of your Pakistani identity card, required from every Pakistani applicant as proof of residence in the consular district (EU list for Pakistan, point 1.1)."
          },
          {
            "name": "NADRA Family Registration Certificate (FRC)",
            "detail": "Issued in English by NADRA; shows your family and is the main proof of ties to Pakistan (EU list for Pakistan, point 1.4.1)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Schengen visa application form",
            "detail": "Fully completed and signed by the applicant (a parent or legal guardian signs for a minor)."
          },
          {
            "name": "Photo",
            "detail": "Recent colour passport photo to ICAO standard, 35 x 45 mm, plain white/light background, full face, taken within the last 6 months."
          },
          {
            "name": "Biometrics",
            "detail": "10 fingerprints and a facial image are taken in person at submission; not needed if given for a Schengen visa in the last 59 months; children under 12 are exempt."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Showing transactions for the last 6 months, signed and stamped by the bank (EU list for Pakistan, point 1.4.2). Fixed-term deposits alone are not accepted by some missions."
          },
          {
            "name": "NTN certificate",
            "detail": "National Tax Number certificate, or proof of exemption."
          },
          {
            "name": "FBR tax return acknowledgements",
            "detail": "Federal Board of Revenue acknowledgement of income tax returns for the last 2 fiscal years before applying."
          },
          {
            "name": "Other income or assets (if needed)",
            "detail": "If any of the above cannot be produced: property, rental income, investments or other documented means of subsistence."
          },
          {
            "name": "Sponsorship proof (if someone else pays)",
            "detail": "Sponsor's letter and finances; some states require their own official sponsorship form."
          },
          {
            "name": "Funds for the stay",
            "detail": "Each Schengen state sets its own reference amount per day, for example Germany EUR 45, Netherlands EUR 55, Greece EUR 50 (minimum EUR 300), Switzerland about CHF 100, France EUR 65 to 120 depending on accommodation (EU Visa Code Handbook, Annex 18)."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees: employer letter",
            "detail": "Approving leave, with dates of absence, your position, salary, length of employment, purpose of absence and employer contact number."
          },
          {
            "name": "Employees: salary slips and contract",
            "detail": "Pay slips for the last 3 months before applying and a copy of the employment contract."
          },
          {
            "name": "Government employees: NOC",
            "detail": "No Objection Certificate from your department stating the dates of the visit."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Certificate of company registration (plus company bank statements where the mission asks)."
          },
          {
            "name": "Retired",
            "detail": "Pension statements for the last 6 months."
          },
          {
            "name": "Students",
            "detail": "Proof of enrolment at university/school and student card; leave letter where asked."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return flight reservation",
            "detail": "Return or round-trip booking from/to Pakistan; do not buy the ticket before the visa is issued."
          },
          {
            "name": "Intra-Schengen travel",
            "detail": "If visiting several Schengen states, reservations of trains, flights or car rental between them."
          },
          {
            "name": "Accommodation",
            "detail": "Bookings covering the whole stay in the Schengen area (hotel, apartment, hostel), or the host's sponsorship/accommodation proof."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Minimum EUR 30,000 cover for emergency medical treatment, hospitalisation and medical repatriation, valid in all Schengen states for the whole stay."
          },
          {
            "name": "Cover letter / itinerary",
            "detail": "Explaining the purpose, dates, places and who pays."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation / proof of sponsorship",
            "detail": "Letter from the host with their address and contact details, the relationship and who pays; some states require a national official form."
          },
          {
            "name": "Host's ID",
            "detail": "Copy of host's passport or national ID, and residence permit if the host is not a citizen."
          },
          {
            "name": "Proof of relationship",
            "detail": "FRC or national civil-status records; for spouses, Nikah Nama and/or Marriage Registration Certificate issued in English by the Union Council."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parental consent affidavit",
            "detail": "If travelling with one or no parent: consent of the absent parent(s) in an affidavit with trip details and names of the guardians during the trip."
          },
          {
            "name": "Parents' CNIC and passport copies",
            "detail": "Of the non-travelling parent(s)."
          },
          {
            "name": "Proof of school enrolment",
            "detail": "Letter from school."
          },
          {
            "name": "Court order (if applicable)",
            "detail": "Establishing guardianship or sole custody for the trip."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Previous visa refusals",
            "detail": "Copies of any earlier refusals; failing to declare a refusal can itself lead to refusal."
          },
          {
            "name": "Appointment confirmation",
            "detail": "Printed booking confirmation from the official appointment system."
          }
        ]
      }
    ],
    "typeExtras": {
      "Schengen C visa: Tourism": [
        {
          "name": "Tour booking (organised trip)",
          "detail": "Booking confirmation from the travel agency, if travelling on an organised tour."
        },
        {
          "name": "Day-by-day itinerary",
          "detail": "Places to visit with dates, matching hotel bookings."
        }
      ],
      "Schengen C visa: Visiting family or friends": [
        {
          "name": "Host's invitation / sponsorship",
          "detail": "Signed by the host, with address, relationship, dates and who pays; national official form where required."
        },
        {
          "name": "Host's ID and residence status",
          "detail": "Passport/ID copy, and residence permit if the host is not a citizen."
        },
        {
          "name": "Proof of relationship",
          "detail": "FRC or civil-status records; spouses add Nikah Nama/Marriage Registration Certificate in English."
        }
      ],
      "Schengen C visa: Business": [
        {
          "name": "Invitation from the host company",
          "detail": "On letterhead: name and position of the invitee, purpose (meetings, conference, factory visit), dates and itinerary."
        },
        {
          "name": "Evidence of business relationship",
          "detail": "Copies of invoices, shipments or correspondence; for trade fairs, entry tickets and/or stall booking with payment receipt."
        },
        {
          "name": "Pakistani employer/company letter",
          "detail": "Confirming the trip purpose and who pays."
        }
      ],
      "Schengen C visa: Multiple entry (frequent travellers)": [
        {
          "name": "Visa history",
          "detail": "Copies of previous Schengen visas lawfully used (entry/exit stamps); multiple-entry visas of 1, 2 then 5 years are granted on a cascade basis for travellers with good history."
        },
        {
          "name": "Reason for frequent travel",
          "detail": "e.g. regular business with Schengen companies or close family living there."
        },
        {
          "name": "Passport validity",
          "detail": "Long remaining passport validity; the visa cannot run beyond passport validity minus 3 months."
        },
        {
          "name": "Insurance for first trip",
          "detail": "Insurance covering the first planned trip; you undertake to buy cover for later trips."
        }
      ],
      "Airport transit visa (A visa)": [
        {
          "name": "Visa or permit for final destination",
          "detail": "Valid visa or entry permit for the country you fly to."
        },
        {
          "name": "Onward ticket",
          "detail": "Confirmed booking of the onward flight from the same airport."
        }
      ]
    }
  },
  {
    "slug": "germany",
    "kind": "Embassy visa",
    "processing": "About 14 calendar days from submission; longer in peak season. Appointment waiting lists apply.",
    "types": [
      {
        "name": "Schengen C visa: Tourism",
        "purpose": "Holiday, sightseeing or an organised tour in the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Applications are lodged directly at the German Embassy Islamabad (ICT, KP, AJK, Punjab) or Consulate General Karachi (Sindh, Balochistan), so the embassy lists no outsourcing service fee. Fee is paid in cash in PKR at the current exchange rate. A VFS one-pager for Germany/Pakistan mentions a EUR 38 service fee, but the embassy's own pages say nothing about VFS for Schengen visas; check before paying.",
        "processing": "About 14 calendar days"
      },
      {
        "name": "Schengen C visa: Visiting family or friends",
        "purpose": "Visiting relatives or friends who live in the Schengen country",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Applications are lodged directly at the German Embassy Islamabad (ICT, KP, AJK, Punjab) or Consulate General Karachi (Sindh, Balochistan), so the embassy lists no outsourcing service fee. Fee is paid in cash in PKR at the current exchange rate. A VFS one-pager for Germany/Pakistan mentions a EUR 38 service fee, but the embassy's own pages say nothing about VFS for Schengen visas; check before paying.",
        "processing": "About 14 calendar days"
      },
      {
        "name": "Schengen C visa: Business",
        "purpose": "Meetings, trade fairs, conferences or other business visits (no paid work)",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Applications are lodged directly at the German Embassy Islamabad (ICT, KP, AJK, Punjab) or Consulate General Karachi (Sindh, Balochistan), so the embassy lists no outsourcing service fee. Fee is paid in cash in PKR at the current exchange rate. A VFS one-pager for Germany/Pakistan mentions a EUR 38 service fee, but the embassy's own pages say nothing about VFS for Schengen visas; check before paying.",
        "processing": "About 14 calendar days"
      },
      {
        "name": "Schengen C visa: Multiple entry (frequent travellers)",
        "purpose": "Repeat visits for tourism, family or business by applicants with a good visa history",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "1 year, then 2 years, then 5 years under the Visa Code cascade (Art. 24(2)) for applicants who have lawfully used earlier visas",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Multiple",
        "feeNote": "Same fee as a single-entry visa. Multiple entry is at the consulate's discretion; asking for it does not guarantee it. Applications are lodged directly at the German Embassy Islamabad (ICT, KP, AJK, Punjab) or Consulate General Karachi (Sindh, Balochistan), so the embassy lists no outsourcing service fee. Fee is paid in cash in PKR at the current exchange rate. A VFS one-pager for Germany/Pakistan mentions a EUR 38 service fee, but the embassy's own pages say nothing about VFS for Schengen visas; check before paying.",
        "processing": "About 14 calendar days"
      },
      {
        "name": "Airport transit visa (A visa)",
        "purpose": "Changing flights in the international transit area of a Schengen airport without entering the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Covers the transit dates",
        "stay": "International transit area only; holder may not leave the airport",
        "entries": "Single",
        "feeNote": "Pakistan is on the EU common list of nationalities that need an airport transit visa. Not needed if you hold a valid visa or residence permit for a Schengen/EU state, Canada, Japan or the USA (Visa Code Art. 3(5)). Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Only Frankfurt and Munich have 24-hour transit areas; transit via other German airports, or changing airports, needs a normal Schengen C visa. A UK visa alone does not exempt you, but a UK residence permit does. Applications are lodged directly at the German Embassy Islamabad (ICT, KP, AJK, Punjab) or Consulate General Karachi (Sindh, Balochistan), so the embassy lists no outsourcing service fee. Fee is paid in cash in PKR at the current exchange rate. A VFS one-pager for Germany/Pakistan mentions a EUR 38 service fee, but the embassy's own pages say nothing about VFS for Schengen visas; check before paying.",
        "processing": "About 14 calendar days"
      }
    ],
    "documents": [
      "Original current passport (signed, valid at least 3 months beyond the visa) plus all previous passports.",
      "Videx online application form, printed with the barcode page and signed.",
      "Two biometric passport photos, not older than 6 months.",
      "Health insurance policy (signed original plus copy) with at least EUR 30,000 cover valid in all Schengen states; the embassy publishes a list of accepted Pakistani insurers.",
      "Hotel bookings with full addresses and a detailed itinerary for the whole stay.",
      "Confirmed return flight reservation.",
      "Original employer or university letter with position, length of service and permission (NOC) for the trip.",
      "Copy of passport pages 1 and 2; police report with translation if an old passport was lost.",
      "Copies of all previous visa refusals (not declaring a refusal is grounds for refusal).",
      "Copy of CNIC.",
      "NADRA Family Registration Certificate, plus marriage certificate or child's birth certificate where applicable.",
      "Completed list of children and list of relatives abroad (embassy templates).",
      "Printout of the appointment confirmation email.",
      "Copies of previous visas issued on separate paper.",
      "Bank statements for the last 6 months and salary slips for the last 3 months; other assets (property, investments, pension) optional.",
      "Visitor visa: formal letter of obligation (Verpflichtungserklärung) from the host's Foreigners Office, not older than 6 months, or an informal invitation with the host's passport, residence permit and registration certificate.",
      "Business visa: invitation on company letterhead (dated within 3 months) with itinerary, commercial register extract, signatory's authority and passport copy; Pakistani employer reference letter; company bank statements for 6 months and FBR tax return acknowledgements for 2 years.",
      "Trade fair: stall booking and full payment proof plus exhibitor pass (exhibitors) or entrance tickets (visitors).",
      "Airport transit: confirmed onward tickets and the same personal documents (passport, Videx form, photos, insurance, CNIC, FRC, lists of children/relatives).",
      "All copies on A4 paper; documents in the order listed on the embassy page."
    ],
    "notes": [
      "Apply to the consulate of the country that is your main destination (longest stay); if stays are equal, apply to the country you enter first.",
      "Apply no earlier than 6 months and normally no later than 15 days before travel; appointments in Pakistan are often scarce, so apply early.",
      "Decision normally within 15 calendar days; can be extended to 45 days if more documents or consultation are needed.",
      "The visa fee and the service-centre charge are non-refundable if the visa is refused.",
      "Book appointments only through the official embassy or outsourcing-partner website; embassies warn that no agent can sell appointments.",
      "A visa does not guarantee entry; border guards can ask for proof of purpose, funds and accommodation.",
      "Germany uses its own online appointment registration with waiting lists (Islamabad and Karachi); registration is free and anyone asking for money for it is a fraudster.",
      "Only one appointment per person; duplicate registrations are cancelled.",
      "Apply up to 6 months before travel."
    ],
    "sources": [
      "https://pakistan.diplo.de/pk-en/service/visa-shortterm-1673126",
      "https://pakistan.diplo.de/pk-en/service/2208622-2208622",
      "https://pakistan.diplo.de/pk-en/service/3-tourist-visa-seite-1673122",
      "https://pakistan.diplo.de/pk-en/service/2-visitors-visa-seite-1673128",
      "https://pakistan.diplo.de/pk-en/service/1673894-1673894",
      "https://pakistan.diplo.de/pk-en/service/4-transit-visa-seite-1673124",
      "https://www.auswaertiges-amt.de/en/-/2658682",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf",
      "https://eur-lex.europa.eu/eli/reg/2009/810/2024-06-11",
      "https://www.nyidanmark.dk/-/media/Files/US/Lovstof/Visumkodeks/Visumhaandbogen/annex_18.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "schengen-c-visa",
        "name": "Schengen short-stay (C) visa",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders need a Schengen visa for any visit to Germany. It allows up to 90 days in any 180-day period across the whole Schengen area for tourism, family visits or business (no work).",
        "requiresAny": [],
        "conditions": [
          "Germany must be your main destination (longest stay), or your first point of entry if the time spent in each country is equal.",
          "Apply no earlier than 6 months and no later than 15 calendar days before travel.",
          "You must apply in the consular district where you legally live (in Pakistan, by province as set by the mission)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the visa fee (EUR 90 adult, EUR 45 child 6 to under 12, free under 6). Service-centre charge is extra where an outsourcing partner is used.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate to match the trip; multiple-entry visas of 1 to 5 years can be issued to applicants with a good visa history",
        "processing": "About 14 calendar days from submission; longer in peak season (appointment waiting lists apply)",
        "howToApply": "Register free of charge on the German Embassy Islamabad waiting list (ICT, KP, AJK, Punjab) or the Consulate General Karachi waiting list (Sindh, Balochistan); when given an appointment, submit in person with the VIDEX form."
      },
      {
        "id": "use-existing-schengen-visa",
        "name": "Travel on a valid Schengen visa you already hold",
        "kind": "Visa-free",
        "summary": "A uniform Schengen visa issued by any Schengen state is valid for the whole Schengen area, so a valid visa you already hold can be used to visit Germany without a new application.",
        "requiresAny": [
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The visa must be a uniform Schengen (C) visa valid for all Schengen states; a visa with limited territorial validity (LTV) cannot be used for states it excludes.",
          "The trip dates must fall inside the visa's validity, and the visa must still have entries left (a used single-entry visa cannot be reused).",
          "You must still have days left under the 90-days-in-any-180-days rule.",
          "Border guards can ask for proof of purpose, accommodation, funds and return; travelling for a purpose very different from the one the visa was issued for can lead to questions or refusal of entry."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No new visa fee.",
        "stay": "Whatever remains of the 90 days in any 180-day period, within the visa's validity",
        "validity": "As printed on your existing visa",
        "howToApply": "No application. Carry your passport with the visa, return ticket, accommodation proof, travel insurance and proof of funds for the border check.",
        "documents": [
          {
            "name": "Passport with valid Schengen visa",
            "detail": "Visa must cover the full travel dates and have entries remaining."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Shown on request at the border."
          },
          {
            "name": "Proof of accommodation and funds",
            "detail": "Hotel booking or host's invitation, and bank statement or cash/cards for the stay."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Cover of at least EUR 30,000 for the trip."
          }
        ]
      },
      {
        "id": "schengen-residence-permit",
        "name": "Visa-free visit with a Schengen-state residence permit or long-stay (D) visa",
        "kind": "Visa-free",
        "summary": "Pakistanis who hold a valid residence permit or national long-stay (D) visa issued by a Schengen state can visit Germany without a visa for up to 90 days in any 180-day period.",
        "requiresAny": [
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Only a residence permit or D visa issued by a Schengen state qualifies. A UK or US residence permit, or one issued by Ireland or Cyprus (not full Schengen members), does NOT give visa-free entry.",
          "The permit and your passport must be valid for the whole trip.",
          "Short stay only (no work); maximum 90 days in any 180-day period outside the issuing state."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "While the residence permit or D visa is valid",
        "howToApply": "No application. Travel with your passport and your Schengen residence card or D visa.",
        "documents": [
          {
            "name": "Valid passport",
            "detail": "Valid for the whole stay."
          },
          {
            "name": "Schengen-state residence permit or D visa",
            "detail": "Original card or visa, valid for the whole stay."
          }
        ]
      },
      {
        "id": "airport-transit-without-visa",
        "name": "Airport transit without an airport transit visa",
        "kind": "Visa-free",
        "summary": "Pakistan is on the EU list of nationalities needing an airport transit (A) visa just to change planes, but you are exempt if you hold certain visas or residence permits. You must stay in the international transit area.",
        "requiresAny": [
          "SCHENGEN_VISA",
          "IRELAND_VISA",
          "US_VISA",
          "CANADA_VISA",
          "JAPAN_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE",
          "UK_RESIDENCE"
        ],
        "conditions": [
          "Exempt: holders of a valid Schengen visa or a residence permit issued by an EU/Schengen state (Visa Code Art. 3(5)).",
          "Exempt: holders of a valid visa for an EU state not fully in Schengen (e.g. Ireland), an EEA state, Canada, Japan or the USA, when travelling to the issuing country or another third country, or when returning from the issuing country after having used the visa (Visa Code Art. 3(5), as amended by Reg. 154/2012).",
          "Exempt: holders of a residence permit issued by Andorra, Canada, Japan, San Marino or the USA (as listed by the EU).",
          "UK residence permits are not on the EU-wide list; Germany says it also exempts UK residence-permit holders and family members of EU or UK citizens. Check the transit country's own rule.",
          "GCC residence permits do NOT exempt you.",
          "You must not leave the international transit area. Not every airport has one (Germany: generally only Frankfurt and Munich are open 24 hours); changing airports or collecting bags needs a full Schengen C visa."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "International transit area only",
        "validity": "Single transit",
        "howToApply": "No application. Carry the qualifying visa or permit, the onward boarding pass/ticket and the visa for your final destination. The airline will check this before boarding. Germany says it also exempts holders of UK residence permits and family members of EU or UK citizens.",
        "documents": [
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Original, valid on the transit date (US/Canada/Japan/Irish visa: only when travelling to or, after use, returning from that country)."
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight from the same airport."
          },
          {
            "name": "Visa or permit for final destination",
            "detail": "If the final destination requires one."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply from your country of residence (GCC, UK, USA or elsewhere)",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad apply for the Schengen visa to Germany's embassy, consulate or visa centre in their country of residence rather than in Pakistan.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be a legal resident of the country where you apply (Visa Code Art. 6); visitors without residence may be refused unless the consulate accepts a justified reason.",
          "Most missions require your residence permit to remain valid for at least 3 months after your planned return; check the local checklist.",
          "Same visa type, fee, insurance and core documents as in Pakistan, plus your residence permit (original and copy); proof of finances usually comes from your country of residence."
        ],
        "fee": null,
        "feeNote": "Same EUR visa fee; the local service-centre charge differs by country.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Usually 15 calendar days; up to 45 days",
        "howToApply": "Book through the official Germany visa partner in your country of residence (for example in the UAE, Saudi Arabia, UK or USA) and follow that mission's local checklist.",
        "documents": [
          {
            "name": "Residence permit / Emirates ID / iqama / BRP / green card",
            "detail": "Original and copy, valid normally 3+ months beyond return."
          },
          {
            "name": "Local employment letter and bank statements",
            "detail": "From your country of residence, per the local checklist."
          }
        ]
      },
      {
        "id": "eu-family-member-visa",
        "name": "Free fast-track visa for family members of EU/EEA/Swiss citizens",
        "kind": "Embassy visa",
        "summary": "The spouse, children or dependent parents of an EU, EEA or Swiss citizen who travel with or join that citizen in Germany still need a Schengen visa, but it is free and processed on an accelerated basis.",
        "requiresAny": [],
        "conditions": [
          "The EU/EEA/Swiss family member must be travelling with you or already be in a Schengen state other than their own country of nationality (free-movement rules); visiting your relative in their own home country follows normal rules.",
          "Proof of the family relationship (Nikah Nama/marriage registration certificate, birth certificate or FRC) and the EU citizen's passport copy are required.",
          "Fewer documents are needed (no proof of funds or of return is normally required for free-movement cases)."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "Visa fee waived; the service-centre charge may still apply.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Accelerated (as soon as possible, normally within 15 days)",
        "howToApply": "Apply through the same embassy or visa centre as the standard visa, choosing the EU/EEA family-member category.",
        "documents": [
          {
            "name": "EU/EEA/Swiss citizen's passport or ID copy",
            "detail": "Of the family member you travel with or join."
          },
          {
            "name": "Proof of family relationship",
            "detail": "Apostilled/attested Nikah Nama or marriage registration certificate, child's birth certificate or FRC, in English."
          },
          {
            "name": "Proof the EU citizen is travelling or residing in the Schengen state",
            "detail": "e.g. their travel booking or registration/residence proof."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Original current passport, valid at least 3 months after the end of the visa, signed by the holder (unsigned passports cannot receive a visa). Bring ALL previous passports in original. A long multiple-entry visa needs long remaining passport validity."
          },
          {
            "name": "Passport copies",
            "detail": "Copies of pages 1 and 2 of the current passport on A4; copies of any visas issued on separate paper. If an old passport was lost, a police report with English or German translation."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of your Pakistani identity card, required from every Pakistani applicant as proof of residence in the consular district (EU list for Pakistan, point 1.1)."
          },
          {
            "name": "NADRA Family Registration Certificate (FRC)",
            "detail": "Copy of the NADRA FRC in English, plus marriage certificate (if married) and birth certificate (for minors)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Schengen visa application form",
            "detail": "Complete the VIDEX online form, print it including the barcode page, and sign the original."
          },
          {
            "name": "Photo",
            "detail": "Two biometric passport photos, not older than 6 months, per the embassy's photo samples; one stapled to the form, one attached with a paper clip."
          },
          {
            "name": "Biometrics",
            "detail": "10 fingerprints and a facial image are taken in person at submission; not needed if given for a Schengen visa in the last 59 months; children under 12 are exempt."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Bank statements for the past 6 months (minimum required). You may add pension books, investment certificates or property documents, with English translations."
          },
          {
            "name": "NTN certificate",
            "detail": "National Tax Number certificate, or proof of exemption."
          },
          {
            "name": "FBR tax return acknowledgements",
            "detail": "Federal Board of Revenue acknowledgement of income tax returns for the last 2 fiscal years before applying."
          },
          {
            "name": "Other income or assets (if needed)",
            "detail": "If any of the above cannot be produced: property, rental income, investments or other documented means of subsistence."
          },
          {
            "name": "Sponsorship proof (if someone else pays)",
            "detail": "Sponsor's letter and finances; some states require their own official sponsorship form."
          },
          {
            "name": "Funds for the stay",
            "detail": "Germany sets no fixed daily amount; border guards assess each case and use EUR 45 per day as a guide if no other evidence is given."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees: employer letter",
            "detail": "Original letter from employer or university stating your designation, how long you have worked/studied there and permission (NOC) for the trip."
          },
          {
            "name": "Employees: salary slips and contract",
            "detail": "Salary slips for the last 3 months (minimum required by the embassy)."
          },
          {
            "name": "Government employees: NOC",
            "detail": "No Objection Certificate from your department stating the dates of the visit."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Certificate of company registration (plus company bank statements where the mission asks)."
          },
          {
            "name": "Retired",
            "detail": "Pension statements for the last 6 months."
          },
          {
            "name": "Students",
            "detail": "Proof of enrolment at university/school and student card; leave letter where asked."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return flight reservation",
            "detail": "Confirmed round-trip flight reservation covering the stay (copy/printout)."
          },
          {
            "name": "Intra-Schengen travel",
            "detail": "If visiting several Schengen states, reservations of trains, flights or car rental between them."
          },
          {
            "name": "Accommodation",
            "detail": "Hotel reservations for the whole stay with full hotel addresses, plus a detailed itinerary."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Signed original policy plus one copy; minimum EUR 30,000, valid in all Schengen countries (not only Germany). The embassy publishes a list of Pakistani insurers that meet Schengen standards."
          },
          {
            "name": "Cover letter / itinerary",
            "detail": "Explaining the purpose, dates, places and who pays."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation / proof of sponsorship",
            "detail": "Letter from the host with their address and contact details, the relationship and who pays; some states require a national official form."
          },
          {
            "name": "Host's ID",
            "detail": "Copy of host's passport or national ID, and residence permit if the host is not a citizen."
          },
          {
            "name": "Proof of relationship",
            "detail": "FRC or national civil-status records; for spouses, Nikah Nama and/or Marriage Registration Certificate issued in English by the Union Council."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parental consent affidavit",
            "detail": "If travelling with one or no parent: consent of the absent parent(s) in an affidavit with trip details and names of the guardians during the trip."
          },
          {
            "name": "Parents' CNIC and passport copies",
            "detail": "Of the non-travelling parent(s)."
          },
          {
            "name": "Proof of school enrolment",
            "detail": "Letter from school."
          },
          {
            "name": "Court order (if applicable)",
            "detail": "Establishing guardianship or sole custody for the trip."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Previous visa refusals",
            "detail": "Copies of any earlier refusals; failing to declare a refusal can itself lead to refusal."
          },
          {
            "name": "Appointment confirmation",
            "detail": "Printout of the appointment e-mail, showing the e-mail address registered with the embassy/consulate waiting list."
          },
          {
            "name": "List of children",
            "detail": "Embassy template, completed (signed original for transit applications)."
          },
          {
            "name": "List of relatives living abroad",
            "detail": "Embassy template, completed."
          },
          {
            "name": "Format",
            "detail": "All copies on A4 paper; documents in the order listed by the embassy, or the application may be rejected immediately."
          }
        ]
      }
    ],
    "typeExtras": {
      "Schengen C visa: Tourism": [
        {
          "name": "Tour booking (organised trip)",
          "detail": "Booking confirmation from the travel agency, if travelling on an organised tour."
        },
        {
          "name": "Day-by-day itinerary",
          "detail": "Places to visit with dates, matching hotel bookings."
        }
      ],
      "Schengen C visa: Visiting family or friends": [
        {
          "name": "Formal letter of obligation (Verpflichtungserklaerung)",
          "detail": "Original, issued by the host's local Foreigners Office (Auslaenderbehoerde) under ss. 66-68 Residence Act, not older than 6 months; OR an informal invitation signed by the host."
        },
        {
          "name": "Host's documents (informal invitation)",
          "detail": "Copies of host's passport, residence permit and certificate of residence (Meldebescheinigung)."
        },
        {
          "name": "Hotel booking if not staying with host",
          "detail": "Confirmed hotel booking or other accommodation proof."
        }
      ],
      "Schengen C visa: Business": [
        {
          "name": "Invitation from German company",
          "detail": "On letterhead, not older than 3 months: name and position of invitee, purpose (meetings, conference, factory visits) and detailed itinerary."
        },
        {
          "name": "Commercial register extract (Handelsregisterauszug)",
          "detail": "Of the inviting company, with the signatory's authorisation and passport copy."
        },
        {
          "name": "Business reference letter",
          "detail": "Original from your Pakistani company: designation, purpose, duration, permission and whether the company covers travel and hotel."
        },
        {
          "name": "Company financial evidence",
          "detail": "Company bank statements for the past 6 months and FBR acknowledgements of tax returns for the last 2 fiscal years."
        },
        {
          "name": "Business proof",
          "detail": "Recent bills of lading / shipment documents, if applicable."
        },
        {
          "name": "Trade fairs",
          "detail": "Exhibitors: stall rental confirmation, invoice, full proof of payment and exhibitor pass (also for TDAP applications). Visitors: entrance tickets or organiser's confirmation."
        },
        {
          "name": "Hotel bookings",
          "detail": "For the whole stay with full hotel addresses."
        }
      ],
      "Schengen C visa: Multiple entry (frequent travellers)": [
        {
          "name": "Visa history",
          "detail": "Copies of previous Schengen visas lawfully used (entry/exit stamps); multiple-entry visas of 1, 2 then 5 years are granted on a cascade basis for travellers with good history."
        },
        {
          "name": "Reason for frequent travel",
          "detail": "e.g. regular business with Schengen companies or close family living there."
        },
        {
          "name": "Passport validity",
          "detail": "Long remaining passport validity; the visa cannot run beyond passport validity minus 3 months."
        },
        {
          "name": "Insurance for first trip",
          "detail": "Insurance covering the first planned trip; you undertake to buy cover for later trips."
        }
      ],
      "Airport transit visa (A visa)": [
        {
          "name": "Confirmed onward tickets",
          "detail": "Round-trip/onward flight reservation."
        },
        {
          "name": "Only for airside transit",
          "detail": "Valid only in the international transit area; generally only Frankfurt and Munich have 24-hour transit areas. Changing airports needs a C visa."
        },
        {
          "name": "Signed lists of children and relatives abroad",
          "detail": "Embassy templates, signed originals; FRC in original."
        }
      ]
    }
  },
  {
    "slug": "france",
    "kind": "Embassy visa",
    "processing": "Around 15 days on average after submission (France-Visas guidance); up to 45 days in some cases",
    "types": [
      {
        "name": "Schengen C visa: Tourism",
        "purpose": "Holiday, sightseeing or an organised tour in the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Fee is paid in PKR at the chancellery exchange rate. Service charge: TLScontact replaced AEG as France's visa partner in Pakistan in November 2026 (online booking from 16 Nov 2026); its PKR service charge could not be confirmed from an official page, so it is not stated here."
      },
      {
        "name": "Schengen C visa: Visiting family or friends",
        "purpose": "Visiting relatives or friends who live in the Schengen country",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Fee is paid in PKR at the chancellery exchange rate. Service charge: TLScontact replaced AEG as France's visa partner in Pakistan in November 2026 (online booking from 16 Nov 2026); its PKR service charge could not be confirmed from an official page, so it is not stated here."
      },
      {
        "name": "Schengen C visa: Business",
        "purpose": "Meetings, trade fairs, conferences or other business visits (no paid work)",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Fee is paid in PKR at the chancellery exchange rate. Service charge: TLScontact replaced AEG as France's visa partner in Pakistan in November 2026 (online booking from 16 Nov 2026); its PKR service charge could not be confirmed from an official page, so it is not stated here."
      },
      {
        "name": "Schengen C visa: Multiple entry (frequent travellers)",
        "purpose": "Repeat visits for tourism, family or business by applicants with a good visa history",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "1 year, then 2 years, then 5 years under the Visa Code cascade (Art. 24(2)) for applicants who have lawfully used earlier visas",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Multiple",
        "feeNote": "Same fee as a single-entry visa. Multiple entry is at the consulate's discretion; asking for it does not guarantee it. Fee is paid in PKR at the chancellery exchange rate. Service charge: TLScontact replaced AEG as France's visa partner in Pakistan in November 2026 (online booking from 16 Nov 2026); its PKR service charge could not be confirmed from an official page, so it is not stated here."
      },
      {
        "name": "Airport transit visa (A visa)",
        "purpose": "Changing flights in the international transit area of a Schengen airport without entering the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Covers the transit dates",
        "stay": "International transit area only; holder may not leave the airport",
        "entries": "Single",
        "feeNote": "Pakistan is on the EU common list of nationalities that need an airport transit visa. Not needed if you hold a valid visa or residence permit for a Schengen/EU state, Canada, Japan or the USA (Visa Code Art. 3(5)). Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024).  Fee is paid in PKR at the chancellery exchange rate. Service charge: TLScontact replaced AEG as France's visa partner in Pakistan in November 2026 (online booking from 16 Nov 2026); its PKR service charge could not be confirmed from an official page, so it is not stated here."
      }
    ],
    "documents": [
      "Schengen visa application form, fully completed and signed (a parent signs for a minor).",
      "Pakistani passport issued within the last 10 years, valid at least 3 months after leaving the Schengen area, with at least 2 blank pages.",
      "Copies of the passport data page, previous Schengen/UK/US/Canada visas and entry-exit stamps; old passports if any.",
      "Recent ICAO-standard colour passport photo (35x45 mm, white or light background).",
      "Travel medical insurance covering at least EUR 30,000 for emergency treatment and repatriation, valid in all Schengen states for the whole stay.",
      "Copy of CNIC.",
      "NADRA Family Registration Certificate (FRC) in English.",
      "Return flight reservation (do not buy the ticket before the visa is issued).",
      "Hotel booking or other proof of accommodation for the whole stay, or an invitation and accommodation proof from the host.",
      "Personal bank statements for the last 3 to 6 months, stamped and signed by the bank.",
      "FBR income tax returns (usually last 2 years) and proof of NTN.",
      "Employees: employment letter/NOC approving leave, salary slips for the last 3 months; business owners: company registration and company bank statements; students: enrolment letter; retirees: pension statements.",
      "Cover letter explaining the purpose and itinerary of the trip.",
      "Copies of any previous visa refusals.",
      "Minors: birth certificate (FRC), both parents' consent and copies of parents' CNIC/passports if travelling without one or both parents.",
      "Business trips: invitation letter from the host company and a letter from the Pakistani employer.",
      "Family/friend visits: invitation letter from the host with copy of the host's passport or residence permit, and proof of relationship.",
      "Biometrics: 10 fingerprints taken in person unless given for a Schengen visa in the last 59 months; children under 12 are exempt from fingerprints.",
      "Airport transit: visa or permit for the final destination and onward ticket.",
      "Online application completed on france-visas.gouv.fr and the printed receipt/form.",
      "Printed TLScontact appointment receipt (needed to enter the French Embassy on the appointment date)."
    ],
    "notes": [
      "Apply to the consulate of the country that is your main destination (longest stay); if stays are equal, apply to the country you enter first.",
      "Apply no earlier than 6 months and normally no later than 15 days before travel; appointments in Pakistan are often scarce, so apply early.",
      "Decision normally within 15 calendar days; can be extended to 45 days if more documents or consultation are needed.",
      "The visa fee and the service-centre charge are non-refundable if the visa is refused.",
      "Book appointments only through the official embassy or outsourcing-partner website; embassies warn that no agent can sell appointments.",
      "A visa does not guarantee entry; border guards can ask for proof of purpose, funds and accommodation.",
      "France's visa section is the French Embassy in Islamabad; applications are lodged by appointment and passports are returned via the TLScontact centre in Islamabad (per Pakistani press reports of the Nov 2026 switch).",
      "The service charge must be paid online after registering with TLScontact; unpaid bookings are cancelled.",
      "Official France-Visas and TLScontact pages blocked automated access during research; verify the current checklist and charge on those sites."
    ],
    "sources": [
      "https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en",
      "https://france-visas.gouv.fr/en/pakistan",
      "https://thepakistanconnect.com/france-new-visa-system-pakistanis/",
      "https://pk.diplomatie.gouv.fr/fr/aller-en-france/prendre-rendez-vous-pour-deposer-une-demande-de-visa-avec-tlscontact",
      "https://pk.diplomatie.gouv.fr/fr/demander-un-visa",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf",
      "https://eur-lex.europa.eu/eli/reg/2009/810/2024-06-11",
      "https://www.nyidanmark.dk/-/media/Files/US/Lovstof/Visumkodeks/Visumhaandbogen/annex_18.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "schengen-c-visa",
        "name": "Schengen short-stay (C) visa",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders need a Schengen visa for any visit to France. It allows up to 90 days in any 180-day period across the whole Schengen area for tourism, family visits or business (no work).",
        "requiresAny": [],
        "conditions": [
          "France must be your main destination (longest stay), or your first point of entry if the time spent in each country is equal.",
          "Apply no earlier than 6 months and no later than 15 calendar days before travel.",
          "You must apply in the consular district where you legally live (in Pakistan, by province as set by the mission)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the visa fee (EUR 90 adult, EUR 45 child 6 to under 12, free under 6). Service-centre charge is extra where an outsourcing partner is used.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate to match the trip; multiple-entry visas of 1 to 5 years can be issued to applicants with a good visa history",
        "processing": "Around 15 days on average after submission; up to 45 days in some cases",
        "howToApply": "Fill in the online form on France-Visas, then book an appointment only through TLScontact (online booking open since 16 Nov 2026) and pay the TLS service charge online within the deadline; submit in person at the French Embassy in Islamabad. Passports are returned at the TLScontact centre in Islamabad."
      },
      {
        "id": "use-existing-schengen-visa",
        "name": "Travel on a valid Schengen visa you already hold",
        "kind": "Visa-free",
        "summary": "A uniform Schengen visa issued by any Schengen state is valid for the whole Schengen area, so a valid visa you already hold can be used to visit France without a new application.",
        "requiresAny": [
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The visa must be a uniform Schengen (C) visa valid for all Schengen states; a visa with limited territorial validity (LTV) cannot be used for states it excludes.",
          "The trip dates must fall inside the visa's validity, and the visa must still have entries left (a used single-entry visa cannot be reused).",
          "You must still have days left under the 90-days-in-any-180-days rule.",
          "Border guards can ask for proof of purpose, accommodation, funds and return; travelling for a purpose very different from the one the visa was issued for can lead to questions or refusal of entry."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No new visa fee.",
        "stay": "Whatever remains of the 90 days in any 180-day period, within the visa's validity",
        "validity": "As printed on your existing visa",
        "howToApply": "No application. Carry your passport with the visa, return ticket, accommodation proof, travel insurance and proof of funds for the border check.",
        "documents": [
          {
            "name": "Passport with valid Schengen visa",
            "detail": "Visa must cover the full travel dates and have entries remaining."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Shown on request at the border."
          },
          {
            "name": "Proof of accommodation and funds",
            "detail": "Hotel booking or host's invitation, and bank statement or cash/cards for the stay."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Cover of at least EUR 30,000 for the trip."
          }
        ]
      },
      {
        "id": "schengen-residence-permit",
        "name": "Visa-free visit with a Schengen-state residence permit or long-stay (D) visa",
        "kind": "Visa-free",
        "summary": "Pakistanis who hold a valid residence permit or national long-stay (D) visa issued by a Schengen state can visit France without a visa for up to 90 days in any 180-day period.",
        "requiresAny": [
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Only a residence permit or D visa issued by a Schengen state qualifies. A UK or US residence permit, or one issued by Ireland or Cyprus (not full Schengen members), does NOT give visa-free entry.",
          "The permit and your passport must be valid for the whole trip.",
          "Short stay only (no work); maximum 90 days in any 180-day period outside the issuing state."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "While the residence permit or D visa is valid",
        "howToApply": "No application. Travel with your passport and your Schengen residence card or D visa.",
        "documents": [
          {
            "name": "Valid passport",
            "detail": "Valid for the whole stay."
          },
          {
            "name": "Schengen-state residence permit or D visa",
            "detail": "Original card or visa, valid for the whole stay."
          }
        ]
      },
      {
        "id": "airport-transit-without-visa",
        "name": "Airport transit without an airport transit visa",
        "kind": "Visa-free",
        "summary": "Pakistan is on the EU list of nationalities needing an airport transit (A) visa just to change planes, but you are exempt if you hold certain visas or residence permits. You must stay in the international transit area.",
        "requiresAny": [
          "SCHENGEN_VISA",
          "IRELAND_VISA",
          "US_VISA",
          "CANADA_VISA",
          "JAPAN_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Exempt: holders of a valid Schengen visa or a residence permit issued by an EU/Schengen state (Visa Code Art. 3(5)).",
          "Exempt: holders of a valid visa for an EU state not fully in Schengen (e.g. Ireland), an EEA state, Canada, Japan or the USA, when travelling to the issuing country or another third country, or when returning from the issuing country after having used the visa (Visa Code Art. 3(5), as amended by Reg. 154/2012).",
          "Exempt: holders of a residence permit issued by Andorra, Canada, Japan, San Marino or the USA (as listed by the EU).",
          "UK residence permits are not on the EU-wide list; Germany says it also exempts UK residence-permit holders and family members of EU or UK citizens. Check the transit country's own rule.",
          "GCC residence permits do NOT exempt you.",
          "You must not leave the international transit area. Not every airport has one (Germany: generally only Frankfurt and Munich are open 24 hours); changing airports or collecting bags needs a full Schengen C visa."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "International transit area only",
        "validity": "Single transit",
        "howToApply": "No application. Carry the qualifying visa or permit, the onward boarding pass/ticket and the visa for your final destination. The airline will check this before boarding.",
        "documents": [
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Original, valid on the transit date (US/Canada/Japan/Irish visa: only when travelling to or, after use, returning from that country)."
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight from the same airport."
          },
          {
            "name": "Visa or permit for final destination",
            "detail": "If the final destination requires one."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply from your country of residence (GCC, UK, USA or elsewhere)",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad apply for the Schengen visa to France's embassy, consulate or visa centre in their country of residence rather than in Pakistan.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be a legal resident of the country where you apply (Visa Code Art. 6); visitors without residence may be refused unless the consulate accepts a justified reason.",
          "Most missions require your residence permit to remain valid for at least 3 months after your planned return; check the local checklist.",
          "Same visa type, fee, insurance and core documents as in Pakistan, plus your residence permit (original and copy); proof of finances usually comes from your country of residence."
        ],
        "fee": null,
        "feeNote": "Same EUR visa fee; the local service-centre charge differs by country.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Usually 15 calendar days; up to 45 days",
        "howToApply": "Book through the official France visa partner in your country of residence (for example in the UAE, Saudi Arabia, UK or USA) and follow that mission's local checklist.",
        "documents": [
          {
            "name": "Residence permit / Emirates ID / iqama / BRP / green card",
            "detail": "Original and copy, valid normally 3+ months beyond return."
          },
          {
            "name": "Local employment letter and bank statements",
            "detail": "From your country of residence, per the local checklist."
          }
        ]
      },
      {
        "id": "eu-family-member-visa",
        "name": "Free fast-track visa for family members of EU/EEA/Swiss citizens",
        "kind": "Embassy visa",
        "summary": "The spouse, children or dependent parents of an EU, EEA or Swiss citizen who travel with or join that citizen in France still need a Schengen visa, but it is free and processed on an accelerated basis.",
        "requiresAny": [],
        "conditions": [
          "The EU/EEA/Swiss family member must be travelling with you or already be in a Schengen state other than their own country of nationality (free-movement rules); visiting your relative in their own home country follows normal rules.",
          "Proof of the family relationship (Nikah Nama/marriage registration certificate, birth certificate or FRC) and the EU citizen's passport copy are required.",
          "Fewer documents are needed (no proof of funds or of return is normally required for free-movement cases)."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "Visa fee waived; the service-centre charge may still apply.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Accelerated (as soon as possible, normally within 15 days)",
        "howToApply": "Apply through the same embassy or visa centre as the standard visa, choosing the EU/EEA family-member category.",
        "documents": [
          {
            "name": "EU/EEA/Swiss citizen's passport or ID copy",
            "detail": "Of the family member you travel with or join."
          },
          {
            "name": "Proof of family relationship",
            "detail": "Apostilled/attested Nikah Nama or marriage registration certificate, child's birth certificate or FRC, in English."
          },
          {
            "name": "Proof the EU citizen is travelling or residing in the Schengen state",
            "detail": "e.g. their travel booking or registration/residence proof."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Issued within the last 10 years, valid at least 3 months after you leave the Schengen area, with at least 2 blank visa pages; must be signed."
          },
          {
            "name": "Passport copies",
            "detail": "Copy of the bio-data page plus all previous Schengen/UK/US/Canada visas and entry-exit stamps; bring old passports if you have them."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of your Pakistani identity card, required from every Pakistani applicant as proof of residence in the consular district (EU list for Pakistan, point 1.1)."
          },
          {
            "name": "NADRA Family Registration Certificate (FRC)",
            "detail": "Issued in English by NADRA; shows your family and is the main proof of ties to Pakistan (EU list for Pakistan, point 1.4.1)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Schengen visa application form",
            "detail": "Complete the online application on france-visas.gouv.fr, then print and sign the form, the receipt (recepisse) and the personalised list of supporting documents it generates."
          },
          {
            "name": "Photo",
            "detail": "Recent colour passport photo to ICAO standard, 35 x 45 mm, plain white/light background, full face, taken within the last 6 months."
          },
          {
            "name": "Biometrics",
            "detail": "10 fingerprints and a facial image are taken in person at submission; not needed if given for a Schengen visa in the last 59 months; children under 12 are exempt."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Showing transactions for the last 6 months, signed and stamped by the bank (EU list for Pakistan, point 1.4.2). Fixed-term deposits alone are not accepted by some missions."
          },
          {
            "name": "NTN certificate",
            "detail": "National Tax Number certificate, or proof of exemption."
          },
          {
            "name": "FBR tax return acknowledgements",
            "detail": "Federal Board of Revenue acknowledgement of income tax returns for the last 2 fiscal years before applying."
          },
          {
            "name": "Other income or assets (if needed)",
            "detail": "If any of the above cannot be produced: property, rental income, investments or other documented means of subsistence."
          },
          {
            "name": "Sponsorship proof (if someone else pays)",
            "detail": "Sponsor's letter and finances; some states require their own official sponsorship form."
          },
          {
            "name": "Funds for the stay",
            "detail": "France's reference amount: EUR 120 per day without a hotel booking, EUR 65 per day for nights covered by a hotel booking, EUR 32.50 per day if you hold an attestation d'accueil from a host (EU Visa Code Handbook, Annex 18)."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees: employer letter",
            "detail": "Approving leave, with dates of absence, your position, salary, length of employment, purpose of absence and employer contact number."
          },
          {
            "name": "Employees: salary slips and contract",
            "detail": "Pay slips for the last 3 months before applying and a copy of the employment contract."
          },
          {
            "name": "Government employees: NOC",
            "detail": "No Objection Certificate from your department stating the dates of the visit."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Certificate of company registration (plus company bank statements where the mission asks)."
          },
          {
            "name": "Retired",
            "detail": "Pension statements for the last 6 months."
          },
          {
            "name": "Students",
            "detail": "Proof of enrolment at university/school and student card; leave letter where asked."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return flight reservation",
            "detail": "Return or round-trip booking from/to Pakistan; do not buy the ticket before the visa is issued."
          },
          {
            "name": "Intra-Schengen travel",
            "detail": "If visiting several Schengen states, reservations of trains, flights or car rental between them."
          },
          {
            "name": "Accommodation",
            "detail": "Bookings covering the whole stay in the Schengen area (hotel, apartment, hostel), or the host's sponsorship/accommodation proof."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Minimum EUR 30,000 covering medical, hospital, death and medical repatriation costs for the whole stay, valid in all Schengen states; the certificate must be at least in English."
          },
          {
            "name": "Cover letter / itinerary",
            "detail": "Explaining the purpose, dates, places and who pays."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation / proof of sponsorship",
            "detail": "Letter from the host with their address and contact details, the relationship and who pays; some states require a national official form."
          },
          {
            "name": "Host's ID",
            "detail": "Copy of host's passport or national ID, and residence permit if the host is not a citizen."
          },
          {
            "name": "Proof of relationship",
            "detail": "FRC or national civil-status records; for spouses, Nikah Nama and/or Marriage Registration Certificate issued in English by the Union Council."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parental consent affidavit",
            "detail": "If travelling with one or no parent: consent of the absent parent(s) in an affidavit with trip details and names of the guardians during the trip."
          },
          {
            "name": "Parents' CNIC and passport copies",
            "detail": "Of the non-travelling parent(s)."
          },
          {
            "name": "Proof of school enrolment",
            "detail": "Letter from school."
          },
          {
            "name": "Court order (if applicable)",
            "detail": "Establishing guardianship or sole custody for the trip."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Previous visa refusals",
            "detail": "Copies of any earlier refusals; failing to declare a refusal can itself lead to refusal."
          },
          {
            "name": "Appointment confirmation",
            "detail": "Printed TLScontact appointment confirmation and the 'Receipt for Appointment and Passport Collection' e-mail; the receipt is required to pass security into Islamabad's Diplomatic Enclave."
          },
          {
            "name": "Originals and copies",
            "detail": "Bring every supporting document in original AND copy (French Embassy instructions)."
          },
          {
            "name": "Unconfirmed checklist details",
            "detail": "France-Visas and TLScontact pages blocked automated access; the exact France-specific checklist (photo count, statement period) could not be read. Follow the list France-Visas prints for your case."
          }
        ]
      }
    ],
    "typeExtras": {
      "Schengen C visa: Tourism": [
        {
          "name": "Tour booking (organised trip)",
          "detail": "Booking confirmation from the travel agency, if travelling on an organised tour."
        },
        {
          "name": "Day-by-day itinerary",
          "detail": "Places to visit with dates, matching hotel bookings."
        }
      ],
      "Schengen C visa: Visiting family or friends": [
        {
          "name": "Attestation d'accueil (if staying with a host)",
          "detail": "Official proof-of-accommodation form validated by the host's town hall (mairie) in France; with it the daily funds requirement falls to EUR 32.50."
        },
        {
          "name": "Host's ID",
          "detail": "Copy of host's French ID/passport or residence permit."
        },
        {
          "name": "Proof of relationship",
          "detail": "FRC; spouses add Nikah Nama/Marriage Registration Certificate in English."
        }
      ],
      "Schengen C visa: Business": [
        {
          "name": "Invitation from the host company",
          "detail": "On letterhead: name and position of the invitee, purpose (meetings, conference, factory visit), dates and itinerary."
        },
        {
          "name": "Evidence of business relationship",
          "detail": "Copies of invoices, shipments or correspondence; for trade fairs, entry tickets and/or stall booking with payment receipt."
        },
        {
          "name": "Pakistani employer/company letter",
          "detail": "Confirming the trip purpose and who pays."
        }
      ],
      "Schengen C visa: Multiple entry (frequent travellers)": [
        {
          "name": "Visa history",
          "detail": "Copies of previous Schengen visas lawfully used (entry/exit stamps); multiple-entry visas of 1, 2 then 5 years are granted on a cascade basis for travellers with good history."
        },
        {
          "name": "Reason for frequent travel",
          "detail": "e.g. regular business with Schengen companies or close family living there."
        },
        {
          "name": "Passport validity",
          "detail": "Long remaining passport validity; the visa cannot run beyond passport validity minus 3 months."
        },
        {
          "name": "Insurance for first trip",
          "detail": "Insurance covering the first planned trip; you undertake to buy cover for later trips."
        }
      ],
      "Airport transit visa (A visa)": [
        {
          "name": "Visa or permit for final destination",
          "detail": "Valid visa or entry permit for the country you fly to."
        },
        {
          "name": "Onward ticket",
          "detail": "Confirmed booking of the onward flight from the same airport."
        }
      ]
    }
  },
  {
    "slug": "italy",
    "kind": "Embassy visa",
    "processing": "Usually up to 15 days; up to 45 days if further checks are needed",
    "types": [
      {
        "name": "Schengen C visa: Tourism",
        "purpose": "Holiday, sightseeing or an organised tour in the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). PKR equivalent for Jul-Sep 2026: adult PKR 29,240, child 6-12 PKR 14,620 (rates change each quarter; paid at the BLS centre). BLS International is the official partner (since March 2024); the Consulate General Karachi cites a BLS service fee of EUR 35 per application (stated on its family-visa page; not separately confirmed for short-stay)."
      },
      {
        "name": "Schengen C visa: Visiting family or friends",
        "purpose": "Visiting relatives or friends who live in the Schengen country",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). PKR equivalent for Jul-Sep 2026: adult PKR 29,240, child 6-12 PKR 14,620 (rates change each quarter; paid at the BLS centre). BLS International is the official partner (since March 2024); the Consulate General Karachi cites a BLS service fee of EUR 35 per application (stated on its family-visa page; not separately confirmed for short-stay)."
      },
      {
        "name": "Schengen C visa: Business",
        "purpose": "Meetings, trade fairs, conferences or other business visits (no paid work)",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). PKR equivalent for Jul-Sep 2026: adult PKR 29,240, child 6-12 PKR 14,620 (rates change each quarter; paid at the BLS centre). BLS International is the official partner (since March 2024); the Consulate General Karachi cites a BLS service fee of EUR 35 per application (stated on its family-visa page; not separately confirmed for short-stay)."
      },
      {
        "name": "Schengen C visa: Multiple entry (frequent travellers)",
        "purpose": "Repeat visits for tourism, family or business by applicants with a good visa history",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "1 year, then 2 years, then 5 years under the Visa Code cascade (Art. 24(2)) for applicants who have lawfully used earlier visas",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Multiple",
        "feeNote": "Same fee as a single-entry visa. Multiple entry is at the consulate's discretion; asking for it does not guarantee it. PKR equivalent for Jul-Sep 2026: adult PKR 29,240, child 6-12 PKR 14,620 (rates change each quarter; paid at the BLS centre). BLS International is the official partner (since March 2024); the Consulate General Karachi cites a BLS service fee of EUR 35 per application (stated on its family-visa page; not separately confirmed for short-stay)."
      },
      {
        "name": "Airport transit visa (A visa)",
        "purpose": "Changing flights in the international transit area of a Schengen airport without entering the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Covers the transit dates",
        "stay": "International transit area only; holder may not leave the airport",
        "entries": "Single",
        "feeNote": "Pakistan is on the EU common list of nationalities that need an airport transit visa. Not needed if you hold a valid visa or residence permit for a Schengen/EU state, Canada, Japan or the USA (Visa Code Art. 3(5)). Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024).  PKR equivalent for Jul-Sep 2026: adult PKR 29,240, child 6-12 PKR 14,620 (rates change each quarter; paid at the BLS centre). BLS International is the official partner (since March 2024); the Consulate General Karachi cites a BLS service fee of EUR 35 per application (stated on its family-visa page; not separately confirmed for short-stay)."
      }
    ],
    "documents": [
      "Schengen visa application form (VSU), signed.",
      "One recent ICAO-format photo.",
      "Proof of residence in the consular district: copy of CNIC (Islamabad embassy covers Islamabad, Punjab, KP etc.; Karachi consulate covers Sindh and Balochistan).",
      "Original passport plus 1 copy, valid at least 3 months after the visa expires; copies of previous visas and entry/exit stamps.",
      "Return flight reservation, plus intra-Schengen bookings if visiting several countries.",
      "Accommodation booking for the whole stay, or the host's declaration of guarantee/accommodation (embassy form).",
      "NADRA Family Registration Certificate (FRC) in English with apostille.",
      "Health insurance with at least EUR 30,000 cover valid throughout the Schengen area.",
      "Bank statements for the last 6 months, signed and stamped by the bank (deposit accounts not accepted).",
      "NTN certificate and FBR tax return confirmations for the last 2 financial years.",
      "Employees: tax returns for 3 years, salary slips for 3 months, employment contract, and employer letter authorising the leave with dates, role and salary.",
      "Business owners/self-employed: company registration, ownership or partnership deed, and Chamber of Commerce membership.",
      "Government employees: NOC from their department showing the travel dates.",
      "Retirees: pension slips for the last 6 months.",
      "Minors travelling without both parents: parental consent affidavit, parents' CNIC and passports, school enrolment proof.",
      "Students: university enrolment proof and student card.",
      "Family/friend visits: proof of the relationship; spouses add an apostilled Nikah Nama/marriage registration certificate translated into Italian.",
      "Business: invitation on company letterhead signed by the legal representative with ID copy, Italian chamber of commerce extract (visura camerale) issued within 6 months, and proof of business relations (invoices, shipments) or trade-fair tickets/stand booking.",
      "Documents from Pakistani authorities must be apostilled; documents must be in English or with a certified Italian translation; documents are valid for 6 months from issue.",
      "Minors must be accompanied by a parent or legal guardian when the application is lodged."
    ],
    "notes": [
      "Apply to the consulate of the country that is your main destination (longest stay); if stays are equal, apply to the country you enter first.",
      "Apply no earlier than 6 months and normally no later than 15 days before travel; appointments in Pakistan are often scarce, so apply early.",
      "Decision normally within 15 calendar days; can be extended to 45 days if more documents or consultation are needed.",
      "The visa fee and the service-centre charge are non-refundable if the visa is refused.",
      "Book appointments only through the official embassy or outsourcing-partner website; embassies warn that no agent can sell appointments.",
      "A visa does not guarantee entry; border guards can ask for proof of purpose, funds and accommodation.",
      "Appointments only through BLS International (theitalyvisa.com); BLS centres include Islamabad, Lahore, Multan and Faisalabad for the Embassy, with Karachi/Quetta under the Consulate General Karachi.",
      "Only residents of the consular district can apply.",
      "PKR fees are revised every quarter; latest published figures were for Jul-Sep 2026."
    ],
    "sources": [
      "https://ambislamabad.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/quanto-costa-un-visto-e-come-pagare/",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/MI15_VISTO-PER-TURISMO-e-visita-familiari-e-amici_ITA_Islamabad.pdf",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/MI02_VISTO-PER-AFFARI_Schegen_ITA_Islamabad.rev_.pdf",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/01/Public-Announcement-new-outsourcing-company.pdf",
      "https://conskarachi.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/quanto-costa-un-visto-e-come-pagare/",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/ME15_Visto-C-Turismo-familiari-amici_ENG.pdf",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/ME02_Business-Visa.pdf",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/ME14_Airport-Transit-Visa.pdf",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf",
      "https://eur-lex.europa.eu/eli/reg/2009/810/2024-06-11",
      "https://www.nyidanmark.dk/-/media/Files/US/Lovstof/Visumkodeks/Visumhaandbogen/annex_18.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "schengen-c-visa",
        "name": "Schengen short-stay (C) visa",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders need a Schengen visa for any visit to Italy. It allows up to 90 days in any 180-day period across the whole Schengen area for tourism, family visits or business (no work).",
        "requiresAny": [],
        "conditions": [
          "Italy must be your main destination (longest stay), or your first point of entry if the time spent in each country is equal.",
          "Apply no earlier than 6 months and no later than 15 calendar days before travel.",
          "You must apply in the consular district where you legally live (in Pakistan, by province as set by the mission)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the visa fee (EUR 90 adult, EUR 45 child 6 to under 12, free under 6). Service-centre charge is extra where an outsourcing partner is used.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate to match the trip; multiple-entry visas of 1 to 5 years can be issued to applicants with a good visa history",
        "processing": "Usually up to 15 days; up to 45 days if further checks are needed",
        "howToApply": "Book only through BLS International (Italy's official partner in Pakistan) and submit at a BLS centre in your consular district (Islamabad, Lahore, Multan, Faisalabad for the Embassy; Karachi, Quetta for the Consulate General Karachi)."
      },
      {
        "id": "use-existing-schengen-visa",
        "name": "Travel on a valid Schengen visa you already hold",
        "kind": "Visa-free",
        "summary": "A uniform Schengen visa issued by any Schengen state is valid for the whole Schengen area, so a valid visa you already hold can be used to visit Italy without a new application.",
        "requiresAny": [
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The visa must be a uniform Schengen (C) visa valid for all Schengen states; a visa with limited territorial validity (LTV) cannot be used for states it excludes.",
          "The trip dates must fall inside the visa's validity, and the visa must still have entries left (a used single-entry visa cannot be reused).",
          "You must still have days left under the 90-days-in-any-180-days rule.",
          "Border guards can ask for proof of purpose, accommodation, funds and return; travelling for a purpose very different from the one the visa was issued for can lead to questions or refusal of entry."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No new visa fee.",
        "stay": "Whatever remains of the 90 days in any 180-day period, within the visa's validity",
        "validity": "As printed on your existing visa",
        "howToApply": "No application. Carry your passport with the visa, return ticket, accommodation proof, travel insurance and proof of funds for the border check.",
        "documents": [
          {
            "name": "Passport with valid Schengen visa",
            "detail": "Visa must cover the full travel dates and have entries remaining."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Shown on request at the border."
          },
          {
            "name": "Proof of accommodation and funds",
            "detail": "Hotel booking or host's invitation, and bank statement or cash/cards for the stay."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Cover of at least EUR 30,000 for the trip."
          }
        ]
      },
      {
        "id": "schengen-residence-permit",
        "name": "Visa-free visit with a Schengen-state residence permit or long-stay (D) visa",
        "kind": "Visa-free",
        "summary": "Pakistanis who hold a valid residence permit or national long-stay (D) visa issued by a Schengen state can visit Italy without a visa for up to 90 days in any 180-day period.",
        "requiresAny": [
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Only a residence permit or D visa issued by a Schengen state qualifies. A UK or US residence permit, or one issued by Ireland or Cyprus (not full Schengen members), does NOT give visa-free entry.",
          "The permit and your passport must be valid for the whole trip.",
          "Short stay only (no work); maximum 90 days in any 180-day period outside the issuing state."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "While the residence permit or D visa is valid",
        "howToApply": "No application. Travel with your passport and your Schengen residence card or D visa.",
        "documents": [
          {
            "name": "Valid passport",
            "detail": "Valid for the whole stay."
          },
          {
            "name": "Schengen-state residence permit or D visa",
            "detail": "Original card or visa, valid for the whole stay."
          }
        ]
      },
      {
        "id": "airport-transit-without-visa",
        "name": "Airport transit without an airport transit visa",
        "kind": "Visa-free",
        "summary": "Pakistan is on the EU list of nationalities needing an airport transit (A) visa just to change planes, but you are exempt if you hold certain visas or residence permits. You must stay in the international transit area.",
        "requiresAny": [
          "SCHENGEN_VISA",
          "IRELAND_VISA",
          "US_VISA",
          "CANADA_VISA",
          "JAPAN_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Exempt: holders of a valid Schengen visa or a residence permit issued by an EU/Schengen state (Visa Code Art. 3(5)).",
          "Exempt: holders of a valid visa for an EU state not fully in Schengen (e.g. Ireland), an EEA state, Canada, Japan or the USA, when travelling to the issuing country or another third country, or when returning from the issuing country after having used the visa (Visa Code Art. 3(5), as amended by Reg. 154/2012).",
          "Exempt: holders of a residence permit issued by Andorra, Canada, Japan, San Marino or the USA (as listed by the EU).",
          "UK residence permits are not on the EU-wide list; Germany says it also exempts UK residence-permit holders and family members of EU or UK citizens. Check the transit country's own rule.",
          "GCC residence permits do NOT exempt you.",
          "You must not leave the international transit area. Not every airport has one (Germany: generally only Frankfurt and Munich are open 24 hours); changing airports or collecting bags needs a full Schengen C visa."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "International transit area only",
        "validity": "Single transit",
        "howToApply": "No application. Carry the qualifying visa or permit, the onward boarding pass/ticket and the visa for your final destination. The airline will check this before boarding.",
        "documents": [
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Original, valid on the transit date (US/Canada/Japan/Irish visa: only when travelling to or, after use, returning from that country)."
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight from the same airport."
          },
          {
            "name": "Visa or permit for final destination",
            "detail": "If the final destination requires one."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply from your country of residence (GCC, UK, USA or elsewhere)",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad apply for the Schengen visa to Italy's embassy, consulate or visa centre in their country of residence rather than in Pakistan.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be a legal resident of the country where you apply (Visa Code Art. 6); visitors without residence may be refused unless the consulate accepts a justified reason.",
          "Most missions require your residence permit to remain valid for at least 3 months after your planned return; check the local checklist.",
          "Same visa type, fee, insurance and core documents as in Pakistan, plus your residence permit (original and copy); proof of finances usually comes from your country of residence."
        ],
        "fee": null,
        "feeNote": "Same EUR visa fee; the local service-centre charge differs by country.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Usually 15 calendar days; up to 45 days",
        "howToApply": "Book through the official Italy visa partner in your country of residence (for example in the UAE, Saudi Arabia, UK or USA) and follow that mission's local checklist.",
        "documents": [
          {
            "name": "Residence permit / Emirates ID / iqama / BRP / green card",
            "detail": "Original and copy, valid normally 3+ months beyond return."
          },
          {
            "name": "Local employment letter and bank statements",
            "detail": "From your country of residence, per the local checklist."
          }
        ]
      },
      {
        "id": "eu-family-member-visa",
        "name": "Free fast-track visa for family members of EU/EEA/Swiss citizens",
        "kind": "Embassy visa",
        "summary": "The spouse, children or dependent parents of an EU, EEA or Swiss citizen who travel with or join that citizen in Italy still need a Schengen visa, but it is free and processed on an accelerated basis.",
        "requiresAny": [],
        "conditions": [
          "The EU/EEA/Swiss family member must be travelling with you or already be in a Schengen state other than their own country of nationality (free-movement rules); visiting your relative in their own home country follows normal rules.",
          "Proof of the family relationship (Nikah Nama/marriage registration certificate, birth certificate or FRC) and the EU citizen's passport copy are required.",
          "Fewer documents are needed (no proof of funds or of return is normally required for free-movement cases)."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "Visa fee waived; the service-centre charge may still apply.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Accelerated (as soon as possible, normally within 15 days)",
        "howToApply": "Apply through the same embassy or visa centre as the standard visa, choosing the EU/EEA family-member category.",
        "documents": [
          {
            "name": "EU/EEA/Swiss citizen's passport or ID copy",
            "detail": "Of the family member you travel with or join."
          },
          {
            "name": "Proof of family relationship",
            "detail": "Apostilled/attested Nikah Nama or marriage registration certificate, child's birth certificate or FRC, in English."
          },
          {
            "name": "Proof the EU citizen is travelling or residing in the Schengen state",
            "detail": "e.g. their travel booking or registration/residence proof."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Original plus 1 photocopy, expiring at least 3 months after the visa you request expires; copies of previous visas and entry/exit stamp pages."
          },
          {
            "name": "Passport copies",
            "detail": "Copy of the bio-data page plus all previous Schengen/UK/US/Canada visas and entry-exit stamps; bring old passports if you have them."
          },
          {
            "name": "CNIC copy",
            "detail": "Proof of residence in the consular district: residence certificate and CNIC copy (Embassy Islamabad: ICT, Punjab, KP etc.; Consulate General Karachi: Sindh and Balochistan). Only district residents are accepted."
          },
          {
            "name": "NADRA Family Registration Certificate (FRC)",
            "detail": "FRC issued in English by NADRA and bearing an apostille (Italy requires the apostille)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Schengen visa application form",
            "detail": "Schengen visa application form (VSU), signed; minors' forms must be signed by parents/guardians, not by the minor alone."
          },
          {
            "name": "Photo",
            "detail": "One recent ICAO-compliant photo."
          },
          {
            "name": "Biometrics",
            "detail": "10 fingerprints and a facial image are taken in person at submission; not needed if given for a Schengen visa in the last 59 months; children under 12 are exempt."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Bank statements for the last 6 months, signed and stamped by the bank. Fixed-term deposit accounts are not accepted; if credit cards are linked, add a copy of the card and its credit limit."
          },
          {
            "name": "NTN certificate",
            "detail": "National Tax Number certificate, or proof of exemption."
          },
          {
            "name": "FBR tax return acknowledgements",
            "detail": "Federal Board of Revenue acknowledgement of income tax returns for the last 2 fiscal years before applying."
          },
          {
            "name": "Other income or assets (if needed)",
            "detail": "If any of the above cannot be produced: property, rental income, investments or other documented means of subsistence."
          },
          {
            "name": "Sponsorship proof (if someone else pays)",
            "detail": "Sponsor's letter and finances; some states require their own official sponsorship form."
          },
          {
            "name": "Funds for the stay (tourism)",
            "detail": "Italian reference table (one traveller): EUR 269.60 fixed for 1-5 days; EUR 44.93/day for 6-10 days; EUR 51.64 + EUR 36.67/day for 11-20 days; EUR 206.58 + EUR 27.89/day over 20 days (lower per person for groups)."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees: employer letter",
            "detail": "Approving leave, with dates of absence, your position, salary, length of employment, purpose of absence and employer contact number."
          },
          {
            "name": "Employees: salary slips and contract",
            "detail": "Income tax returns for the last 3 years, pay slips for the last 3 months and copy of employment contract."
          },
          {
            "name": "Government employees: NOC",
            "detail": "No Objection Certificate from your department stating the dates of the visit."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Company registration certificate, ownership deed or partnership deed/memorandum, and registration with the Chamber of Commerce and Industry or another government association."
          },
          {
            "name": "Retired",
            "detail": "Pension statements for the last 6 months."
          },
          {
            "name": "Students",
            "detail": "Proof of enrolment at university/school and student card; leave letter where asked."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return flight reservation",
            "detail": "Return or round-trip booking from/to Pakistan; do not buy the ticket before the visa is issued."
          },
          {
            "name": "Intra-Schengen travel",
            "detail": "If visiting several Schengen states, reservations of trains, flights or car rental between them."
          },
          {
            "name": "Accommodation",
            "detail": "Bookings covering the whole stay in the Schengen area (hotel, apartment, hostel), or the host's sponsorship/accommodation proof."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Minimum EUR 30,000 cover for emergency medical treatment, hospitalisation and medical repatriation, valid in all Schengen states for the whole stay."
          },
          {
            "name": "Cover letter / itinerary",
            "detail": "Explaining the purpose, dates, places and who pays."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation / proof of sponsorship",
            "detail": "Letter from the host with their address and contact details, the relationship and who pays; some states require a national official form."
          },
          {
            "name": "Host's ID",
            "detail": "Copy of host's passport or national ID, and residence permit if the host is not a citizen."
          },
          {
            "name": "Proof of relationship",
            "detail": "FRC or national civil-status records; for spouses, Nikah Nama and/or Marriage Registration Certificate issued in English by the Union Council."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parental consent affidavit",
            "detail": "If travelling with one or no parent: consent of the absent parent(s) in an affidavit with trip details and names of the guardians during the trip."
          },
          {
            "name": "Parents' CNIC and passport copies",
            "detail": "Of the non-travelling parent(s)."
          },
          {
            "name": "Proof of school enrolment",
            "detail": "Letter from school."
          },
          {
            "name": "Court order (if applicable)",
            "detail": "Establishing guardianship or sole custody for the trip."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Previous visa refusals",
            "detail": "Copies of any earlier refusals; failing to declare a refusal can itself lead to refusal."
          },
          {
            "name": "Appointment confirmation",
            "detail": "Printed booking confirmation from the official appointment system."
          },
          {
            "name": "Apostille",
            "detail": "All documents issued by Pakistani authorities must bear an apostille; third-country documents apostilled or legalised where possible."
          },
          {
            "name": "Language and translation",
            "detail": "Documents in English, or with an Italian translation certified by a notary whose signature is apostilled."
          },
          {
            "name": "Document age",
            "detail": "Documents are valid for 6 months from issue."
          },
          {
            "name": "Minors",
            "detail": "Must be accompanied by a parent or legal guardian when the application is lodged."
          }
        ]
      }
    ],
    "typeExtras": {
      "Schengen C visa: Tourism": [
        {
          "name": "Tour booking (organised trip)",
          "detail": "Booking confirmation from the travel agency, if travelling on an organised tour."
        },
        {
          "name": "Day-by-day itinerary",
          "detail": "Places to visit with dates, matching hotel bookings."
        }
      ],
      "Schengen C visa: Visiting family or friends": [
        {
          "name": "Declaration of guarantee and/or accommodation",
          "detail": "From the host in Italy, on the embassy's form (download from the forms section)."
        },
        {
          "name": "Proof of relationship",
          "detail": "FRC; spouses add Nikah Nama and/or marriage registration certificate, apostilled and translated into Italian."
        }
      ],
      "Schengen C visa: Business": [
        {
          "name": "Invitation letter",
          "detail": "On the inviting company's letterhead, signed by its legal representative, with invitee's name and position, purpose, dates and itinerary; attach a legible copy of the signatory's ID."
        },
        {
          "name": "Visura camerale",
          "detail": "Chamber of Commerce registration extract of the inviting company, issued within the previous 6 months."
        },
        {
          "name": "Evidence of business relationship",
          "detail": "Invoices, shipping documents, correspondence; or trade-fair tickets/stand booking with proof of payment."
        }
      ],
      "Schengen C visa: Multiple entry (frequent travellers)": [
        {
          "name": "Visa history",
          "detail": "Copies of previous Schengen visas lawfully used (entry/exit stamps); multiple-entry visas of 1, 2 then 5 years are granted on a cascade basis for travellers with good history."
        },
        {
          "name": "Reason for frequent travel",
          "detail": "e.g. regular business with Schengen companies or close family living there."
        },
        {
          "name": "Passport validity",
          "detail": "Long remaining passport validity; the visa cannot run beyond passport validity minus 3 months."
        },
        {
          "name": "Insurance for first trip",
          "detail": "Insurance covering the first planned trip; you undertake to buy cover for later trips."
        }
      ],
      "Airport transit visa (A visa)": [
        {
          "name": "Visa for final destination and onward ticket",
          "detail": "Plus FRC apostilled and translated, insurance (original and copy) and financial documents as for other visas."
        }
      ]
    }
  },
  {
    "slug": "spain",
    "kind": "Embassy visa",
    "processing": "15 calendar days legal decision period; up to 45 days if an interview or more documents are requested",
    "types": [
      {
        "name": "Schengen C visa: Tourism",
        "purpose": "Holiday, sightseeing or an organised tour in the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). BLS Spain (pak.blsspainvisa.com) lists the fee as PKR 29,578 for adults and PKR 14,789 for children 6-12 (cash only, changes with the exchange rate). BLS/Intiana service charge: PKR 5,554 per applicant incl. tax, cash; children under 6 are exempt from the service charge. (The Spanish Embassy Islamabad web page still shows the old EUR 80 fee.)"
      },
      {
        "name": "Schengen C visa: Visiting family or friends",
        "purpose": "Visiting relatives or friends who live in the Schengen country",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). BLS Spain (pak.blsspainvisa.com) lists the fee as PKR 29,578 for adults and PKR 14,789 for children 6-12 (cash only, changes with the exchange rate). BLS/Intiana service charge: PKR 5,554 per applicant incl. tax, cash; children under 6 are exempt from the service charge. (The Spanish Embassy Islamabad web page still shows the old EUR 80 fee.)"
      },
      {
        "name": "Schengen C visa: Business",
        "purpose": "Meetings, trade fairs, conferences or other business visits (no paid work)",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). BLS Spain (pak.blsspainvisa.com) lists the fee as PKR 29,578 for adults and PKR 14,789 for children 6-12 (cash only, changes with the exchange rate). BLS/Intiana service charge: PKR 5,554 per applicant incl. tax, cash; children under 6 are exempt from the service charge. (The Spanish Embassy Islamabad web page still shows the old EUR 80 fee.)"
      },
      {
        "name": "Schengen C visa: Multiple entry (frequent travellers)",
        "purpose": "Repeat visits for tourism, family or business by applicants with a good visa history",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "1 year, then 2 years, then 5 years under the Visa Code cascade (Art. 24(2)) for applicants who have lawfully used earlier visas",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Multiple",
        "feeNote": "Same fee as a single-entry visa. Multiple entry is at the consulate's discretion; asking for it does not guarantee it. BLS Spain (pak.blsspainvisa.com) lists the fee as PKR 29,578 for adults and PKR 14,789 for children 6-12 (cash only, changes with the exchange rate). BLS/Intiana service charge: PKR 5,554 per applicant incl. tax, cash; children under 6 are exempt from the service charge. (The Spanish Embassy Islamabad web page still shows the old EUR 80 fee.)"
      },
      {
        "name": "Airport transit visa (A visa)",
        "purpose": "Changing flights in the international transit area of a Schengen airport without entering the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Covers the transit dates",
        "stay": "International transit area only; holder may not leave the airport",
        "entries": "Single",
        "feeNote": "Pakistan is on the EU common list of nationalities that need an airport transit visa. Not needed if you hold a valid visa or residence permit for a Schengen/EU state, Canada, Japan or the USA (Visa Code Art. 3(5)). Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024).  BLS Spain (pak.blsspainvisa.com) lists the fee as PKR 29,578 for adults and PKR 14,789 for children 6-12 (cash only, changes with the exchange rate). BLS/Intiana service charge: PKR 5,554 per applicant incl. tax, cash; children under 6 are exempt from the service charge. (The Spanish Embassy Islamabad web page still shows the old EUR 80 fee.)"
      }
    ],
    "documents": [
      "Schengen visa application form, fully completed and signed (a parent signs for a minor).",
      "Pakistani passport issued within the last 10 years, valid at least 3 months after leaving the Schengen area, with at least 2 blank pages.",
      "Copies of the passport data page, previous Schengen/UK/US/Canada visas and entry-exit stamps; old passports if any.",
      "Recent ICAO-standard colour passport photo (35x45 mm, white or light background).",
      "Travel medical insurance covering at least EUR 30,000 for emergency treatment and repatriation, valid in all Schengen states for the whole stay.",
      "Copy of CNIC.",
      "NADRA Family Registration Certificate (FRC) in English.",
      "Return flight reservation (do not buy the ticket before the visa is issued).",
      "Hotel booking or other proof of accommodation for the whole stay, or an invitation and accommodation proof from the host.",
      "Personal bank statements for the last 3 to 6 months, stamped and signed by the bank.",
      "FBR income tax returns (usually last 2 years) and proof of NTN.",
      "Employees: employment letter/NOC approving leave, salary slips for the last 3 months; business owners: company registration and company bank statements; students: enrolment letter; retirees: pension statements.",
      "Cover letter explaining the purpose and itinerary of the trip.",
      "Copies of any previous visa refusals.",
      "Minors: birth certificate (FRC), both parents' consent and copies of parents' CNIC/passports if travelling without one or both parents.",
      "Business trips: invitation letter from the host company and a letter from the Pakistani employer.",
      "Family/friend visits: invitation letter from the host with copy of the host's passport or residence permit, and proof of relationship.",
      "Biometrics: 10 fingerprints taken in person unless given for a Schengen visa in the last 59 months; children under 12 are exempt from fingerprints.",
      "Airport transit: visa or permit for the final destination and onward ticket.",
      "Passport must have at least two blank pages; passports issued more than 10 years ago are not accepted.",
      "Proof of residence in the Islamabad embassy's consular district.",
      "Travel insurance certificate is mandatory at submission (Regulation (EU) 2019/1155)."
    ],
    "notes": [
      "Apply to the consulate of the country that is your main destination (longest stay); if stays are equal, apply to the country you enter first.",
      "Apply no earlier than 6 months and normally no later than 15 days before travel; appointments in Pakistan are often scarce, so apply early.",
      "Decision normally within 15 calendar days; can be extended to 45 days if more documents or consultation are needed.",
      "The visa fee and the service-centre charge are non-refundable if the visa is refused.",
      "Book appointments only through the official embassy or outsourcing-partner website; embassies warn that no agent can sell appointments.",
      "A visa does not guarantee entry; border guards can ask for proof of purpose, funds and accommodation.",
      "Applications are lodged in person (legal representatives for minors) by appointment at the BLS Spain visa centre.",
      "Applications are only accepted if the form, photo, passport and fee are complete.",
      "Track the application online with the receipt code on sutramiteconsular.maec.es."
    ],
    "sources": [
      "https://pak.blsspainvisa.com/short-term-visa-tourist.php",
      "https://pak.blsspainvisa.com/short-term-visa-business.php",
      "https://pak.blsspainvisa.com/short-term-visa-airporttransit.php",
      "https://www.exteriores.gob.es/Embajadas/islamabad/en/ServiciosConsulares/Paginas/Consular/Visados-Schengen.aspx",
      "https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en",
      "https://pak.blsspainvisa.com/short-term-visa-family.php",
      "https://www.exteriores.gob.es/Consulados/edimburgo/en/ServiciosConsulares/Paginas/Consular/Condiciones-de-entrada-en-Espana.aspx",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf",
      "https://eur-lex.europa.eu/eli/reg/2009/810/2024-06-11",
      "https://www.nyidanmark.dk/-/media/Files/US/Lovstof/Visumkodeks/Visumhaandbogen/annex_18.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "schengen-c-visa",
        "name": "Schengen short-stay (C) visa",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders need a Schengen visa for any visit to Spain. It allows up to 90 days in any 180-day period across the whole Schengen area for tourism, family visits or business (no work).",
        "requiresAny": [],
        "conditions": [
          "Spain must be your main destination (longest stay), or your first point of entry if the time spent in each country is equal.",
          "Apply no earlier than 6 months and no later than 15 calendar days before travel.",
          "You must apply in the consular district where you legally live (in Pakistan, by province as set by the mission)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the visa fee (EUR 90 adult, EUR 45 child 6 to under 12, free under 6). Service-centre charge is extra where an outsourcing partner is used.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate to match the trip; multiple-entry visas of 1 to 5 years can be issued to applicants with a good visa history",
        "processing": "Minimum 15 calendar days from the day after submission; up to 45 days if an interview or more documents are requested (satellite centres add 48-72 hours of transit)",
        "howToApply": "Book and submit in person at the BLS/Intiana Spain visa centre (Islamabad, Lahore, Karachi and satellite centres); the Embassy of Spain in Islamabad decides. Fee and service charge are paid in cash in PKR."
      },
      {
        "id": "use-existing-schengen-visa",
        "name": "Travel on a valid Schengen visa you already hold",
        "kind": "Visa-free",
        "summary": "A uniform Schengen visa issued by any Schengen state is valid for the whole Schengen area, so a valid visa you already hold can be used to visit Spain without a new application.",
        "requiresAny": [
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The visa must be a uniform Schengen (C) visa valid for all Schengen states; a visa with limited territorial validity (LTV) cannot be used for states it excludes.",
          "The trip dates must fall inside the visa's validity, and the visa must still have entries left (a used single-entry visa cannot be reused).",
          "You must still have days left under the 90-days-in-any-180-days rule.",
          "Border guards can ask for proof of purpose, accommodation, funds and return; travelling for a purpose very different from the one the visa was issued for can lead to questions or refusal of entry."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No new visa fee.",
        "stay": "Whatever remains of the 90 days in any 180-day period, within the visa's validity",
        "validity": "As printed on your existing visa",
        "howToApply": "No application. Carry your passport with the visa, return ticket, accommodation proof, travel insurance and proof of funds for the border check.",
        "documents": [
          {
            "name": "Passport with valid Schengen visa",
            "detail": "Visa must cover the full travel dates and have entries remaining."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Shown on request at the border."
          },
          {
            "name": "Proof of accommodation and funds",
            "detail": "Hotel booking or host's invitation, and bank statement or cash/cards for the stay."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Cover of at least EUR 30,000 for the trip."
          }
        ]
      },
      {
        "id": "schengen-residence-permit",
        "name": "Visa-free visit with a Schengen-state residence permit or long-stay (D) visa",
        "kind": "Visa-free",
        "summary": "Pakistanis who hold a valid residence permit or national long-stay (D) visa issued by a Schengen state can visit Spain without a visa for up to 90 days in any 180-day period.",
        "requiresAny": [
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Only a residence permit or D visa issued by a Schengen state qualifies. A UK or US residence permit, or one issued by Ireland or Cyprus (not full Schengen members), does NOT give visa-free entry.",
          "The permit and your passport must be valid for the whole trip.",
          "Short stay only (no work); maximum 90 days in any 180-day period outside the issuing state."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "While the residence permit or D visa is valid",
        "howToApply": "No application. Travel with your passport and your Schengen residence card or D visa.",
        "documents": [
          {
            "name": "Valid passport",
            "detail": "Valid for the whole stay."
          },
          {
            "name": "Schengen-state residence permit or D visa",
            "detail": "Original card or visa, valid for the whole stay."
          }
        ]
      },
      {
        "id": "airport-transit-without-visa",
        "name": "Airport transit without an airport transit visa",
        "kind": "Visa-free",
        "summary": "Pakistan is on the EU list of nationalities needing an airport transit (A) visa just to change planes, but you are exempt if you hold certain visas or residence permits. You must stay in the international transit area.",
        "requiresAny": [
          "SCHENGEN_VISA",
          "IRELAND_VISA",
          "US_VISA",
          "CANADA_VISA",
          "JAPAN_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Exempt: holders of a valid Schengen visa or a residence permit issued by an EU/Schengen state (Visa Code Art. 3(5)).",
          "Exempt: holders of a valid visa for an EU state not fully in Schengen (e.g. Ireland), an EEA state, Canada, Japan or the USA, when travelling to the issuing country or another third country, or when returning from the issuing country after having used the visa (Visa Code Art. 3(5), as amended by Reg. 154/2012).",
          "Exempt: holders of a residence permit issued by Andorra, Canada, Japan, San Marino or the USA (as listed by the EU).",
          "UK residence permits are not on the EU-wide list; Germany says it also exempts UK residence-permit holders and family members of EU or UK citizens. Check the transit country's own rule.",
          "GCC residence permits do NOT exempt you.",
          "You must not leave the international transit area. Not every airport has one (Germany: generally only Frankfurt and Munich are open 24 hours); changing airports or collecting bags needs a full Schengen C visa."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "International transit area only",
        "validity": "Single transit",
        "howToApply": "No application. Carry the qualifying visa or permit, the onward boarding pass/ticket and the visa for your final destination. The airline will check this before boarding.",
        "documents": [
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Original, valid on the transit date (US/Canada/Japan/Irish visa: only when travelling to or, after use, returning from that country)."
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight from the same airport."
          },
          {
            "name": "Visa or permit for final destination",
            "detail": "If the final destination requires one."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply from your country of residence (GCC, UK, USA or elsewhere)",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad apply for the Schengen visa to Spain's embassy, consulate or visa centre in their country of residence rather than in Pakistan.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be a legal resident of the country where you apply (Visa Code Art. 6); visitors without residence may be refused unless the consulate accepts a justified reason.",
          "Most missions require your residence permit to remain valid for at least 3 months after your planned return; check the local checklist.",
          "Same visa type, fee, insurance and core documents as in Pakistan, plus your residence permit (original and copy); proof of finances usually comes from your country of residence."
        ],
        "fee": null,
        "feeNote": "Same EUR visa fee; the local service-centre charge differs by country.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Usually 15 calendar days; up to 45 days",
        "howToApply": "Book through the official Spain visa partner in your country of residence (for example in the UAE, Saudi Arabia, UK or USA) and follow that mission's local checklist.",
        "documents": [
          {
            "name": "Residence permit / Emirates ID / iqama / BRP / green card",
            "detail": "Original and copy, valid normally 3+ months beyond return."
          },
          {
            "name": "Local employment letter and bank statements",
            "detail": "From your country of residence, per the local checklist."
          }
        ]
      },
      {
        "id": "eu-family-member-visa",
        "name": "Free fast-track visa for family members of EU/EEA/Swiss citizens",
        "kind": "Embassy visa",
        "summary": "The spouse, children or dependent parents of an EU, EEA or Swiss citizen who travel with or join that citizen in Spain still need a Schengen visa, but it is free and processed on an accelerated basis.",
        "requiresAny": [],
        "conditions": [
          "The EU/EEA/Swiss family member must be travelling with you or already be in a Schengen state other than their own country of nationality (free-movement rules); visiting your relative in their own home country follows normal rules.",
          "Proof of the family relationship (Nikah Nama/marriage registration certificate, birth certificate or FRC) and the EU citizen's passport copy are required.",
          "Fewer documents are needed (no proof of funds or of return is normally required for free-movement cases)."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "Visa fee waived; the service-centre charge may still apply.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Accelerated (as soon as possible, normally within 15 days)",
        "howToApply": "Apply through the same embassy or visa centre as the standard visa, choosing the EU/EEA family-member category.",
        "documents": [
          {
            "name": "EU/EEA/Swiss citizen's passport or ID copy",
            "detail": "Of the family member you travel with or join."
          },
          {
            "name": "Proof of family relationship",
            "detail": "Apostilled/attested Nikah Nama or marriage registration certificate, child's birth certificate or FRC, in English."
          },
          {
            "name": "Proof the EU citizen is travelling or residing in the Schengen state",
            "detail": "e.g. their travel booking or registration/residence proof."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Original passport plus a photocopy of the biometric data page; valid at least 3 months after leaving Schengen, with at least 2 blank pages; passports issued more than 10 years ago are not accepted."
          },
          {
            "name": "Passport copies",
            "detail": "Copy of the bio-data page plus all previous Schengen/UK/US/Canada visas and entry-exit stamps; bring old passports if you have them."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of your Pakistani identity card, required from every Pakistani applicant as proof of residence in the consular district (EU list for Pakistan, point 1.1)."
          },
          {
            "name": "NADRA Family Registration Certificate (FRC)",
            "detail": "Issued in English by NADRA; shows your family and is the main proof of ties to Pakistan (EU list for Pakistan, point 1.4.1)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Schengen visa application form",
            "detail": "Official Schengen form in English or Spanish, completed and signed (a parent signs for a minor), plus the sworn declaration required by the Embassy since April 2013; a declaration form is also needed if you apply with a short processing time."
          },
          {
            "name": "Photo",
            "detail": "One recent colour photo (not older than 6 months, not used in your passport), white background, full face, not smiling, no glasses/hat unless for religious reasons; stuck on the application form. A photo booth is available at the centre."
          },
          {
            "name": "Biometrics",
            "detail": "10 fingerprints and a facial image are taken in person at submission; not needed if given for a Schengen visa in the last 59 months; children under 12 are exempt."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Showing transactions for the last 6 months, signed and stamped by the bank (EU list for Pakistan, point 1.4.2). Fixed-term deposits alone are not accepted by some missions."
          },
          {
            "name": "NTN certificate",
            "detail": "National Tax Number certificate, or proof of exemption."
          },
          {
            "name": "FBR tax return acknowledgements",
            "detail": "Federal Board of Revenue acknowledgement of income tax returns for the last 2 fiscal years before applying."
          },
          {
            "name": "Other income or assets (if needed)",
            "detail": "If any of the above cannot be produced: property, rental income, investments or other documented means of subsistence."
          },
          {
            "name": "Sponsorship proof (if someone else pays)",
            "detail": "Sponsor's letter and finances; some states require their own official sponsorship form."
          },
          {
            "name": "Funds for the stay",
            "detail": "Spain's 2026 reference amount is about EUR 122 per person per day, with a minimum of EUR 1,098.90 per person whatever the length of stay (Spanish consulate 'Conditions for entry' pages); proof can be cash, traveller's cheques or credit card with a recent bank statement."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees: employer letter",
            "detail": "Approving leave, with dates of absence, your position, salary, length of employment, purpose of absence and employer contact number."
          },
          {
            "name": "Employees: salary slips and contract",
            "detail": "Pay slips for the last 3 months before applying and a copy of the employment contract."
          },
          {
            "name": "Government employees: NOC",
            "detail": "No Objection Certificate from your department stating the dates of the visit."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Certificate of company registration (plus company bank statements where the mission asks)."
          },
          {
            "name": "Retired",
            "detail": "Pension statements for the last 6 months."
          },
          {
            "name": "Students",
            "detail": "Proof of enrolment at university/school and student card; leave letter where asked."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return flight reservation",
            "detail": "Return or round-trip booking from/to Pakistan; do not buy the ticket before the visa is issued."
          },
          {
            "name": "Intra-Schengen travel",
            "detail": "If visiting several Schengen states, reservations of trains, flights or car rental between them."
          },
          {
            "name": "Accommodation",
            "detail": "Bookings covering the whole stay in the Schengen area (hotel, apartment, hostel), or the host's sponsorship/accommodation proof."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Mandatory at submission: at least EUR 30,000 covering medical repatriation or death, urgent healthcare and emergency hospital treatment for the whole stay and all Schengen states. For a multiple-entry visa it must cover the first trip."
          },
          {
            "name": "Cover letter / itinerary",
            "detail": "Explaining the purpose, dates, places and who pays."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation / proof of sponsorship",
            "detail": "Letter from the host with their address and contact details, the relationship and who pays; some states require a national official form."
          },
          {
            "name": "Host's ID",
            "detail": "Copy of host's passport or national ID, and residence permit if the host is not a citizen."
          },
          {
            "name": "Proof of relationship",
            "detail": "FRC or national civil-status records; for spouses, Nikah Nama and/or Marriage Registration Certificate issued in English by the Union Council."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parental consent affidavit",
            "detail": "If travelling with one or no parent: consent of the absent parent(s) in an affidavit with trip details and names of the guardians during the trip."
          },
          {
            "name": "Parents' CNIC and passport copies",
            "detail": "Of the non-travelling parent(s)."
          },
          {
            "name": "Proof of school enrolment",
            "detail": "Letter from school."
          },
          {
            "name": "Court order (if applicable)",
            "detail": "Establishing guardianship or sole custody for the trip."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Previous visa refusals",
            "detail": "Copies of any earlier refusals; failing to declare a refusal can itself lead to refusal."
          },
          {
            "name": "Appointment confirmation",
            "detail": "Printed booking confirmation from the official appointment system."
          },
          {
            "name": "Personal appearance",
            "detail": "Apply in person (minors through legal representatives) by appointment; applications are only accepted if form, photo, passport and fee are complete."
          },
          {
            "name": "Tracking",
            "detail": "Use the receipt code on sutramiteconsular.maec.es to track the application."
          }
        ]
      }
    ],
    "typeExtras": {
      "Schengen C visa: Tourism": [
        {
          "name": "Tour booking (organised trip)",
          "detail": "Booking confirmation from the travel agency, if travelling on an organised tour."
        },
        {
          "name": "Day-by-day itinerary",
          "detail": "Places to visit with dates, matching hotel bookings."
        }
      ],
      "Schengen C visa: Visiting family or friends": [
        {
          "name": "Host's invitation / sponsorship",
          "detail": "Signed by the host, with address, relationship, dates and who pays; national official form where required."
        },
        {
          "name": "Host's ID and residence status",
          "detail": "Passport/ID copy, and residence permit if the host is not a citizen."
        },
        {
          "name": "Proof of relationship",
          "detail": "FRC or civil-status records; spouses add Nikah Nama/Marriage Registration Certificate in English."
        }
      ],
      "Schengen C visa: Business": [
        {
          "name": "Invitation from the host company",
          "detail": "On letterhead: name and position of the invitee, purpose (meetings, conference, factory visit), dates and itinerary."
        },
        {
          "name": "Evidence of business relationship",
          "detail": "Copies of invoices, shipments or correspondence; for trade fairs, entry tickets and/or stall booking with payment receipt."
        },
        {
          "name": "Pakistani employer/company letter",
          "detail": "Confirming the trip purpose and who pays."
        }
      ],
      "Schengen C visa: Multiple entry (frequent travellers)": [
        {
          "name": "Visa history",
          "detail": "Copies of previous Schengen visas lawfully used (entry/exit stamps); multiple-entry visas of 1, 2 then 5 years are granted on a cascade basis for travellers with good history."
        },
        {
          "name": "Reason for frequent travel",
          "detail": "e.g. regular business with Schengen companies or close family living there."
        },
        {
          "name": "Passport validity",
          "detail": "Long remaining passport validity; the visa cannot run beyond passport validity minus 3 months."
        },
        {
          "name": "Insurance for first trip",
          "detail": "Insurance covering the first planned trip; you undertake to buy cover for later trips."
        }
      ],
      "Airport transit visa (A visa)": [
        {
          "name": "Visa or permit for final destination",
          "detail": "Valid visa or entry permit for the country you fly to."
        },
        {
          "name": "Onward ticket",
          "detail": "Confirmed booking of the onward flight from the same airport."
        }
      ]
    }
  },
  {
    "slug": "switzerland",
    "kind": "Embassy visa",
    "processing": "Decision normally within 15 calendar days; longer if other Schengen states must be consulted",
    "types": [
      {
        "name": "Schengen C visa: Tourism",
        "purpose": "Holiday, sightseeing or an organised tour in the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Paid in cash in PKR at submission (VFS lists PKR 31,000 adult / PKR 15,500 child 6-12). VFS Global service charge: PKR 5,664 (about EUR 17.70) per application, per the VFS Switzerland-Pakistan page."
      },
      {
        "name": "Schengen C visa: Visiting family or friends",
        "purpose": "Visiting relatives or friends who live in the Schengen country",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Paid in cash in PKR at submission (VFS lists PKR 31,000 adult / PKR 15,500 child 6-12). VFS Global service charge: PKR 5,664 (about EUR 17.70) per application, per the VFS Switzerland-Pakistan page."
      },
      {
        "name": "Schengen C visa: Business",
        "purpose": "Meetings, trade fairs, conferences or other business visits (no paid work)",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Paid in cash in PKR at submission (VFS lists PKR 31,000 adult / PKR 15,500 child 6-12). VFS Global service charge: PKR 5,664 (about EUR 17.70) per application, per the VFS Switzerland-Pakistan page."
      },
      {
        "name": "Schengen C visa: Multiple entry (frequent travellers)",
        "purpose": "Repeat visits for tourism, family or business by applicants with a good visa history",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "1 year, then 2 years, then 5 years under the Visa Code cascade (Art. 24(2)) for applicants who have lawfully used earlier visas",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Multiple",
        "feeNote": "Same fee as a single-entry visa. Multiple entry is at the consulate's discretion; asking for it does not guarantee it. Paid in cash in PKR at submission (VFS lists PKR 31,000 adult / PKR 15,500 child 6-12). VFS Global service charge: PKR 5,664 (about EUR 17.70) per application, per the VFS Switzerland-Pakistan page."
      },
      {
        "name": "Airport transit visa (A visa)",
        "purpose": "Changing flights in the international transit area of a Schengen airport without entering the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Covers the transit dates",
        "stay": "International transit area only; holder may not leave the airport",
        "entries": "Single",
        "feeNote": "Pakistan is on the EU common list of nationalities that need an airport transit visa. Not needed if you hold a valid visa or residence permit for a Schengen/EU state, Canada, Japan or the USA (Visa Code Art. 3(5)). Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024).  Paid in cash in PKR at submission (VFS lists PKR 31,000 adult / PKR 15,500 child 6-12). VFS Global service charge: PKR 5,664 (about EUR 17.70) per application, per the VFS Switzerland-Pakistan page."
      }
    ],
    "documents": [
      "Swiss Schengen visa application form (SEM), signed; both parents sign for a minor and add copies of their signed passports.",
      "Original passport issued within 10 years, valid 3 months beyond departure, with 2 empty pages, plus copies of data pages and Schengen/UK/USA/Canada visas from the last 5 years.",
      "Copies of any previous refusals.",
      "One ICAO-compliant photo, 35x45 mm, taken within 6 months.",
      "Fingerprints, unless given within the last 59 months.",
      "Visa fee in cash in PKR.",
      "Personal bank statements for the last 3 months with a bank balance confirmation letter; salary credits must be visible.",
      "Employees: employment contract, 3 months' pay slips, EPF contribution proof and leave approval; self-employed: business registration and 3 months' company bank statements; students: leave letter from school/university.",
      "NADRA Family Registration Certificate in English, with the applicant marked as 'SELF'.",
      "Flight itinerary including travel to other Schengen states (do not buy tickets before the visa).",
      "Travel health insurance of at least EUR 30,000 incl. repatriation for the whole stay; credit-card insurance not accepted (embassy publishes a list of insurers).",
      "Minors travelling alone or with one parent: parental consent, birth certificate and parents' passport copies or court guardianship decree.",
      "Tourism: hotel booking for the whole stay or organised-trip booking.",
      "Family/friend visit: host's invitation letter (contact details, relationship, duration, who pays), host's passport/residence permit, host's bank statements and salary slips for 6 months and rental contract; a Swiss declaration of guarantee may be requested.",
      "Business: separate embassy business checklist (invitation from Swiss company plus employer letter)."
    ],
    "notes": [
      "Apply to the consulate of the country that is your main destination (longest stay); if stays are equal, apply to the country you enter first.",
      "Apply no earlier than 6 months and normally no later than 15 days before travel; appointments in Pakistan are often scarce, so apply early.",
      "Decision normally within 15 calendar days; can be extended to 45 days if more documents or consultation are needed.",
      "The visa fee and the service-centre charge are non-refundable if the visa is refused.",
      "Book appointments only through the official embassy or outsourcing-partner website; embassies warn that no agent can sell appointments.",
      "A visa does not guarantee entry; border guards can ask for proof of purpose, funds and accommodation.",
      "Appointments through VFS Global (centres in Islamabad, Karachi and Lahore).",
      "If the admissibility criteria are not met, the application is returned and the fee refunded; a refused visa's fee is not refunded.",
      "Insurance 'valid on first entry' is recommended so travel dates can change."
    ],
    "sources": [
      "https://www.schweiz-pakistan.eda.admin.ch/en/application-schengen-visa-procedure",
      "https://www.schweiz-pakistan.eda.admin.ch/en/schengen-visa-fees",
      "https://www.schweiz-pakistan.eda.admin.ch/dam/en/eda-cms/fd9g1XvOn6bT/ISL_TOURIST_VISA2.pdf",
      "https://www.schweiz-pakistan.eda.admin.ch/dam/en/eda-cms/rmhKsYgOz4sD/ISL_VISITOR_VISA.pdf",
      "https://visa.vfsglobal.com/one-pager/switzerland/pakistan/english/",
      "https://www.eda.admin.ch/content/dam/countries/countries-content/pakistan/visa-information/business-visa.pdf",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf",
      "https://eur-lex.europa.eu/eli/reg/2009/810/2024-06-11",
      "https://www.nyidanmark.dk/-/media/Files/US/Lovstof/Visumkodeks/Visumhaandbogen/annex_18.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "schengen-c-visa",
        "name": "Schengen short-stay (C) visa",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders need a Schengen visa for any visit to Switzerland. It allows up to 90 days in any 180-day period across the whole Schengen area for tourism, family visits or business (no work).",
        "requiresAny": [],
        "conditions": [
          "Switzerland must be your main destination (longest stay), or your first point of entry if the time spent in each country is equal.",
          "Apply no earlier than 6 months and no later than 15 calendar days before travel.",
          "You must apply in the consular district where you legally live (in Pakistan, by province as set by the mission)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the visa fee (EUR 90 adult, EUR 45 child 6 to under 12, free under 6). Service-centre charge is extra where an outsourcing partner is used.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate to match the trip; multiple-entry visas of 1 to 5 years can be issued to applicants with a good visa history",
        "processing": "Normally within 15 calendar days; longer if other Schengen states must be consulted",
        "howToApply": "Book through VFS Global (Islamabad, Karachi, Lahore) and submit in person; the Embassy of Switzerland in Islamabad decides."
      },
      {
        "id": "use-existing-schengen-visa",
        "name": "Travel on a valid Schengen visa you already hold",
        "kind": "Visa-free",
        "summary": "A uniform Schengen visa issued by any Schengen state is valid for the whole Schengen area, so a valid visa you already hold can be used to visit Switzerland without a new application.",
        "requiresAny": [
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The visa must be a uniform Schengen (C) visa valid for all Schengen states; a visa with limited territorial validity (LTV) cannot be used for states it excludes.",
          "The trip dates must fall inside the visa's validity, and the visa must still have entries left (a used single-entry visa cannot be reused).",
          "You must still have days left under the 90-days-in-any-180-days rule.",
          "Border guards can ask for proof of purpose, accommodation, funds and return; travelling for a purpose very different from the one the visa was issued for can lead to questions or refusal of entry."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No new visa fee.",
        "stay": "Whatever remains of the 90 days in any 180-day period, within the visa's validity",
        "validity": "As printed on your existing visa",
        "howToApply": "No application. Carry your passport with the visa, return ticket, accommodation proof, travel insurance and proof of funds for the border check.",
        "documents": [
          {
            "name": "Passport with valid Schengen visa",
            "detail": "Visa must cover the full travel dates and have entries remaining."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Shown on request at the border."
          },
          {
            "name": "Proof of accommodation and funds",
            "detail": "Hotel booking or host's invitation, and bank statement or cash/cards for the stay."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Cover of at least EUR 30,000 for the trip."
          }
        ]
      },
      {
        "id": "schengen-residence-permit",
        "name": "Visa-free visit with a Schengen-state residence permit or long-stay (D) visa",
        "kind": "Visa-free",
        "summary": "Pakistanis who hold a valid residence permit or national long-stay (D) visa issued by a Schengen state can visit Switzerland without a visa for up to 90 days in any 180-day period.",
        "requiresAny": [
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Only a residence permit or D visa issued by a Schengen state qualifies. A UK or US residence permit, or one issued by Ireland or Cyprus (not full Schengen members), does NOT give visa-free entry.",
          "The permit and your passport must be valid for the whole trip.",
          "Short stay only (no work); maximum 90 days in any 180-day period outside the issuing state."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "While the residence permit or D visa is valid",
        "howToApply": "No application. Travel with your passport and your Schengen residence card or D visa.",
        "documents": [
          {
            "name": "Valid passport",
            "detail": "Valid for the whole stay."
          },
          {
            "name": "Schengen-state residence permit or D visa",
            "detail": "Original card or visa, valid for the whole stay."
          }
        ]
      },
      {
        "id": "airport-transit-without-visa",
        "name": "Airport transit without an airport transit visa",
        "kind": "Visa-free",
        "summary": "Pakistan is on the EU list of nationalities needing an airport transit (A) visa just to change planes, but you are exempt if you hold certain visas or residence permits. You must stay in the international transit area.",
        "requiresAny": [
          "SCHENGEN_VISA",
          "IRELAND_VISA",
          "US_VISA",
          "CANADA_VISA",
          "JAPAN_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Exempt: holders of a valid Schengen visa or a residence permit issued by an EU/Schengen state (Visa Code Art. 3(5)).",
          "Exempt: holders of a valid visa for an EU state not fully in Schengen (e.g. Ireland), an EEA state, Canada, Japan or the USA, when travelling to the issuing country or another third country, or when returning from the issuing country after having used the visa (Visa Code Art. 3(5), as amended by Reg. 154/2012).",
          "Exempt: holders of a residence permit issued by Andorra, Canada, Japan, San Marino or the USA (as listed by the EU).",
          "UK residence permits are not on the EU-wide list; Germany says it also exempts UK residence-permit holders and family members of EU or UK citizens. Check the transit country's own rule.",
          "GCC residence permits do NOT exempt you.",
          "You must not leave the international transit area. Not every airport has one (Germany: generally only Frankfurt and Munich are open 24 hours); changing airports or collecting bags needs a full Schengen C visa."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "International transit area only",
        "validity": "Single transit",
        "howToApply": "No application. Carry the qualifying visa or permit, the onward boarding pass/ticket and the visa for your final destination. The airline will check this before boarding.",
        "documents": [
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Original, valid on the transit date (US/Canada/Japan/Irish visa: only when travelling to or, after use, returning from that country)."
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight from the same airport."
          },
          {
            "name": "Visa or permit for final destination",
            "detail": "If the final destination requires one."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply from your country of residence (GCC, UK, USA or elsewhere)",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad apply for the Schengen visa to Switzerland's embassy, consulate or visa centre in their country of residence rather than in Pakistan.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be a legal resident of the country where you apply (Visa Code Art. 6); visitors without residence may be refused unless the consulate accepts a justified reason.",
          "Most missions require your residence permit to remain valid for at least 3 months after your planned return; check the local checklist.",
          "Same visa type, fee, insurance and core documents as in Pakistan, plus your residence permit (original and copy); proof of finances usually comes from your country of residence."
        ],
        "fee": null,
        "feeNote": "Same EUR visa fee; the local service-centre charge differs by country.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Usually 15 calendar days; up to 45 days",
        "howToApply": "Book through the official Switzerland visa partner in your country of residence (for example in the UAE, Saudi Arabia, UK or USA) and follow that mission's local checklist.",
        "documents": [
          {
            "name": "Residence permit / Emirates ID / iqama / BRP / green card",
            "detail": "Original and copy, valid normally 3+ months beyond return."
          },
          {
            "name": "Local employment letter and bank statements",
            "detail": "From your country of residence, per the local checklist."
          }
        ]
      },
      {
        "id": "eu-family-member-visa",
        "name": "Free fast-track visa for family members of EU/EEA/Swiss citizens",
        "kind": "Embassy visa",
        "summary": "The spouse, children or dependent parents of an EU, EEA or Swiss citizen who travel with or join that citizen in Switzerland still need a Schengen visa, but it is free and processed on an accelerated basis.",
        "requiresAny": [],
        "conditions": [
          "The EU/EEA/Swiss family member must be travelling with you or already be in a Schengen state other than their own country of nationality (free-movement rules); visiting your relative in their own home country follows normal rules.",
          "Proof of the family relationship (Nikah Nama/marriage registration certificate, birth certificate or FRC) and the EU citizen's passport copy are required.",
          "Fewer documents are needed (no proof of funds or of return is normally required for free-movement cases)."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "Visa fee waived; the service-centre charge may still apply.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Accelerated (as soon as possible, normally within 15 days)",
        "howToApply": "Apply through the same embassy or visa centre as the standard visa, choosing the EU/EEA family-member category.",
        "documents": [
          {
            "name": "EU/EEA/Swiss citizen's passport or ID copy",
            "detail": "Of the family member you travel with or join."
          },
          {
            "name": "Proof of family relationship",
            "detail": "Apostilled/attested Nikah Nama or marriage registration certificate, child's birth certificate or FRC, in English."
          },
          {
            "name": "Proof the EU citizen is travelling or residing in the Schengen state",
            "detail": "e.g. their travel booking or registration/residence proof."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Issued within the last 10 years, valid at least 3 months after you leave the Schengen area, with at least 2 blank visa pages; must be signed."
          },
          {
            "name": "Passport copies",
            "detail": "Copies of data pages and of Schengen/UK/USA/Canada visas from the last 5 years; copies of any previous refusals."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of your Pakistani identity card, required from every Pakistani applicant as proof of residence in the consular district (EU list for Pakistan, point 1.1)."
          },
          {
            "name": "NADRA Family Registration Certificate (FRC)",
            "detail": "NADRA FRC in English, with the applicant marked as 'SELF'."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Schengen visa application form",
            "detail": "Swiss Schengen visa application form (SEM), signed; for a minor both parents sign and add copies of their signed passports."
          },
          {
            "name": "Photo",
            "detail": "One ICAO-compliant photo, 35 x 45 mm, taken within the last 6 months."
          },
          {
            "name": "Biometrics",
            "detail": "10 fingerprints and a facial image are taken in person at submission; not needed if given for a Schengen visa in the last 59 months; children under 12 are exempt."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Personal bank statements for the last 3 months plus a bank balance confirmation letter; salary credits must be visible."
          },
          {
            "name": "NTN certificate",
            "detail": "National Tax Number certificate, or proof of exemption."
          },
          {
            "name": "FBR tax return acknowledgements",
            "detail": "Federal Board of Revenue acknowledgement of income tax returns for the last 2 fiscal years before applying."
          },
          {
            "name": "Other income or assets (if needed)",
            "detail": "If any of the above cannot be produced: property, rental income, investments or other documented means of subsistence."
          },
          {
            "name": "Sponsorship proof (if someone else pays)",
            "detail": "Sponsor's letter and finances; some states require their own official sponsorship form."
          },
          {
            "name": "Funds for the stay",
            "detail": "Swiss practice: about CHF 100 per day if you pay your own costs (CHF 30 for students); if staying with a host, a Swiss declaration of guarantee may be required instead."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees: employer letter",
            "detail": "Approving leave, with dates of absence, your position, salary, length of employment, purpose of absence and employer contact number."
          },
          {
            "name": "Employees: salary slips and contract",
            "detail": "Employment contract, pay slips for the last 3 months, EPF (Employees' Provident Fund) contribution proof and leave approval."
          },
          {
            "name": "Government employees: NOC",
            "detail": "No Objection Certificate from your department stating the dates of the visit."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Business registration and company bank statements for the last 3 months."
          },
          {
            "name": "Retired",
            "detail": "Pension statements for the last 6 months."
          },
          {
            "name": "Students",
            "detail": "Proof of enrolment at university/school and student card; leave letter where asked."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return flight reservation",
            "detail": "Flight itinerary including any travel to other Schengen states; do not buy tickets before the visa is issued."
          },
          {
            "name": "Intra-Schengen travel",
            "detail": "If visiting several Schengen states, reservations of trains, flights or car rental between them."
          },
          {
            "name": "Accommodation",
            "detail": "Bookings covering the whole stay in the Schengen area (hotel, apartment, hostel), or the host's sponsorship/accommodation proof."
          },
          {
            "name": "Travel medical insurance",
            "detail": "At least EUR 30,000 including repatriation for the whole stay; credit-card insurance is not accepted. Insurance valid 'on first entry' is recommended so dates can change; the embassy lists accepted insurers."
          },
          {
            "name": "Cover letter / itinerary",
            "detail": "Explaining the purpose, dates, places and who pays."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation / proof of sponsorship",
            "detail": "Letter from the host with their address and contact details, the relationship and who pays; some states require a national official form."
          },
          {
            "name": "Host's ID",
            "detail": "Copy of host's passport or national ID, and residence permit if the host is not a citizen."
          },
          {
            "name": "Proof of relationship",
            "detail": "FRC or national civil-status records; for spouses, Nikah Nama and/or Marriage Registration Certificate issued in English by the Union Council."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parental consent affidavit",
            "detail": "If travelling with one or no parent: consent of the absent parent(s) in an affidavit with trip details and names of the guardians during the trip."
          },
          {
            "name": "Parents' CNIC and passport copies",
            "detail": "Of the non-travelling parent(s)."
          },
          {
            "name": "Proof of school enrolment",
            "detail": "Letter from school."
          },
          {
            "name": "Court order (if applicable)",
            "detail": "Establishing guardianship or sole custody for the trip."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Previous visa refusals",
            "detail": "Copies of any earlier refusals; failing to declare a refusal can itself lead to refusal."
          },
          {
            "name": "Appointment confirmation",
            "detail": "Printed booking confirmation from the official appointment system."
          },
          {
            "name": "Visa fee in cash",
            "detail": "Paid in PKR cash at submission."
          }
        ]
      }
    ],
    "typeExtras": {
      "Schengen C visa: Tourism": [
        {
          "name": "Tour booking (organised trip)",
          "detail": "Booking confirmation from the travel agency, if travelling on an organised tour."
        },
        {
          "name": "Day-by-day itinerary",
          "detail": "Places to visit with dates, matching hotel bookings."
        }
      ],
      "Schengen C visa: Visiting family or friends": [
        {
          "name": "Host's invitation letter",
          "detail": "Signed by the host in Switzerland, sent directly to the applicant: host's full name, address, phone and e-mail, relationship, duration and who pays."
        },
        {
          "name": "Host's documents",
          "detail": "Copy of Swiss passport/ID, or residence permit for foreign hosts; host's bank statements and salary slips for 6 months and rental contract."
        },
        {
          "name": "Declaration of guarantee",
          "detail": "Swiss official guarantee (liability up to CHF 30,000) may be requested."
        }
      ],
      "Schengen C visa: Business": [
        {
          "name": "Invitation from Swiss firm or authority",
          "detail": "Original, explaining purpose and dates of the meetings/conference/event and who covers the costs."
        },
        {
          "name": "Proof of Pakistani employer's business",
          "detail": "Documents proving the business activities of your company/employer in Pakistan and employer letter."
        },
        {
          "name": "Accommodation for the entire stay",
          "detail": "Hotel booking or host confirmation."
        }
      ],
      "Schengen C visa: Multiple entry (frequent travellers)": [
        {
          "name": "Visa history",
          "detail": "Copies of previous Schengen visas lawfully used (entry/exit stamps); multiple-entry visas of 1, 2 then 5 years are granted on a cascade basis for travellers with good history."
        },
        {
          "name": "Reason for frequent travel",
          "detail": "e.g. regular business with Schengen companies or close family living there."
        },
        {
          "name": "Passport validity",
          "detail": "Long remaining passport validity; the visa cannot run beyond passport validity minus 3 months."
        },
        {
          "name": "Insurance for first trip",
          "detail": "Insurance covering the first planned trip; you undertake to buy cover for later trips."
        }
      ],
      "Airport transit visa (A visa)": [
        {
          "name": "Visa or permit for final destination",
          "detail": "Valid visa or entry permit for the country you fly to."
        },
        {
          "name": "Onward ticket",
          "detail": "Confirmed booking of the onward flight from the same airport."
        }
      ]
    }
  },
  {
    "slug": "netherlands",
    "kind": "Embassy visa",
    "processing": "Normally 15 days; up to 45 days in some cases",
    "types": [
      {
        "name": "Schengen C visa: Tourism",
        "purpose": "Holiday, sightseeing or an organised tour in the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Netherlands consular fee table for Pakistan (2026): EUR 90 adult, EUR 45 child 6-11, free under 6; airport transit visa same. VFS Global service charge: PKR 7,718 incl. VAT per application, cash in PKR (VFS Netherlands-Pakistan page)."
      },
      {
        "name": "Schengen C visa: Visiting family or friends",
        "purpose": "Visiting relatives or friends who live in the Schengen country",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Netherlands consular fee table for Pakistan (2026): EUR 90 adult, EUR 45 child 6-11, free under 6; airport transit visa same. VFS Global service charge: PKR 7,718 incl. VAT per application, cash in PKR (VFS Netherlands-Pakistan page)."
      },
      {
        "name": "Schengen C visa: Business",
        "purpose": "Meetings, trade fairs, conferences or other business visits (no paid work)",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Netherlands consular fee table for Pakistan (2026): EUR 90 adult, EUR 45 child 6-11, free under 6; airport transit visa same. VFS Global service charge: PKR 7,718 incl. VAT per application, cash in PKR (VFS Netherlands-Pakistan page)."
      },
      {
        "name": "Schengen C visa: Multiple entry (frequent travellers)",
        "purpose": "Repeat visits for tourism, family or business by applicants with a good visa history",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "1 year, then 2 years, then 5 years under the Visa Code cascade (Art. 24(2)) for applicants who have lawfully used earlier visas",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Multiple",
        "feeNote": "Same fee as a single-entry visa. Multiple entry is at the consulate's discretion; asking for it does not guarantee it. Netherlands consular fee table for Pakistan (2026): EUR 90 adult, EUR 45 child 6-11, free under 6; airport transit visa same. VFS Global service charge: PKR 7,718 incl. VAT per application, cash in PKR (VFS Netherlands-Pakistan page)."
      },
      {
        "name": "Airport transit visa (A visa)",
        "purpose": "Changing flights in the international transit area of a Schengen airport without entering the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Covers the transit dates",
        "stay": "International transit area only; holder may not leave the airport",
        "entries": "Single",
        "feeNote": "Pakistan is on the EU common list of nationalities that need an airport transit visa. Not needed if you hold a valid visa or residence permit for a Schengen/EU state, Canada, Japan or the USA (Visa Code Art. 3(5)). Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024).  Netherlands consular fee table for Pakistan (2026): EUR 90 adult, EUR 45 child 6-11, free under 6; airport transit visa same. VFS Global service charge: PKR 7,718 incl. VAT per application, cash in PKR (VFS Netherlands-Pakistan page)."
      }
    ],
    "documents": [
      "Schengen visa application form, fully completed and signed (a parent signs for a minor).",
      "Pakistani passport issued within the last 10 years, valid at least 3 months after leaving the Schengen area, with at least 2 blank pages.",
      "Copies of the passport data page, previous Schengen/UK/US/Canada visas and entry-exit stamps; old passports if any.",
      "Recent ICAO-standard colour passport photo (35x45 mm, white or light background).",
      "Travel medical insurance covering at least EUR 30,000 for emergency treatment and repatriation, valid in all Schengen states for the whole stay.",
      "Copy of CNIC.",
      "NADRA Family Registration Certificate (FRC) in English.",
      "Return flight reservation (do not buy the ticket before the visa is issued).",
      "Hotel booking or other proof of accommodation for the whole stay, or an invitation and accommodation proof from the host.",
      "Personal bank statements for the last 3 to 6 months, stamped and signed by the bank.",
      "FBR income tax returns (usually last 2 years) and proof of NTN.",
      "Employees: employment letter/NOC approving leave, salary slips for the last 3 months; business owners: company registration and company bank statements; students: enrolment letter; retirees: pension statements.",
      "Cover letter explaining the purpose and itinerary of the trip.",
      "Copies of any previous visa refusals.",
      "Minors: birth certificate (FRC), both parents' consent and copies of parents' CNIC/passports if travelling without one or both parents.",
      "Business trips: invitation letter from the host company and a letter from the Pakistani employer.",
      "Family/friend visits: invitation letter from the host with copy of the host's passport or residence permit, and proof of relationship.",
      "Biometrics: 10 fingerprints taken in person unless given for a Schengen visa in the last 59 months; children under 12 are exempt from fingerprints.",
      "Airport transit: visa or permit for the final destination and onward ticket.",
      "Online application form completed on the Dutch application site (unique code), printed and signed.",
      "All documents on the VFS Global checklist for your main travel purpose."
    ],
    "notes": [
      "Apply to the consulate of the country that is your main destination (longest stay); if stays are equal, apply to the country you enter first.",
      "Apply no earlier than 6 months and normally no later than 15 days before travel; appointments in Pakistan are often scarce, so apply early.",
      "Decision normally within 15 calendar days; can be extended to 45 days if more documents or consultation are needed.",
      "The visa fee and the service-centre charge are non-refundable if the visa is refused.",
      "Book appointments only through the official embassy or outsourcing-partner website; embassies warn that no agent can sell appointments.",
      "A visa does not guarantee entry; border guards can ask for proof of purpose, funds and accommodation.",
      "Apply at VFS Global in Islamabad, Karachi or Lahore (same centres also handle Finland).",
      "Book a separate appointment per person and only via the VFS Pakistan site; other booking offers are scams.",
      "If you gave fingerprints in the last 59 months and are 12 or older, someone else can submit for you with a signed authorisation.",
      "The Dutch 2026 fee table also lists a EUR 120 'high fee'; this is the Visa Code Art. 25a sanction rate and no decision applying it to Pakistan was found."
    ],
    "sources": [
      "https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-pakistan",
      "https://www.netherlandsworldwide.nl/consular-fees/pakistan",
      "https://visa.vfsglobal.com/one-pager/netherlands/pakistan/english/",
      "https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en",
      "https://www.vfsglobal.com/one-pager/netherlands/pakistan/english/pdf/checklist-medical-treatment-visa.pdf",
      "https://ind.nl/en/Forms/1310.pdf",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf",
      "https://eur-lex.europa.eu/eli/reg/2009/810/2024-06-11",
      "https://www.nyidanmark.dk/-/media/Files/US/Lovstof/Visumkodeks/Visumhaandbogen/annex_18.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "schengen-c-visa",
        "name": "Schengen short-stay (C) visa",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders need a Schengen visa for any visit to the Netherlands. It allows up to 90 days in any 180-day period across the whole Schengen area for tourism, family visits or business (no work).",
        "requiresAny": [],
        "conditions": [
          "the Netherlands must be your main destination (longest stay), or your first point of entry if the time spent in each country is equal.",
          "Apply no earlier than 6 months and no later than 15 calendar days before travel.",
          "You must apply in the consular district where you legally live (in Pakistan, by province as set by the mission)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the visa fee (EUR 90 adult, EUR 45 child 6 to under 12, free under 6). Service-centre charge is extra where an outsourcing partner is used.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate to match the trip; multiple-entry visas of 1 to 5 years can be issued to applicants with a good visa history",
        "processing": "Normally 15 days; up to 45 days in some cases",
        "howToApply": "Fill in the Dutch online form, then book your own appointment (one per person) only through VFS Global Pakistan and submit at VFS Islamabad, Karachi or Lahore. The same centres also take Finland visas."
      },
      {
        "id": "use-existing-schengen-visa",
        "name": "Travel on a valid Schengen visa you already hold",
        "kind": "Visa-free",
        "summary": "A uniform Schengen visa issued by any Schengen state is valid for the whole Schengen area, so a valid visa you already hold can be used to visit the Netherlands without a new application.",
        "requiresAny": [
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The visa must be a uniform Schengen (C) visa valid for all Schengen states; a visa with limited territorial validity (LTV) cannot be used for states it excludes.",
          "The trip dates must fall inside the visa's validity, and the visa must still have entries left (a used single-entry visa cannot be reused).",
          "You must still have days left under the 90-days-in-any-180-days rule.",
          "Border guards can ask for proof of purpose, accommodation, funds and return; travelling for a purpose very different from the one the visa was issued for can lead to questions or refusal of entry."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No new visa fee.",
        "stay": "Whatever remains of the 90 days in any 180-day period, within the visa's validity",
        "validity": "As printed on your existing visa",
        "howToApply": "No application. Carry your passport with the visa, return ticket, accommodation proof, travel insurance and proof of funds for the border check.",
        "documents": [
          {
            "name": "Passport with valid Schengen visa",
            "detail": "Visa must cover the full travel dates and have entries remaining."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Shown on request at the border."
          },
          {
            "name": "Proof of accommodation and funds",
            "detail": "Hotel booking or host's invitation, and bank statement or cash/cards for the stay."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Cover of at least EUR 30,000 for the trip."
          }
        ]
      },
      {
        "id": "schengen-residence-permit",
        "name": "Visa-free visit with a Schengen-state residence permit or long-stay (D) visa",
        "kind": "Visa-free",
        "summary": "Pakistanis who hold a valid residence permit or national long-stay (D) visa issued by a Schengen state can visit the Netherlands without a visa for up to 90 days in any 180-day period.",
        "requiresAny": [
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Only a residence permit or D visa issued by a Schengen state qualifies. A UK or US residence permit, or one issued by Ireland or Cyprus (not full Schengen members), does NOT give visa-free entry.",
          "The permit and your passport must be valid for the whole trip.",
          "Short stay only (no work); maximum 90 days in any 180-day period outside the issuing state."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "While the residence permit or D visa is valid",
        "howToApply": "No application. Travel with your passport and your Schengen residence card or D visa.",
        "documents": [
          {
            "name": "Valid passport",
            "detail": "Valid for the whole stay."
          },
          {
            "name": "Schengen-state residence permit or D visa",
            "detail": "Original card or visa, valid for the whole stay."
          }
        ]
      },
      {
        "id": "airport-transit-without-visa",
        "name": "Airport transit without an airport transit visa",
        "kind": "Visa-free",
        "summary": "Pakistan is on the EU list of nationalities needing an airport transit (A) visa just to change planes, but you are exempt if you hold certain visas or residence permits. You must stay in the international transit area.",
        "requiresAny": [
          "SCHENGEN_VISA",
          "IRELAND_VISA",
          "US_VISA",
          "CANADA_VISA",
          "JAPAN_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Exempt: holders of a valid Schengen visa or a residence permit issued by an EU/Schengen state (Visa Code Art. 3(5)).",
          "Exempt: holders of a valid visa for an EU state not fully in Schengen (e.g. Ireland), an EEA state, Canada, Japan or the USA, when travelling to the issuing country or another third country, or when returning from the issuing country after having used the visa (Visa Code Art. 3(5), as amended by Reg. 154/2012).",
          "Exempt: holders of a residence permit issued by Andorra, Canada, Japan, San Marino or the USA (as listed by the EU).",
          "UK residence permits are not on the EU-wide list; Germany says it also exempts UK residence-permit holders and family members of EU or UK citizens. Check the transit country's own rule.",
          "GCC residence permits do NOT exempt you.",
          "You must not leave the international transit area. Not every airport has one (Germany: generally only Frankfurt and Munich are open 24 hours); changing airports or collecting bags needs a full Schengen C visa."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "International transit area only",
        "validity": "Single transit",
        "howToApply": "No application. Carry the qualifying visa or permit, the onward boarding pass/ticket and the visa for your final destination. The airline will check this before boarding.",
        "documents": [
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Original, valid on the transit date (US/Canada/Japan/Irish visa: only when travelling to or, after use, returning from that country)."
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight from the same airport."
          },
          {
            "name": "Visa or permit for final destination",
            "detail": "If the final destination requires one."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply from your country of residence (GCC, UK, USA or elsewhere)",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad apply for the Schengen visa to the Netherlands's embassy, consulate or visa centre in their country of residence rather than in Pakistan.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be a legal resident of the country where you apply (Visa Code Art. 6); visitors without residence may be refused unless the consulate accepts a justified reason.",
          "Most missions require your residence permit to remain valid for at least 3 months after your planned return; check the local checklist.",
          "Same visa type, fee, insurance and core documents as in Pakistan, plus your residence permit (original and copy); proof of finances usually comes from your country of residence."
        ],
        "fee": null,
        "feeNote": "Same EUR visa fee; the local service-centre charge differs by country.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Usually 15 calendar days; up to 45 days",
        "howToApply": "Book through the official the Netherlands visa partner in your country of residence (for example in the UAE, Saudi Arabia, UK or USA) and follow that mission's local checklist.",
        "documents": [
          {
            "name": "Residence permit / Emirates ID / iqama / BRP / green card",
            "detail": "Original and copy, valid normally 3+ months beyond return."
          },
          {
            "name": "Local employment letter and bank statements",
            "detail": "From your country of residence, per the local checklist."
          }
        ]
      },
      {
        "id": "eu-family-member-visa",
        "name": "Free fast-track visa for family members of EU/EEA/Swiss citizens",
        "kind": "Embassy visa",
        "summary": "The spouse, children or dependent parents of an EU, EEA or Swiss citizen who travel with or join that citizen in the Netherlands still need a Schengen visa, but it is free and processed on an accelerated basis.",
        "requiresAny": [],
        "conditions": [
          "The EU/EEA/Swiss family member must be travelling with you or already be in a Schengen state other than their own country of nationality (free-movement rules); visiting your relative in their own home country follows normal rules.",
          "Proof of the family relationship (Nikah Nama/marriage registration certificate, birth certificate or FRC) and the EU citizen's passport copy are required.",
          "Fewer documents are needed (no proof of funds or of return is normally required for free-movement cases)."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "Visa fee waived; the service-centre charge may still apply.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Accelerated (as soon as possible, normally within 15 days)",
        "howToApply": "Apply through the same embassy or visa centre as the standard visa, choosing the EU/EEA family-member category.",
        "documents": [
          {
            "name": "EU/EEA/Swiss citizen's passport or ID copy",
            "detail": "Of the family member you travel with or join."
          },
          {
            "name": "Proof of family relationship",
            "detail": "Apostilled/attested Nikah Nama or marriage registration certificate, child's birth certificate or FRC, in English."
          },
          {
            "name": "Proof the EU citizen is travelling or residing in the Schengen state",
            "detail": "e.g. their travel booking or registration/residence proof."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Issued within the last 10 years, valid at least 3 months after you leave the Schengen area, with at least 2 blank visa pages; must be signed."
          },
          {
            "name": "Passport copies",
            "detail": "A copy of ALL pages of the passport (VFS Netherlands checklist), including previous visas and stamps."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of your Pakistani identity card, required from every Pakistani applicant as proof of residence in the consular district (EU list for Pakistan, point 1.1)."
          },
          {
            "name": "NADRA Family Registration Certificate (FRC)",
            "detail": "Issued in English by NADRA; shows your family and is the main proof of ties to Pakistan (EU list for Pakistan, point 1.4.1)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Schengen visa application form",
            "detail": "Complete your own form online on the Dutch application website to get a form with a unique code; print and sign it. Do not use someone else's form."
          },
          {
            "name": "Photo",
            "detail": "One passport photo meeting Dutch passport-photo requirements (35 x 45 mm), not older than 6 months, clear resemblance."
          },
          {
            "name": "Biometrics",
            "detail": "Fingerprints at VFS unless taken for a Schengen visa in the last 59 months; children under 12 are exempt but must attend. If you are 12+ and gave fingerprints within 59 months, someone else can submit for you with a signed letter of authorisation."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Showing transactions for the last 6 months, signed and stamped by the bank (EU list for Pakistan, point 1.4.2). Fixed-term deposits alone are not accepted by some missions."
          },
          {
            "name": "NTN certificate",
            "detail": "National Tax Number certificate, or proof of exemption."
          },
          {
            "name": "FBR tax return acknowledgements",
            "detail": "Federal Board of Revenue acknowledgement of income tax returns for the last 2 fiscal years before applying."
          },
          {
            "name": "Other income or assets (if needed)",
            "detail": "If any of the above cannot be produced: property, rental income, investments or other documented means of subsistence."
          },
          {
            "name": "Sponsorship proof (if someone else pays)",
            "detail": "Sponsor's letter and finances; some states require their own official sponsorship form."
          },
          {
            "name": "Funds for the stay",
            "detail": "Dutch border reference amount: EUR 55 per person per day, applied flexibly."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees: employer letter",
            "detail": "Approving leave, with dates of absence, your position, salary, length of employment, purpose of absence and employer contact number."
          },
          {
            "name": "Employees: salary slips and contract",
            "detail": "Pay slips for the last 3 months before applying and a copy of the employment contract."
          },
          {
            "name": "Government employees: NOC",
            "detail": "No Objection Certificate from your department stating the dates of the visit."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Certificate of company registration (plus company bank statements where the mission asks)."
          },
          {
            "name": "Retired",
            "detail": "Pension statements for the last 6 months."
          },
          {
            "name": "Students",
            "detail": "Proof of enrolment at university/school and student card; leave letter where asked."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return flight reservation",
            "detail": "Return or round-trip booking from/to Pakistan; do not buy the ticket before the visa is issued."
          },
          {
            "name": "Intra-Schengen travel",
            "detail": "If visiting several Schengen states, reservations of trains, flights or car rental between them."
          },
          {
            "name": "Accommodation",
            "detail": "Bookings covering the whole stay in the Schengen area (hotel, apartment, hostel), or the host's sponsorship/accommodation proof."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Minimum EUR 30,000 cover for emergency medical treatment, hospitalisation and medical repatriation, valid in all Schengen states for the whole stay."
          },
          {
            "name": "Cover letter / itinerary",
            "detail": "Explaining the purpose, dates, places and who pays."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation / proof of sponsorship",
            "detail": "Letter from the host with their address and contact details, the relationship and who pays; some states require a national official form."
          },
          {
            "name": "Host's ID",
            "detail": "Copy of host's passport or national ID, and residence permit if the host is not a citizen."
          },
          {
            "name": "Proof of relationship",
            "detail": "FRC or national civil-status records; for spouses, Nikah Nama and/or Marriage Registration Certificate issued in English by the Union Council."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parental consent affidavit",
            "detail": "If travelling with one or no parent: consent of the absent parent(s) in an affidavit with trip details and names of the guardians during the trip."
          },
          {
            "name": "Parents' CNIC and passport copies",
            "detail": "Of the non-travelling parent(s)."
          },
          {
            "name": "Proof of school enrolment",
            "detail": "Letter from school."
          },
          {
            "name": "Court order (if applicable)",
            "detail": "Establishing guardianship or sole custody for the trip."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Previous visa refusals",
            "detail": "Copies of any earlier refusals; failing to declare a refusal can itself lead to refusal."
          },
          {
            "name": "Appointment confirmation",
            "detail": "Printed booking confirmation from the official appointment system."
          },
          {
            "name": "Original + one copy",
            "detail": "For every document submit the original and one copy; documents in (or translated into) Dutch, English, French or Spanish. Submitted documents are not returned, only the passport."
          },
          {
            "name": "Printed VFS checklist",
            "detail": "Bring the VFS checklist for your main travel purpose, ticked, with the documents."
          }
        ]
      }
    ],
    "typeExtras": {
      "Schengen C visa: Tourism": [
        {
          "name": "Tour booking (organised trip)",
          "detail": "Booking confirmation from the travel agency, if travelling on an organised tour."
        },
        {
          "name": "Day-by-day itinerary",
          "detail": "Places to visit with dates, matching hotel bookings."
        }
      ],
      "Schengen C visa: Visiting family or friends": [
        {
          "name": "Proof of sponsorship and/or private accommodation",
          "detail": "Dutch IND form (form 1310) signed by the host; Dutch checklists require it to be legalised by the host's municipality."
        },
        {
          "name": "Host's ID",
          "detail": "Copy of host's passport/ID or Dutch residence permit."
        },
        {
          "name": "Proof of relationship",
          "detail": "FRC or civil-status records; spouses add Nikah Nama/Marriage Registration Certificate in English."
        }
      ],
      "Schengen C visa: Business": [
        {
          "name": "Invitation from the host company",
          "detail": "On letterhead: name and position of the invitee, purpose (meetings, conference, factory visit), dates and itinerary."
        },
        {
          "name": "Evidence of business relationship",
          "detail": "Copies of invoices, shipments or correspondence; for trade fairs, entry tickets and/or stall booking with payment receipt."
        },
        {
          "name": "Pakistani employer/company letter",
          "detail": "Confirming the trip purpose and who pays."
        }
      ],
      "Schengen C visa: Multiple entry (frequent travellers)": [
        {
          "name": "Visa history",
          "detail": "Copies of previous Schengen visas lawfully used (entry/exit stamps); multiple-entry visas of 1, 2 then 5 years are granted on a cascade basis for travellers with good history."
        },
        {
          "name": "Reason for frequent travel",
          "detail": "e.g. regular business with Schengen companies or close family living there."
        },
        {
          "name": "Passport validity",
          "detail": "Long remaining passport validity; the visa cannot run beyond passport validity minus 3 months."
        },
        {
          "name": "Insurance for first trip",
          "detail": "Insurance covering the first planned trip; you undertake to buy cover for later trips."
        }
      ],
      "Airport transit visa (A visa)": [
        {
          "name": "Visa or permit for final destination",
          "detail": "Valid visa or entry permit for the country you fly to."
        },
        {
          "name": "Onward ticket",
          "detail": "Confirmed booking of the onward flight from the same airport."
        }
      ]
    }
  },
  {
    "slug": "greece",
    "kind": "Embassy visa",
    "processing": "Up to 15 days; up to 45 calendar days if other Schengen states are consulted",
    "types": [
      {
        "name": "Schengen C visa: Tourism",
        "purpose": "Holiday, sightseeing or an organised tour in the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Note: GVCW's Greek fee table lists minors under 12 as 'Gratis', which differs from the EU standard; confirm with the Embassy. GVCW (Global Visa Center World, the authorised Greek visa centre) charges a EUR 30 service fee payable in PKR (ECB daily rate) on top of the visa fee. Visa fee is paid to the Embassy."
      },
      {
        "name": "Schengen C visa: Visiting family or friends",
        "purpose": "Visiting relatives or friends who live in the Schengen country",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Note: GVCW's Greek fee table lists minors under 12 as 'Gratis', which differs from the EU standard; confirm with the Embassy. GVCW (Global Visa Center World, the authorised Greek visa centre) charges a EUR 30 service fee payable in PKR (ECB daily rate) on top of the visa fee. Visa fee is paid to the Embassy."
      },
      {
        "name": "Schengen C visa: Business",
        "purpose": "Meetings, trade fairs, conferences or other business visits (no paid work)",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Set by the consulate to match the trip dates (single entry is the norm); multiple-entry visas valid 1 to 5 years can be issued to frequent travellers",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Single",
        "feeNote": "Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024). Note: GVCW's Greek fee table lists minors under 12 as 'Gratis', which differs from the EU standard; confirm with the Embassy. GVCW (Global Visa Center World, the authorised Greek visa centre) charges a EUR 30 service fee payable in PKR (ECB daily rate) on top of the visa fee. Visa fee is paid to the Embassy."
      },
      {
        "name": "Schengen C visa: Multiple entry (frequent travellers)",
        "purpose": "Repeat visits for tourism, family or business by applicants with a good visa history",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "1 year, then 2 years, then 5 years under the Visa Code cascade (Art. 24(2)) for applicants who have lawfully used earlier visas",
        "stay": "Up to 90 days in any 180-day period",
        "entries": "Multiple",
        "feeNote": "Same fee as a single-entry visa. Multiple entry is at the consulate's discretion; asking for it does not guarantee it. GVCW (Global Visa Center World, the authorised Greek visa centre) charges a EUR 30 service fee payable in PKR (ECB daily rate) on top of the visa fee. Visa fee is paid to the Embassy."
      },
      {
        "name": "Airport transit visa (A visa)",
        "purpose": "Changing flights in the international transit area of a Schengen airport without entering the Schengen area",
        "fee": {
          "amount": 90,
          "currency": "EUR"
        },
        "validity": "Covers the transit dates",
        "stay": "International transit area only; holder may not leave the airport",
        "entries": "Single",
        "feeNote": "Pakistan is on the EU common list of nationalities that need an airport transit visa. Not needed if you hold a valid visa or residence permit for a Schengen/EU state, Canada, Japan or the USA (Visa Code Art. 3(5)). Children aged 6 to under 12 pay EUR 45; children under 6 are free (Visa Code Art. 16, in force since 11 June 2024).  GVCW (Global Visa Center World, the authorised Greek visa centre) charges a EUR 30 service fee payable in PKR (ECB daily rate) on top of the visa fee. Visa fee is paid to the Embassy."
      }
    ],
    "documents": [
      "Schengen application form, fully completed and signed.",
      "Recent colour passport photo with white background (ICAO); GVCW asks for two, 3.5 x 4 cm.",
      "Passport valid 3 months beyond the visa end date, with 2 blank pages, issued within 10 years; copies of the first and last pages and all visas and stamps; previous passport if any.",
      "Travel medical insurance, minimum EUR 30,000, valid in all Schengen states for the whole stay.",
      "Cover letter explaining the visit.",
      "Return or round-trip flight reservation, plus intra-Schengen bookings if visiting several states.",
      "Hotel or other accommodation booking, or proof of sponsorship/private accommodation from the host.",
      "Original personal bank statement for the last 3 months, stamped and signed by the bank.",
      "Pakistani income tax returns for the last 2 assessment years.",
      "Employees: pay slips for 3 months, employment contract and employer's leave approval; company owners: company registration certificate; retirees: pension statements for 3 months.",
      "Spouse travelling together: spouse's name endorsed in both passports, otherwise original marriage certificate attested by MOFA Pakistan.",
      "Minors: notarised consent of the absent parent(s), parents' passport copies or birth certificate and parents' ID cards.",
      "Tourism: travel agency booking confirmation of an organised trip or other travel plan.",
      "Family/friend visit: certificate proving the family relationship.",
      "Business: invitation from the inviting company and cover letter from the employer, confirming identity, purpose and dates/place of stay.",
      "Airport transit: visa/permit for the destination country and onward travel documents.",
      "Each original must be accompanied by a copy; A4 format only; separate document pack per applicant."
    ],
    "notes": [
      "Apply to the consulate of the country that is your main destination (longest stay); if stays are equal, apply to the country you enter first.",
      "Apply no earlier than 6 months and normally no later than 15 days before travel; appointments in Pakistan are often scarce, so apply early.",
      "Decision normally within 15 calendar days; can be extended to 45 days if more documents or consultation are needed.",
      "The visa fee and the service-centre charge are non-refundable if the visa is refused.",
      "Book appointments only through the official embassy or outsourcing-partner website; embassies warn that no agent can sell appointments.",
      "A visa does not guarantee entry; border guards can ask for proof of purpose, funds and accommodation.",
      "Applications are lodged at GVCW visa centres (Islamabad, Lahore) and decided by the Greek Embassy Consular Office in Islamabad.",
      "All applicants must appear in person for biometrics.",
      "GVCW pages say apply at least 15 days before travel (one passage says 30 days); apply early.",
      "Greek MFA pages blocked automated access during research; fee of EUR 90 is also reported from the MFA Pakistan page via search."
    ],
    "sources": [
      "https://pk-gr.gvcworld.eu/en",
      "https://pk-gr.gvcworld.eu/en/visa-info-tourism",
      "https://pk-gr.gvcworld.eu/sites/default/files/paragraph/files/Schengen_checklist_PK.pdf",
      "https://pk-gr.gvcworld.eu/en/node/50",
      "https://www.mfa.gr/missionsabroad/en/pakistan-en/visas/general-schengen-visa-requirements.html",
      "https://ambislamabad.esteri.it/wp-content/uploads/2026/06/Pakistan_ENG.pdf",
      "https://eur-lex.europa.eu/eli/reg/2009/810/2024-06-11",
      "https://www.nyidanmark.dk/-/media/Files/US/Lovstof/Visumkodeks/Visumhaandbogen/annex_18.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "schengen-c-visa",
        "name": "Schengen short-stay (C) visa",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders need a Schengen visa for any visit to Greece. It allows up to 90 days in any 180-day period across the whole Schengen area for tourism, family visits or business (no work).",
        "requiresAny": [],
        "conditions": [
          "Greece must be your main destination (longest stay), or your first point of entry if the time spent in each country is equal.",
          "Apply no earlier than 6 months and no later than 15 calendar days before travel.",
          "You must apply in the consular district where you legally live (in Pakistan, by province as set by the mission)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the visa fee (EUR 90 adult, EUR 45 child 6 to under 12, free under 6). Service-centre charge is extra where an outsourcing partner is used.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate to match the trip; multiple-entry visas of 1 to 5 years can be issued to applicants with a good visa history",
        "processing": "Up to 15 days; up to 45 calendar days if other Schengen states are consulted. GVCW says apply between 6 months and 30 days before travel (elsewhere at least 15 days)",
        "howToApply": "Submit in person at a GVCW Visa Application Center for Greece (Islamabad, Lahore) or at the Greek Embassy consular office; all decisions are made by the Greek Embassy in Islamabad. Fees are paid in PKR."
      },
      {
        "id": "use-existing-schengen-visa",
        "name": "Travel on a valid Schengen visa you already hold",
        "kind": "Visa-free",
        "summary": "A uniform Schengen visa issued by any Schengen state is valid for the whole Schengen area, so a valid visa you already hold can be used to visit Greece without a new application.",
        "requiresAny": [
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The visa must be a uniform Schengen (C) visa valid for all Schengen states; a visa with limited territorial validity (LTV) cannot be used for states it excludes.",
          "The trip dates must fall inside the visa's validity, and the visa must still have entries left (a used single-entry visa cannot be reused).",
          "You must still have days left under the 90-days-in-any-180-days rule.",
          "Border guards can ask for proof of purpose, accommodation, funds and return; travelling for a purpose very different from the one the visa was issued for can lead to questions or refusal of entry."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No new visa fee.",
        "stay": "Whatever remains of the 90 days in any 180-day period, within the visa's validity",
        "validity": "As printed on your existing visa",
        "howToApply": "No application. Carry your passport with the visa, return ticket, accommodation proof, travel insurance and proof of funds for the border check.",
        "documents": [
          {
            "name": "Passport with valid Schengen visa",
            "detail": "Visa must cover the full travel dates and have entries remaining."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Shown on request at the border."
          },
          {
            "name": "Proof of accommodation and funds",
            "detail": "Hotel booking or host's invitation, and bank statement or cash/cards for the stay."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Cover of at least EUR 30,000 for the trip."
          }
        ]
      },
      {
        "id": "schengen-residence-permit",
        "name": "Visa-free visit with a Schengen-state residence permit or long-stay (D) visa",
        "kind": "Visa-free",
        "summary": "Pakistanis who hold a valid residence permit or national long-stay (D) visa issued by a Schengen state can visit Greece without a visa for up to 90 days in any 180-day period.",
        "requiresAny": [
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Only a residence permit or D visa issued by a Schengen state qualifies. A UK or US residence permit, or one issued by Ireland or Cyprus (not full Schengen members), does NOT give visa-free entry.",
          "The permit and your passport must be valid for the whole trip.",
          "Short stay only (no work); maximum 90 days in any 180-day period outside the issuing state."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "While the residence permit or D visa is valid",
        "howToApply": "No application. Travel with your passport and your Schengen residence card or D visa.",
        "documents": [
          {
            "name": "Valid passport",
            "detail": "Valid for the whole stay."
          },
          {
            "name": "Schengen-state residence permit or D visa",
            "detail": "Original card or visa, valid for the whole stay."
          }
        ]
      },
      {
        "id": "airport-transit-without-visa",
        "name": "Airport transit without an airport transit visa",
        "kind": "Visa-free",
        "summary": "Pakistan is on the EU list of nationalities needing an airport transit (A) visa just to change planes, but you are exempt if you hold certain visas or residence permits. You must stay in the international transit area.",
        "requiresAny": [
          "SCHENGEN_VISA",
          "IRELAND_VISA",
          "US_VISA",
          "CANADA_VISA",
          "JAPAN_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Exempt: holders of a valid Schengen visa or a residence permit issued by an EU/Schengen state (Visa Code Art. 3(5)).",
          "Exempt: holders of a valid visa for an EU state not fully in Schengen (e.g. Ireland), an EEA state, Canada, Japan or the USA, when travelling to the issuing country or another third country, or when returning from the issuing country after having used the visa (Visa Code Art. 3(5), as amended by Reg. 154/2012).",
          "Exempt: holders of a residence permit issued by Andorra, Canada, Japan, San Marino or the USA (as listed by the EU).",
          "UK residence permits are not on the EU-wide list; Germany says it also exempts UK residence-permit holders and family members of EU or UK citizens. Check the transit country's own rule.",
          "GCC residence permits do NOT exempt you.",
          "You must not leave the international transit area. Not every airport has one (Germany: generally only Frankfurt and Munich are open 24 hours); changing airports or collecting bags needs a full Schengen C visa."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "International transit area only",
        "validity": "Single transit",
        "howToApply": "No application. Carry the qualifying visa or permit, the onward boarding pass/ticket and the visa for your final destination. The airline will check this before boarding.",
        "documents": [
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Original, valid on the transit date (US/Canada/Japan/Irish visa: only when travelling to or, after use, returning from that country)."
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed connecting flight from the same airport."
          },
          {
            "name": "Visa or permit for final destination",
            "detail": "If the final destination requires one."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply from your country of residence (GCC, UK, USA or elsewhere)",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad apply for the Schengen visa to Greece's embassy, consulate or visa centre in their country of residence rather than in Pakistan.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be a legal resident of the country where you apply (Visa Code Art. 6); visitors without residence may be refused unless the consulate accepts a justified reason.",
          "Most missions require your residence permit to remain valid for at least 3 months after your planned return; check the local checklist.",
          "Same visa type, fee, insurance and core documents as in Pakistan, plus your residence permit (original and copy); proof of finances usually comes from your country of residence."
        ],
        "fee": null,
        "feeNote": "Same EUR visa fee; the local service-centre charge differs by country.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Usually 15 calendar days; up to 45 days",
        "howToApply": "Book through the official Greece visa partner in your country of residence (for example in the UAE, Saudi Arabia, UK or USA) and follow that mission's local checklist.",
        "documents": [
          {
            "name": "Residence permit / Emirates ID / iqama / BRP / green card",
            "detail": "Original and copy, valid normally 3+ months beyond return."
          },
          {
            "name": "Local employment letter and bank statements",
            "detail": "From your country of residence, per the local checklist."
          }
        ]
      },
      {
        "id": "eu-family-member-visa",
        "name": "Free fast-track visa for family members of EU/EEA/Swiss citizens",
        "kind": "Embassy visa",
        "summary": "The spouse, children or dependent parents of an EU, EEA or Swiss citizen who travel with or join that citizen in Greece still need a Schengen visa, but it is free and processed on an accelerated basis.",
        "requiresAny": [],
        "conditions": [
          "The EU/EEA/Swiss family member must be travelling with you or already be in a Schengen state other than their own country of nationality (free-movement rules); visiting your relative in their own home country follows normal rules.",
          "Proof of the family relationship (Nikah Nama/marriage registration certificate, birth certificate or FRC) and the EU citizen's passport copy are required.",
          "Fewer documents are needed (no proof of funds or of return is normally required for free-movement cases)."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "Visa fee waived; the service-centre charge may still apply.",
        "stay": "Up to 90 days in any 180-day period",
        "validity": "Set by the consulate",
        "processing": "Accelerated (as soon as possible, normally within 15 days)",
        "howToApply": "Apply through the same embassy or visa centre as the standard visa, choosing the EU/EEA family-member category.",
        "documents": [
          {
            "name": "EU/EEA/Swiss citizen's passport or ID copy",
            "detail": "Of the family member you travel with or join."
          },
          {
            "name": "Proof of family relationship",
            "detail": "Apostilled/attested Nikah Nama or marriage registration certificate, child's birth certificate or FRC, in English."
          },
          {
            "name": "Proof the EU citizen is travelling or residing in the Schengen state",
            "detail": "e.g. their travel booking or registration/residence proof."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Valid at least 3 months beyond the visa end date (GVCW: after return to Pakistan), at least 2 blank visa pages, issued within the previous 10 years; previous passport if any."
          },
          {
            "name": "Passport copies",
            "detail": "Clear copy of the first and last pages and of all visas and stamps."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of your Pakistani identity card, required from every Pakistani applicant as proof of residence in the consular district (EU list for Pakistan, point 1.1)."
          },
          {
            "name": "NADRA Family Registration Certificate (FRC)",
            "detail": "Issued in English by NADRA; shows your family and is the main proof of ties to Pakistan (EU list for Pakistan, point 1.4.1)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Schengen visa application form",
            "detail": "Fully completed and signed by the applicant (a parent or legal guardian signs for a minor)."
          },
          {
            "name": "Photo",
            "detail": "Two recent colour photos, 3.5 x 4 cm, facing forward, white background (ICAO)."
          },
          {
            "name": "Biometrics",
            "detail": "10 fingerprints and a facial image are taken in person at submission; not needed if given for a Schengen visa in the last 59 months; children under 12 are exempt."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Original personal bank statement for the last 3 months, stamped and signed by the bank (Greek Embassy checklist)."
          },
          {
            "name": "NTN certificate",
            "detail": "National Tax Number certificate, or proof of exemption."
          },
          {
            "name": "FBR tax return acknowledgements",
            "detail": "Pakistani income tax declarations for the last 2 assessment years."
          },
          {
            "name": "Other income or assets (if needed)",
            "detail": "If any of the above cannot be produced: property, rental income, investments or other documented means of subsistence."
          },
          {
            "name": "Sponsorship proof (if someone else pays)",
            "detail": "Sponsor's letter and finances; some states require their own official sponsorship form."
          },
          {
            "name": "Funds for the stay",
            "detail": "Greek reference amount: EUR 50 per person per day, minimum EUR 300 for stays up to 5 days; halved for minors."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employees: employer letter",
            "detail": "Approving leave, with dates of absence, your position, salary, length of employment, purpose of absence and employer contact number."
          },
          {
            "name": "Employees: salary slips and contract",
            "detail": "Pay slips for the last 3 months before applying and a copy of the employment contract."
          },
          {
            "name": "Government employees: NOC",
            "detail": "No Objection Certificate from your department stating the dates of the visit."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Certificate of company registration (plus company bank statements where the mission asks)."
          },
          {
            "name": "Retired",
            "detail": "Pension statements for the last 3 months and proof of regular income from property or business."
          },
          {
            "name": "Students",
            "detail": "Proof of enrolment at university/school and student card; leave letter where asked."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return flight reservation",
            "detail": "Return or round-trip booking from/to Pakistan; do not buy the ticket before the visa is issued."
          },
          {
            "name": "Intra-Schengen travel",
            "detail": "If visiting several Schengen states, reservations of trains, flights or car rental between them."
          },
          {
            "name": "Accommodation",
            "detail": "Bookings covering the whole stay in the Schengen area (hotel, apartment, hostel), or the host's sponsorship/accommodation proof."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Minimum EUR 30,000 cover for emergency medical treatment, hospitalisation and medical repatriation, valid in all Schengen states for the whole stay."
          },
          {
            "name": "Cover letter / itinerary",
            "detail": "Explaining the purpose, dates, places and who pays."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation / proof of sponsorship",
            "detail": "Letter from the host with their address and contact details, the relationship and who pays; some states require a national official form."
          },
          {
            "name": "Host's ID",
            "detail": "Copy of host's passport or national ID, and residence permit if the host is not a citizen."
          },
          {
            "name": "Proof of relationship",
            "detail": "FRC or national civil-status records; for spouses, Nikah Nama and/or Marriage Registration Certificate issued in English by the Union Council."
          },
          {
            "name": "Spouse travelling together",
            "detail": "Spouse's name endorsed in both passports, otherwise original marriage certificate attested by MOFA Pakistan."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parental consent affidavit",
            "detail": "Written consent certified by a public notary from the non-travelling parent (or both parents if travelling alone); required even if that parent holds a valid visa, except where one parent has sole custody."
          },
          {
            "name": "Parents' CNIC and passport copies",
            "detail": "Copies of parents' passports, or birth certificate and parents' ID cards."
          },
          {
            "name": "Proof of school enrolment",
            "detail": "Letter from school."
          },
          {
            "name": "Court order (if applicable)",
            "detail": "Establishing guardianship or sole custody for the trip."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Previous visa refusals",
            "detail": "Copies of any earlier refusals; failing to declare a refusal can itself lead to refusal."
          },
          {
            "name": "Appointment confirmation",
            "detail": "Printed booking confirmation from the official appointment system."
          },
          {
            "name": "Originals with copies",
            "detail": "Each original with a copy; A4 only; separate document pack per applicant."
          },
          {
            "name": "Cover letter",
            "detail": "Explaining the details of the visit (mandatory for all applicants)."
          }
        ]
      }
    ],
    "typeExtras": {
      "Schengen C visa: Tourism": [
        {
          "name": "Travel agency certificate",
          "detail": "Confirmation of the booking of an organised trip, or another document showing travel plans."
        }
      ],
      "Schengen C visa: Visiting family or friends": [
        {
          "name": "Certificate of family relationship",
          "detail": "If visiting relatives; plus host's sponsorship/private accommodation proof."
        }
      ],
      "Schengen C visa: Business": [
        {
          "name": "Invitation from the inviting company",
          "detail": "Confirming your identity, purpose (meetings, conferences, training, business events) and period and place of stay."
        },
        {
          "name": "Cover letter from your employer",
          "detail": "Confirming the same points."
        }
      ],
      "Schengen C visa: Multiple entry (frequent travellers)": [
        {
          "name": "Visa history",
          "detail": "Copies of previous Schengen visas lawfully used (entry/exit stamps); multiple-entry visas of 1, 2 then 5 years are granted on a cascade basis for travellers with good history."
        },
        {
          "name": "Reason for frequent travel",
          "detail": "e.g. regular business with Schengen companies or close family living there."
        },
        {
          "name": "Passport validity",
          "detail": "Long remaining passport validity; the visa cannot run beyond passport validity minus 3 months."
        },
        {
          "name": "Insurance for first trip",
          "detail": "Insurance covering the first planned trip; you undertake to buy cover for later trips."
        }
      ],
      "Airport transit visa (A visa)": [
        {
          "name": "Visa or permit for final destination",
          "detail": "Valid visa or entry permit for the country you fly to."
        },
        {
          "name": "Onward ticket",
          "detail": "Confirmed booking of the onward flight from the same airport."
        }
      ]
    }
  },
  {
    "slug": "ireland",
    "kind": "Embassy visa",
    "processing": "Several weeks (commonly 4 to 8+ weeks); apply up to 3 months before travel",
    "types": [
      {
        "name": "Short Stay 'C' Visit Visa: Tourist (single entry)",
        "purpose": "Holiday or sightseeing in Ireland",
        "fee": {
          "amount": 60,
          "currency": "EUR"
        },
        "validity": "Dates set by the visa office around the trip",
        "stay": "Up to 90 days (actual permission set by the border officer)",
        "entries": "Single",
        "feeNote": "Irish visa fees: single entry EUR 60, multiple entry EUR 100, transit EUR 25 (Irish Immigration Service). No child discount found. Pakistan is not on the published fee-exempt list as far as could be seen. VFS Global service charge in Pakistan could not be confirmed from an official page.",
        "processing": "Irish Immigration Service does not publish a single Pakistan timeline; third-party guides say 4 to 12 weeks. Apply up to 3 months before travel."
      },
      {
        "name": "Short Stay 'C' Visit Visa: Visit family/friends (single entry)",
        "purpose": "Visiting relatives or friends living in Ireland",
        "fee": {
          "amount": 60,
          "currency": "EUR"
        },
        "validity": "Dates set by the visa office around the trip",
        "stay": "Up to 90 days",
        "entries": "Single",
        "feeNote": "VFS Global service charge in Pakistan not confirmed from an official page.",
        "processing": "Irish Immigration Service does not publish a single Pakistan timeline; third-party guides say 4 to 12 weeks. Apply up to 3 months before travel."
      },
      {
        "name": "Short Stay 'C' Business Visa (single entry)",
        "purpose": "Meetings, conferences or other business visits (no paid work)",
        "fee": {
          "amount": 60,
          "currency": "EUR"
        },
        "validity": "Dates set by the visa office around the trip",
        "stay": "Up to 90 days",
        "entries": "Single",
        "feeNote": "VFS Global service charge in Pakistan not confirmed from an official page.",
        "processing": "Irish Immigration Service does not publish a single Pakistan timeline; third-party guides say 4 to 12 weeks. Apply up to 3 months before travel."
      },
      {
        "name": "Short Stay 'C' Visa: Multiple entry",
        "purpose": "Repeat visits for tourism, family or business",
        "fee": {
          "amount": 100,
          "currency": "EUR"
        },
        "validity": "Set by the visa office",
        "stay": "Up to 90 days per visit",
        "entries": "Multiple",
        "feeNote": "Usually only for applicants with a good Irish visa history (typically at least 2 previous single-entry visas). If a single-entry visa is issued instead, the fee difference is not refunded.",
        "processing": "Irish Immigration Service does not publish a single Pakistan timeline; third-party guides say 4 to 12 weeks. Apply up to 3 months before travel."
      },
      {
        "name": "Transit visa",
        "purpose": "Passing through an Irish airport or seaport to another country",
        "fee": {
          "amount": 25,
          "currency": "EUR"
        },
        "validity": "Covers the transit dates",
        "stay": "Transit only",
        "entries": "Single",
        "feeNote": "Pakistan does not appear on Ireland's transit-visa-required list as it was available, so Pakistanis generally do not need one if they stay airside; they do need a full visit visa to pass through Irish border control. Verify on irishimmigration.ie for the route."
      }
    ],
    "documents": [
      "Online AVATS application, with the printed, signed and dated summary/declaration form.",
      "Original passport valid at least 6 months after leaving Ireland, with 2 empty pages, plus copies of the bio page, all visas and stamps, and all previous passports.",
      "Two recent colour passport photos, white background, not older than 3 months.",
      "Application letter explaining the reason for travel, dates and who pays, and committing to obey visa conditions.",
      "Bank statements for the last 6 months (applicant and sponsor if any); explain large deposits or withdrawals.",
      "Employment letter and salary certificate dated within 4 weeks of applying, or business/study proof.",
      "Evidence of ties and obligations to return to Pakistan (job, family, property, studies).",
      "Tourism: hotel booking and travel itinerary.",
      "Visit family/friends: invitation letter from the host, copy of host's passport and Irish residence permit (IRP) card, and evidence of the relationship.",
      "Business: invitation letter from the Irish company and employer letter confirming the trip and who pays.",
      "Copies of any previous visa refusals (Irish, UK, Schengen, etc.) must be declared.",
      "Minors: birth certificate, copies of both parents' passports, and parental consent letter(s).",
      "Documents not in English must be translated by an official translator.",
      "Fingerprints (biometrics) are required for applicants aged 6+ residing in Pakistan.",
      "Travel/medical insurance is normally requested only if the visa is approved."
    ],
    "notes": [
      "Ireland is not in the Schengen area: a Schengen visa or a UK visa does not allow travel to Ireland. Pakistan is not eligible for the British Irish Visa Scheme and is not on the Short Stay Visa Waiver list as found.",
      "Apply online via AVATS, then submit passport and documents at the location named on the summary form (VFS Global centres in Pakistan per third-party sources).",
      "Which Irish office decides Pakistani applications (Dublin Visa Office vs Embassy Abu Dhabi) could not be confirmed from an official page.",
      "Visa and service fees are non-refundable if refused; refusals can be appealed within 2 months.",
      "A visa does not guarantee entry; the immigration officer at the airport decides permission to land and length of stay.",
      "The New Delhi checklist used as a model (official, Mar 2026) is for India; the Pakistan-specific checklist could not be retrieved."
    ],
    "sources": [
      "https://www.irishimmigration.ie/preclearance-and-entry-visas-fees/",
      "https://www.ireland.ie/en/pakistan/islamabad/services/visas/visas-for-ireland/",
      "https://www.irishimmigration.ie/at-the-border/transit-including-transfer-visa-advice/",
      "https://assets.ireland.ie/documents/NDVO_VAC_Checklist_-_April_2026.pdf",
      "https://en.wikipedia.org/wiki/Visa_policy_of_Ireland",
      "https://assets.ireland.ie/documents/List_of_Visa_Required_Non_Visa_Required_Nationalities_-_May_2025.pdf",
      "https://www.irishstatutebook.ie/eli/2014/si/473/made/en/print",
      "https://www.irishimmigration.ie/coming-to-visit-ireland/short-stay-visa-waiver-programme/",
      "https://www.irishimmigration.ie/coming-to-visit-ireland/british-irish-visa-scheme/",
      "https://www.irishimmigration.ie/applications-directed-to-the-dublin-visa-office/",
      "https://assets.ireland.ie/documents/Visit_Checklist_2025.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "irish-c-visit-visa",
        "name": "Irish short-stay 'C' visit visa",
        "kind": "Embassy visa",
        "summary": "Pakistan is on Ireland's visa-required list, so Pakistanis need an Irish visa for any visit. Ireland is not in Schengen: a Schengen or UK visa does not let you enter Ireland.",
        "requiresAny": [],
        "conditions": [
          "Pakistan is not eligible for the Short Stay Visa Waiver Programme (for UK-visa holders of listed nationalities) or the British Irish Visa Scheme (China and India only).",
          "Apply up to 3 months before travel.",
          "A visa does not guarantee entry; the immigration officer decides permission to land and length of stay."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types: EUR 60 single entry, EUR 100 multiple entry, EUR 25 transit. Visa and service fees are not refunded if refused.",
        "stay": "Up to 90 days (set by the border officer)",
        "validity": "Set by the visa office around the trip dates",
        "processing": "Several weeks (commonly 4 to 8+); no Pakistan-specific official timeline found",
        "howToApply": "Apply online on AVATS (irishimmigration.ie), print, sign and date the summary/declaration, then send or submit your passport and documents where the summary form directs (a VFS Global centre or the Dublin Visa Office). Which office handles Pakistan could not be confirmed officially."
      },
      {
        "id": "airside-transit-no-visa",
        "name": "Airside transit at an Irish airport without a transit visa",
        "kind": "Visa-free",
        "summary": "Pakistan is not on Ireland's transit-visa list, so Pakistanis connecting between international flights at an Irish airport without passing immigration control do not need an Irish transit visa.",
        "requiresAny": [],
        "conditions": [
          "You must stay airside and not pass through Irish border control.",
          "You need a confirmed onward ticket and any visa needed for your final destination.",
          "If you must leave the airport or pass immigration (e.g. to change airport or collect bags), you need a full Irish visit visa.",
          "Pakistan was absent from the transit-visa schedule in the Immigration Act 2004 (Visas) Order 2014 as made and in current secondary listings; irishimmigration.ie could not be read directly, so confirm with the airline."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No fee.",
        "stay": "Airside transit only",
        "validity": "Single transit",
        "howToApply": "No application; the airline checks your onward ticket and destination visa at check-in.",
        "documents": [
          {
            "name": "Onward boarding pass/ticket",
            "detail": "Connecting international flight."
          },
          {
            "name": "Visa for final destination",
            "detail": "If required."
          }
        ]
      },
      {
        "id": "eu-family-member-residence-card",
        "name": "Visa-free entry with an EU 'Residence card of a family member of a Union citizen'",
        "kind": "Visa-free",
        "summary": "Pakistanis who hold a 'Residence card of a family member of a Union citizen' issued under Article 10 of the EU Free Movement Directive do not need an Irish visa.",
        "requiresAny": [
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Only the Article 10 family-member residence card qualifies; an ordinary Schengen residence permit (e.g. a Belgian titre de sejour) does NOT.",
          "UK or US residence does not exempt you.",
          "Holders of a valid Irish Residence Permit are also exempt."
        ],
        "fee": {
          "amount": 0,
          "currency": "EUR"
        },
        "feeNote": "No visa fee.",
        "stay": "As granted by the border officer",
        "validity": "While the card is valid",
        "howToApply": "No application; present your passport and the residence card at the Irish border, ideally travelling with or to join the EU citizen.",
        "documents": [
          {
            "name": "Passport",
            "detail": "Valid for the stay."
          },
          {
            "name": "Article 10 residence card",
            "detail": "'Residence card of a family member of a Union citizen', original."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply from your country of residence (GCC, UK, USA or elsewhere)",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad apply on AVATS from their country of residence and submit where the summary form directs, e.g. VFS Global in the UAE, Saudi Arabia, Qatar, Kuwait or the UK.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must give evidence of your permission to live in that country (residence card front and back), valid at least 3 months after your planned return from Ireland.",
          "A UK visa or residence permit does not replace the Irish visa (Pakistan is not in the visa waiver or BIVS schemes)."
        ],
        "fee": null,
        "feeNote": "Same EUR 60/100 visa fee; local VFS service charge differs.",
        "stay": "Up to 90 days",
        "validity": "Set by the visa office",
        "processing": "Varies by processing office",
        "howToApply": "Apply on AVATS choosing your country of residence; submit at the local VFS Global Ireland centre or embassy named on your summary form.",
        "documents": [
          {
            "name": "Residence permit",
            "detail": "Copy of front and back, valid 3+ months beyond return from Ireland."
          },
          {
            "name": "Local bank statements and employment letter",
            "detail": "From your country of residence."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Valid at least 6 months after you plan to leave Ireland, with at least 2 empty visa pages."
          },
          {
            "name": "Passport copies",
            "detail": "Copy of the bio-data page and all visa and immigration stamp pages."
          },
          {
            "name": "Previous passports",
            "detail": "Full copies of all previous passports."
          },
          {
            "name": "CNIC and FRC",
            "detail": "Commonly supplied as proof of identity and family ties; not on an official Pakistan-specific Irish checklist (none could be retrieved)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "AVATS application summary",
            "detail": "Online application on AVATS; print the summary/declaration, sign and date it (a parent or guardian signs for under-18s)."
          },
          {
            "name": "Photos",
            "detail": "Two recent colour passport photos on a clear white background, not older than 3 months (Irish New Delhi checklist) or 6 months (other Irish checklists); write your name on the back."
          },
          {
            "name": "Biometrics",
            "detail": "Fingerprints are taken from applicants aged 6+ residing in Pakistan."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statements",
            "detail": "Detailed statements for the last 6 months immediately before applying (applicant, and sponsor if used), showing enough money for the trip and stay; fixed-term savings not accepted unless the bank confirms access."
          },
          {
            "name": "Large deposits explained",
            "detail": "Large credits/debits shortly before the statement must be explained, or they are disregarded."
          },
          {
            "name": "Cost estimate (if sponsored)",
            "detail": "Estimate of trip costs and who pays."
          },
          {
            "name": "Sponsor's statements",
            "detail": "If a host in Ireland supports you: their 6-month bank statements."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employment letter and salary certificate",
            "detail": "On letterhead, dated within 4 weeks before applying, with position, salary and approved leave."
          },
          {
            "name": "Self-employed / company owner",
            "detail": "Company registration, tax registration and evidence of business activity."
          },
          {
            "name": "Students",
            "detail": "Proof of enrolment and letter from the school/university allowing travel on the dates."
          },
          {
            "name": "Retired",
            "detail": "Proof of pension."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Application letter",
            "detail": "Signed, in English, with full contact details: reason for travel, dates and length of stay, who pays, family in Ireland/UK/EU, your Irish contact's details, your obligations to return, and a promise to obey visa conditions and not become a burden on the State."
          },
          {
            "name": "Hotel booking",
            "detail": "Confirmation including address and exact dates, and whether paid."
          },
          {
            "name": "Travel itinerary",
            "detail": "Day-by-day plan; give full UK travel details if also visiting the UK."
          },
          {
            "name": "Evidence of obligations to return",
            "detail": "Job, family, property, studies or other ties to Pakistan."
          },
          {
            "name": "Travel/medical insurance",
            "detail": "Irish checklists for some missions say it is only needed if the visa is approved; others ask for it with the application. Have cover ready."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter",
            "detail": "Original, signed, up to date, from the host in Ireland with their address, how you know each other, whether you will stay with them and confirmation you will obey the visa conditions and leave on time."
          },
          {
            "name": "Host's passport and permission",
            "detail": "Copy of host's passport bio page and signature; if non-EEA, copy of their Irish Residence Permit (IRP) card front and back."
          },
          {
            "name": "Host's proof of address",
            "detail": "Current utility bill in the host's name if you stay with them."
          },
          {
            "name": "Proof of relationship",
            "detail": "Documents showing the family link."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Child's documents",
            "detail": "Copy of the child's passport and birth certificate."
          },
          {
            "name": "Parents' IDs",
            "detail": "Copies of both parents'/guardians' passports or other ID showing their signatures."
          },
          {
            "name": "Consent letters",
            "detail": "Signed consent from both parents if the child travels alone, or from the non-travelling parent if travelling with one parent."
          },
          {
            "name": "Court order (sole custody)",
            "detail": "If one parent has sole custody."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Previous refusals and migration history",
            "detail": "Declare every refusal for any country with the refusal letters; concealment leads to refusal and can mean a ban of up to 5 years."
          },
          {
            "name": "Translations",
            "detail": "Every non-English document with a full translation by an official translator (self-translation not accepted), stating accuracy, date, translator's name, signature and contact details."
          },
          {
            "name": "Originals",
            "detail": "Documents should be originals; keep copies. Fees are not refunded if refused."
          }
        ]
      }
    ],
    "typeExtras": {
      "Short Stay 'C' Visit Visa: Tourist (single entry)": [
        {
          "name": "Hotel booking and itinerary",
          "detail": "Mandatory for tourism: reservation for the whole stay and travel itinerary."
        }
      ],
      "Short Stay 'C' Visit Visa: Visit family/friends (single entry)": [
        {
          "name": "Invitation letter from host",
          "detail": "Mandatory even if you will not stay with them."
        },
        {
          "name": "Host's passport and IRP card",
          "detail": "Copy of passport and IRP card (front and back) if the host is non-EEA."
        }
      ],
      "Short Stay 'C' Business Visa (single entry)": [
        {
          "name": "Invitation from Irish company",
          "detail": "On letterhead with dates, purpose and who pays."
        },
        {
          "name": "Employer letter",
          "detail": "Confirming you travel for work purposes and stating who finances the trip."
        }
      ],
      "Short Stay 'C' Visa: Multiple entry": [
        {
          "name": "Previous Irish visa history",
          "detail": "Evidence of earlier Irish visas used in line with their conditions (multiple entry is usually only for good travel history); fee difference not refunded if a single-entry visa is issued."
        },
        {
          "name": "Reason for repeated travel",
          "detail": "e.g. regular business or close family in Ireland."
        }
      ],
      "Transit visa": [
        {
          "name": "Usually not needed",
          "detail": "Pakistanis staying airside do not need a transit visa; if you pass immigration you need a visit visa."
        },
        {
          "name": "Onward ticket and destination visa",
          "detail": "If an Irish transit visa is ever applied for."
        }
      ]
    }
  },
  {
    "slug": "uae",
    "kind": "eVisa",
    "processing": "Usually 2-5 working days through a registered agency or airline; may take longer for Pakistani applicants because of extra security checks",
    "types": [
      {
        "name": "Tourist Visa, 30 days, single entry",
        "purpose": "Tourism or leisure visit, sponsored by a UAE tourism company, airline or hotel",
        "fee": {
          "amount": 200,
          "currency": "AED"
        },
        "validity": "Must be used within 60 days of issue (agency practice; varies)",
        "stay": "30 days from entry",
        "entries": "Single",
        "feeNote": "AED 200 is the official GDRFA Dubai government fee, plus 5% VAT. Pakistanis can only apply through a UAE-licensed sponsor (travel agency, airline such as Emirates/flydubai/Air Arabia, or hotel), which adds its own service charge and usually mandatory UAE health insurance. Applications through ICP (other emirates) list separate request, issue and e-service fee lines, and press reports an extra AED 100 e-channel fee. The final price therefore varies by channel."
      },
      {
        "name": "Tourist Visa, 60 days, single entry",
        "purpose": "Longer tourism or leisure visit, sponsored by a UAE tourism company, airline or hotel",
        "fee": {
          "amount": 300,
          "currency": "AED"
        },
        "validity": "Must be used within 60 days of issue (agency practice; varies)",
        "stay": "60 days from entry",
        "entries": "Single",
        "feeNote": "AED 300 is the official GDRFA Dubai government fee, plus 5% VAT. The sponsor's service charge and insurance come on top, as for the 30-day visa."
      },
      {
        "name": "Tourist Visa, 30 or 60 days, multiple entry",
        "purpose": "Tourism with exits and re-entries during validity, sponsored by a UAE tourism establishment",
        "fee": null,
        "validity": "30 or 60 days",
        "stay": "Up to 30 or 60 days in total",
        "entries": "Multiple",
        "feeNote": "The GDRFA lists this service (node 13895), but its fee could not be read from an official page because the site was unavailable. Third-party figures conflict (about AED 300 to 1,500)."
      },
      {
        "name": "Visit Visa for relatives/friends (sponsored by UAE resident or citizen)",
        "purpose": "Visit to a relative or friend living in the UAE, sponsored by that person",
        "fee": null,
        "validity": "Typically 30, 60 or 90 days",
        "stay": "As issued",
        "entries": "Single",
        "feeNote": "Applied by the UAE-based sponsor through ICP or GDRFA. The fee depends on duration and emirate and could not be confirmed from an official page (GDRFA/ICP pages unavailable during research)."
      },
      {
        "name": "Transit Visa (48 or 96 hours)",
        "purpose": "Stopover in the UAE while transiting to a third country",
        "fee": null,
        "validity": "Short; must be used within the issue window",
        "stay": "48 or 96 hours",
        "entries": "Single",
        "feeNote": "Applied for only through the UAE airline you are flying with (Emirates, flydubai, Etihad, Air Arabia). The 48-hour visa is reported as free and the 96-hour visa as about AED 50, but neither figure was confirmed on an official page."
      }
    ],
    "documents": [
      "Passport valid for at least 6 months, with blank pages.",
      "Recent passport-size colour photo on a white background.",
      "CNIC copy (agency requirement for Pakistani applicants).",
      "Confirmed return or onward air ticket.",
      "Confirmed hotel booking, or the sponsor's address and documents for a family visit.",
      "Personal bank statement for the last 6 months showing sufficient funds; agents advise a substantial balance.",
      "Valid UAE-accepted health insurance for the stay.",
      "For a family visit: sponsor's Emirates ID, passport and residence visa copies, and proof of relationship.",
      "Application submitted through a registered UAE travel agency, airline or hotel. Pakistani applicants cannot apply directly."
    ],
    "notes": [
      "Pakistanis have no visa on arrival and no visa-free entry. The visa must be issued before travel, through a UAE-licensed sponsor.",
      "From late 2025 to mid-2026, UAE visit visas for Pakistanis were heavily restricted, with very high rejection rates. On 1 August 2026, UAE embassy officials and travel agents said visit visas had resumed for ordinary passport holders applying through registered travel agents, and that family applications were being processed more smoothly.",
      "Approval is at the UAE authorities' discretion. Forged documents, earlier overstays and weak finances are cited as the main reasons for refusal.",
      "Pakistani passport holders are not eligible for the UAE visa on arrival available to holders of US visas, green cards, or UK/EU residence.",
      "The 5-year multiple-entry tourist visa (official total AED 650 according to Gulf News) needs a bank balance of about USD 4,000. In practice, Pakistani passport holders rarely obtain it, so it is not listed as a main option.",
      "Overstaying can lead to daily fines and a ban on re-entry."
    ],
    "sources": [
      "https://gdrfad.gov.ae/en/node/13896",
      "https://gdrfad.gov.ae/en/node/13895",
      "https://icp.gov.ae/en/service/issuance-of-entry-permits-from-ports-land-sea-and-air",
      "https://www.thenationalnews.com/news/uae/2026/11/02/visit-dubai-uae-tourist-visa-30-day-60-day-multiple-entry/",
      "https://www.arabnews.pk/pakistan/uae-resumes-visit-visas-for-pakistanis-applying-through-registered-travel-agents-2653059",
      "https://www.dawn.com/news/1958126",
      "https://gulfnews.com/living-in-uae/visa-immigration/how-much-do-different-types-of-uae-visit-visas-cost-1.1663688013206",
      "https://www.thenationalnews.com/news/uae/2024/07/04/pakistan-envoy-urges-citizens-to-abide-by-uae-visit-visa-rules-or-risk-being-sent-home",
      "https://propakistani.pk/2025/02/22/uae-embassy-shares-new-visa-guidelines-for-pakistanis/",
      "https://gulfnews.com/living-in-uae/visa-immigration/dubai-family-visit-visa-minimum-salary-requirements-explained-1.500618324",
      "https://gulfnews.com/business/tourism/gdrfa-clarifies-visit-visa-rules-for-relatives-and-friends-1.500610820",
      "https://u.ae/en/information-and-services/visa-and-emirates-id/transit-visa",
      "https://www.flydubai.com/en/plan/visas-and-passports/uae-visas",
      "https://u.ae/en/information-and-services/visa-and-emirates-id/visit-visas/evisa-for-gcc-residents",
      "https://gulfnews.com/living-in-uae/visa-immigration/uae-evisa-for-gcc-residents-eligibility-requirements-fees-and-how-to-apply-1.500625775",
      "https://www.khaleejtimes.com/uae/uae-expands-entry-visit-visa-eligibility"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "uae-tourist-visa-via-sponsor",
        "name": "UAE tourist visa through a licensed UAE sponsor",
        "kind": "eVisa",
        "summary": "Pakistani passport holders must get a UAE visa before travel. It is applied for online by a UAE-licensed sponsor (travel agency, UAE airline or hotel). Pakistanis cannot apply on their own.",
        "requiresAny": [],
        "conditions": [
          "Ordinary Pakistani passport",
          "Application lodged by a UAE-registered travel agency, UAE airline (Emirates, flydubai, Etihad, Air Arabia) or hotel"
        ],
        "fee": null,
        "main": true,
        "feeNote": "Government fee depends on the visa type (see the visa types). The sponsor's service charge and the mandatory health insurance come on top.",
        "stay": "30 or 60 days from entry, depending on the visa bought",
        "validity": "Usually must be used within about 60 days of issue (sponsor practice; varies)",
        "processing": "Usually 2-5 working days; Pakistani applications can take longer because of security checks",
        "howToApply": "Through a registered travel agent in Pakistan that works with a UAE sponsor, or through the visa service of the UAE airline you are flying with."
      },
      {
        "id": "uae-visit-visa-sponsored-by-resident",
        "name": "Visit visa sponsored by a relative or friend living in the UAE",
        "kind": "eVisa",
        "summary": "A UAE resident or citizen can apply for a visit visa for a relative or friend through GDRFA (Dubai) or ICP (other emirates). The sponsor applies from inside the UAE.",
        "requiresAny": [],
        "conditions": [
          "Sponsor must hold a valid UAE residence visa and Emirates ID",
          "Dubai (GDRFA) minimum monthly salary of the sponsor, as reported by Gulf News citing GDRFA: AED 4,000 for first-degree relatives (parents, spouse, children), AED 8,000 for second- or third-degree relatives, AED 15,000 for friends",
          "Sponsor must prove the relationship (birth or marriage certificate)"
        ],
        "fee": null,
        "feeNote": "Fee depends on emirate and duration; not confirmed on an official page.",
        "stay": "30, 60 or 90 days, as issued",
        "validity": "As issued",
        "processing": "Several working days after the sponsor applies",
        "howToApply": "The UAE-based sponsor applies on the GDRFA Dubai smart services/app, at an Amer centre (Dubai), or on the ICP smart services platform (other emirates), then sends the approved e-visa to the visitor.",
        "documents": [
          {
            "name": "Sponsor's Emirates ID and residence visa",
            "detail": "Copies of the sponsor's valid Emirates ID, passport and UAE residence visa."
          },
          {
            "name": "Sponsor's income proof",
            "detail": "Salary certificate, attested labour contract, or partnership/trade licence documents for business owners."
          },
          {
            "name": "Proof of relationship",
            "detail": "Birth certificate (parents/children) or marriage certificate (spouse). Pakistani documents such as a NADRA FRC/MRC are normally attested; ask the sponsor which attestation the UAE office wants."
          },
          {
            "name": "Tenancy contract",
            "detail": "Sponsor's tenancy contract (Ejari) is commonly asked for as proof of accommodation."
          },
          {
            "name": "Visitor's passport copy and photo",
            "detail": "Clear colour copy of the visitor's passport bio page (valid at least 6 months) and a recent colour photo on a white background."
          }
        ]
      },
      {
        "id": "uae-transit-visa",
        "name": "UAE transit visa (48 or 96 hours) through a UAE airline",
        "kind": "eVisa",
        "summary": "Passengers connecting through the UAE to a third country can get a short transit visa, which only the UAE airline they are flying with can apply for.",
        "requiresAny": [],
        "conditions": [
          "Must be flying with a UAE-based airline (Emirates, flydubai, Etihad or Air Arabia), which sponsors the visa",
          "Confirmed onward ticket to a third destination, not back to the country you came from",
          "48-hour visa: passport valid at least 3 months. 96-hour visa: passport valid at least 6 months",
          "Cannot be extended, and a 48-hour visa cannot be converted to 96 hours",
          "Must be approved before arrival"
        ],
        "fee": null,
        "feeNote": "The UAE government portal states the 48-hour visa is free and the 96-hour visa is AED 50. Airlines add their own charges (Emirates lists about USD 10 and USD 49).",
        "stay": "48 hours or 96 hours",
        "validity": "Single entry, tied to the flight booking",
        "processing": "A few working days through the airline",
        "howToApply": "Apply through the airline's visa service (online with your booking reference, or at the airline's ticket office).",
        "documents": [
          {
            "name": "Passport",
            "detail": "Machine-readable, in good condition; 3 months validity (48 h) or 6 months (96 h)."
          },
          {
            "name": "Photo",
            "detail": "Recent colour photo on a white background."
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed, paid booking on the sponsoring UAE airline to a third country."
          }
        ]
      },
      {
        "id": "uae-gcc-resident-evisa",
        "name": "UAE eVisa for GCC residents",
        "kind": "eVisa",
        "summary": "Pakistanis who live in another GCC country (Saudi Arabia, Qatar, Oman, Bahrain, Kuwait) in an approved profession can apply online for a 30-day UAE entry permit.",
        "requiresAny": [
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "Profession on the residence permit must be on the UAE's approved list (ICP: higher professions; labourers and general workers are excluded)",
          "GCC residence permit must still be valid; sources differ on the minimum (3 months in recent reports, 1 year in older ones), so check ICP before applying",
          "Passport valid at least 6 months from arrival",
          "A change of profession after issue cancels the permit; cannot enter if the GCC residence has expired or been cancelled",
          "Must be applied for before travel"
        ],
        "fee": null,
        "feeNote": "Press reports give AED 250 plus 5% VAT plus service fees; not confirmed on an ICP page.",
        "stay": "30 days from entry, extendable once for 30 days",
        "validity": "30 days from issue",
        "processing": "Usually a few working days",
        "howToApply": "Online on the ICP smart services platform (smartservices.icp.gov.ae; UAE Pass login) or through a UAE airline/agent.",
        "documents": [
          {
            "name": "GCC residence permit",
            "detail": "Copy of the valid GCC residence permit showing the approved profession."
          },
          {
            "name": "Passport and photo",
            "detail": "Passport valid 6+ months and a recent colour photo on a white background."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Ordinary Pakistani passport valid for at least 6 months from the date of entry, with blank pages. Only ordinary passport holders are being processed through travel agents (UAE embassy statement, Aug 2026)."
          },
          {
            "name": "Passport bio-page scan",
            "detail": "Clear colour scan of the passport data page; the sponsor uploads it to the UAE system."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of the computerised national identity card (requested by Pakistani agents and sponsors)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application",
            "detail": "Filled in and submitted by the UAE sponsor (agency, airline or hotel). There is no paper embassy form for visit visas."
          },
          {
            "name": "Photograph",
            "detail": "Recent colour passport-style photo on a white background, face fully visible. The exact pixel size is set by the sponsor's upload system."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "Personal bank statement for the last 6 months, signed and stamped by the bank. Pakistani media reports of UAE embassy guidance mention a balance of about USD 5,000 (some agents ask PKR 1 million or more). The figure is not on an official UAE page, and thin or recently topped-up statements are a common reason for refusal."
          },
          {
            "name": "Cash or card for the stay",
            "detail": "Pakistan's ambassador and UAE officials have said visitors should carry at least AED 3,000 (or the equivalent on a card) and may be asked to show it on arrival."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Proof of occupation",
            "detail": "Agents commonly ask for a job letter, business registration or student card to show ties to Pakistan. Pakistan's foreign ministry has reported forged degrees and employment contracts in UAE applications, so only submit genuine documents."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Confirmed return ticket",
            "detail": "Confirmed return or onward air ticket. UAE embassy guidance describes it as mandatory, and airlines and immigration check it."
          },
          {
            "name": "Accommodation proof",
            "detail": "Confirmed hotel booking for the whole stay, or the host's address and tenancy details if staying with relatives or friends."
          },
          {
            "name": "Health insurance",
            "detail": "UAE-valid health insurance for the whole stay. Most sponsors sell it with the visa."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Host's documents",
            "detail": "Copies of the host's passport, UAE residence visa and Emirates ID."
          },
          {
            "name": "Invitation / host details",
            "detail": "Host's address and contact details; a short invitation letter is commonly requested."
          },
          {
            "name": "Relationship proof",
            "detail": "NADRA Family Registration Certificate, birth certificate or marriage certificate showing the link to the host."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Child's own passport",
            "detail": "Each child needs their own passport and visa."
          },
          {
            "name": "Birth certificate",
            "detail": "NADRA Child Registration Certificate (B-form) or birth certificate showing both parents (commonly requested by sponsors)."
          },
          {
            "name": "Parents' documents",
            "detail": "Copies of the parents' passports and UAE visas; if a child travels with only one parent, carry the other parent's consent letter and CNIC copy (advisable; not on an official UAE list)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Polio vaccination certificate",
            "detail": "Pakistan applies the WHO polio travel rule to departing travellers, so carry the International Certificate of Vaccination (polio) issued through the government EPI/NIH system. It is checked at Pakistani airports."
          },
          {
            "name": "Genuine documents only",
            "detail": "UAE authorities list forged documents, previous overstays and weak finances as the main reasons for refusal. Overstaying leads to daily fines and can lead to a ban."
          }
        ]
      }
    ],
    "typeExtras": {
      "Visit Visa for relatives/friends (sponsored by UAE resident or citizen)": [
        {
          "name": "Sponsor's salary proof",
          "detail": "Salary certificate or attested labour contract meeting the GDRFA minimum (AED 4,000 first-degree, AED 8,000 second/third-degree, AED 15,000 friends, as reported)."
        },
        {
          "name": "Sponsor's Emirates ID and residence visa",
          "detail": "Valid copies; the sponsor applies from inside the UAE."
        },
        {
          "name": "Relationship proof",
          "detail": "Birth or marriage certificate / NADRA FRC; attestation may be required."
        },
        {
          "name": "Tenancy contract",
          "detail": "Sponsor's tenancy contract as proof of accommodation."
        }
      ],
      "Transit Visa (48 or 96 hours)": [
        {
          "name": "Onward ticket on a UAE airline",
          "detail": "Confirmed and paid booking with the sponsoring airline to a third country."
        },
        {
          "name": "Passport validity",
          "detail": "At least 3 months (48-hour visa) or 6 months (96-hour visa)."
        }
      ],
      "Tourist Visa, 60 days, single entry": [
        {
          "name": "Hotel or host proof for the full 60 days",
          "detail": "Sponsors usually want accommodation and funds that cover the longer stay."
        }
      ]
    }
  },
  {
    "slug": "saudi-arabia",
    "kind": "eVisa",
    "processing": "Package eVisa: within 48 hours of buying the package. Umrah: 3-5 working days through a licensed operator. Family/business visit visa through Tasheer: about 1-2 weeks after MOFA approval/e-number",
    "types": [
      {
        "name": "Tourist eVisa - Package Visa",
        "purpose": "Tourism, issued instantly when a Ministry of Tourism-approved travel package (flight + 4-star or better hotel) is bought",
        "fee": {
          "amount": 402.21,
          "currency": "SAR"
        },
        "validity": "3 months from the scheduled departure date",
        "stay": "2 to 88 days (must match the package itinerary)",
        "entries": "Single",
        "feeNote": "The official total of SAR 402.21 includes the visa issuance fee and mandatory health insurance. The package itself must be worth at least SAR 4,000 per adult for the first 2 days, plus SAR 1,000 per extra day. Minors under 18 (up to 5 per package) are exempt from this minimum. The visa fee and insurance are not refunded if the visa is refused. The package must be bought from a Ministry-approved provider such as Almosafer, Reserval or Webook.",
        "processing": "Up to 48 hours after the package is bought; the purchase must be at least 48 hours before departure"
      },
      {
        "name": "Umrah Visa",
        "purpose": "Performing Umrah, with travel allowed to other Saudi cities during the stay; not valid for Hajj",
        "fee": {
          "amount": 300,
          "currency": "SAR"
        },
        "validity": "Must enter within 30 days of issue",
        "stay": "Up to 90 days; not extendable",
        "entries": "Single",
        "feeNote": "SAR 300 is the government visa fee set by the Council of Ministers' unified visa fee. Mandatory medical insurance is charged on top (about SAR 100-180, depending on age and provider). The visa cannot be issued without a Nusuk-registered service package (accommodation and transport) arranged by a licensed operator, so the real cost is higher. The fee was confirmed through the 2019 Saudi cabinet decision as reported in the press and in guides citing MOFA, not on a live MOFA page.",
        "processing": "3-5 working days after bookings are confirmed"
      },
      {
        "name": "Family Visit Visa (single or multiple entry)",
        "purpose": "Visit to a relative living in Saudi Arabia, who first obtains a family-visit approval (e-number) on the MOFA visa platform",
        "fee": {
          "amount": 300,
          "currency": "SAR"
        },
        "validity": "Single entry: 3 months. Multiple entry: up to 1 year",
        "stay": "Single entry: up to 30-90 days as issued. Multiple entry: up to 90 days per visit",
        "entries": "Multiple",
        "feeNote": "The SAR 300 government visa fee is the same for single and multiple entry. The Tasheer (official visa centre partner) fee table read in October 2026 shows, for Islamabad, SAR 300 = PKR 23,220 + application fee PKR 3,050 + service fee PKR 7,260 + sales tax PKR 1,089 = PKR 34,619. Mandatory CCHI medical insurance bought at the centre is extra and depends on age and validity. Tasheer amounts come from a secondary report of the Tasheer table, because vc.tasheer.com could not be fetched."
      },
      {
        "name": "Business Visit Visa",
        "purpose": "Business meetings, conferences and similar visits on the invitation of a Saudi company (Chamber-attested invitation / MOFA e-number)",
        "fee": {
          "amount": 300,
          "currency": "SAR"
        },
        "validity": "Single entry: 3 months. Multiple entry: up to 1 year",
        "stay": "Up to 90 days per visit (as issued)",
        "entries": "Multiple",
        "feeNote": "SAR 300 is the unified government visit visa fee (a Saudi MOFA embassy fee table also lists Business Visit at SAR 300 for single and multiple entry). Tasheer application and service charges and medical insurance are extra."
      },
      {
        "name": "Tourist eVisa / Visa on Arrival (holders of used US, UK or Schengen visas, or US/UK/EU residents)",
        "purpose": "Tourism, including Umrah outside Hajj season",
        "fee": null,
        "validity": "1 year",
        "stay": "Up to 90 days per visit",
        "entries": "Multiple",
        "feeNote": "Pakistanis qualify only if they hold a valid US, UK or Schengen visa that has already been used to enter the issuing country, or a permanent residence there. Secondary sources give totals of about SAR 395-535 including insurance and VAT, but no official fee page was accessible."
      },
      {
        "name": "Tourist eVisa for GCC residents",
        "purpose": "Tourism for Pakistanis holding a residence permit in the UAE, Bahrain, Kuwait, Oman or Qatar",
        "fee": null,
        "validity": "1 year (as issued)",
        "stay": "Up to 90 days",
        "entries": "Multiple",
        "feeNote": "Applied for on the MOFA visa platform (ksavisa.sa). The residence permit needs at least 3 months' validity, and the applicant's profession must be on the accepted list. The fee was not confirmed officially."
      }
    ],
    "documents": [
      "Original passport valid for at least 6 months, with 2 blank facing pages.",
      "Two recent 2x2 inch (or 35x45 mm) photos on a white background.",
      "Copy of CNIC.",
      "Confirmed return air ticket.",
      "Confirmed hotel booking (Nusuk-approved for Umrah; Ministry-licensed 4-star or better for the Package Visa).",
      "Mandatory medical insurance (bundled with the eVisa; bought at Tasheer or through the Umrah operator otherwise).",
      "Family visit: copy of the MOFA family-visit approval, sponsor's passport and iqama copy, and proof of relationship (e.g. NADRA FRC) attested by Pakistan's MOFA.",
      "Family visit: for females over 15, an unmarried certificate on e-stamp paper where applicable.",
      "Business visit: invitation letter or MOFA e-number from the Saudi company, Chamber of Commerce attestation, and a letter from the Pakistani employer.",
      "Umrah: meningococcal ACYW vaccination at least 10 days before arrival, and polio (bOPV/IPV) vaccination proof for travellers from Pakistan.",
      "Embassy/Tasheer visas: appointment booked at a Tasheer centre (Islamabad, Lahore, Karachi, Peshawar, Quetta or Multan) through vc.tasheer.com."
    ],
    "notes": [
      "Pakistan is not on the standard tourist eVisa list (66 countries). The Package Visa, launched in July 2026 for India, Pakistan, Bangladesh, Indonesia, Egypt, Jordan and Mexico, is now the main tourism route for Pakistanis.",
      "The Package Visa allows travel to Makkah and Madinah, but packages exclude Umrah services. Umrah pilgrims normally use the Umrah visa through an operator attested by Pakistan's Ministry of Religious Affairs.",
      "Pakistanis cannot apply directly on Nusuk for an Umrah visa. It must go through a licensed Saudi/Pakistani Umrah operator.",
      "Umrah visas must be used within 30 days of issue (cut from 90 days in October 2025). Umrah visa issuance pauses each year around Hajj season.",
      "Hajj needs a separate Hajj visa through the official Hajj scheme. Tourist and Umrah visas are not valid for Hajj.",
      "A visa on arrival or eVisa based on a US, UK or Schengen visa requires that visa to have been used at least once.",
      "Women no longer need a mahram for Umrah or tourist visas, but operators may still ask for marriage or birth certificates."
    ],
    "sources": [
      "https://www.visitsaudi.com/en/campaigns/package-visa",
      "https://blog.wego.com/saudi-arabias-new-package-visa/",
      "https://blog.wego.com/pakistan-umrah-visa-fee-cost-2026/",
      "https://blog.wego.com/saudi-tourist-visa/",
      "https://www.saudigazette.com.sa/article/576903/SAUDI-ARABIA/SR300-for-Haj-Umrah-and-visit-visas-to-Saudi-Arabia",
      "https://www.argaam.com/en/article/articledetail/id/1314065",
      "https://saudilifeguide.com/tasheer-appointment/",
      "https://vc.tasheer.com/static/visafees",
      "https://www.dawn.com/news/1536405",
      "https://www.dawn.com/news/1843599",
      "https://gulfnews.com/living-in-uae/visa-immigration/do-you-have-a-uk-us-or-schengen-visa-you-can-now-get-up-to-one-year-instant-evisa-for-saudi-arabia-1.1686666538079",
      "https://www.bal.com/immigration-news/saudi-arabia-visas-on-arrival-now-available-to-holders-of-us-uk-schengen-visas/",
      "https://www.khaleejtimes.com/world/gulf/heres-how-uae-gcc-residents-can-apply-for-a-saudi-evisa",
      "https://www.arabnews.pk/node/2242176",
      "https://24newshd.tv/07-Apr-2025/overseas-pakistanis-left-in-a-bind-as-saudi-arabia-tightens-e-transit-visa-rules"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "saudi-package-visa",
        "name": "Tourist Package Visa (eVisa bundled with a travel package)",
        "kind": "eVisa",
        "summary": "Since July 2026 Pakistanis can get a Saudi tourist eVisa by buying a travel package (return flight plus licensed 4-star or better hotel) from a Ministry of Tourism-approved seller. The visa is issued with the package.",
        "requiresAny": [],
        "conditions": [
          "Package bought from an approved provider (Almosafer, Reserval or Webook)",
          "Package must include a confirmed return flight and a licensed hotel rated 4 stars or above, with dates matching the flights",
          "Minimum package value SAR 4,000 per adult for the first 2 days plus SAR 1,000 per extra day; children under 18 exempt (up to 5 per package)",
          "Cancelling the package cancels the visa. Not valid for Hajj; the package excludes Umrah services"
        ],
        "fee": null,
        "main": true,
        "feeNote": "Visa fee and mandatory insurance are charged with the package (see visa types). Not refunded if refused.",
        "stay": "2 to 88 days, matching the package",
        "validity": "Single entry; valid 3 months, tied to the booked trip",
        "processing": "Issued automatically after the package is bought, usually within about 48 hours",
        "howToApply": "Buy a qualifying package online from an approved provider; the provider submits the visa with the booking."
      },
      {
        "id": "saudi-umrah-visa",
        "name": "Umrah visa through a licensed Umrah operator",
        "kind": "eVisa",
        "summary": "For pilgrims performing Umrah. Pakistanis cannot apply directly on Nusuk; the visa is issued through a Saudi-licensed operator working with a Pakistani agent approved by the Ministry of Religious Affairs.",
        "requiresAny": [],
        "conditions": [
          "Booked through a licensed operator with a Nusuk-registered package (accommodation and transport)",
          "Meningococcal (ACYW) vaccination at least 10 days before arrival, and polio vaccination proof for travellers from Pakistan (Saudi Ministry of Health health requirements)",
          "Must be used within 30 days of issue; not valid for Hajj; issuance pauses around Hajj season"
        ],
        "fee": null,
        "feeNote": "SAR 300 government fee plus mandatory insurance and the operator's package (see visa types).",
        "stay": "Up to 90 days; not extendable",
        "validity": "Must be used within 30 days of issue",
        "processing": "About 3-5 working days through the operator",
        "howToApply": "Through an Umrah travel agent in Pakistan registered with the Ministry of Religious Affairs, linked to a Saudi operator."
      },
      {
        "id": "saudi-visit-visa-tasheer",
        "name": "Family or business visit visa through Tasheer (needs a Saudi sponsor)",
        "kind": "Embassy visa",
        "summary": "A Saudi resident relative or a Saudi company first gets approval from the Saudi Ministry of Foreign Affairs; the applicant then submits the passport and biometrics at a Tasheer visa centre in Pakistan.",
        "requiresAny": [],
        "conditions": [
          "Family visit: invitation/approval obtained by a Saudi citizen or iqama holder for an immediate family member",
          "Business visit: invitation and MOFA e-number obtained by a Saudi company",
          "Appointment at a Tasheer centre (Islamabad, Lahore, Karachi, Peshawar, Quetta or Multan)"
        ],
        "fee": null,
        "feeNote": "SAR 300 visa fee; Tasheer Islamabad total about PKR 34,619 before insurance (Oct 2026 table).",
        "stay": "As issued (up to 90 days per visit)",
        "validity": "Single or multiple entry, as issued",
        "processing": "About 1-2 weeks after the MOFA approval is ready",
        "howToApply": "Sponsor gets MOFA approval in Saudi Arabia, then book an appointment at vc.tasheer.com and attend in person with the documents."
      },
      {
        "id": "saudi-evisa-us-uk-schengen",
        "name": "Tourist eVisa or visa on arrival for holders of US, UK or Schengen visas or residence",
        "kind": "eVisa",
        "summary": "Pakistanis holding a valid US, UK or Schengen visa that has already been used, or permanent residence in the US, UK or an EU country, can get the regular Saudi tourist eVisa online or a visa on arrival.",
        "requiresAny": [
          "US_VISA",
          "UK_VISA",
          "SCHENGEN_VISA",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "The US, UK or Schengen visa must be valid on arrival and must have been used at least once to enter the country that issued it",
          "Visa must be a tourist or business visit visa (not a transit visa)",
          "Permanent residents of the US, UK or an EU country qualify with their residence card",
          "Arrive on a Saudi airline or an airline partnered with the Saudi tourism programme when using visa on arrival (check with the airline)"
        ],
        "fee": null,
        "feeNote": "Secondary sources give about SAR 395-535 including insurance and VAT; not confirmed on an official page.",
        "stay": "Up to 90 days per visit",
        "validity": "1 year, multiple entry",
        "processing": "eVisa usually issued online within minutes to a few days",
        "howToApply": "Apply on the official Visit Saudi eVisa portal (visa.visitsaudi.com) or obtain on arrival at a Saudi airport.",
        "documents": [
          {
            "name": "Qualifying visa or residence card",
            "detail": "Valid US, UK or Schengen visa with an entry stamp showing it was used, or a US green card / UK or EU residence permit."
          },
          {
            "name": "Passport",
            "detail": "Valid at least 6 months."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Confirmed booking."
          },
          {
            "name": "Hotel booking",
            "detail": "Accommodation for the stay."
          }
        ]
      },
      {
        "id": "saudi-gcc-resident-evisa",
        "name": "Tourist eVisa for GCC residents",
        "kind": "eVisa",
        "summary": "Pakistanis living in another GCC country can apply online for a Saudi tourist eVisa if their profession is on the accepted list.",
        "requiresAny": [
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "GCC residence permit valid for at least 3 more months",
          "Profession on the accepted list"
        ],
        "fee": null,
        "feeNote": "Not confirmed officially.",
        "stay": "Up to 90 days",
        "validity": "As issued",
        "processing": "Online; usually quick",
        "howToApply": "Apply on the Saudi MOFA visa platform (ksavisa.sa) or the Visit Saudi eVisa portal.",
        "documents": [
          {
            "name": "GCC residence permit",
            "detail": "Copy, valid at least 3 more months, showing the profession."
          }
        ]
      },
      {
        "id": "saudi-stopover-transit",
        "name": "Stopover (transit) eVisa with Saudia or flynas - eligibility for Pakistanis unconfirmed",
        "kind": "eVisa",
        "summary": "Saudia and flynas passengers can request a free stopover visa for up to 96 hours. Pakistani outlets reported it open to Pakistanis in 2023-2024, but a 2025 report said passengers travelling to or from Pakistan were removed from eligibility. Not confirmed: check the airline's stopover portal before booking.",
        "requiresAny": [],
        "conditions": [
          "Ticket on Saudia or flynas with a stop in Saudi Arabia",
          "Eligibility of Pakistani passport holders and Pakistan routes is UNCONFIRMED"
        ],
        "fee": null,
        "feeNote": "Reported as free (insurance may be charged).",
        "stay": "Up to 96 hours",
        "validity": "Reported as 90 days",
        "processing": "Issued online with the ticket",
        "howToApply": "Request through the stopover visa option when booking on saudia.com or flynas.com."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Valid at least 6 months from arrival, with at least 2 blank pages side by side (Tasheer requirement for visas stamped/processed in Pakistan)."
          },
          {
            "name": "Passport scan",
            "detail": "Clear colour scan of the bio page for the online package/eVisa application; name and number must exactly match the booking."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of the CNIC (asked for by Tasheer and Pakistani agents)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online visa data",
            "detail": "Entered by the package provider with the booking; check spelling against the passport."
          },
          {
            "name": "Photograph",
            "detail": "Recent colour photo on a white background. Tasheer requires 2 photos, 2 x 2 inch (51 x 51 mm), not older than 3 months, for visas processed at its centres."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Package value",
            "detail": "The package itself is the main financial proof: at least SAR 4,000 per adult for the first 2 days plus SAR 1,000 for each extra day."
          },
          {
            "name": "Bank statement",
            "detail": "For embassy/Tasheer tourist and visit applications, Saudi Arabia announced (July 2024) a bank statement showing a minimum monthly credit of USD 750 (or equivalent). Keep a recent statement available."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Confirmed return flight",
            "detail": "Must be included in the package and match the hotel dates."
          },
          {
            "name": "Licensed hotel booking",
            "detail": "Ministry-licensed hotel rated 4 stars or more, for the whole stay, booked within the package."
          },
          {
            "name": "Health insurance",
            "detail": "Mandatory; included in the SAR 402.21 package visa fee."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Children on the package",
            "detail": "Up to 5 children under 18 can be added to a package and are exempt from the SAR 4,000 minimum."
          },
          {
            "name": "Child's passport and birth certificate",
            "detail": "Each child needs their own passport; carry the NADRA CRC/B-form or birth certificate showing the parents."
          },
          {
            "name": "Consent if travelling with one parent",
            "detail": "Carry the other parent's consent letter and CNIC copy (advisable; not on an official Saudi list)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Polio vaccination certificate",
            "detail": "Pakistan applies the WHO polio travel rule to departing travellers, so carry the International Certificate of Vaccination (polio) issued through the government EPI/NIH system. It is checked at Pakistani airports."
          },
          {
            "name": "Not for Hajj",
            "detail": "Tourist package visa holders cannot perform Hajj. They may visit Makkah and Madinah and perform Umrah outside Hajj season, but the package does not include Umrah services."
          },
          {
            "name": "Refund rules",
            "detail": "If the visa is refused only refundable package services are returned; the visa fee and insurance are lost."
          }
        ]
      }
    ],
    "typeExtras": {
      "Umrah Visa": [
        {
          "name": "Meningitis vaccination",
          "detail": "Quadrivalent meningococcal (ACYW) vaccine at least 10 days before arrival, with the certificate."
        },
        {
          "name": "Polio vaccination",
          "detail": "Proof of polio vaccination (bOPV or IPV) for travellers arriving from Pakistan."
        },
        {
          "name": "Nusuk package",
          "detail": "Accommodation and transport package registered on Nusuk by the licensed operator."
        },
        {
          "name": "Family documents for women and children",
          "detail": "No mahram is required, but operators may still ask for the marriage certificate (Nikah Nama) or birth certificates for family groups."
        }
      ],
      "Family Visit Visa (single or multiple entry)": [
        {
          "name": "MOFA family visit approval",
          "detail": "Copy of the approval obtained by the sponsor in Saudi Arabia; name and passport number must match the passport."
        },
        {
          "name": "Sponsor's passport and iqama",
          "detail": "Copies; if the iqama shows no expiry date, attach a Jawazat or Muqeem print."
        },
        {
          "name": "Relationship proof",
          "detail": "NADRA Family Registration Certificate or similar, attested by Pakistan's Ministry of Foreign Affairs. Saudi-issued birth/marriage certificates must be attested by the Saudi MOFA."
        },
        {
          "name": "Unmarried certificate",
          "detail": "For a female applicant over 15, an unmarried certificate on e-stamp paper."
        },
        {
          "name": "Photos",
          "detail": "2 photos, 2 x 2 inch, white background, not older than 3 months."
        }
      ],
      "Business Visit Visa": [
        {
          "name": "Invitation / e-number",
          "detail": "Invitation letter and MOFA e-number from the Saudi company."
        },
        {
          "name": "Chamber of Commerce attestation",
          "detail": "Invitation attested by the Saudi Chamber of Commerce (reported; confirm with the sponsor)."
        },
        {
          "name": "Employer's letter",
          "detail": "Letter from the Pakistani employer stating position and purpose of trip (reported)."
        }
      ],
      "Tourist eVisa / Visa on Arrival (holders of used US, UK or Schengen visas, or US/UK/EU residents)": [
        {
          "name": "Used qualifying visa",
          "detail": "Valid US, UK or Schengen visa with an entry stamp proving it was used, or a US/UK/EU permanent residence card."
        }
      ],
      "Tourist eVisa for GCC residents": [
        {
          "name": "GCC residence permit",
          "detail": "Valid at least 3 more months, with a profession on the accepted list."
        }
      ]
    }
  },
  {
    "slug": "qatar",
    "kind": "On arrival",
    "processing": "Visa on arrival: issued at Hamad International Airport. Hayya e-visa: several days to weeks, so apply well before travel",
    "types": [
      {
        "name": "Visa on Arrival (tourist, with Discover Qatar hotel booking)",
        "purpose": "Tourism or leisure visit",
        "fee": {
          "amount": 0,
          "currency": "QAR"
        },
        "validity": "30 days",
        "stay": "Up to 30 days, or the length of the Discover Qatar hotel booking if shorter; extendable once by 30 days",
        "entries": "Single",
        "feeNote": "No visa fee, per Ministry of Interior conditions reported by Gulf News (1 Nov 2026). Mandatory add-on: health insurance from a Qatar-approved insurer, at least 1 month, about QAR 50. The hotel must be booked and prepaid through Discover Qatar (discoverqatar.qa) for the whole stay, and bookings cannot be amended. Extension requires a confirmed return ticket."
      },
      {
        "name": "Hayya A1 Tourist e-Visa",
        "purpose": "Tourism, for visitors not using the visa-on-arrival route, applied online through the Hayya platform",
        "fee": {
          "amount": 100,
          "currency": "QAR"
        },
        "validity": "Entry permit reported valid for 90 days from issue",
        "stay": "30 days from entry",
        "entries": "Single",
        "feeNote": "QAR 100 per the official Visit Qatar visa page, paid after approval. Hotel reservation needed during application. Health insurance is mandatory/recommended and extra. Extensions reported as often unavailable for Pakistani nationals."
      },
      {
        "name": "Family Visit Visa (sponsored by Qatar resident)",
        "purpose": "Visit to a relative residing in Qatar, applied by the sponsor through Metrash/MOI",
        "fee": null,
        "validity": "As issued",
        "stay": "Typically 1 month, extendable",
        "entries": "Single",
        "feeNote": "The fee is set by MOI and paid by the sponsor in Qatar. It was not confirmed from an official page."
      },
      {
        "name": "Business Visit Visa",
        "purpose": "Business visit sponsored by a Qatar company",
        "fee": null,
        "validity": "As issued",
        "stay": "As issued",
        "entries": "Single",
        "feeNote": "Qatar's MOI says business visas are granted only through accredited companies. The fee was not confirmed."
      },
      {
        "name": "Transit Visa (Qatar Airways passengers)",
        "purpose": "Stopover in Doha during a Qatar Airways journey",
        "fee": null,
        "validity": "Short",
        "stay": "Up to 96 hours",
        "entries": "Single",
        "feeNote": "Available to Qatar Airways passengers with a layover of at least 6 hours who are not eligible for visa-free entry. Reported as free, but not confirmed for Pakistanis."
      }
    ],
    "documents": [
      "Passport valid for at least 6 months from arrival.",
      "Confirmed return air ticket.",
      "Hotel booking made and paid through Discover Qatar for the full stay (visa on arrival); hotel reservation for Hayya A1.",
      "Proof of funds of at least QAR 5,000, or equivalent available on a valid credit card.",
      "Health insurance of at least 1 month from a Qatar-approved insurer (e.g. QIC or QLM, about QAR 50), with the receipt and certificate emailed to the traveller.",
      "Polio vaccination certificate for travellers arriving directly from Pakistan.",
      "On arrival, visit the Discover Qatar desk before immigration to have documents verified."
    ],
    "notes": [
      "Qatar suspended visa on arrival for Pakistani nationals on 30-31 March 2026 because of the regional situation. Around 31 October 2026 it restored the free 30-day visa on arrival with the conditions above. Rules have changed several times in 2026, so re-check before each departure.",
      "The hotel must be booked through Discover Qatar; bookings from other websites are not accepted for visa on arrival.",
      "Business visas are not issued on arrival. They go only through accredited Qatar companies.",
      "Airlines may refuse boarding if the traveller cannot show the Discover Qatar booking, insurance and return ticket."
    ],
    "sources": [
      "https://www.visitqatar.com/intl-en/plan-your-trip/visas",
      "https://gulfnews.com/world/asia/pakistan/pakistanis-can-now-get-30-day-qatar-tourist-visa-on-arrival-rules-and-requirements-1.500731922",
      "https://thediplomaticinsight.com/qatar-opens-30-day-visa-on-arrival-pakistanis/",
      "https://arynews.tv/qatar-offers-free-30-day-visa-for-pakistani-citizens",
      "https://taxnews.ey.com/news/2026-0776-qatar-announces-suspension-of-visa-on-arrival-facility-for-nationals-of-pakistan",
      "https://www.discoverqatar.qa/mandatory-hotels-for-visa-on-arrival/",
      "https://hayya.qa/en/faqs",
      "https://visitqatar.com/plan/visas-requirements",
      "https://www.qatartourism.com/en/news-and-media/press-releases/qatar-updates--hayya--features-for-gcc-residents-visa-to-support",
      "https://gulfnews.com/living-in-uae/visa-immigration/qatars-hayya-portal-relaunched--gcc-residents-of-all-professions-can-now-apply-for-a-visa-online-1.1682432448445",
      "https://blog.wego.com/hayya/"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "qatar-visa-on-arrival",
        "name": "Free 30-day visa on arrival (with Discover Qatar hotel booking)",
        "kind": "On arrival",
        "summary": "Pakistanis can get a free tourist visa on arrival at Hamad International Airport if they meet the Ministry of Interior conditions, including a hotel booked through Discover Qatar. Restored around 31 October 2026 after a suspension from 30 March 2026.",
        "requiresAny": [],
        "conditions": [
          "Passport valid at least 6 months",
          "Confirmed return ticket",
          "Hotel for the whole stay booked and prepaid through Discover Qatar (other booking sites not accepted; bookings cannot be amended)",
          "QAR 5,000 (or equivalent) in cash or available on a valid credit card",
          "Health insurance of at least 1 month from a Qatar-approved insurer",
          "Polio vaccination certificate when arriving directly from Pakistan",
          "Rules changed several times in 2026; re-check just before departure"
        ],
        "fee": null,
        "main": true,
        "feeNote": "No visa fee; insurance (about QAR 50) and the Discover Qatar hotel are compulsory costs.",
        "stay": "Up to 30 days, or the length of the hotel booking if shorter; extendable by up to 30 more days with a confirmed return ticket",
        "validity": "Issued at entry",
        "processing": "On arrival: first the Discover Qatar desk (document check), then immigration (eye scan and biometrics)",
        "howToApply": "Book the hotel on discoverqatar.qa and buy approved insurance before flying; the visa is stamped at Hamad International Airport."
      },
      {
        "id": "qatar-hayya-a1",
        "name": "Hayya A1 tourist e-visa",
        "kind": "eVisa",
        "summary": "An online tourist visa open to all non-GCC nationalities, applied for on the Hayya platform before travel. Useful if you cannot or do not want to use the visa-on-arrival hotel scheme.",
        "requiresAny": [],
        "conditions": [
          "Passport valid at least 3 months from arrival (Hayya requirement)",
          "Accommodation proof and return ticket",
          "Apply at least 2 weeks before travel"
        ],
        "fee": null,
        "feeNote": "QAR 100 (official Visit Qatar page), paid after approval, non-refundable.",
        "stay": "30 days (as stated on approval)",
        "validity": "As stated on approval",
        "processing": "A few working days; can be longer for Pakistani applicants",
        "howToApply": "Apply on hayya.qa or the Hayya app.",
        "documents": [
          {
            "name": "Passport scan",
            "detail": "Bio page, valid 3+ months."
          },
          {
            "name": "Photo",
            "detail": "Clear colour passport-style photo, plain background, taken within the last 12 months."
          },
          {
            "name": "Hotel booking",
            "detail": "Confirmed accommodation."
          },
          {
            "name": "Return ticket",
            "detail": "Booking reference."
          }
        ]
      },
      {
        "id": "qatar-hayya-a2-gcc-residents",
        "name": "Hayya A2 visa for GCC residents",
        "kind": "eVisa",
        "summary": "Pakistanis with a valid residence permit in any GCC country can apply online. Since 30 November 2025 it allows up to 2 months with multiple entries.",
        "requiresAny": [
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "Valid GCC residence permit (any profession, per the relaunched Hayya rules)",
          "Passport valid at least 3 months",
          "Health insurance for the stay"
        ],
        "fee": null,
        "feeNote": "QAR 100 (secondary sources; not stated on the Qatar Tourism release).",
        "stay": "Up to 2 months",
        "validity": "60 days, multiple entry (visas approved before 30 Nov 2025: 30 days, single entry)",
        "processing": "A few working days",
        "howToApply": "Apply on hayya.qa or the Hayya app.",
        "documents": [
          {
            "name": "GCC residence permit",
            "detail": "Copy of the valid permit and your declared profession."
          }
        ]
      },
      {
        "id": "qatar-hayya-a3",
        "name": "Hayya A3 visa for holders of US, UK, Schengen, Canada, Australia or New Zealand visas or residence",
        "kind": "eVisa",
        "summary": "Travellers of any nationality holding a valid visa or residence permit from the US, UK, Canada, Australia, New Zealand or a Schengen country can apply online for the A3 'visa with ETA'.",
        "requiresAny": [
          "US_VISA",
          "UK_VISA",
          "SCHENGEN_VISA",
          "CANADA_VISA",
          "AUSTRALIA_VISA",
          "NZ_VISA",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "The qualifying visa or residence permit must be valid",
          "Whether e-visas are accepted, and the minimum remaining validity, were not confirmed on an official page",
          "Confirmed return ticket and hotel; health insurance"
        ],
        "fee": null,
        "feeNote": "QAR 100 (secondary sources).",
        "stay": "Reported as 30 days; check the approval notice",
        "validity": "As stated on approval",
        "processing": "A few working days",
        "howToApply": "Apply on hayya.qa (select the ETA / A3 option).",
        "documents": [
          {
            "name": "Qualifying visa or residence permit",
            "detail": "Copy of the valid US, UK, Canadian, Australian, New Zealand or Schengen visa or residence permit."
          }
        ]
      },
      {
        "id": "qatar-family-visit",
        "name": "Family visit visa sponsored by a Qatar resident",
        "kind": "eVisa",
        "summary": "A relative living in Qatar applies for the visit visa through the Ministry of Interior (Metrash app or MOI portal).",
        "requiresAny": [],
        "conditions": [
          "Sponsor must be a Qatar resident who meets MOI's salary and relationship rules",
          "Applied for by the sponsor from inside Qatar"
        ],
        "fee": null,
        "feeNote": "Set by MOI and paid by the sponsor; not confirmed.",
        "stay": "Typically 1 month, extendable",
        "validity": "As issued",
        "processing": "Varies",
        "howToApply": "The sponsor applies on Metrash or the MOI e-services portal and sends the visa copy."
      },
      {
        "id": "qatar-business-visa",
        "name": "Business visit visa through an accredited Qatari company",
        "kind": "eVisa",
        "summary": "Business visas are not given on arrival; the inviting Qatari company must apply through an accredited channel.",
        "requiresAny": [],
        "conditions": [
          "Invitation by an accredited Qatari company"
        ],
        "fee": null,
        "feeNote": "Not confirmed.",
        "stay": "As issued",
        "validity": "As issued",
        "processing": "Varies",
        "howToApply": "Through the Qatari company sponsoring the visit."
      },
      {
        "id": "qatar-transit-visa",
        "name": "Transit visa for Qatar Airways passengers",
        "kind": "eVisa",
        "summary": "Qatar Airways passengers with a layover of at least 6 hours in Doha who are not eligible for visa-free entry can get a transit visa. Availability for Pakistanis is not specifically confirmed.",
        "requiresAny": [],
        "conditions": [
          "Through ticket on Qatar Airways with a layover of 6 hours or more",
          "Onward ticket to a third country"
        ],
        "fee": null,
        "feeNote": "Reported as free; not confirmed for Pakistanis.",
        "stay": "Up to 96 hours",
        "validity": "Single transit",
        "processing": "Arranged via Qatar Airways / Discover Qatar transit desk",
        "howToApply": "Request through Qatar Airways or the Discover Qatar transit desk at Hamad International Airport."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Valid for at least 6 months from arrival (MOI condition for visa on arrival), with a blank page for the entry stamp."
          },
          {
            "name": "CNIC",
            "detail": "Carry your CNIC; airlines in Pakistan may check it at check-in."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "No advance form",
            "detail": "There is no application before travel for visa on arrival; immigration takes biometrics (eye scan) at the airport."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "QAR 5,000 in funds",
            "detail": "At least QAR 5,000 (about USD 1,370) or the equivalent available on a valid credit card in your name. Have the card and a recent bank statement ready."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Confirmed return ticket",
            "detail": "Confirmed return air ticket. Also needed before any extension is granted."
          },
          {
            "name": "Discover Qatar hotel booking",
            "detail": "Hotel booked and fully paid through discoverqatar.qa for the whole stay. Bookings from other sites are refused, and Discover Qatar bookings cannot be amended. The visa may be limited to the length of the booking."
          },
          {
            "name": "Health insurance",
            "detail": "At least 1 month of cover from an insurer approved by Qatar's Ministry of Public Health (for example QIC or QLM, about QAR 50). Carry the payment receipt and policy certificate that are emailed after purchase."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Use the family visit route",
            "detail": "Staying with relatives does not replace the Discover Qatar hotel requirement for visa on arrival. A relative in Qatar can instead sponsor a family visit visa."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Child's own passport",
            "detail": "Each child needs their own passport valid 6+ months and is included in the hotel and insurance bookings."
          },
          {
            "name": "Birth certificate and parental consent",
            "detail": "Carry the NADRA CRC/B-form and, if travelling with one parent, the other parent's consent and CNIC copy (advisable)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Polio vaccination certificate",
            "detail": "Required by Qatar's Ministry of Interior for travellers arriving directly from Pakistan; Pakistan also checks it on departure."
          },
          {
            "name": "Discover Qatar desk on arrival",
            "detail": "Go to the Discover Qatar desk before immigration to have the hotel, insurance and ticket verified and stamped."
          },
          {
            "name": "Boarding checks",
            "detail": "Airlines may refuse boarding if you cannot show the Discover Qatar booking, insurance and return ticket."
          }
        ]
      }
    ],
    "typeExtras": {
      "Hayya A1 Tourist e-Visa": [
        {
          "name": "Photo",
          "detail": "Clear colour passport-style photo on a plain background, taken within 12 months."
        },
        {
          "name": "Passport validity",
          "detail": "At least 3 months from arrival (Hayya)."
        },
        {
          "name": "Accommodation and return ticket",
          "detail": "Confirmed hotel booking and return/onward flight reference."
        }
      ],
      "Family Visit Visa (sponsored by Qatar resident)": [
        {
          "name": "Sponsor's QID and residence",
          "detail": "Sponsor's Qatar ID and valid residence; the sponsor applies on Metrash/MOI."
        },
        {
          "name": "Relationship proof",
          "detail": "Birth or marriage certificate / NADRA FRC, attestation as requested by MOI."
        }
      ],
      "Business Visit Visa": [
        {
          "name": "Company sponsorship",
          "detail": "Application lodged by an accredited Qatari company; invitation letter."
        }
      ],
      "Transit Visa (Qatar Airways passengers)": [
        {
          "name": "Qatar Airways through ticket",
          "detail": "Layover of at least 6 hours and onward ticket to a third country."
        }
      ]
    }
  },
  {
    "slug": "oman",
    "kind": "eVisa",
    "processing": "Usually 3-7 working days after the sponsor submits the eVisa application on the Royal Oman Police portal",
    "types": [
      {
        "name": "Tourist Visa (sponsored, type 6)",
        "purpose": "Tourism, sponsored by an Omani licensed hotel, tour operator or local sponsor who applies on the ROP eVisa portal",
        "fee": null,
        "validity": "About 1 month from issue (per ROP/Oman Observer)",
        "stay": "Up to 1 month (as issued)",
        "entries": "Single",
        "feeNote": "The ROP portal does not show a fee for sponsored visas. Secondary sources report OMR 20 for a 30-day tourist visa (and OMR 5 for 10 days), but this was not confirmed for the sponsored type. The sponsor's service charges are extra."
      },
      {
        "name": "Family Visit Visa (type 4)",
        "purpose": "Visit to a relative or friend who is an Omani citizen, or to a relative of a foreign resident of Oman, under the host's sponsorship",
        "fee": null,
        "validity": "As issued",
        "stay": "3 months, renewable for up to 1 more month",
        "entries": "Single",
        "feeNote": "OMR 20 is reported by secondary sources. Not confirmed on an official page."
      },
      {
        "name": "Business Visit Visa (type 5) / Express Visa (type 8)",
        "purpose": "Business visits sponsored by an Omani company. The Express visa is for short business trips",
        "fee": null,
        "validity": "Express: must be used within 1 month of issue",
        "stay": "Express: up to 3 weeks, extendable by 1 week. Business visit: as issued",
        "entries": "Single",
        "feeNote": "The fee was not shown on the ROP portal and not confirmed."
      },
      {
        "name": "GCC Resident Visa (types 29A/29B, unsponsored)",
        "purpose": "Tourism for Pakistanis residing in Bahrain, Kuwait, Qatar, Saudi Arabia or the UAE whose profession is on the approved list (29A), or who travel with such a resident (29B)",
        "fee": {
          "amount": 5,
          "currency": "OMR"
        },
        "validity": "As issued",
        "stay": "28 days (4 weeks), extendable by 1 week",
        "entries": "Single",
        "feeNote": "OMR 5, as shown in the official ROP eVisa eligibility wizard for a Pakistani national resident in the UAE, checked 1 Dec 2026. Not available to applicants living in Pakistan."
      },
      {
        "name": "Airport Transit Visa (type 23)",
        "purpose": "Short stop in Oman while transiting, requested by the airline",
        "fee": null,
        "validity": "Single use",
        "stay": "Up to 72 hours",
        "entries": "Single",
        "feeNote": "Requested by the carrier airline. Needs a valid onward ticket and sufficient funds. The fee was not confirmed."
      }
    ],
    "documents": [
      "Passport valid for at least 6 months from arrival.",
      "Clear scanned colour copy of the passport bio page and a recent passport-size photo on a white background.",
      "Sponsor's details: Omani hotel or tour operator booking/sponsorship (tourist), or the host's Omani ID or residence card and proof of relationship (family visit), or a company letter (business).",
      "Confirmed return or onward ticket.",
      "Confirmed hotel reservation (for tourist visits).",
      "Proof of sufficient funds and travel/health insurance; immigration may ask for these at entry.",
      "GCC residents: valid GCC residence permit (at least 3 months validity) showing an approved profession."
    ],
    "notes": [
      "Pakistan is not on Oman's list of visa-exempt nationalities (14-day visa-free list). The official ROP eligibility wizard shows no unsponsored tourist eVisa for Pakistanis who are not GCC residents. Visitors from Pakistan need a visa sponsored by an Omani hotel, tour operator, company or relative.",
      "Pakistanis living in a GCC country with an approved profession can get the unsponsored GCC Resident Visa (OMR 5, 28 days).",
      "A new free 14-day tourist visa (ROP Decision 109/2026, effective 3 August 2026) has been reported for designated nationalities. Its eligibility list has not been published, and Pakistan's inclusion is not confirmed.",
      "Overstay fines apply per day."
    ],
    "sources": [
      "https://evisa.rop.gov.om/en/types-of-visa",
      "https://evisa.rop.gov.om/en/visa-eligibility",
      "https://fm.gov.om/visitos/entry-visas/",
      "https://www.omanobserver.om/article/1156078/oman/tourism/steps-for-obtaining-an-e-tourist-visa-to-visit-oman",
      "https://www.ivisa.com/news/2026-08-03-om-oman-free-14-day-tourist-visa",
      "https://www.omanairports.co.om/en/e-visa",
      "https://thepeninsulaqatar.com/article/03/08/2026/oman-grants-14-day-visa-free-entry-to-citizens-of-over-100-countries"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "oman-sponsored-tourist-visa",
        "name": "Sponsored tourist eVisa (through an Omani hotel or tour operator)",
        "kind": "eVisa",
        "summary": "Pakistan is not on either of Oman's visa-exemption lists, and the Royal Oman Police (ROP) system shows no unsponsored tourist eVisa for Pakistanis living in Pakistan. The visa must be sponsored and applied for by an Omani hotel or licensed tour operator.",
        "requiresAny": [],
        "conditions": [
          "Sponsor must be an Omani hotel or licensed tour/travel company (or another Omani sponsor)",
          "Visa must be approved before travel"
        ],
        "fee": null,
        "main": true,
        "feeNote": "Not shown on the ROP portal for sponsored visas (see visa types); sponsor service charges extra.",
        "stay": "Up to 1 month, as issued",
        "validity": "As shown on the eVisa",
        "processing": "Usually 3-7 working days after the sponsor submits",
        "howToApply": "Book with a travel agent who works with an Omani hotel or tour operator; the sponsor lodges the application on evisa.rop.gov.om and sends you the approved eVisa to print."
      },
      {
        "id": "oman-family-visit-visa",
        "name": "Family visit visa sponsored by a relative in Oman",
        "kind": "eVisa",
        "summary": "An Omani citizen or Oman resident can sponsor a relative's visit visa on the ROP eVisa system.",
        "requiresAny": [],
        "conditions": [
          "Sponsor is an Omani citizen or an Oman resident eligible to sponsor family",
          "Proof of relationship"
        ],
        "fee": null,
        "feeNote": "Reported as OMR 20; not confirmed officially.",
        "stay": "As issued (reported up to 3 months)",
        "validity": "As issued",
        "processing": "Several working days",
        "howToApply": "The sponsor applies on evisa.rop.gov.om or at an ROP office."
      },
      {
        "id": "oman-business-express-visa",
        "name": "Business / Express visa sponsored by an Omani company",
        "kind": "eVisa",
        "summary": "An Omani company can sponsor a business visit or the short Express visa for a visitor.",
        "requiresAny": [],
        "conditions": [
          "Sponsorship by a registered Omani company"
        ],
        "fee": null,
        "feeNote": "Not confirmed.",
        "stay": "Express: up to 3 weeks (extendable 1 week); business: as issued",
        "validity": "As issued",
        "processing": "Several working days",
        "howToApply": "The company applies on evisa.rop.gov.om."
      },
      {
        "id": "oman-gcc-resident-visa",
        "name": "Unsponsored visa for GCC residents",
        "kind": "eVisa",
        "summary": "Pakistanis living in another GCC country in an approved profession can apply for Oman's unsponsored GCC resident visa themselves (confirmed in the official ROP eligibility wizard for a Pakistani resident in the UAE).",
        "requiresAny": [
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "Valid GCC residence permit (at least 3 months remaining)",
          "Profession must be on Oman's approved list",
          "Not available to applicants living in Pakistan"
        ],
        "fee": {
          "amount": 5,
          "currency": "OMR"
        },
        "feeNote": "OMR 5 per the ROP eligibility wizard (checked 1 Dec 2026).",
        "stay": "28 days, extendable by 1 week",
        "validity": "As shown on the eVisa",
        "processing": "Usually 1-3 working days",
        "howToApply": "Apply yourself on evisa.rop.gov.om.",
        "documents": [
          {
            "name": "GCC residence permit",
            "detail": "Copy showing the profession, valid at least 3 more months."
          },
          {
            "name": "Passport and photo",
            "detail": "Passport valid 6+ months; photo on white background."
          }
        ]
      },
      {
        "id": "oman-airport-transit-visa",
        "name": "Airport transit visa (requested by the airline)",
        "kind": "eVisa",
        "summary": "For a short stopover in Oman on the way to a third country; the carrier airline requests it.",
        "requiresAny": [],
        "conditions": [
          "Confirmed onward ticket",
          "Sufficient funds",
          "Requested by the carrier airline"
        ],
        "fee": null,
        "feeNote": "Not confirmed.",
        "stay": "Up to 72 hours",
        "validity": "Single transit",
        "processing": "Via the airline",
        "howToApply": "Ask the airline (e.g. Oman Air) to request it when booking."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Valid for at least 6 months from the date of arrival (Oman MOFA entry condition)."
          },
          {
            "name": "Passport scan",
            "detail": "Clear colour scan of the bio page for the eVisa upload; details must match exactly."
          },
          {
            "name": "CNIC copy",
            "detail": "Usually requested by Pakistani agents."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "ROP eVisa application",
            "detail": "Filed online on evisa.rop.gov.om by the Omani sponsor; print the approved eVisa and carry it."
          },
          {
            "name": "Photograph",
            "detail": "Recent colour passport-style photo on a white background, face clearly visible (the ROP system checks the image)."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Sufficient funds",
            "detail": "Oman's MOFA lists 'sufficient financial means for the stay' as an entry condition. Carry a recent bank statement or card; no fixed amount is published."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return ticket",
            "detail": "Confirmed return or onward ticket (Oman MOFA entry condition)."
          },
          {
            "name": "Hotel reservation",
            "detail": "Confirmed hotel booking for the stay; for the sponsored tourist visa this is normally made with the sponsoring hotel or tour operator."
          },
          {
            "name": "Health insurance",
            "detail": "Valid health insurance for the stay (listed by Oman MOFA as an entry condition)."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Sponsor's ID",
            "detail": "Omani ID card or Oman residence card of the host (family visit)."
          },
          {
            "name": "Relationship proof",
            "detail": "Birth or marriage certificate / NADRA FRC showing the relationship."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Child's passport and visa",
            "detail": "Each child needs their own passport and eVisa; carry the B-form/birth certificate and, if travelling with one parent, the other parent's consent (advisable)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Polio vaccination certificate",
            "detail": "Pakistan applies the WHO polio travel rule to departing travellers, so carry the International Certificate of Vaccination (polio) issued through the government EPI/NIH system. It is checked at Pakistani airports."
          },
          {
            "name": "Overstay",
            "detail": "Overstay fines are charged per day."
          }
        ]
      }
    ],
    "typeExtras": {
      "Family Visit Visa (type 4)": [
        {
          "name": "Sponsor's Omani ID or residence card",
          "detail": "Copy provided by the host."
        },
        {
          "name": "Relationship proof",
          "detail": "Birth/marriage certificate or NADRA FRC."
        }
      ],
      "Business Visit Visa (type 5) / Express Visa (type 8)": [
        {
          "name": "Company sponsorship",
          "detail": "Application by the Omani company, with its commercial registration details and an invitation letter."
        }
      ],
      "GCC Resident Visa (types 29A/29B, unsponsored)": [
        {
          "name": "GCC residence permit",
          "detail": "Valid at least 3 more months; profession on Oman's approved list."
        }
      ],
      "Airport Transit Visa (type 23)": [
        {
          "name": "Onward ticket",
          "detail": "Confirmed ticket to a third country; requested by the airline."
        }
      ]
    }
  },
  {
    "slug": "bahrain",
    "kind": "eVisa",
    "processing": "3-5 working days (official)",
    "types": [
      {
        "name": "Visit eVisa - two weeks, single entry",
        "purpose": "Short tourist or visit trip",
        "fee": {
          "amount": 13,
          "currency": "BHD"
        },
        "validity": "Must be used within the eVisa validity (reported as 30 days from approval)",
        "stay": "14 days (extendable; extension fee BHD 25)",
        "entries": "Single",
        "feeNote": "Official: visa fee BHD 9 + application fee BHD 4 = BHD 13. Extension inside Bahrain costs BHD 25."
      },
      {
        "name": "Visit eVisa - 3 months, multiple entry",
        "purpose": "Repeated tourist or visit trips over 3 months",
        "fee": {
          "amount": 29,
          "currency": "BHD"
        },
        "validity": "3 months",
        "stay": "As permitted per entry within validity (extendable; extension fee BHD 25)",
        "entries": "Multiple",
        "feeNote": "Official: request fee BHD 4 + issuance fee BHD 25 = BHD 29."
      },
      {
        "name": "Visit eVisa - 1 year, multiple entry",
        "purpose": "Frequent tourist or business visits over a year",
        "fee": {
          "amount": 44,
          "currency": "BHD"
        },
        "validity": "1 year",
        "stay": "As permitted per entry within validity",
        "entries": "Multiple",
        "feeNote": "Official fee: BHD 44, issued to nationals of 212 countries."
      },
      {
        "name": "Family Visit eVisa",
        "purpose": "Visit to relatives living in Bahrain",
        "fee": {
          "amount": 39,
          "currency": "BHD"
        },
        "validity": "1 month",
        "stay": "1 month, renewable (renewal fee BHD 30)",
        "entries": "Single",
        "feeNote": "Official fee: BHD 39. Each one-month extension costs BHD 30 and needs the sponsor's ID or commercial registration."
      },
      {
        "name": "3-month multiple entry eVisa for GCC residents",
        "purpose": "Tourism for Pakistanis living in another GCC country",
        "fee": {
          "amount": 29,
          "currency": "BHD"
        },
        "validity": "3 months",
        "stay": "As permitted",
        "entries": "Multiple",
        "feeNote": "Official fee: BHD 29. Needs a GCC residence permit valid for at least 3 more months."
      }
    ],
    "documents": [
      "Copy of passport valid for at least 6 months.",
      "Confirmed hotel reservation in Bahrain.",
      "Confirmed return air ticket.",
      "Three-month bank statement in English showing regular income of BHD 300-500 per month (salary or pension), or funds equal to BHD 150 for each day of the visit.",
      "Family visit: official documents proving kinship, such as a birth or marriage certificate (NADRA FRC/MRC).",
      "GCC resident visa: copy of a GCC residence permit valid for at least 3 more months.",
      "Application submitted online at evisa.gov.bh and paid by card."
    ],
    "notes": [
      "Pakistanis must obtain the eVisa before travel; it is processed after a security check. The fees above are from the Bahrain National Portal (Ministry of Interior - NPRA, Ministerial Resolution 142 of 2019, Schedule B), checked 1 Dec 2026.",
      "The 5-year multiple-entry eVisa (BHD 64) is for nationals of 68 countries only. Pakistan is not expected to be among them.",
      "The 3-month eVisa that UK, Irish, US and Canadian citizens can get (BHD 24) is not available to Pakistani passport holders.",
      "The bank statement rule (BHD 300-500 monthly income, or BHD 150 per day) is strictly applied. A weak statement is the main reason for refusal.",
      "In 2026 the NPRA extended unused visit visas by 3 months and waived overstay fines for visitors affected by the regional airspace closure (temporary measure)."
    ],
    "sources": [
      "https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=1871",
      "https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=1870",
      "https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=1875",
      "https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=1873",
      "https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=1876",
      "https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=1883",
      "https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=1885",
      "https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=1874",
      "https://www.evisa.gov.bh/",
      "https://blog.wego.com/bahrain-visa-extension-2026-unused-visa-rules-for-affected-visitors/"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "bahrain-visit-evisa",
        "name": "Bahrain visit eVisa (online)",
        "kind": "eVisa",
        "summary": "Pakistanis apply online at evisa.gov.bh before travel. The two-week, 3-month and 1-year visit eVisas are open to nationals of 212 countries; each application goes through a security check.",
        "requiresAny": [],
        "conditions": [
          "Apply and pay online before travel",
          "Meet the bank statement rule"
        ],
        "fee": null,
        "main": true,
        "feeNote": "Official fees from the Bahrain National Portal (see visa types).",
        "stay": "Two weeks (single entry) or as permitted per entry on the 3-month / 1-year multiple-entry visas",
        "validity": "As issued",
        "processing": "3-5 working days (official)",
        "howToApply": "Apply and pay by card on evisa.gov.bh."
      },
      {
        "id": "bahrain-family-visit-evisa",
        "name": "Family visit eVisa (for visitors with relatives in Bahrain)",
        "kind": "eVisa",
        "summary": "For visitors who have relatives in Bahrain; issued for one month and renewable.",
        "requiresAny": [],
        "conditions": [
          "Must have relatives living in Bahrain",
          "Kinship documents required"
        ],
        "fee": {
          "amount": 39,
          "currency": "BHD"
        },
        "feeNote": "Official BHD 39; each one-month extension BHD 30.",
        "stay": "1 month, renewable",
        "validity": "As issued",
        "processing": "3-5 working days",
        "howToApply": "Apply online at evisa.gov.bh.",
        "documents": [
          {
            "name": "Kinship proof",
            "detail": "Copies of official documents proving the relationship, such as a birth or marriage certificate (NADRA FRC/MRC)."
          }
        ]
      },
      {
        "id": "bahrain-gcc-resident-evisa",
        "name": "3-month multiple-entry eVisa for GCC residents",
        "kind": "eVisa",
        "summary": "Pakistanis living in another GCC country can get a 3-month multiple-entry visit eVisa.",
        "requiresAny": [
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "GCC residence permit valid for at least another 3 months"
        ],
        "fee": {
          "amount": 29,
          "currency": "BHD"
        },
        "feeNote": "Official BHD 29.",
        "stay": "As permitted per entry",
        "validity": "3 months, multiple entry",
        "processing": "3-5 working days",
        "howToApply": "Apply online at evisa.gov.bh.",
        "documents": [
          {
            "name": "GCC residence permit",
            "detail": "Copy, valid for at least another 3 months."
          },
          {
            "name": "Bank statement",
            "detail": "Three-month bank statement in English showing a regular monthly income of BHD 300-500 (salary or pension), OR funds equal to BHD 150 for each day of the visit (official NPRA requirement)."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport copy",
            "detail": "Copy of a passport valid for at least 6 months; upload the bio page."
          },
          {
            "name": "Original passport for travel",
            "detail": "Carry the same passport used in the application."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application",
            "detail": "Completed on evisa.gov.bh and paid by debit/credit card. Print the approved eVisa."
          },
          {
            "name": "Photo",
            "detail": "The portal may ask for a recent passport-style photo; use a plain light background."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement (3 months, English)",
            "detail": "Three-month bank statement in English showing a regular monthly income of BHD 300-500 (salary or pension), OR funds equal to BHD 150 for each day of the visit (official NPRA requirement). This rule is strictly applied; a weak statement is the main reason for refusal."
          },
          {
            "name": "Statement format",
            "detail": "Must be in English; use the bank's official statement (stamped/signed or bank-generated PDF)."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Hotel reservation",
            "detail": "Confirmed hotel reservation in Bahrain (official requirement)."
          },
          {
            "name": "Return ticket",
            "detail": "Confirmed return air ticket (official requirement)."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Kinship documents",
            "detail": "For a family visit: birth certificate, marriage certificate or similar proving the relationship."
          },
          {
            "name": "Sponsor's ID (for extension)",
            "detail": "Extending a family visit visa needs a copy of the sponsor's Bahraini ID card, or the sponsoring company's commercial registration."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Child's own eVisa",
            "detail": "Each child needs a separate application with their own passport; include the birth certificate/B-form linking them to the parents (advisable)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Polio vaccination certificate",
            "detail": "Pakistan applies the WHO polio travel rule to departing travellers, so carry the International Certificate of Vaccination (polio) issued through the government EPI/NIH system. It is checked at Pakistani airports."
          },
          {
            "name": "Extension in Bahrain",
            "detail": "Two-week visa: extension BHD 25 (original passport, application form, ID copy of applicant or authorised person; 1 working day). Family visit: BHD 30 per month."
          }
        ]
      }
    ],
    "typeExtras": {
      "Family Visit eVisa": [
        {
          "name": "Kinship proof",
          "detail": "Official documents proving kinship (birth/marriage certificate)."
        },
        {
          "name": "Sponsor ID for renewals",
          "detail": "Sponsor's ID card or company commercial registration."
        }
      ],
      "3-month multiple entry eVisa for GCC residents": [
        {
          "name": "GCC residence permit",
          "detail": "Copy, valid at least another 3 months."
        }
      ],
      "Visit eVisa - two weeks, single entry": [
        {
          "name": "Extension paperwork",
          "detail": "To extend inside Bahrain: original passport, application form and ID copy; BHD 25."
        }
      ]
    }
  },
  {
    "slug": "jordan",
    "kind": "Embassy visa",
    "processing": "Prior approval from Jordan's Ministry of Interior is needed: usually 2-6 weeks through the MOI e-services portal or the Embassy of Jordan in Islamabad",
    "types": [
      {
        "name": "Tourist / Visit Visa - single entry (with MOI prior approval)",
        "purpose": "Tourism, family/friend visit or business visit",
        "fee": {
          "amount": 40,
          "currency": "JOD"
        },
        "validity": "About 1 month to use (as issued)",
        "stay": "Up to 90 days (stays extended from 30 to 90 days in January 2026, reportedly)",
        "entries": "Single",
        "feeNote": "JOD 40 is the single-entry visa fee per the official Jordan Pass site (Jordan Tourism Board). The MOI e-services portal reportedly adds a JOD 2 service fee per person for approval-required nationalities. A Jordan Pass waiver of the visa fee needs a 2-3 night stay. Pakistanis need prior approval, so the waiver cannot replace the approval."
      },
      {
        "name": "Visit Visa - double entry",
        "purpose": "Two visits within validity",
        "fee": null,
        "validity": "About 3 months",
        "stay": "As issued",
        "entries": "Double",
        "feeNote": "Widely reported as JOD 60, but not confirmed on an official Jordanian page."
      },
      {
        "name": "Visit Visa - multiple entry",
        "purpose": "Repeated visits (e.g. business)",
        "fee": null,
        "validity": "About 6 months",
        "stay": "As issued",
        "entries": "Multiple",
        "feeNote": "Widely reported as JOD 120, but not confirmed on an official Jordanian page."
      }
    ],
    "documents": [
      "Passport valid for at least 6 months from the date of arrival.",
      "Completed MOI e-visa / prior-approval application (eservices.moi.gov.jo) or embassy application form.",
      "Recent passport-size photo.",
      "Sponsor or invitation from Jordan: host's passport/ID copy (and residence permit if not Jordanian), or a Jordanian company or tour operator's letter with a valid professional licence.",
      "Confirmed hotel booking and travel itinerary.",
      "Confirmed return air ticket.",
      "Bank statement showing sufficient funds.",
      "Proof of residence for at least 6 months if applying from outside Pakistan."
    ],
    "notes": [
      "Pakistan is on Jordan's official list of restricted nationalities that need prior approval from the Ministry of Interior (moi.gov.jo). Pakistanis cannot get a visa on arrival or an instant e-visa from Pakistan.",
      "According to Jordan's MOI, holders of a valid Schengen or US visa can enter without prior approval. Visa policy summaries also list GCC, Schengen, Canada, Australia, Japan and US permanent residence as exemptions, for stays of up to 2 months.",
      "Restricted nationals arriving at Aqaba must already hold a visa from a Jordanian embassy.",
      "Jordan Pass does not remove the prior-approval requirement for Pakistanis."
    ],
    "sources": [
      "https://moi.gov.jo/Ar/Pages/الدول_الجنسيات_المقيدة_وغير_المقيدة",
      "https://moi.gov.jo/AR/Pages/الية_دخول_المملكة",
      "https://www.jordanpass.jo/Contents/FAQs.aspx",
      "https://mfa.gov.jo/documents/180222Jordan%20Pass.pdf",
      "https://blog.wego.com/jordan-tourist-visa/",
      "https://en.wikipedia.org/wiki/Visa_policy_of_Jordan",
      "https://mfa.gov.jo/embassy/ar/pdf/visa-for-restricted2-arabic.pdf",
      "https://mfa.gov.jo/documents/180925Visa Applications for all Nationals.pdf",
      "https://moi.gov.jo/En/Pages/E_Applications_for_Visa_and_Residence_Permits",
      "https://www.arabnews.pk/node/2594826"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "jordan-moi-prior-approval",
        "name": "Visa with Ministry of Interior prior approval (online)",
        "kind": "eVisa",
        "summary": "Pakistan is on Jordan's official list of restricted nationalities. Pakistanis cannot get a visa on arrival on their passport alone and must first get approval from Jordan's Ministry of Interior, applied for online.",
        "requiresAny": [],
        "conditions": [
          "Apply from outside Jordan on the MOI e-services portal",
          "Passport valid at least 6 months",
          "MOI may ask for extra information during processing",
          "Print the approval memo and carry it"
        ],
        "fee": null,
        "main": true,
        "feeNote": "Visa fee per visa type; MOI portal service charge reportedly JOD 2.",
        "stay": "As approved",
        "validity": "As approved",
        "processing": "About 2 weeks (Jordanian embassy guidance); can be longer",
        "howToApply": "Create an account and apply on eservices.moi.gov.jo (MOI_EVISA) or through the Embassy of Jordan in Islamabad, which refers restricted nationals to the same portal."
      },
      {
        "id": "jordan-us-schengen-visa-holders",
        "name": "Entry without prior approval for holders of US or Schengen visas",
        "kind": "On arrival",
        "summary": "Jordan's Ministry of Interior states that holders of a Schengen or US visa can enter Jordan without prior approval. The visa is then obtained at the border like a non-restricted national.",
        "requiresAny": [
          "US_VISA",
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The US or Schengen visa must be valid",
          "In March 2025 the MOI spokesperson said the visa does not need to have been used before",
          "Normal visa fee applies at the border"
        ],
        "fee": null,
        "feeNote": "JOD 40 single-entry visa fee (Jordan Pass site); can be waived with a Jordan Pass and a minimum stay.",
        "stay": "Reported up to 90 days (single entry)",
        "validity": "Single entry",
        "processing": "At the airport or border on arrival",
        "howToApply": "Show the passport with the valid US or Schengen visa at the arrival visa counter. Confirm with your airline before flying.",
        "documents": [
          {
            "name": "Valid US or Schengen visa",
            "detail": "In the same passport, valid on the date of arrival."
          }
        ]
      },
      {
        "id": "jordan-foreign-residents",
        "name": "Entry without prior approval for residents of GCC, US, Europe, Canada, Australia, Japan or South Korea",
        "kind": "On arrival",
        "summary": "Since March 2025, restricted nationals who legally live in a GCC country, the US, Canada, Australia, Japan, South Korea or any European country can enter Jordan without prior approval if their residence permit has at least 4 months left.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Residence permit valid for at least 4 more months",
          "Also covers residents of Canada, Australia, Japan and South Korea (no separate code)",
          "Announced by the MOI spokesperson (Arab News, 25 Mar 2025); not on a current MOI page"
        ],
        "fee": null,
        "feeNote": "Normal visa fee (JOD 40 single entry).",
        "stay": "As granted at entry",
        "validity": "Single entry",
        "processing": "At the border on arrival",
        "howToApply": "Show the passport and residence permit at the arrival visa counter.",
        "documents": [
          {
            "name": "Residence permit",
            "detail": "Original residence card/permit valid at least 4 more months."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid for at least 6 months (stated on the Jordanian embassy instructions for restricted nationals)."
          },
          {
            "name": "Passport scan",
            "detail": "Colour scan of the bio page uploaded to the MOI portal; details must match exactly."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "MOI e-visa application",
            "detail": "Completed online on eservices.moi.gov.jo; the system lists the attachments it needs for your case."
          },
          {
            "name": "Personal photo",
            "detail": "Recent colour photo, plain background, uploaded with the application."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "Recent personal bank statement showing enough money for the trip (requested by agents; no official minimum published)."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employment or business proof",
            "detail": "Job letter or business registration (commonly requested; not on an official checklist)."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Hotel booking",
            "detail": "Confirmed hotel booking and itinerary."
          },
          {
            "name": "Return ticket",
            "detail": "Confirmed return air ticket."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Host's documents",
            "detail": "Jordanian host's ID or passport copy (and residence permit if not Jordanian), or a letter from a Jordanian company or licensed tour operator (reported)."
          },
          {
            "name": "Relationship proof",
            "detail": "For a family visit, birth/marriage certificate or NADRA FRC."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Child's application",
            "detail": "Separate application per child with their own passport; include the birth certificate/B-form (advisable)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Polio vaccination certificate",
            "detail": "Pakistan applies the WHO polio travel rule to departing travellers, so carry the International Certificate of Vaccination (polio) issued through the government EPI/NIH system. It is checked at Pakistani airports."
          },
          {
            "name": "Approval memo",
            "detail": "Print the MOI approval memo and carry it; airlines and border officers check it."
          },
          {
            "name": "Additional information",
            "detail": "MOI may ask for more documents during processing; answer through the portal."
          },
          {
            "name": "Jordan Pass",
            "detail": "A Jordan Pass can waive the visa fee for a minimum stay, but it does NOT remove the prior-approval requirement for Pakistanis. Arrivals at Aqaba still need a visa issued in advance."
          }
        ]
      }
    ],
    "typeExtras": {
      "Visit Visa - double entry": [
        {
          "name": "Travel plan for both entries",
          "detail": "Itinerary showing both entries (reported)."
        }
      ],
      "Visit Visa - multiple entry": [
        {
          "name": "Reason for multiple entries",
          "detail": "Evidence of repeated business or family travel (reported)."
        }
      ]
    }
  },
  {
    "slug": "egypt",
    "kind": "Embassy visa",
    "processing": "Typically 1-4 weeks at the Embassy of Egypt in Islamabad (or the Consulate in Karachi), as security clearance may be required",
    "types": [
      {
        "name": "Tourist Visa - single entry (embassy)",
        "purpose": "Tourism",
        "fee": null,
        "validity": "Usually 3 months from issue",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "The embassy fee for Pakistani nationals could not be confirmed from an official source; secondary sources quote USD 25-45. The Egypt e-Visa fees (USD 30 single / USD 65 multiple) do not apply, because Pakistanis are not eligible for the e-Visa."
      },
      {
        "name": "Tourist Visa - multiple entry (embassy)",
        "purpose": "Tourism with several entries",
        "fee": null,
        "validity": "Usually 6 months",
        "stay": "Up to 30 days per visit",
        "entries": "Multiple",
        "feeNote": "Not confirmed from an official source."
      },
      {
        "name": "Business / Family Visit Visa (embassy)",
        "purpose": "Business meetings with an invitation from an Egyptian company, or a visit to relatives in Egypt",
        "fee": null,
        "validity": "As issued",
        "stay": "As issued",
        "entries": "Single",
        "feeNote": "Not confirmed from an official source."
      }
    ],
    "documents": [
      "Passport valid for at least 6 months beyond the intended stay, with blank pages.",
      "Completed visa application form.",
      "Recent passport-size photos.",
      "CNIC copy.",
      "Confirmed return air ticket and travel itinerary.",
      "Confirmed hotel booking (tourist) or invitation letter from the Egyptian host or company (business/family).",
      "Bank statement showing sufficient funds.",
      "Employment letter or business registration documents.",
      "Applications submitted in person (by appointment) at the Embassy of Egypt, Islamabad, or the Consulate General in Karachi."
    ],
    "notes": [
      "Pakistan is not on Egypt's official e-Visa eligibility list (visa2egypt.gov.eg), so Pakistanis must apply at an Egyptian embassy or consulate before travel.",
      "Visa on arrival for holders of valid, used US, UK or Schengen visas is offered to most nationalities. Pakistan is not on the published exclusion list, but this is not officially confirmed for Pakistanis, so check before relying on it.",
      "Per Timatic (IATA), Pakistani tourists on a direct flight to Sharm El Sheikh can get a visa on arrival for up to 15 days with a return ticket, a hotel booking and USD 2,000. Pakistanis in organised tourist groups of at least 15, with an authorised Egyptian travel agency guarantee, can also get a visa on arrival.",
      "Pakistan is excluded from the Sinai visa-free programme."
    ],
    "sources": [
      "https://www.visa2egypt.gov.eg/eVisa/FAQ?VISTK=",
      "https://en.wikipedia.org/wiki/Visa_policy_of_Egypt",
      "https://www.apricottours.pk/egypt-visit-visa-from-pakistan/",
      "https://www.gov.uk/foreign-travel-advice/egypt/entry-requirements",
      "https://entrybrief.com/pk-passport/eg/",
      "https://www.atlys.com/en-PK/post/egypt-visa-for-pakistani"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "egypt-embassy-visa",
        "name": "Visa from the Egyptian Embassy (Islamabad) or Consulate (Karachi)",
        "kind": "Embassy visa",
        "summary": "Pakistan is not on Egypt's e-Visa eligibility list, so Pakistanis living in Pakistan need a visa from an Egyptian mission before travel.",
        "requiresAny": [],
        "conditions": [
          "Apply in person (usually by appointment)",
          "Security clearance may be needed"
        ],
        "fee": null,
        "main": true,
        "feeNote": "Embassy fee not confirmed officially (see visa types).",
        "stay": "Usually up to 30 days",
        "validity": "As issued",
        "processing": "Typically 1-4 weeks",
        "howToApply": "Submit the application with documents at the Embassy of Egypt in Islamabad or the Consulate General in Karachi; contact them first for an appointment."
      },
      {
        "id": "egypt-voa-visa-holders",
        "name": "Visa on arrival for holders of used US, UK or Schengen visas (unconfirmed for Pakistanis)",
        "kind": "On arrival",
        "summary": "Since December 2020 Egypt has offered visa on arrival to tourists holding valid, used US, UK or Schengen visas. Secondary sources disagree on whether Pakistanis qualify, and no official Egyptian page confirms it. Check with the airline and the embassy before relying on it.",
        "requiresAny": [
          "US_VISA",
          "UK_VISA",
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "UNCONFIRMED for Pakistani passport holders",
          "Qualifying visa must be valid and already used to enter the issuing country",
          "Some sources also list Japan, Canada, Australia and New Zealand visas"
        ],
        "fee": null,
        "feeNote": "Not confirmed.",
        "stay": "Up to 30 days (reported)",
        "validity": "Single entry (reported)",
        "processing": "At the airport on arrival",
        "howToApply": "Only after the airline confirms you will be carried; buy the visa at the arrival bank counter.",
        "documents": [
          {
            "name": "Used qualifying visa",
            "detail": "Valid US, UK or Schengen visa with an entry stamp."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Valid at least 6 months from the date of arrival, with blank pages."
          },
          {
            "name": "Passport copy",
            "detail": "Photocopy of the bio page and any previous visas."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of the CNIC."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Visa application form",
            "detail": "Completed and signed embassy form (from the embassy/consulate)."
          },
          {
            "name": "Photographs",
            "detail": "Two recent passport-size photos on a white background (agent checklists; exact size not published)."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "Stamped bank statement for the last 3-6 months showing enough funds (agent checklists; no official minimum)."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employment letter / NOC",
            "detail": "Employer's letter or NOC; students give an institution letter; business owners give registration documents (commonly requested)."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return ticket",
            "detail": "Confirmed return reservation and itinerary."
          },
          {
            "name": "Hotel booking",
            "detail": "Hotel reservation for the stay (tourist visa)."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter",
            "detail": "Letter from the Egyptian host or company (business/family visits), as also required for Egypt's e-visa."
          },
          {
            "name": "Host's ID",
            "detail": "Copy of the host's Egyptian ID or residence permit (commonly requested)."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Child documents",
            "detail": "Own passport, B-form/birth certificate and, if travelling with one parent, the other parent's consent (advisable)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Polio vaccination certificate",
            "detail": "Pakistan applies the WHO polio travel rule to departing travellers, so carry the International Certificate of Vaccination (polio) issued through the government EPI/NIH system. It is checked at Pakistani airports."
          }
        ]
      }
    ],
    "typeExtras": {
      "Business / Family Visit Visa (embassy)": [
        {
          "name": "Invitation letter",
          "detail": "From the Egyptian company or family host, stating purpose and dates."
        },
        {
          "name": "Company documents (business)",
          "detail": "Pakistani employer's letter and the Egyptian company's registration details (commonly requested)."
        },
        {
          "name": "Relationship proof (family)",
          "detail": "Birth/marriage certificate or NADRA FRC."
        }
      ],
      "Tourist Visa - multiple entry (embassy)": [
        {
          "name": "Travel history",
          "detail": "Previous travel evidence may be requested (not confirmed)."
        }
      ]
    }
  },
  {
    "slug": "australia",
    "kind": "eVisa",
    "processing": "Varies by application; Home Affairs publishes only indicative times through its online processing time guide tool. Apply well ahead of travel, as biometrics or health checks requested after lodgement add time.",
    "types": [
      {
        "name": "Visitor visa (subclass 600) – Tourist stream (apply outside Australia)",
        "purpose": "Tourism, holidays, cruises and visiting family or friends. Study or training of up to 3 months is allowed. No work.",
        "fee": {
          "amount": 250,
          "currency": "AUD"
        },
        "validity": "Set case by case on the grant letter",
        "stay": "Usually 3 months; up to 12 months in some circumstances. Parents of Australian citizens or permanent residents may get longer validity, but no more than 12 months in any 18-month period.",
        "entries": "Multiple",
        "feeNote": "AUD 250 base application charge per applicant applying outside Australia, from 1 July 2026 (it was AUD 200 before). Each family member applies and pays separately. Health checks, police certificates and biometrics are paid separately, and card payment surcharges may apply. The fee is not refunded if the visa is refused. The visa may be granted as single or multiple entry, decided case by case."
      },
      {
        "name": "Visitor visa (subclass 600) – Sponsored Family stream",
        "purpose": "Visit family in Australia with a sponsor who is an eligible Australian citizen or permanent resident relative.",
        "fee": {
          "amount": 250,
          "currency": "AUD"
        },
        "validity": "Generally 6 months from grant (must enter within this time)",
        "stay": "Standard stay is 3 months; up to 12 months case by case",
        "entries": "Single",
        "feeNote": "AUD 250 base application charge per applicant applying outside Australia, from 1 July 2026. The Department may ask the sponsor to pay a security bond. Health checks, police certificates and biometrics cost extra. Generally granted as single entry."
      },
      {
        "name": "Visitor visa (subclass 600) – Business Visitor stream",
        "purpose": "Short business visits: enquiries, contract negotiation, conferences or trade fairs (without payment from the organisers), and official government visits. No work for an Australian business.",
        "fee": {
          "amount": 250,
          "currency": "AUD"
        },
        "validity": "Set case by case on the grant letter",
        "stay": "Generally 3 months; up to 12 months in some circumstances",
        "entries": "Multiple",
        "feeNote": "AUD 250 base application charge per applicant applying outside Australia, from 1 July 2026. Single or multiple entry is decided case by case. Biometrics and health checks cost extra."
      },
      {
        "name": "Transit visa (subclass 771)",
        "purpose": "Transit through Australia to another country within 72 hours.",
        "fee": {
          "amount": 0,
          "currency": "AUD"
        },
        "validity": "For the transit journey",
        "stay": "No longer than 72 hours",
        "entries": "Single",
        "feeNote": "Free, per Home Affairs. Not needed if the traveller already holds another valid Australian visa, or is eligible to transit without a visa (check the Home Affairs TWOV list). Getting a Transit visa can cancel any other Australian visa the traveller holds."
      }
    ],
    "documents": [
      "Valid passport: colour scans of the photo, personal details and issue/expiry pages.",
      "Pakistani CNIC (national identity card), both sides.",
      "Online application through ImmiAccount, with all documents uploaded as clear colour scans; a multi-page document goes in one file.",
      "Proof of funds: personal bank statements for the last 3 months, plus pay slips, tax records, term deposits or credit card statements as applicable.",
      "Proof of ties to Pakistan: employer letter confirming leave and return to the job, business registration, proof of study, property or asset ownership, and immediate family in Pakistan.",
      "Planned itinerary or explanation of plans in Australia.",
      "Invitation letter from the relative or friend in Australia (relationship, purpose, length of stay, accommodation), with proof of their funds if they are paying.",
      "Sponsored Family stream: sponsor details, proof of the sponsor's citizenship or PR status, and proof of the relationship. The sponsor may be asked to pay a security bond.",
      "Business Visitor stream: letter from the employer or business in Pakistan and an invitation or conference letter from the Australian business or organiser.",
      "Under 18: birth certificate naming both parents, Form 1229 consent from any non-travelling parent, and Form 1257 if not staying with a relative or guardian.",
      "Marriage certificate or change-of-name documents, if applicable.",
      "English translations of all Urdu or other non-English documents. Translators outside Australia must give their name, contact details and qualifications.",
      "Military service records, if applicable. Police certificate if requested.",
      "Transit (771): passport and CNIC copies, one passport photo, a confirmed onward booking within 72 hours, and proof you can enter the next country (visa)."
    ],
    "notes": [
      "Pakistani passport holders are not eligible for Australia's ETA or eVisitor and must apply for a subclass 600 visa online through ImmiAccount.",
      "You must be outside Australia when you apply and when the visa is decided. Do not travel until the grant letter arrives; the visa is linked to the passport digitally, with no label.",
      "The Department will ask if biometrics (photo and fingerprints) are needed. In Pakistan they are taken at Australian biometrics collection centres run by VFS Global (Islamabad, Karachi, Lahore). Some applicants can submit facial biometrics through the Australian Immigration app.",
      "Health examinations may be required (including chest X-ray depending on stay and circumstances) via an approved panel physician; they can be done before or after applying.",
      "Visas usually carry condition 8503 'No Further Stay', so they cannot be extended in Australia. No work is allowed. Condition 8501 (keep adequate health insurance) may be imposed.",
      "Fees went up on 1 July 2026 (Visitor 600 lodged outside Australia went from AUD 200 to AUD 250). Applying onshore costs AUD 630. The Frequent Traveller stream (AUD 1,845) is not covered here.",
      "Applications from each family member are lodged and paid separately; groups can indicate they are travelling together."
    ],
    "sources": [
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas",
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/sponsored-family-stream",
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/business-visitor-stream",
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771",
      "https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/text/original/pdf",
      "https://pakistan.embassy.gov.au/islm/Visas_and_Migration.html",
      "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa",
      "https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/health/what-health-examinations-you-need"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "visitor-600-online",
        "name": "Visitor visa (subclass 600) via ImmiAccount",
        "kind": "eVisa",
        "summary": "Pakistani passport holders must get a Visitor visa (subclass 600) before travelling. You apply online and the visa is linked to your passport digitally, with no label. Pakistanis cannot use the ETA or eVisitor.",
        "requiresAny": [],
        "conditions": [
          "Must be outside Australia when applying and when the visa is decided",
          "Biometrics or health examinations may be requested after lodging"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the fee for each visa type (Tourist, Sponsored Family or Business Visitor stream).",
        "stay": "Usually 3 months; up to 12 months in some cases",
        "validity": "Set on the grant letter",
        "processing": "Varies; see the Home Affairs processing time guide tool",
        "howToApply": "Create an ImmiAccount, fill in the online form for the right stream, upload colour scans of all documents and pay the fee. If asked, give biometrics at an Australian Biometrics Collection Centre run by VFS Global in Pakistan (Islamabad, Karachi, Lahore)."
      },
      {
        "id": "transit-771",
        "name": "Transit visa (subclass 771)",
        "kind": "eVisa",
        "summary": "A free visa for passing through Australia on the way to another country within 72 hours. Pakistanis are not on Australia's 'transit without a visa' (TWOV) list, so they need this visa (or another Australian visa) even for a short connection.",
        "requiresAny": [],
        "conditions": [
          "Confirmed booking out of Australia to a third country within 72 hours of arrival",
          "Proof you can enter the next country (e.g. its visa)",
          "Not needed if you already hold another valid Australian visa, such as a Visitor visa"
        ],
        "fee": {
          "amount": 0,
          "currency": "AUD"
        },
        "feeNote": "Free. Getting a Transit visa can cancel another Australian visa you hold.",
        "stay": "No longer than 72 hours",
        "validity": "For the transit journey",
        "processing": "See the Home Affairs processing time guide tool",
        "howToApply": "Apply through ImmiAccount (or as Home Affairs directs) with certified copies of your passport and CNIC, a passport photo, and your onward booking.",
        "documents": [
          {
            "name": "Passport copy",
            "detail": "Certified copy of the passport pages showing your photo, personal details, and issue and expiry dates"
          },
          {
            "name": "CNIC",
            "detail": "Certified copy of the national identity card, both sides"
          },
          {
            "name": "Photo",
            "detail": "One recent passport-size photo of your full face against a plain background"
          },
          {
            "name": "Onward booking",
            "detail": "Confirmed ticket from Australia to another country within 72 hours of arrival"
          },
          {
            "name": "Entry permission for next country",
            "detail": "Visa or other entry authority for your destination"
          },
          {
            "name": "Travel plans",
            "detail": "Your plans while in Australia"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Current passport",
            "detail": "Colour scan of the pages showing your photo, personal details, and issue and expiry dates. If you are getting a new passport, get it before you apply, because the visa is linked to the passport number."
          },
          {
            "name": "CNIC",
            "detail": "Colour scan of your Pakistani national identity card, front and back."
          },
          {
            "name": "Change of name proof (if applicable)",
            "detail": "Nikah nama or marriage certificate, divorce papers, or other documents showing other names you have been known by."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application in ImmiAccount",
            "detail": "Fill in the online form for the right stream. Each family member, including children on a parent's passport, needs a separate application; family applications can be submitted together."
          },
          {
            "name": "Biometrics (if requested)",
            "detail": "Home Affairs will tell you if you need to give a photo and fingerprints. In Pakistan this is done at Australian Biometrics Collection Centres run by VFS Global."
          },
          {
            "name": "Document scans",
            "detail": "Colour scans or photos of every document, clear and legible. Save a multi-page document as one file."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Itemised personal bank statements covering a 3-month period, showing you can pay for your stay and your departure from Australia. Home Affairs sets no minimum balance."
          },
          {
            "name": "Other financial evidence",
            "detail": "As applicable: pay slips, audited accounts, tax records (e.g. FBR returns), term deposits, credit card statements."
          },
          {
            "name": "Sponsor's funds (if someone else pays)",
            "detail": "If a relative or friend in Australia will pay for your stay, include proof of their funds with their invitation letter."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employer leave letter",
            "detail": "Letter from your employer saying you are expected to return to your job after the trip."
          },
          {
            "name": "Business owners",
            "detail": "Business registration documents and audited accounts or tax records showing the business is active."
          },
          {
            "name": "Students",
            "detail": "Proof that you are enrolled at a school, college or university in Pakistan."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Itinerary / plans in Australia",
            "detail": "Description of what you plan to do in Australia and for how long. Home Affairs warns not to make travel arrangements until the visa is granted in writing."
          },
          {
            "name": "Ties to Pakistan",
            "detail": "Proof of immediate family in Pakistan, property or other major assets, and that you can return home."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter",
            "detail": "Letter from your relative or friend in Australia stating your relationship, the purpose and length of your visit, and whether you will stay with them."
          },
          {
            "name": "Host's proof of funds",
            "detail": "Needed if the host is paying for your stay."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Birth certificate",
            "detail": "Copy of the birth certificate naming both parents (NADRA CRC or birth certificate). If not available: family book, government ID or a court-issued identity document."
          },
          {
            "name": "Form 1229 or statutory declaration",
            "detail": "Consent from every person with the legal right to decide where the child lives who is not travelling with the child, plus a copy of an ID with their signature and photo (passport or driving licence)."
          },
          {
            "name": "Form 1257 Undertaking declaration",
            "detail": "Needed if the child will not stay with a relative or legal guardian; signed by the person the child will stay with."
          },
          {
            "name": "Guardianship / custody papers",
            "detail": "Adoption papers or court orders if someone other than the biological parents has legal guardianship."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "English translations",
            "detail": "All Urdu or other non-English documents need English translations, uploaded together with the originals. Translators outside Australia need not be accredited, but each translation must give, in English, the translator's full name, address, phone number, and qualifications and experience. Certification is not needed unless requested."
          },
          {
            "name": "Health examinations (if required)",
            "detail": "Done through an approved panel physician, before you apply or when asked. For a temporary visa stay of 6 months or more, applicants from higher-TB-risk countries generally need a medical examination, a chest X-ray (age 11+) and serum creatinine/eGFR (age 15+). Shorter stays generally need none unless special circumstances apply."
          },
          {
            "name": "Character documents",
            "detail": "Military service record or discharge papers, if applicable. A police certificate only if Home Affairs asks."
          },
          {
            "name": "Form 956 / 956A (if using an agent)",
            "detail": "Needed if a registered migration agent gives immigration assistance (Form 956) or someone receives correspondence for you (Form 956A)."
          }
        ]
      }
    ],
    "typeExtras": {
      "Visitor visa (subclass 600) – Tourist stream (apply outside Australia)": [
        {
          "name": "Longer stay request (if applicable)",
          "detail": "If you ask for a longer visa (e.g. a parent or step-parent of an Australian citizen or PR), explain why and give proof such as your child's citizenship or PR evidence."
        }
      ],
      "Visitor visa (subclass 600) – Sponsored Family stream": [
        {
          "name": "Form 1149 (sponsorship)",
          "detail": "The Australian sponsor completes Form 1149 'Application for sponsorship for Sponsored Family Visitors'; attach a copy to the application."
        },
        {
          "name": "Relationship proof",
          "detail": "Documents that together prove the relationship between each applicant and the sponsor, e.g. birth certificates, passport pages showing parents' names, family register (NADRA FRC), marriage certificates. For an aunt, for example, you need birth certificates for yourself, your parent and the aunt."
        },
        {
          "name": "Sponsor's status",
          "detail": "Proof that the sponsor is an eligible Australian citizen or permanent resident."
        },
        {
          "name": "Security bond (if requested)",
          "detail": "Home Affairs may ask the sponsor to pay a security bond."
        }
      ],
      "Visitor visa (subclass 600) – Business Visitor stream": [
        {
          "name": "Business purpose evidence",
          "detail": "Invitation from the host organisation and/or conference registration details, plus details of your Australian business contacts."
        },
        {
          "name": "Employer letter",
          "detail": "Letter from your employer explaining why you are visiting Australia."
        },
        {
          "name": "Proof of employment and qualifications",
          "detail": "Proof of your current employment and professional qualifications."
        },
        {
          "name": "Company activity",
          "detail": "Evidence your company is an active business, such as an annual report, and evidence of prior contact with Australian businesses."
        }
      ],
      "Transit visa (subclass 771)": [
        {
          "name": "Certified passport and CNIC copies",
          "detail": "Certified copies of passport bio and issue/expiry pages and CNIC (both sides)."
        },
        {
          "name": "Photo",
          "detail": "One recent passport-size photo, full face, plain background."
        },
        {
          "name": "Onward ticket within 72 hours",
          "detail": "Confirmed booking out of Australia within 72 hours of arrival."
        },
        {
          "name": "Destination visa",
          "detail": "Visa or other entry authority for the next country."
        }
      ]
    }
  },
  {
    "slug": "new-zealand",
    "kind": "eVisa",
    "processing": "Visitor Visa: 80% within 2.5 weeks. Business Visitor: 80% within 1 week. Transit: 80% within 3 days. Parent and Grandparent Visitor: 80% within 3 months (INZ published times).",
    "types": [
      {
        "name": "Visitor Visa",
        "purpose": "Tourism, visiting family or friends. Study of up to 3 months in any 12 months. No work.",
        "fee": {
          "amount": 441,
          "currency": "NZD"
        },
        "validity": "Valid from the date of entry (offshore applicants); expiry shown on the visa",
        "stay": "Up to 9 months in any 18-month period (single entry). Multiple entry: up to 6 months in each 12 months.",
        "entries": "Multiple",
        "feeNote": "NZD 441 in total for a Pakistani applying from outside New Zealand: NZD 300 application fee (Band C) + NZD 41 immigration levy + NZD 100 International Visitor Conservation and Tourism Levy (IVL). The IVL is per person, so a partner or children included in the application each add NZD 100. Nothing is refunded if the application is declined. INZ may grant single or multiple entry."
      },
      {
        "name": "Business Visitor Visa",
        "purpose": "Short business trips: meetings, trade missions, buying or selling goods and services, negotiating contracts or a business setup. No paid work in NZ.",
        "fee": {
          "amount": 341,
          "currency": "NZD"
        },
        "validity": "Valid from the date of entry (offshore applicants)",
        "stay": "Up to 3 months in any 12-month period",
        "entries": "Single",
        "feeNote": "NZD 341 = NZD 300 fee + NZD 41 immigration levy. Business Visitor Visa holders are exempt from the IVL. Multiple entry is possible only if granted as a travel condition."
      },
      {
        "name": "Parent and Grandparent Visitor Visa",
        "purpose": "Parents or grandparents visiting children or grandchildren who are New Zealand citizens or residents (family visit with a sponsor).",
        "fee": {
          "amount": 441,
          "currency": "NZD"
        },
        "validity": "Up to 3 years; first entry within 12 months of grant",
        "stay": "Up to 6 months per visit, maximum 18 months in any 3-year period",
        "entries": "Multiple",
        "feeNote": "INZ lists this visa as 'from NZD 441', which appears to be the same fee + immigration levy + IVL as the Visitor Visa. Confirm in the INZ fee tool before paying. Not available if you held this visa in the past 36 months."
      },
      {
        "name": "Transit Visa",
        "purpose": "Transit through Auckland International Airport to another country, staying airside.",
        "fee": {
          "amount": 235,
          "currency": "NZD"
        },
        "validity": "Until the date shown on the visa",
        "stay": "Up to 24 hours, staying in the Auckland airport transit area",
        "entries": "Single",
        "feeNote": "NZD 235 (Band C). No immigration levy and no IVL for transit. Pakistan is not on the transit visa waiver list, so Pakistani passport holders transiting Auckland need this visa unless they already hold a valid NZ visa, are travelling to or from Australia, or meet another exemption."
      }
    ],
    "documents": [
      "Online application with a high-quality scan of the passport bio page and any pages with visas or entry/exit stamps. The passport must be valid at least 3 months beyond your planned departure from NZ.",
      "One acceptable digital photo.",
      "Proof of funds: at least NZD 1,000 per month of stay (NZD 400 per month if accommodation is prepaid). Bank evidence must show the account holder's name, bank name and currency.",
      "Or a Sponsorship Form for Temporary Entry (INZ 1025) from an acceptable NZ sponsor, with the sponsor's ID and supporting documents.",
      "Onward or return ticket, or proof of funds to buy one, kept separate from living-cost funds.",
      "Details of plans in NZ (itinerary, accommodation, invitation from family or friends).",
      "Evidence of genuine intent to return to Pakistan (employment, business, study, family ties).",
      "Business Visitor: letter from your employer and/or the NZ business confirming your employment and the business purpose of the visit.",
      "Parent and Grandparent Visitor: proof of relationship to the sponsoring child or grandchild, plus INZ 1025 and the sponsor's certified ID.",
      "Partner and dependent children (19 or younger) can be included, with relationship and identity documents and an Additional Dependants form (INZ 1205) if needed.",
      "Chest X-ray and/or medical certificate if required, less than 3 months old when received.",
      "Police certificates if requested, or if you are 17 or older and your total time in NZ will reach 24 months. They must be less than 6 months old.",
      "English translations of all non-English documents.",
      "Transit: confirmed itinerary with arrival and departure times, a fully paid onward ticket, proof you can enter the destination country, and a written statement of the purpose of travel."
    ],
    "notes": [
      "Pakistani citizens are not visa-waiver nationals and cannot use the NZeTA to visit. They must hold a visa before travelling, including for transit through Auckland.",
      "Pakistan is not a low-TB-incidence country, so a chest X-ray is required for planned stays of more than 6 months. Most visits under 12 months do not need a full medical certificate.",
      "Multiple-entry Visitor Visa: you must have been outside NZ for at least 9 of the 18 months before applying.",
      "The visa fee, immigration levy and IVL are not refunded if the application is declined.",
      "The IVL is NZD 100 per person. Business Visitor Visa holders and transit passengers through Auckland are exempt.",
      "Visitor and Business Visitor visas do not allow work for NZ employers. Remote work for an overseas employer or client is permitted."
    ],
    "sources": [
      "https://www.immigration.govt.nz/visas/visitor-visa/",
      "https://www.immigration.govt.nz/visas/business-visitor-visa/",
      "https://www.immigration.govt.nz/visas/parent-and-grandparent-visitor-visa/",
      "https://www.immigration.govt.nz/visas/transit-visa/",
      "https://www.immigration.govt.nz/assets/inz/documents/forms-and-guides/Fees-Guide-INZ-1028.pdf",
      "https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/fees-processing-times-and-refunds/how-much-visa-applications-cost-and-when-to-pay/",
      "https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/fees-processing-times-and-refunds/paying-the-international-visitor-levy/",
      "https://www.immigration.govt.nz/new-zealand-visas/preparing-a-visa-application/your-journey-to-new-zealand/before-you-travel-to-new-zealand/transit-visa-waiver-country",
      "https://immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
      "https://www.immigration.govt.nz/visit/transiting-through-new-zealand/transit-visa-waiver-countries-and-territories/",
      "https://www.immigration.govt.nz/new-zealand-visas/preparing-a-visa-application/your-journey-to-new-zealand/before-you-travel-to-new-zealand/transit-passengers",
      "https://www.immigration.govt.nz/new-zealand-visas/apply-for-a-visa/tools-and-information/acceptable-photos",
      "https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/applying-online/uploading-documents-and-photos/fixing-errors-when-uploading-a-photo"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "visitor-visa-online",
        "name": "Visitor visa applied for online with Immigration New Zealand",
        "kind": "eVisa",
        "summary": "Pakistanis are not visa-waiver nationals and cannot visit on an NZeTA. They must get a visa online from Immigration New Zealand (INZ) before travelling. The approved visa arrives by email as an eVisa.",
        "requiresAny": [],
        "conditions": [
          "Passport valid at least 3 months beyond your planned departure from New Zealand",
          "Funds of at least NZD 1,000 per month of stay (NZD 400 per month if accommodation is prepaid), or an acceptable sponsor"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the fee for each visa type.",
        "stay": "Depends on the visa type",
        "validity": "Starts from the date of entry (offshore applicants)",
        "processing": "Visitor Visa: 80% within 2.5 weeks; Business Visitor: 80% within 1 week; Parent and Grandparent: 80% within 3 months",
        "howToApply": "Create an account at apply.immigration.govt.nz, fill in the form, upload documents and a digital photo, and pay online. There are no passport submissions or embassy visits."
      },
      {
        "id": "nzeta-transit-australia",
        "name": "Transit through Auckland to or from Australia with an NZeTA",
        "kind": "ETA",
        "summary": "Travellers of any nationality passing through Auckland Airport on the way to or from Australia can transit on an NZeTA instead of a Transit Visa. Going to Australia, you must hold a current Australian visa.",
        "requiresAny": [
          "AUSTRALIA_VISA"
        ],
        "conditions": [
          "Only at Auckland International Airport; stay in the transit area for less than 24 hours",
          "Travelling to Australia: must hold a current visa from the Australian government that allows entry to Australia",
          "Travelling from Australia: allowed for any nationality, including journeys that began outside Australia",
          "Cannot leave the transit area or collect bags; must meet INZ good character requirements"
        ],
        "fee": {
          "amount": 17,
          "currency": "NZD"
        },
        "feeNote": "From NZD 17 through the official NZeTA app; costs more on the website. Transit passengers do not pay the International Visitor Levy (IVL).",
        "stay": "Under 24 hours, airside only",
        "validity": "NZeTA valid for 2 years",
        "processing": "Apply at least 72 hours before travel",
        "howToApply": "Request an NZeTA through the official NZeTA app or the INZ website before departure.",
        "documents": [
          {
            "name": "Passport",
            "detail": "Valid passport"
          },
          {
            "name": "Australian visa",
            "detail": "Current Australian visa when travelling to Australia"
          },
          {
            "name": "Photo",
            "detail": "Facial photo meeting INZ requirements (taken in the app)"
          },
          {
            "name": "Onward ticket",
            "detail": "Confirmed onward flight leaving Auckland within 24 hours"
          }
        ]
      },
      {
        "id": "transit-visa",
        "name": "Transit Visa (Auckland)",
        "kind": "eVisa",
        "summary": "Pakistan is not on the transit visa waiver list. A Pakistani connecting through Auckland to anywhere other than Australia needs a Transit Visa unless they already hold a valid NZ visa.",
        "requiresAny": [],
        "conditions": [
          "Auckland International Airport only, up to 24 hours, staying in the transit area",
          "Fully paid onward ticket and proof you can enter the destination country"
        ],
        "fee": null,
        "feeNote": "See the Transit Visa type fee.",
        "stay": "Up to 24 hours",
        "validity": "As shown on the visa",
        "processing": "80% within 3 days",
        "howToApply": "Apply online with INZ before travel."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport scan",
            "detail": "High-quality scan of the passport details page, uploaded separately, plus scans of pages with visas or entry/exit stamps. The passport must be valid at least 3 months after your planned departure from NZ."
          },
          {
            "name": "Identity details",
            "detail": "Enter your name and identity details exactly as in the passport. INZ warns that mistakes cause delays or refusal."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application",
            "detail": "Filled in and paid at apply.immigration.govt.nz."
          },
          {
            "name": "Digital photo",
            "detail": "One acceptable photo: JPG/JPEG in portrait 3:4, about 900x1200 to 2250x3000 pixels, about 500 KB to 3 MB, taken in the last 6 months, plain background, natural and unedited (no filters, beautification or AI editing)."
          },
          {
            "name": "Form INZ 1205 (if including family)",
            "detail": "Additional Dependants form for a partner or dependent children (19 or younger), plus a letter listing each person's details."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Proof of funds",
            "detail": "At least NZD 1,000 for each month of stay, or NZD 400 a month if accommodation is prepaid. Bank or credit card statements must show the account holder's name (yours), the bank's name and the currency."
          },
          {
            "name": "Funds for the ticket out",
            "detail": "If you have no ticket, money to buy one, kept separate from your living funds."
          },
          {
            "name": "Sponsorship (alternative)",
            "detail": "Sponsorship Form for Temporary Entry (INZ 1025) from an acceptable NZ sponsor, with the sponsor's sharing ID and supporting documents such as bank statements or pay slips."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Ties to Pakistan",
            "detail": "Evidence that you are a genuine visitor who will leave at the end of the stay, e.g. an employer letter confirming your job and leave, business registration, or proof of study."
          },
          {
            "name": "Remote work note",
            "detail": "Visitor visas do not allow work for NZ employers. Remote work for an overseas employer or client is allowed."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Onward or return ticket",
            "detail": "Ticket out of NZ, or proof of funds to buy one, or a sponsor's agreement to pay. INZ advises avoiding non-refundable bookings until the visa is approved."
          },
          {
            "name": "Plans in NZ",
            "detail": "Itinerary and accommodation details, or an invitation from family or friends."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation",
            "detail": "Letter from the family member or friend you are visiting, with their NZ status."
          },
          {
            "name": "INZ 1025 (if sponsored)",
            "detail": "The sponsor's signed sponsorship form; the sponsor covers accommodation, living costs and the cost of leaving NZ."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Relationship and identity documents",
            "detail": "For dependent children included in the application: proof of relationship (e.g. birth certificate or NADRA FRC), identity documents and photos."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Chest X-ray / medical (if required)",
            "detail": "Pakistan is not a low-TB-incidence country, so a chest X-ray is generally needed for stays over 6 months. Most visits under 12 months do not need a medical certificate. Evidence must be under 3 months old when INZ receives it, done by an INZ panel physician."
          },
          {
            "name": "Police certificates (if required)",
            "detail": "Needed if you are 17 or older and your total time in NZ will reach 24 months, or if INZ asks. Must be under 6 months old when you apply."
          },
          {
            "name": "English translations",
            "detail": "Certified English translations of all non-English documents, from a translator meeting INZ requirements, together with scans of the originals."
          },
          {
            "name": "NZ Traveller Declaration",
            "detail": "Everyone travelling to NZ completes the NZTD; for air travel it can be submitted from 24 hours before the journey."
          }
        ]
      }
    ],
    "typeExtras": {
      "Visitor Visa": [
        {
          "name": "Multiple-entry eligibility",
          "detail": "For a multiple-entry visa you must have been outside NZ for at least 9 of the 18 months before applying. It allows up to 6 months in each 12-month period."
        }
      ],
      "Business Visitor Visa": [
        {
          "name": "Business purpose letter",
          "detail": "Letter from your employer and/or the NZ business confirming your employment and the business purpose of the visit (e.g. meetings, trade mission, buying or selling, negotiating a business setup)."
        },
        {
          "name": "Financial support letter",
          "detail": "If your employer or government pays for the trip, a letter confirming that support."
        }
      ],
      "Parent and Grandparent Visitor Visa": [
        {
          "name": "INZ 1025 sponsorship form",
          "detail": "Signed by your child or grandchild (or the grandchild's parent) who is an NZ citizen or resident and is not sponsoring anyone else."
        },
        {
          "name": "Sponsor's status",
          "detail": "Certified copy of the sponsor's NZ passport, birth certificate, citizenship certificate, NZ Resident Visa or Australian passport."
        },
        {
          "name": "Relationship proof",
          "detail": "Birth certificates, adoption papers or household/family registration papers linking you to the sponsor (and to the grandchild if the sponsor is the grandchild's parent)."
        },
        {
          "name": "Chest X-ray and medical examination",
          "detail": "Required unless you gave INZ medical certificates in the last 36 months; under 3 months old when received."
        },
        {
          "name": "Health insurance",
          "detail": "INZ recommends full medical insurance for the whole stay; you or your sponsor pay any healthcare costs."
        }
      ],
      "Transit Visa": [
        {
          "name": "Onward ticket and itinerary",
          "detail": "Fully paid onward ticket and a confirmed itinerary from the travel agent or airline showing arrival and departure times."
        },
        {
          "name": "Destination entry proof",
          "detail": "Evidence you can enter the destination country (e.g. its visa)."
        },
        {
          "name": "Purpose statement",
          "detail": "A written statement explaining the purpose of travel to your destination."
        }
      ]
    }
  },
  {
    "slug": "south-africa",
    "kind": "Embassy visa",
    "processing": "Minimum 10 calendar days for visitor and transit visas lodged through VFS Global Pakistan. Can take longer; the DHA turnaround standard for visitor visas is 60 days.",
    "types": [
      {
        "name": "Visitor's visa – Section 11(1) (tourism / family or friends visit)",
        "purpose": "Tourism and visiting family or friends for up to 90 days. No work.",
        "fee": {
          "amount": 425,
          "currency": "ZAR"
        },
        "validity": "As endorsed on the visa label; the permitted period runs from the date of entry",
        "stay": "Up to 90 days (3 months)",
        "entries": "Single",
        "feeNote": "The DHA tariff is R425 (Immigration Act s11, per the fee schedule updated by Gazette 55209 of 17 August 2026). In Pakistan it is paid in PKR: the VFS Pakistan page lists PKR 5,300 (non-refundable), plus a VFS service fee of USD 50 per application, prepaid online when booking the appointment. Single entry is the usual grant; the High Commission decides entries and duration.",
        "processing": "Minimum 10 calendar days"
      },
      {
        "name": "Visitor's visa – Section 11(1) for business purposes (business visitor)",
        "purpose": "Short business visits such as meetings, conferences and business discussions, with no employment in South Africa.",
        "fee": {
          "amount": 425,
          "currency": "ZAR"
        },
        "validity": "As endorsed on the visa label",
        "stay": "Up to 90 days",
        "entries": "Single",
        "feeNote": "Same R425 visitor's visa tariff, listed as PKR 5,300 at VFS Pakistan, plus the USD 50 VFS service fee. Not the same as the long-term 'Business visa' (section 15, R1,520 / PKR 18,800), which is for setting up or investing in a business and is excluded here.",
        "processing": "Minimum 10 calendar days"
      },
      {
        "name": "Transit visa – Section 10B",
        "purpose": "Passing through South Africa to another destination.",
        "fee": {
          "amount": 425,
          "currency": "ZAR"
        },
        "validity": "For the transit journey",
        "stay": "Transit only",
        "entries": "Single",
        "feeNote": "DHA tariff R425; VFS Pakistan lists PKR 5,300, plus the USD 50 VFS service fee. Whether a Pakistani needs this for a purely airside connection was not confirmed from an official source; check with VFS or the High Commission for the specific itinerary.",
        "processing": "Minimum 10 calendar days"
      }
    ],
    "documents": [
      "Completed and signed visa application form DHA-84 (Form 11), filled in by hand in black ink; scanned forms or signatures are not accepted.",
      "Two recent colour photos, 35 x 45 mm, plain light background, no older than 6 months.",
      "Original passport valid at least 30 days beyond the intended stay with at least two unused visa pages. The High Commission checklist asks for 6 months' validity.",
      "Copy of the passport bio page and your CNIC (birth certificate for minors).",
      "Previous passports or 10-year travel history, where applicable.",
      "Proof of funds: bank statements for the last 3 months in your own name, stamped by the bank or with a bank verification letter.",
      "If funds come from a parent's or spouse's account, a letter from them saying the funds are for your visit.",
      "Return or onward flight booking.",
      "Letter explaining the purpose and length of the visit, or a written invitation from the host in South Africa.",
      "If hosted: host's letter (purpose, duration, accommodation), proof of accommodation, certified copy of the host's ID/passport and visa or PR, proof of relationship for close family, and the host's 3-month certified bank statement if the host pays.",
      "Proof of accommodation in South Africa (hotel booking or host address).",
      "Proof of employment or business in Pakistan (employer letter or business registration and bank statement).",
      "For business or event visits: a letter from the organising company or event confirming attendance and whether you will be paid, plus a letter from your employer.",
      "Certified marriage certificate, where applicable.",
      "Minors: certified birth certificate, copies of both parents' passports, and a parental consent affidavit signed by both parents.",
      "Yellow fever vaccination certificate if travelling from or through a yellow-fever-risk country.",
      "Sworn English translations of all non-English documents; submit certified copies of originals."
    ],
    "notes": [
      "Pakistani passport holders need a visa before travel. South Africa does not issue visas on arrival, and airlines will refuse boarding without one.",
      "In Pakistan, applications go through VFS Global for the South African High Commission, Islamabad. Pay the USD 50 VFS service fee online to book an appointment; incomplete applications are not accepted.",
      "ETA rollout: Home Affairs launched its Electronic Travel Authorisation (eta.dha.gov.za) in August 2026, with a R500 electronic processing fee since 17 August 2026, payable on top of the R425 visa fee. Secondary reports (October 2026) say ETA processing now covers 53 nationalities including Pakistan, and that the old eVisa portal closes on 1 December 2026. These reports are not confirmed on an official DHA page for Pakistan. Check eta.dha.gov.za or the High Commission before advising on the online route.",
      "The visa decision, number of entries and duration are at the High Commission's discretion.",
      "Do not buy fixed flights until the visa is granted, especially for longer visits.",
      "Pakistani travellers must show a valid polio vaccination certificate when leaving Pakistan (Pakistan's own exit requirement)."
    ],
    "sources": [
      "https://www.dha.gov.za/index.php/fees",
      "https://www.dha.gov.za/index.php/immigration-services/types-of-visas",
      "https://www.dha.gov.za/index.php/turnaround-times-for-visas-and-permits",
      "https://www.vfsglobal.com/one-pager/southafrica/pakistan/english/index.html",
      "https://www.vfsglobal.com/one-pager/southafrica/pakistan/english/pdf/CheckList_VisitorsVisa_Ver01.pdf",
      "https://www.gov.za/news/speeches/minister-leon-schreiber-launch-south-africa%E2%80%99s-electronic-travel-authorisation-12-aug",
      "https://visasnews.com/en/south-africa-eta-expands-to-53-countries-ahead-of-e-visa-shutdown/",
      "https://dirco.gov.za/paris/wp-content/uploads/sites/6/2024/12/COUNTRIES-EXEMPT-FROM-VISAS.pdf",
      "https://www.fragomen.com/insights/south-africa-transit-visa-requirement-for-bangladesh-and-pakistan-passport-holders-implemented.html",
      "https://eta.dha.gov.za/"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "vfs-visitor-visa",
        "name": "Visitor's visa via VFS Global (South African High Commission, Islamabad)",
        "kind": "Embassy visa",
        "summary": "Pakistanis need a visa before travel; South Africa has no visa on arrival for them. You apply in person at VFS Global with a paper application form and original passport, and the High Commission decides.",
        "requiresAny": [],
        "conditions": [
          "Apply in person; no fixed flight tickets until the visa is granted",
          "Prepay the USD 50 VFS service fee online to get an appointment"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa type fee (PKR 5,300 at VFS Pakistan, plus a USD 50 VFS service fee).",
        "stay": "Up to 90 days",
        "validity": "As endorsed on the visa label",
        "processing": "Minimum 10 calendar days",
        "howToApply": "Book and prepay an appointment on the VFS Global South Africa–Pakistan site, then submit the hand-signed DHA-84 form, original passport and documents in person. Pakistanis living in the GCC, UK, US or EU normally apply through the South African mission or its VFS centre in their country of residence."
      },
      {
        "id": "transit-visa",
        "name": "Transit visa (required even for connections)",
        "kind": "Embassy visa",
        "summary": "Since 1 August 2022 South Africa requires ordinary Pakistani passport holders passing through to another country to hold a transit or port-of-entry visa. The exemption that used to apply was withdrawn.",
        "requiresAny": [],
        "conditions": [
          "Onward ticket and proof you can enter the destination country"
        ],
        "fee": null,
        "feeNote": "See the Transit visa type fee.",
        "stay": "Transit only",
        "validity": "For the transit journey",
        "processing": "Minimum 10 calendar days",
        "howToApply": "Apply through VFS Global in Pakistan in the same way as a visitor's visa."
      },
      {
        "id": "eta-unconfirmed",
        "name": "Electronic Travel Authorisation (ETA) – UNCONFIRMED for Pakistan",
        "kind": "ETA",
        "summary": "South Africa launched an online ETA (eta.dha.gov.za) on 12 August 2026. Secondary reports say it was extended to Pakistan in late 2026. No official Home Affairs or High Commission page confirms that Pakistanis can use it, so treat it as unconfirmed and check the portal before relying on it.",
        "requiresAny": [],
        "conditions": [
          "UNCONFIRMED: eligibility for Pakistani passports is not shown publicly on the official portal; the portal rejects non-eligible passports at the start of the application",
          "Applied for online with a passport scan and a live selfie"
        ],
        "fee": null,
        "feeNote": "Home Affairs set an ETA electronic processing fee of R500 from 17 August 2026. Secondary reports say it is charged on top of the R425 visa tariff; this is not confirmed for Pakistan.",
        "stay": "Not confirmed",
        "validity": "Not confirmed",
        "processing": "Not confirmed",
        "howToApply": "Only via the official portal eta.dha.gov.za, if it accepts your Pakistani passport. Otherwise use VFS."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Valid at least 6 months (High Commission checklist) and at least 30 days beyond the intended stay (DHA rule), with at least two unused visa pages."
          },
          {
            "name": "Passport bio-page copy and CNIC",
            "detail": "Copy of the passport bio page and your CNIC (birth certificate for a minor)."
          },
          {
            "name": "Previous passports",
            "detail": "Old passports showing 10 years of travel history, where applicable."
          },
          {
            "name": "Marriage certificate",
            "detail": "Certified copy of the Nikah nama or marriage certificate, where applicable (with sworn English translation)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Form DHA-84 (Form 11)",
            "detail": "Completed and signed visa application form, filled in by hand in black ink. It must be the original; scanned forms or signatures are not accepted."
          },
          {
            "name": "Photos",
            "detail": "2 colour photos, 35 x 45 mm, taken within the last 6 months, light background, facing the camera, face filling 70–80% of the frame, eyes open, no tinted glasses or glare. Religious head covering is allowed if the chin, forehead and both cheeks are visible. There is a photo booth at the VFS centre; non-compliant photos make the application incomplete."
          },
          {
            "name": "Fee receipts",
            "detail": "Visa fee PKR 5,300 (non-refundable) and the USD 50 VFS service fee, prepaid online when booking."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "Last 3 months' bank statement in your own name, original, signed and stamped by the bank. No minimum balance is published."
          },
          {
            "name": "Cash / other means",
            "detail": "Evidence of cash available to you for the trip."
          },
          {
            "name": "Funds from parent or spouse",
            "detail": "If funds come from a parent's or spouse's account, a letter from them confirming the money is for your visit, with their statement."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Proof of employment",
            "detail": "Employer letter (NOC/leave letter) confirming your job and approved leave."
          },
          {
            "name": "Proof of business",
            "detail": "For business owners: business registration documents and the business bank statement."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return or onward ticket",
            "detail": "Proof of a return or onward booking, or that you can buy one. VFS advises not to buy fixed tickets until the visa is granted."
          },
          {
            "name": "Purpose and duration",
            "detail": "Cover letter explaining the purpose and length of the visit, or a written invitation from the host in South Africa."
          },
          {
            "name": "Accommodation",
            "detail": "Hotel booking or the host's address in South Africa."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Host's letter",
            "detail": "Letter from the host confirming the purpose and length of the visit and that you will leave ('removal') at the end of it."
          },
          {
            "name": "Host's ID and status",
            "detail": "Certified copy of the host's SA ID or passport plus visa, or certified PR certificate if the host is a PR holder or naturalised citizen."
          },
          {
            "name": "Proof of relationship",
            "detail": "If the host is close family, e.g. birth certificates or NADRA FRC."
          },
          {
            "name": "Host's bank statement",
            "detail": "If the host pays your expenses: 3 months' statement certified by the bank."
          },
          {
            "name": "Proof of accommodation",
            "detail": "Where you will stay with the host."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Birth certificate",
            "detail": "Certified copy of the child's birth certificate (with sworn English translation if not in English)."
          },
          {
            "name": "Parental consent",
            "detail": "Consent from one or both parents as a letter or affidavit. VFS says consent letters for children travelling with one parent or alone must be notarised; a parental consent affidavit certified by a Commissioner of Oaths, plus certified copies of both parents' passports."
          },
          {
            "name": "Receiving person in SA",
            "detail": "If someone in SA receives the child: their letter with the residential address, a copy of their ID or passport and visa or PR, and the parents' or guardian's contact details."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Yellow fever certificate",
            "detail": "Needed if travelling from or through a yellow-fever-risk country."
          },
          {
            "name": "Sworn translations and certified copies",
            "detail": "All foreign-language documents translated into English by a sworn translator. Submit certified copies of originals; fake documents are an offence and may be referred to the police."
          },
          {
            "name": "Polio certificate (Pakistan exit rule)",
            "detail": "Pakistan requires outbound travellers to carry a valid polio vaccination certificate."
          }
        ]
      }
    ],
    "typeExtras": {
      "Visitor's visa – Section 11(1) (tourism / family or friends visit)": [
        {
          "name": "Host invitation pack (family/friends visit)",
          "detail": "Host letter, certified host ID/PR, proof of relationship for close family, and the host's certified 3-month bank statement if the host pays."
        }
      ],
      "Visitor's visa – Section 11(1) for business purposes (business visitor)": [
        {
          "name": "Organiser's letter",
          "detail": "Letter from the organisation running the event or activity confirming your attendance and whether you will be paid, and how much if so."
        },
        {
          "name": "Employer letter",
          "detail": "Letter from your employer or the organisation you are associated with, confirming the business purpose of the trip."
        }
      ],
      "Transit visa – Section 10B": [
        {
          "name": "Onward ticket",
          "detail": "Confirmed ticket out of South Africa to your final destination."
        },
        {
          "name": "Destination visa",
          "detail": "Visa or entry permission for the destination country."
        }
      ]
    }
  },
  {
    "slug": "kenya",
    "kind": "ETA",
    "processing": "Usually 3 working days (72 hours); an expedited option is processed immediately for an extra fee. Apply at least 2 weeks before travel.",
    "types": [
      {
        "name": "Standard eTA",
        "purpose": "Tourism, family or friends visits, business meetings and conferences (single trip).",
        "fee": {
          "amount": 30,
          "currency": "USD"
        },
        "validity": "Not stated on the official portal",
        "stay": "Up to 90 days, per secondary sources; the official portal does not state it, and the immigration officer decides admission at entry",
        "entries": "Single",
        "feeNote": "USD 30 (normal processing, up to 72 hours). Expedited (immediate) processing costs an extra USD 100. Paid online by card.",
        "processing": "Up to 3 working days"
      },
      {
        "name": "One Year Multi-Entry eTA",
        "purpose": "Frequent visits to Kenya over one year (tourism, family, business visitor).",
        "fee": {
          "amount": 300,
          "currency": "USD"
        },
        "validity": "1 year",
        "stay": "Not stated by the official portal",
        "entries": "Multiple",
        "feeNote": "USD 300 as listed on the official eTA eligibility page. The portal does not say whether every nationality, Pakistan included, can get it; confirm in the application form."
      },
      {
        "name": "Transit eTA",
        "purpose": "Travellers transiting through Kenya who leave the airport.",
        "fee": {
          "amount": 20,
          "currency": "USD"
        },
        "validity": "For the transit journey",
        "stay": "Transit only",
        "entries": "Single",
        "feeNote": "USD 20. Not needed for passengers who stay airside: transit passengers arriving and leaving on the same aircraft, or changing aircraft without leaving the airport, are exempt from the eTA."
      }
    ],
    "documents": [
      "Passport valid for at least 6 months with at least one blank page.",
      "Selfie or passport-style photo.",
      "Email address and phone number.",
      "Travel itinerary with arrival and departure flights.",
      "Accommodation booking confirmation.",
      "Credit or debit card for online payment.",
      "Family visit: invitation letter from the host plus the host's ID, passport, alien card or entry permit.",
      "Business visit: invitation letter from the company and a copy of its registration.",
      "Conference: invitation or participation letter.",
      "Vaccination certificates where required, e.g. yellow fever if arriving from a risk country.",
      "A separate eTA for every traveller, including infants and children; groups can apply together using 'Apply as a Group'."
    ],
    "notes": [
      "Pakistan is not on Kenya's eTA-exempt list, so Pakistani passport holders must get an approved eTA before departure, applied for only at etakenya.go.ke or the official 'Kenya Travel Authorisation' app.",
      "An eTA is permission to travel, not a guarantee of entry; admission is decided at the port of entry.",
      "Print the approved eTA PDF or keep it on your phone; it is checked at departure and arrival.",
      "Work is not allowed on an eTA; employment needs a separate work permit.",
      "Pakistani travellers must show a valid polio vaccination certificate when leaving Pakistan (Pakistan's own exit requirement)."
    ],
    "sources": [
      "https://www.etakenya.go.ke/",
      "https://www.etakenya.go.ke/eligibility",
      "https://www.etakenya.go.ke/faqs",
      "https://www.etakenya.go.ke/general-information",
      "https://www.etakenya.go.ke/how-to-apply"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "eta-online",
        "name": "Electronic Travel Authorisation (eTA)",
        "kind": "ETA",
        "summary": "Pakistan is not on Kenya's exempt list, so every Pakistani traveller, including infants, needs an approved eTA before departure. Apply only at etakenya.go.ke or in the official 'Kenya Travel Authorisation' app.",
        "requiresAny": [],
        "conditions": [
          "Apply at least 2 weeks before travel",
          "An eTA is permission to travel; admission is decided at the port of entry"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the eTA type fee. Expedited processing costs an extra USD 100.",
        "stay": "Decided at entry (up to 90 days per secondary sources)",
        "validity": "See type",
        "processing": "Usually 3 working days (72 hours); expedited is immediate",
        "howToApply": "Fill in the online form at etakenya.go.ke (or the app), upload documents and a selfie, and pay by card. Print the approved eTA PDF or keep it on your phone. The same process applies to Pakistanis living in the GCC, UK, US or EU."
      },
      {
        "id": "airside-transit-exempt",
        "name": "Airside transit without an eTA",
        "kind": "Visa-free",
        "summary": "Passengers transiting Kenya who arrive and leave on the same aircraft, or change aircraft without leaving the airport, are exempt from the eTA.",
        "requiresAny": [],
        "conditions": [
          "Must not leave the airport precincts",
          "Onward flight from the same airport"
        ],
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "feeNote": "No fee.",
        "stay": "Airside only",
        "howToApply": "Nothing to apply for. Check with the airline that bags are checked through."
      },
      {
        "id": "transit-eta",
        "name": "Transit eTA (leaving the airport)",
        "kind": "ETA",
        "summary": "If you need to leave the airport while transiting Kenya, apply for a Transit eTA.",
        "requiresAny": [],
        "conditions": [
          "Onward ticket to another country"
        ],
        "fee": null,
        "feeNote": "See the Transit eTA type fee.",
        "stay": "Transit only (duration not stated on the official portal)",
        "validity": "For the transit journey",
        "processing": "Up to 3 working days",
        "howToApply": "Apply at etakenya.go.ke and choose Transit eTA."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid at least 6 months with at least one blank page; details entered and scanned in the online form."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online eTA form",
            "detail": "Filled in at etakenya.go.ke or in the official app; one application per traveller (groups use 'Apply as a Group'). Someone may apply on your behalf if they say so in the application."
          },
          {
            "name": "Selfie or passport-type photo",
            "detail": "Uploaded or taken during the application."
          },
          {
            "name": "Contact details",
            "detail": "Email address and phone number; the decision and eTA PDF arrive by email."
          },
          {
            "name": "Card payment",
            "detail": "Credit or debit card for the online fee."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Business: invitation letter",
            "detail": "Invitation letter from the Kenyan company."
          },
          {
            "name": "Business: company registration",
            "detail": "Copy of the inviting company's registration."
          },
          {
            "name": "Conference",
            "detail": "Invitation or participation letter from the organiser."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Itinerary",
            "detail": "Arrival and departure flight details."
          },
          {
            "name": "Accommodation",
            "detail": "Hotel or other accommodation booking confirmation."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Host invitation",
            "detail": "Invitation letter from the host in Kenya."
          },
          {
            "name": "Host ID",
            "detail": "Copy of the host's ID, passport, alien card or entry permit."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Separate eTA",
            "detail": "Every traveller, including infants and children, needs their own approved eTA."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Vaccination certificates",
            "detail": "Vaccination or test certificates where required, e.g. yellow fever if arriving from a risk country."
          },
          {
            "name": "Medical visit",
            "detail": "Referral letter from a hospital, if travelling for treatment."
          },
          {
            "name": "Polio certificate (Pakistan exit rule)",
            "detail": "Pakistan requires outbound travellers to carry a valid polio vaccination certificate."
          },
          {
            "name": "Printed eTA",
            "detail": "Print the approved eTA PDF or keep it on your phone; it is checked at departure and arrival."
          }
        ]
      }
    ],
    "typeExtras": {
      "Standard eTA": [
        {
          "name": "Purpose documents",
          "detail": "Host invitation and ID (family visit), company invitation and registration (business), or conference letter, according to the purpose selected."
        }
      ],
      "One Year Multi-Entry eTA": [
        {
          "name": "Eligibility check",
          "detail": "The portal lists this eTA at USD 300 but does not say whether Pakistani passports qualify. Confirm in the form before applying."
        }
      ],
      "Transit eTA": [
        {
          "name": "Onward ticket",
          "detail": "Confirmed onward flight out of Kenya."
        },
        {
          "name": "Destination entry proof",
          "detail": "Visa or entry permission for the next country, if required."
        }
      ]
    }
  },
  {
    "slug": "tanzania",
    "kind": "eVisa",
    "processing": "Online visa applications are processed within 10 days (referral cases take longer; apply at least 2 months ahead).",
    "types": [
      {
        "name": "Ordinary Visa (single entry)",
        "purpose": "Tourism, visiting friends or relatives, attending a meeting, workshop or exhibition. No work or business.",
        "fee": null,
        "validity": "Up to 90 days",
        "stay": "Up to 90 days",
        "entries": "Single",
        "feeNote": "Fee unclear for Pakistanis. The national Tanzania Visa Guidelines (Immigration Services, 2026) give a standard USD 50. Several Tanzanian embassy pages (India, Rwanda, Israel) list a Pakistan-specific rate of USD 200 as an exception. Check the amount shown at the payment step of the official portal. The visa remains usable for re-entry after visiting other East African countries while still valid."
      },
      {
        "name": "Multiple Entry Visa (family visit / company director / government consultancy)",
        "purpose": "Repeat visits, e.g. family visits to a spouse or child in Tanzania, non-resident directors of Tanzanian companies, or bilateral or government projects.",
        "fee": null,
        "validity": "Up to 12 months",
        "stay": "Maximum 90 days per visit",
        "entries": "Multiple",
        "feeNote": "The official guidelines give a standard USD 100. Tanzanian embassy pages state 'the fee is US $100 with exception of Pakistan nationals whose specific visa fee is US $200'. Confirm on the portal. Only issued for the listed categories, or with permission from the Commissioner General."
      },
      {
        "name": "Business Visa",
        "purpose": "Short assignments: fixing machines, short training, audits or feasibility studies, establishing business contacts, investment arrangements.",
        "fee": {
          "amount": 250,
          "currency": "USD"
        },
        "validity": "Up to 90 days",
        "stay": "Up to 90 days (not extendable)",
        "entries": "Single",
        "feeNote": "USD 250 per the official guidelines; no Pakistan-specific exception was found for this category. It cannot be used for re-entry and does not replace a work or residence permit for assignments over 3 months."
      },
      {
        "name": "Transit Visa",
        "purpose": "Entering Tanzania while in transit to another country (not for tourism).",
        "fee": {
          "amount": 30,
          "currency": "USD"
        },
        "validity": "Up to 7 days",
        "stay": "Up to 7 days",
        "entries": "Single",
        "feeNote": "USD 30 per the official guidelines. Proof of the destination country's visa and/or an onward ticket may be required."
      }
    ],
    "documents": [
      "Passport valid for at least 6 months with at least one unused visa page; upload a copy of the bio page.",
      "Recent colour photo: plain background, full face, at most 45 x 35 mm, JPG under 500 KB.",
      "Return or onward ticket (shown again on arrival). Referral-category applicants may upload an itinerary instead of a purchased ticket.",
      "Online application and declaration form completed on the official Immigration Services portal (e-Services, e-Visa Application Form).",
      "Visa fee paid online by Visa card or Mastercard.",
      "Local host details (name, physical address, contacts) and an invitation letter, if visiting someone. For referral processing, address it to the Commissioner General of Immigration.",
      "Multiple entry for a family visit: invitation from the spouse or child, marriage or birth certificate as proof of relationship, and the host's passport, national ID or residence permit.",
      "Business visa: work contract or other proof of the assignment, to be completed within 3 months.",
      "Transit visa: entry visa and/or onward ticket for the destination country.",
      "Yellow fever vaccination certificate if arriving from or transiting a yellow-fever-risk country.",
      "A separate application for each traveller, including minors."
    ],
    "notes": [
      "Pakistan is excluded from Tanzania's Commonwealth visa exemption, and Pakistanis cannot get a visa on arrival without prior permission from the Commissioner General. Apply online and wait for the Visa Grant Notice before travelling.",
      "Use only the official Tanzania Immigration Services portal (immigration.go.tz / visa.immigration.go.tz), not third-party sites.",
      "Pakistan-specific fees: Tanzanian mission pages list USD 200 for Pakistani nationals rather than the standard USD 50/100. The national guideline does not mention this, so confirm at payment.",
      "The Tanzanian embassy in India's referral list does not include Pakistan, but the Commissioner General may still require an interview at the nearest Tanzanian mission.",
      "A Visa Grant Notice is not final authority to enter; the officer at the port of entry can still refuse.",
      "One visa covers both Mainland Tanzania and Zanzibar; choose the first destination on the form.",
      "Pakistani travellers must show a valid polio vaccination certificate when leaving Pakistan (Pakistan's own exit requirement)."
    ],
    "sources": [
      "https://www.immigration.go.tz/websiteportal/uploads/information_links/info_link_20260905_214436_f85f520794.pdf",
      "https://visa.immigration.go.tz/guidelines",
      "https://www.in.tzembassy.go.tz/services/category/visa-information",
      "https://www.rw.tzembassy.go.tz/services/category/visa-information",
      "https://www.il.tzembassy.go.tz/services/type-of-visa"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "evisa-online",
        "name": "Online e-Visa (Tanzania Immigration Services)",
        "kind": "eVisa",
        "summary": "Pakistanis must apply online and wait for the Visa Grant Notice before travelling. Pakistan is excluded from the Commonwealth visa exemption and from visa on arrival.",
        "requiresAny": [],
        "conditions": [
          "Passport valid at least 6 months with one unused visa page",
          "Return ticket shown on arrival"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa type fee. Tanzanian mission pages list USD 200 for Pakistani nationals for Ordinary and Multiple visas; confirm at the payment step.",
        "stay": "Up to 90 days",
        "validity": "See type",
        "processing": "Within 10 days (referral cases take longer)",
        "howToApply": "Go to immigration.go.tz, choose e-Services, then e-Visa Application Form. Fill in the form, upload a photo and documents, pay by Visa or Mastercard and submit. Download the Visa Grant Notice. The same process applies to Pakistanis living in the GCC, UK, US or EU."
      },
      {
        "id": "voa-with-cg-approval",
        "name": "Visa on arrival with prior approval from the Commissioner General",
        "kind": "On arrival",
        "summary": "Pakistan is on Tanzania's list of nationalities that cannot get a visa on arrival unless they first get special permission from the Commissioner General of Immigration. Without that approval you must use the online e-Visa.",
        "requiresAny": [],
        "conditions": [
          "Written prior approval from the Office of the Commissioner General of Immigration before travelling",
          "Invitation or application letter addressed to the Commissioner General of Immigration"
        ],
        "fee": null,
        "feeNote": "Same visa fee as the type issued.",
        "stay": "Up to 90 days",
        "validity": "As issued",
        "processing": "Approval time not published; the online route is recommended",
        "howToApply": "Obtain approval from the Commissioner General of Immigration (info@immigration.go.tz / visatanzania@immigration.go.tz) before travel, then get the visa at the official port of entry.",
        "documents": [
          {
            "name": "Commissioner General's approval",
            "detail": "Written permission to get a visa on arrival"
          },
          {
            "name": "Passport",
            "detail": "Valid at least 6 months"
          },
          {
            "name": "Return ticket",
            "detail": "Shown at entry"
          }
        ]
      },
      {
        "id": "transit-visa",
        "name": "Transit Visa",
        "kind": "eVisa",
        "summary": "For entering Tanzania only while passing through to another country, for up to 7 days. Not for tourism.",
        "requiresAny": [],
        "conditions": [
          "Entry visa and/or onward ticket for the destination country"
        ],
        "fee": null,
        "feeNote": "See the Transit Visa type fee.",
        "stay": "Up to 7 days",
        "validity": "Up to 7 days",
        "processing": "Within 10 days",
        "howToApply": "Apply online on the official Tanzania Immigration e-Visa portal."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport bio-page copy",
            "detail": "Copy of the biographic data page; the passport must be valid at least 6 months with at least one unused visa page."
          },
          {
            "name": "Separate application per person",
            "detail": "Every passport holder, including minors listed on a parent's application, needs their own application."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application and declaration form",
            "detail": "Filled in on the official portal (immigration.go.tz, then e-Services, then e-Visa Application Form). Choose the correct visa type, because a wrongly applied visa is rejected. Once submitted, it cannot be changed."
          },
          {
            "name": "Photo",
            "detail": "Colour, plain background, full face from the top of the hair to the bottom of the chin, eyes open, natural expression, no shadows. No larger than 45 mm x 35 mm; JPG/JPEG under 500 KB. Glasses are allowed if normally worn; head covering only for religious reasons, with the face fully visible."
          },
          {
            "name": "Fee payment",
            "detail": "Paid online by Visa or Mastercard; a payment confirmation is issued."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return ticket",
            "detail": "Copy of the return or onward ticket; also shown at the port of entry."
          },
          {
            "name": "Itinerary (referral cases)",
            "detail": "Referral-category applicants may upload a trip itinerary instead of a purchased ticket and should not buy tickets until the visa is approved."
          },
          {
            "name": "First destination",
            "detail": "Choose Mainland or Zanzibar as the first destination; one visa covers both."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Local host details",
            "detail": "Name, physical address and contacts of the host in Tanzania."
          },
          {
            "name": "Invitation letter",
            "detail": "From the host, addressed to the Commissioner General of Immigration if the application is referred; uploaded with the application."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Own application",
            "detail": "Children need their own visa application and fee."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Yellow fever certificate",
            "detail": "Needed if arriving from or transiting a yellow-fever-risk country."
          },
          {
            "name": "Polio certificate (Pakistan exit rule)",
            "detail": "Pakistan requires outbound travellers to carry a valid polio vaccination certificate."
          },
          {
            "name": "Visa Grant Notice",
            "detail": "Print or save it; download it from eservices.immigration.go.tz/visa/checkapplicationstatus if the email does not arrive. It is not final authority to enter."
          },
          {
            "name": "Possible interview",
            "detail": "The Commissioner General may ask you to attend an interview at the nearest Tanzanian mission."
          }
        ]
      }
    ],
    "typeExtras": {
      "Ordinary Visa (single entry)": [
        {
          "name": "Purpose",
          "detail": "Tourism, visiting friends or relatives, or attending a meeting, workshop or exhibition. No work or business is allowed."
        }
      ],
      "Multiple Entry Visa (family visit / company director / government consultancy)": [
        {
          "name": "Recent passport-size photo",
          "detail": "Required for all Multiple Entry categories."
        },
        {
          "name": "Family visit",
          "detail": "Invitation letter from the spouse or child being visited; marriage certificate (visiting a spouse) or birth certificate (visiting a child); the spouse's or child's passport or national ID, or Residence Permit if they are residents."
        },
        {
          "name": "Non-resident company director",
          "detail": "Covering letter from the company, the company's registration certificate or certificate of compliance, and a BRELA SEARCH document proving you are a director."
        },
        {
          "name": "Government consultancy / bilateral",
          "detail": "Covering letter from the relevant Government Ministry or Institution, or from the Ministry of Foreign Affairs and East African Cooperation describing the bilateral agreement."
        },
        {
          "name": "Other categories",
          "detail": "A permission letter from the Commissioner General of Immigration (or the Commissioner of Immigration, Zanzibar)."
        }
      ],
      "Business Visa": [
        {
          "name": "Proof of assignment",
          "detail": "Work contract or other proof of the assignment to be done within 3 months, e.g. repair or installation, short training, audit or feasibility study."
        }
      ],
      "Transit Visa": [
        {
          "name": "Destination visa / onward ticket",
          "detail": "Entry visa and/or onward ticket for the destination country."
        }
      ]
    }
  },
  {
    "slug": "sri-lanka",
    "kind": "ETA",
    "processing": "Usually within 24-72 hours online (eta.gov.lk); business ETAs routed via a Sri Lanka mission can take longer",
    "types": [
      {
        "name": "Tourist ETA (free scheme for 40 countries incl. Pakistan)",
        "purpose": "Tourism, sightseeing, visiting friends and relatives, short holiday",
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "validity": "ETA valid 6 months from issue (must enter within that period)",
        "stay": "30 days from date of first arrival",
        "entries": "Double",
        "feeNote": "Free of charge for Pakistani nationals with effect from 25 May 2026 (Department of Immigration & Emigration notice). The ETA must still be obtained before arrival. Second entry only uses the balance of the original 30 days. Stays beyond 30 days need a visa extension on payment of the applicable fee. ETA fees paid before 25 May 2026 are not refunded. Children under 12 are also free."
      },
      {
        "name": "Business ETA",
        "purpose": "Short business visits: meetings, negotiations, conferences, trade fairs (no employment)",
        "fee": {
          "amount": 30,
          "currency": "USD"
        },
        "validity": "ETA valid 6 months from issue",
        "stay": "30 days (longer business visas up to 90 days issued by the Department after arrival / via mission)",
        "entries": "Multiple",
        "feeNote": "South Asian (SAARC) country rate per eta.gov.lk fee table; non-South Asian rate is US$55. Business visas beyond 30 days (single/double/multiple, up to 90 days) attract an additional country-specific business visa fee on top of the ETA fee. The Sri Lanka High Commission in Pakistan has stated that business ETAs for Pakistanis may only be obtained through the mission, with documentary proof of business purpose.",
        "processing": "Online ETA usually 24-72 hours; via the High Commission in Islamabad allow several working days"
      },
      {
        "name": "Transit ETA",
        "purpose": "Transit through Sri Lanka to a third country",
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "validity": "ETA valid 6 months from issue",
        "stay": "Up to 2 days",
        "entries": "Single",
        "feeNote": "Transit ETA (2 days) is free for all nationalities. Not needed if you stay inside the airport transit area."
      }
    ],
    "documents": [
      "Pakistani passport valid for at least 6 months from the date of arrival.",
      "ETA approval obtained online at eta.gov.lk (official .gov.lk site only) before travel.",
      "Confirmed return or onward air ticket.",
      "Proof of sufficient funds for the stay (e.g. bank statement or cash/card).",
      "Hotel booking or address of stay in Sri Lanka.",
      "Credit/debit card (Visa, Mastercard or Amex) for any ETA processing fee.",
      "For business ETA: invitation or letter from the Sri Lankan company plus a covering letter from the Pakistani employer stating the business purpose."
    ],
    "notes": [
      "Pakistan is one of the 40 countries whose nationals get a free 30-day double-entry tourist ETA from 25 May 2026; the ETA must still be applied for before arrival.",
      "An ETA cannot be applied for while in Sri Lanka, and a new ETA cannot be obtained on the same passport while a current one is valid.",
      "ETA approval does not guarantee entry; final permission is given by the immigration officer at the port of entry.",
      "Extensions beyond 30 days are applied for after arrival through the Department of Immigration & Emigration e-services and are charged.",
      "Use only eta.gov.lk; the Department warns against look-alike private websites that charge extra.",
      "ETA processing fees are non-refundable and non-transferable."
    ],
    "sources": [
      "https://www.eta.gov.lk/slvisa/visainfo/fees.jsp?locale=en_US",
      "https://www.eta.gov.lk/slvisa/visainfo/center.jsp?locale=en_US",
      "https://www.eta.gov.lk/slvisa/visainfo/faq.jsp?locale=en_US",
      "https://www.immigration.gov.lk/content/files/visa/Free%20Tourist%20Visas%20for%20Nationals%20of%2040%20Selected%20Countries.pdf",
      "https://propakistani.pk/2026/06/02/sri-lanka-waives-visa-fees-for-40-countries-including-pakistan/",
      "https://www.eta.gov.lk/slvisa/visainfo/apply.jsp?locale=en_US",
      "https://www.eta.gov.lk/slvisa/visainfo/shortvisit.jsp?locale=en_US",
      "https://www.eta.gov.lk/slvisa/visainfo/weta.jsp?locale=en_US",
      "https://www.eta.gov.lk/slvisa/visainfo/extsheta.jsp?locale=en_US",
      "https://www.pakistanhc.lk/wp-content/uploads/2024/09/Notification-for-obtaining-Sri-Lanka-Visa-11-09-2024.pdf"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "online-eta",
        "name": "Online ETA (eta.gov.lk)",
        "kind": "ETA",
        "summary": "All Pakistanis need an Electronic Travel Authorization (ETA) before they arrive. Since 25 May 2026 the 30-day double-entry tourist ETA is free for Pakistani nationals.",
        "requiresAny": [],
        "conditions": [
          "Apply before travel. You cannot apply for an ETA while you are in Sri Lanka.",
          "You cannot get a new ETA on the same passport while a current ETA, residence visa or multiple-entry visa is still valid.",
          "Online ETAs cover short visits only: tourism, business and transit. Media or journalist work, NGO/INGO activity and meetings with political groups need prior government approval and a visa from a mission."
        ],
        "fee": null,
        "main": true,
        "feeNote": "Tourist ETA free for Pakistanis from 25 May 2026; see visa types for business and transit fees.",
        "stay": "30 days from first arrival, double entry. The second entry only gets the days left of the 30. Extendable after arrival (paid) up to 270 days.",
        "validity": "eta.gov.lk FAQ: valid 6 months from issue. Its 'How to apply' page says you must enter within 3 months of issue, so travel within 3 months to be safe.",
        "processing": "Usually 24-72 hours (not an official guarantee). A refused application is sent to the nearest Sri Lanka mission.",
        "howToApply": "Apply yourself or through a third party (travel agent, airline, relative) at www.eta.gov.lk only. Pay any fee by Visa, Mastercard or Amex. Print the approval notice and carry it."
      },
      {
        "id": "mission-eta",
        "name": "ETA through the Sri Lanka High Commission / Consulate in Pakistan",
        "kind": "ETA",
        "summary": "You can also apply for an ETA through a Sri Lanka overseas mission. This is the official channel for business ETAs, and for anyone who cannot pay online or whose online ETA was referred.",
        "requiresAny": [],
        "conditions": [
          "Business ETAs can only be obtained from a Sri Lanka overseas mission, the Department of Immigration head office in Colombo, or on arrival (double entry only).",
          "You must show documentary proof of the business purpose.",
          "Missions: High Commission in Islamabad; Consulate General in Karachi; Honorary Consul in Lahore."
        ],
        "fee": null,
        "feeNote": "Business ETA fee as per eta.gov.lk SAARC rate (see Business ETA type).",
        "stay": "30 days (single, double or multiple entry business ETA from a mission)",
        "validity": "As issued",
        "processing": "Not published. Allow several working days.",
        "howToApply": "Contact the Visa Section of the Sri Lanka High Commission in Islamabad (051-2828723) or the Consulate General in Karachi. They submit the ETA for you.",
        "documents": [
          {
            "name": "Original passport + bio-page copy",
            "detail": "Valid at least 6 months from arrival."
          },
          {
            "name": "Entry visa form",
            "detail": "The Department of Immigration's entry/visit visa form, filled in. This was in the 2024 Pakistan HC notice; check the current form with the mission."
          },
          {
            "name": "Photos",
            "detail": "2 passport-size photos, white background (2024 Pakistan HC notice). Third-party copies of the SLHC page say 3.5 x 4.5 cm on blue background, which is unconfirmed, so check with the mission."
          },
          {
            "name": "Sri Lankan invitation/sponsor letter",
            "detail": "From the inviting company or sponsor in Sri Lanka, with contact details of a focal person in Sri Lanka."
          },
          {
            "name": "Employer / company letter",
            "detail": "Recommendation or covering letter from the Pakistani employer or company stating the business purpose."
          },
          {
            "name": "Police clearance certificate",
            "detail": "Not older than 6 months. This was required in the 2024 notice for mission-route applications. Current need is unconfirmed, so check with the mission."
          }
        ]
      },
      {
        "id": "eta-on-arrival",
        "name": "ETA on arrival at the port of entry",
        "kind": "On arrival",
        "summary": "The Department of Immigration lists 'on arrival at the port of entry' as one way to submit an ETA. A double-entry business ETA can also be issued on arrival against documentary proof.",
        "requiresAny": [],
        "conditions": [
          "Officially listed, but airlines and immigration expect travellers to hold an ETA before departure. Do not rely on this route for Pakistani passport holders without checking first.",
          "Business ETA on arrival is double entry only and needs documentary proof of the business visit.",
          "Unconfirmed whether the free tourist ETA applies when you apply on arrival."
        ],
        "fee": null,
        "feeNote": "Not confirmed for on-arrival processing.",
        "stay": "30 days",
        "processing": "At the airport",
        "howToApply": "At the ETA/visa counter at Bandaranaike International Airport (Colombo) on arrival."
      },
      {
        "id": "airside-transit",
        "name": "Airside transit (no ETA)",
        "kind": "Visa-free",
        "summary": "Passengers who stay inside the international transit area and do not pass immigration do not need an ETA. A free 2-day Transit ETA is needed if you leave the airport.",
        "requiresAny": [],
        "conditions": [
          "Must not leave the airport transit area.",
          "Onward ticket and any visa for the next country are needed."
        ],
        "fee": null,
        "feeNote": "Free",
        "stay": "Airside only",
        "howToApply": "No application. Check transfer rules with your airline."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Pakistani passport valid for at least 6 months from the date of arrival in Sri Lanka (immigration requirement at the port of entry)."
          },
          {
            "name": "Passport details for the online form",
            "detail": "eta.gov.lk: no passport copies, documents or photos need to be uploaded for a standard online ETA. Enter details exactly as in the passport. Mistakes cannot be corrected after payment and need a fresh application."
          },
          {
            "name": "One passport, one ETA",
            "detail": "A new ETA cannot be issued on the same passport while a previous ETA is still valid. If the passport is lost, apply again on the new passport."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online ETA application",
            "detail": "Filled in on www.eta.gov.lk only, by you or a third party such as a travel agent. Watch out for look-alike paid websites."
          },
          {
            "name": "ETA approval notice",
            "detail": "Print the approval notice from the email and carry it. The ETA is not endorsed in the passport. If an application is not approved, a referral notice sends you to the nearest Sri Lanka mission."
          },
          {
            "name": "Payment card (if a fee applies)",
            "detail": "Visa, Mastercard or American Express only. The tourist ETA is free for Pakistanis, but business ETAs and extensions are charged. Fees are non-refundable."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Sufficient funds",
            "detail": "Immigration may ask for proof that you can cover your stay, e.g. cash, a card or a recent bank statement. No minimum amount is published."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Confirmed return or onward ticket",
            "detail": "Required at the port of entry. A ticket is not needed to apply for the ETA itself."
          },
          {
            "name": "Address in Sri Lanka",
            "detail": "Hotel booking or the address where you will stay. The ETA form asks for it."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Extension (if staying beyond 30 days)",
            "detail": "Apply after arrival through the Department of Immigration & Emigration (head office or online e-Visa extension portal). Extensions are paid even for free-ETA holders: 60 days at first extension, then 90 days twice, up to 270 days in total."
          }
        ]
      }
    ],
    "typeExtras": {
      "Business ETA": [
        {
          "name": "Business invitation from the Sri Lankan company",
          "detail": "Letter from the Sri Lankan host company stating the purpose (meetings, conference, short training under one month, etc.), dates and contact person."
        },
        {
          "name": "Covering letter from Pakistani employer/company",
          "detail": "On letterhead, stating your position and the business purpose. Business ETAs for Pakistanis are processed through the Sri Lanka mission or on arrival with documentary proof."
        },
        {
          "name": "Conference/event registration",
          "detail": "If attending a conference, seminar or workshop: registration confirmation or invitation from the organiser."
        }
      ],
      "Transit ETA": [
        {
          "name": "Onward ticket within 2 days",
          "detail": "Confirmed ticket out of Sri Lanka within 48 hours."
        },
        {
          "name": "Visa for the next destination",
          "detail": "Documentary proof is needed for the free transit ETA, including a visa for the onward country if it requires one."
        }
      ],
      "Tourist ETA (free scheme for 40 countries incl. Pakistan)": [
        {
          "name": "Return ticket and hotel booking",
          "detail": "Carry them for the immigration check on arrival."
        }
      ]
    }
  },
  {
    "slug": "maldives",
    "kind": "On arrival",
    "processing": "Tourist visa issued on arrival at the airport; business visa approval via the Business Portal before travel (time not published)",
    "types": [
      {
        "name": "Tourist Visa on Arrival",
        "purpose": "Holiday, tourism and leisure",
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "validity": "Granted on arrival",
        "stay": "30 days (extendable to a maximum of 90 days in total via Maldives Immigration)",
        "entries": "Single",
        "feeNote": "The tourist visa on arrival is free for all nationalities (Israeli passports excepted since 15 April 2025). The IMUGA Traveller Declaration is also free. Extensions are subject to Maldives Immigration rules and fees."
      },
      {
        "name": "Business Visa (eVisa via Business Portal)",
        "purpose": "Approved business purposes on invitation of a locally registered Maldivian business or organisation (no employment)",
        "fee": null,
        "validity": "Not stated by Maldives Immigration",
        "stay": "Cumulative stay of up to 90 days within 12 months",
        "entries": "Multiple",
        "feeNote": "Fee not published on the Maldives Immigration business visa page. The oneGov 'Business Visa & Corporate Resident Visa' service listing appears in search indexes as MVR 750 per 3 months, but the service details sit behind a login and could not be checked. Confirm with the inviting company or Maldives Immigration.",
        "processing": "Ministry of Economic Development review then Immigration verification; must be approved before arrival"
      }
    ],
    "documents": [
      "Machine-readable passport valid for at least 1 month beyond the intended stay (6 months for a business visa); passports with an extended validity endorsement are not accepted.",
      "Confirmed return or onward air ticket.",
      "Prepaid, confirmed booking at a registered tourist resort, hotel or guesthouse.",
      "Proof of sufficient funds for the stay, or sponsorship approved by Maldives Immigration.",
      "IMUGA Traveller Declaration submitted online within 96 hours before arrival, one per traveller including children.",
      "Yellow fever vaccination certificate if arriving from or transiting through a country with yellow fever risk (children under 1 exempt).",
      "Visa or entry documents for the next destination, if applicable.",
      "For business visa: invitation from a registered Maldivian business, colour copy of the passport bio page and a recent photo meeting Immigration specifications, submitted by the host through business.egov.mv."
    ],
    "notes": [
      "No pre-arrival visa is needed for Pakistani tourists; the visa is stamped on arrival if entry conditions are met.",
      "Entry is at the discretion of the immigration officer under the Maldives Immigration Act 2007, even with a complete itinerary.",
      "Each minor must hold their own passport.",
      "Tourist visa holders may not work or do business.",
      "Business visas must be approved before arrival; approval does not guarantee entry."
    ],
    "sources": [
      "https://immigration.gov.mv/visa/tourist-visa",
      "https://immigration.gov.mv/visa/business",
      "https://www.gov.uk/foreign-travel-advice/maldives/entry-requirements",
      "https://one.gov.mv/services/6481758a-ad94-0147-7517-0507cfeedc33",
      "https://immigration.gov.mv/visa/sponsorship-declaration",
      "https://imuga.immigration.gov.mv"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "tourist-visa-on-arrival",
        "name": "Free tourist visa on arrival",
        "kind": "On arrival",
        "summary": "Pakistani tourists do not need a visa in advance. A free 30-day tourist visa is given at the airport if you meet the entry requirements and have submitted the IMUGA Traveller Declaration.",
        "requiresAny": [],
        "conditions": [
          "You need a prepaid, confirmed booking at a registered resort, hotel or guesthouse, or a sponsorship approved by Maldives Immigration.",
          "Submit the IMUGA Traveller Declaration within 96 hours before arrival.",
          "The immigration officer decides entry. A complete itinerary does not guarantee it."
        ],
        "fee": null,
        "main": true,
        "feeNote": "Free",
        "stay": "30 days",
        "validity": "Granted on arrival",
        "processing": "At the airport",
        "howToApply": "No pre-application. Submit the free IMUGA Traveller Declaration at imuga.immigration.gov.mv up to 96 hours before arrival and show it with your documents on landing."
      },
      {
        "id": "sponsored-visit",
        "name": "Visit sponsored by a Maldivian citizen or professional work-visa holder (Sponsorship Declaration)",
        "kind": "On arrival",
        "summary": "If you are staying with family or friends rather than in a registered hotel, your sponsor files a Sponsorship Declaration with Maldives Immigration before you travel.",
        "requiresAny": [],
        "conditions": [
          "The sponsor must be a Maldivian citizen or a foreigner with a valid Professional-category Work Visa.",
          "Must be approved before you arrive. You must be outside the Maldives when the sponsor applies.",
          "You must enter within 30 days of approval.",
          "Buy tickets only after approval."
        ],
        "fee": null,
        "feeNote": "Fee not published on the Immigration page.",
        "stay": "As approved",
        "validity": "Enter within 30 days of approval",
        "processing": "Normally 5 working days",
        "howToApply": "The sponsor logs into the IMUGA portal, selects Visa > Apply for a Visa > Sponsorship and uploads the documents. The approval slip is downloaded from IMUGA.",
        "documents": [
          {
            "name": "Application form IM20",
            "detail": "Completed by the sponsor. A company sponsor puts its seal on it."
          },
          {
            "name": "Passport copy of the visitor",
            "detail": "Clear copy of the bio page."
          },
          {
            "name": "Sponsor ID",
            "detail": "National ID card (Maldivian sponsor) or Work Permit Card / Employment Approval (foreign sponsor)."
          },
          {
            "name": "Proof of relationship",
            "detail": "Where applicable, e.g. marriage or birth certificate."
          },
          {
            "name": "Sponsorship Approval Slip",
            "detail": "Downloaded from IMUGA after approval. Carry it on arrival together with the return ticket and IMUGA declaration."
          }
        ]
      },
      {
        "id": "business-evisa",
        "name": "Business eVisa via the Business Portal",
        "kind": "eVisa",
        "summary": "For business visits, a locally registered Maldivian business must invite you and apply for a business eVisa before you travel.",
        "requiresAny": [],
        "conditions": [
          "Invitation and application by a locally registered Maldivian business or organisation through business.egov.mv.",
          "Must be approved before arrival.",
          "Passport valid at least 6 months."
        ],
        "fee": null,
        "feeNote": "Not published on the Immigration page.",
        "stay": "Cumulative 90 days within 12 months (multiple entry)",
        "validity": "As approved",
        "processing": "Ministry of Economic Development approval, then Immigration verification. No time is published.",
        "howToApply": "The host company applies on the Business Portal (business.egov.mv). The approved eVisa is downloaded there."
      },
      {
        "id": "airside-transit",
        "name": "Transit without immigration clearance",
        "kind": "Visa-free",
        "summary": "Transit travellers who connect to another country through the Maldives without passing immigration need no visa.",
        "requiresAny": [],
        "conditions": [
          "Must not clear immigration.",
          "Hold documents for the next destination."
        ],
        "fee": null,
        "feeNote": "Free",
        "stay": "Airside only",
        "howToApply": "No application."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Machine-readable passport (MRZ) valid at least 1 month beyond your stay. Passports with a handwritten or endorsed 'extended validity' are refused entry. Many airlines expect 6 months, so 6 months is advised."
          },
          {
            "name": "Own passport for each child",
            "detail": "Children and minors must hold their own passport."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "IMUGA Traveller Declaration",
            "detail": "Free online form at imuga.immigration.gov.mv, submitted within 96 hours (4 days) before arrival. One declaration per traveller, including children. Show the QR/confirmation on arrival."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Sufficient funds for the stay",
            "detail": "Proof that you can cover your stay (cash, cards or bank statement). No minimum amount is published by Maldives Immigration."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Confirmed return/onward ticket",
            "detail": "Confirmed ticket out of the Maldives within the 30 days."
          },
          {
            "name": "Prepaid confirmed accommodation",
            "detail": "Booking at a registered tourist resort, hotel, guesthouse or liveaboard, prepaid and confirmed. A Sponsorship Declaration approved by Immigration replaces this."
          },
          {
            "name": "Next-destination entry documents",
            "detail": "Any visa or passport validity required by the country you travel to next."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Separate IMUGA declaration",
            "detail": "Each child, including infants, needs their own Traveller Declaration."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Yellow fever certificate",
            "detail": "Valid vaccination certificate if arriving from, or recently transiting through, a country with yellow fever risk. Children under 1 year exempt. Not normally needed for direct flights from Pakistan."
          },
          {
            "name": "No work or business",
            "detail": "The tourist visa does not allow any work or business activity."
          }
        ]
      }
    ],
    "typeExtras": {
      "Business Visa (eVisa via Business Portal)": [
        {
          "name": "Invitation from a registered Maldivian business",
          "detail": "The host must be locally registered and submits the application on business.egov.mv."
        },
        {
          "name": "Colour passport copy",
          "detail": "Clear colour copy of the bio page. Passport valid at least 6 months."
        },
        {
          "name": "Recent photograph",
          "detail": "Taken within the last 3 months and meeting the Maldives Immigration photo standard."
        },
        {
          "name": "Approved eVisa",
          "detail": "Download it from the Business Portal before travel. Approval does not guarantee entry."
        }
      ]
    }
  },
  {
    "slug": "uzbekistan",
    "kind": "Embassy visa",
    "processing": "Up to 10 working days at the Embassy of Uzbekistan, Islamabad (up to 5 working days urgent), after MFA visa support is received",
    "types": [
      {
        "name": "Tourist Visa (T), single entry, up to 15 days",
        "purpose": "Tourism through a licensed Uzbek tour operator",
        "fee": {
          "amount": 50,
          "currency": "USD"
        },
        "validity": "Up to 15 days",
        "stay": "Up to 15 days",
        "entries": "Single",
        "feeNote": "Embassy Islamabad consular fee; a 7-day single-entry visa is US$40. Paid by bank transfer to the Embassy account (Dubai Islamic Bank, F-10 Markaz). The Embassy says to confirm the exact fee with the Consular Section before paying. A tour operator's visa support/invitation charge is extra."
      },
      {
        "name": "Tourist Visa (T), single entry, up to 30 days",
        "purpose": "Tourism through a licensed Uzbek tour operator",
        "fee": {
          "amount": 60,
          "currency": "USD"
        },
        "validity": "Up to 30 days",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "Embassy Islamabad consular fee. Longer single-entry visas: up to 3 months US$80, up to 6 months US$120, up to 1 year US$160. Group tourist visa (10 or more persons): US$15 per person up to 15 days and US$25 per person up to 30 days. Confirm the exact amount with the Consular Section before paying."
      },
      {
        "name": "Tourist / Visitor Visa, multiple entry, up to 6 months",
        "purpose": "Repeat tourist or private visits",
        "fee": {
          "amount": 150,
          "currency": "USD"
        },
        "validity": "Up to 6 months",
        "stay": "Within visa validity",
        "entries": "Multiple",
        "feeNote": "Embassy Islamabad consular fee; multiple entry up to 1 year is US$250."
      },
      {
        "name": "Private Visitor Visa (PV) - family/friends visit",
        "purpose": "Visiting relatives or friends on a private invitation",
        "fee": null,
        "validity": "As approved (typically up to 30 days or 3 months)",
        "stay": "As approved",
        "entries": "Single",
        "feeNote": "Charged on the same duration-based consular scale as other visas (e.g. US$60 up to 30 days, US$80 up to 3 months). The exact amount must be confirmed with the Consular Section before paying."
      },
      {
        "name": "Business Visa (B-1/B-2)",
        "purpose": "Business meetings and negotiations on invitation of an Uzbek partner (no employment)",
        "fee": null,
        "validity": "As approved by MFA visa support (single entry up to 1 year; multiple entry up to 3 years)",
        "stay": "As approved",
        "entries": "Multiple",
        "feeNote": "Charged on the duration-based consular scale: single entry US$40 (7 days) to US$160 (1 year); multiple entry US$150 (6 months), US$250 (1 year), US$300 (2 years), US$350 (3 years) per the MFA list. The Embassy says to confirm the exact amount with the Consular Section before paying. Since late 2025 the Cabinet has provided simplified business visa processing for Pakistani citizens (up to 3 working days, or 10 days if extra checks are needed)."
      },
      {
        "name": "Transit Visa (TRAN)",
        "purpose": "Transit through Uzbekistan to a third country",
        "fee": {
          "amount": 40,
          "currency": "USD"
        },
        "validity": "Up to 72 hours",
        "stay": "Up to 72 hours",
        "entries": "Single",
        "feeNote": "Embassy Islamabad fee; double-entry transit is US$50. Pakistan is not on the 5-day visa-free transit list. No visa is needed if you stay inside the international transit area.",
        "processing": "About 3 days"
      }
    ],
    "documents": [
      "Original Pakistani passport in good condition with at least one blank page, valid for at least 3 months after the visa expires.",
      "Photocopy of all passport pages, including blank pages.",
      "Visa application form completed online at evisa.mfa.uz, printed and signed (business: two signed copies).",
      "Recent passport-size photos 3.5 x 4.5 cm pasted on the forms (business: two photos).",
      "Visa support (invitation) approved by the Uzbek MFA: from a licensed tour operator for tourist visas, from the business partner for business visas, or from the host for private visits.",
      "For transit: visa and air ticket for the final destination.",
      "Proof of consular fee payment by bank transfer to the Embassy account, emailed to the Consular Section.",
      "Personal interview if requested by the Consular Section."
    ],
    "notes": [
      "Pakistan is not on the Uzbek e-visa (e-visa.gov.uz) eligible list in the MFA visa rules, and Pakistanis do not get visa-free or 5-day visa-free transit entry; apply through the Embassy in Islamabad.",
      "A visa on arrival and an e-visa for Pakistanis were announced in 2025 but no official launch was found as of December 2026; check before advising clients.",
      "Foreigners staying more than 3 days must be registered within 72 hours of arrival; hotels do this automatically.",
      "Visas are issued only after MFA visa support confirmation reaches the Embassy.",
      "The Embassy may refuse a visa without giving reasons.",
      "Consular section hours: Monday, Wednesday and Friday 09:30-12:00; phone enquiries 15:00-16:00."
    ],
    "sources": [
      "https://pakistan.mfa.uz/en/page/tourist-visa-fees",
      "https://pakistan.mfa.uz/en/page/business-visa-fees",
      "https://pakistan.mfa.uz/en/page/transit-visa-fees",
      "https://pakistan.mfa.uz/en/page/visa-general-info",
      "https://gov.uz/en/mfa/activity_page/o-zbekiston-respublikasi-vizasi",
      "https://kun.uz/en/news/2025/10/23/uzbekistan-simplifies-business-visa-process-for-15-countries",
      "https://www.brecorder.com/news/40357039/uzbekistan-to-introduce-visa-on-arrival-facility-this-year",
      "https://lex.uz/docs/5581376",
      "https://m.kun.uz/en/news/2025/10/23/uzbekistan-simplifies-business-visa-process-for-15-countries"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "embassy-visa",
        "name": "Visa from the Embassy of Uzbekistan, Islamabad",
        "kind": "Embassy visa",
        "summary": "Pakistanis need a visa sticker from the Uzbek Embassy in Islamabad. It is issued only after the Uzbek Ministry of Foreign Affairs sends 'visa support' arranged by a licensed Uzbek tour operator, a business partner or a private host.",
        "requiresAny": [],
        "conditions": [
          "Visa support (invitation) approved by the Uzbek MFA must reach the Embassy first.",
          "Pakistan is not on the official e-visa list (Appendix 1) or the 5-day visa-free transit list (Appendix 2) of the Uzbek visa rules.",
          "Collect the visa in person. Incomplete applications are not accepted."
        ],
        "fee": null,
        "main": true,
        "feeNote": "Consular fee by duration (see visa types). Paid by bank transfer to the Embassy account at Dubai Islamic Bank, F-10 Markaz. Confirm the amount with the Consular Section before paying.",
        "stay": "As issued (7 days to 1 year)",
        "validity": "As issued",
        "processing": "Up to 10 working days (urgent up to 5) after visa support reaches the Embassy",
        "howToApply": "Your Uzbek tour operator, partner or host requests MFA visa support. You then fill in the form at evisa.mfa.uz and submit it with your passport at the Consular Section (House 40, Khayaban-e-Iqbal, F-8/3, Islamabad; Mon/Wed/Fri 09:30-12:00). Business applicants may also apply through a courier or by post."
      },
      {
        "id": "tourist-group-simplified",
        "name": "Simplified tourist group visa (Uzbekistan-Pakistan agreement)",
        "kind": "Embassy visa",
        "summary": "Under the 2021 Uzbekistan-Pakistan agreement on simplified visa procedures, tourist groups of 5 or more travelling together get faster processing for a tourist visa of up to 30 days.",
        "requiresAny": [],
        "conditions": [
          "Group of 5 or more persons entering together for tourism, arranged through a tour operator.",
          "The authority reviews documents within 3 working days (up to 10 days in exceptional cases), then the Embassy issues the visa.",
          "The Embassy's discounted group fee (US$15 per person up to 15 days, US$25 up to 30 days) is listed for groups of 10 or more."
        ],
        "fee": null,
        "feeNote": "Group fee US$15 (15 days) / US$25 (30 days) per person for groups of 10 or more; smaller groups pay the normal fee.",
        "stay": "Up to 30 days",
        "validity": "Up to 30 days",
        "processing": "3 working days for confirmation (max 10), plus Embassy issuance",
        "howToApply": "Through a licensed Uzbek tour operator working with a Pakistani travel agency. The operator files the group visa support with the Uzbek MFA."
      },
      {
        "id": "business-simplified",
        "name": "Simplified business visa (Uzbekistan-Pakistan agreement)",
        "kind": "Embassy visa",
        "summary": "Pakistani business people doing investment or business with Uzbekistan can get a multiple-entry business visa of up to 6 months under the 2021 agreement. Processing has been fast-tracked since October 2025.",
        "requiresAny": [],
        "conditions": [
          "Must be doing investment or business activity with an Uzbek partner, who arranges visa support.",
          "The 2021 agreement sets document review at 3 working days (up to 10 in exceptional cases).",
          "October 2025 Cabinet resolution: Pakistani business visas are issued under the simplified-procedure agreement (2-3 working days)."
        ],
        "fee": null,
        "feeNote": "Duration-based consular fee (multiple entry up to 6 months US$150).",
        "stay": "Within visa validity",
        "validity": "Multiple entry, up to 6 months",
        "processing": "About 3 working days (up to 10)",
        "howToApply": "The Uzbek partner requests MFA visa support. Then apply at the Embassy in Islamabad with the business visa documents."
      },
      {
        "id": "airside-transit",
        "name": "Airside transit (no visa)",
        "kind": "Visa-free",
        "summary": "No visa is needed if you stay inside the international transit area. To leave the airport you need a transit visa, because Pakistan is not on the 5-day visa-free transit list.",
        "requiresAny": [],
        "conditions": [
          "Must stay in the international transit zone."
        ],
        "fee": null,
        "feeNote": "Free",
        "stay": "Airside only",
        "howToApply": "No application."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "In good condition, with at least one blank page for the visa, valid at least 3 months beyond the visa's expiry."
          },
          {
            "name": "Copy of all passport pages",
            "detail": "Photocopy of every page, including blank pages (Embassy business list). The tourist list asks for 'copies of passport pages'."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online visa application form",
            "detail": "Fill in at evisa.mfa.uz, print and sign. Tourist: one copy. Business: two signed copies."
          },
          {
            "name": "Photograph",
            "detail": "Recent passport-size photo 3.5 x 4.5 cm, glued to each application form (one for tourist/transit, two for business)."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "MFA visa support / invitation",
            "detail": "Copy of the invitation from the licensed Uzbek tour company (tourist), business partner (business) or host (private visit). The host arranges MFA visa support confirmation, which is sent directly to the Embassy. No visa is issued until it arrives."
          },
          {
            "name": "Hotel registration",
            "detail": "Stays over 3 days must be registered within 72 hours of arrival. Hotels do this automatically. Private hosts must register you with the Ministry of Internal Affairs."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Proof of consular fee payment",
            "detail": "Bank transfer to the Embassy account (Dubai Islamic Bank, F-10 Markaz, A/C 0304959002) with your name as reference. Email the confirmation to consulislamabad@gmail.com. The tourist page says the fee is paid at collection, so confirm the method with the Consular Section."
          },
          {
            "name": "Personal interview",
            "detail": "The Consular Section may call you for an interview."
          },
          {
            "name": "In-person collection",
            "detail": "Visas must be collected personally (tourist/transit pages)."
          },
          {
            "name": "Postal applications (business only)",
            "detail": "Business applications can be sent by post or courier with a prepaid self-addressed special-delivery envelope."
          }
        ]
      }
    ],
    "typeExtras": {
      "Business Visa (B-1/B-2)": [
        {
          "name": "Two application forms + two photos",
          "detail": "Both forms signed. 3.5 x 4.5 cm photos glued on."
        },
        {
          "name": "Business partner's visa support",
          "detail": "Invitation from the Uzbek company, with MFA visa support confirmation sent to the Embassy."
        }
      ],
      "Private Visitor Visa (PV) - family/friends visit": [
        {
          "name": "Private invitation / visa support",
          "detail": "Invitation from the relative or friend in Uzbekistan, processed as MFA visa support (host applies through Uzbek authorities)."
        },
        {
          "name": "Host registration",
          "detail": "The host must register you at their address within 72 hours of arrival."
        }
      ],
      "Transit Visa (TRAN)": [
        {
          "name": "Onward visa and ticket",
          "detail": "Visa and air ticket for the final/next destination."
        },
        {
          "name": "Invitation copy",
          "detail": "The Embassy's transit list asks for a copy of the invitation letter from the inviting partner in Uzbekistan."
        }
      ],
      "Tourist Visa (T), single entry, up to 15 days": [
        {
          "name": "Tour operator invitation",
          "detail": "Invitation from a licensed Uzbek tour company (with MFA visa support)."
        }
      ],
      "Tourist Visa (T), single entry, up to 30 days": [
        {
          "name": "Tour operator invitation",
          "detail": "Invitation from a licensed Uzbek tour company (with MFA visa support)."
        }
      ]
    }
  },
  {
    "slug": "kazakhstan",
    "kind": "Embassy visa",
    "processing": "About 5 working days at the Embassy of Kazakhstan, Islamabad, after an MIA invitation; up to 30 days if extra checks are needed",
    "types": [
      {
        "name": "Tourist Visa B12",
        "purpose": "Tourism",
        "fee": {
          "amount": 60,
          "currency": "USD"
        },
        "validity": "Up to 90 days",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "Kazakh MFA consular fee table. Paid to the Embassy account (MCB Islamic Bank). Non-refundable. A local tour operator's invitation charge is extra."
      },
      {
        "name": "Tourist Visa B12 (multiple entry)",
        "purpose": "Tourism with several entries",
        "fee": {
          "amount": 90,
          "currency": "USD"
        },
        "validity": "Up to 90 days",
        "stay": "Up to 30 days per entry",
        "entries": "Multiple",
        "feeNote": "Kazakh MFA consular fee table; non-refundable."
      },
      {
        "name": "Private Visit Visa B10 (family/friends)",
        "purpose": "Private visits, including visiting relatives or friends (e.g. illness or funeral, with supporting documents)",
        "fee": {
          "amount": 80,
          "currency": "USD"
        },
        "validity": "Single entry up to 90 days; multiple entry up to 180 days",
        "stay": "For the visa validity",
        "entries": "Single",
        "feeNote": "The MFA rate for single-entry visas other than tourist and transit is US$80. Multiple-entry visas are US$200 for 1 year."
      },
      {
        "name": "Business Visa B3",
        "purpose": "Negotiations, signing contracts, investment/industrial cooperation, company founders/board members (no employment)",
        "fee": {
          "amount": 80,
          "currency": "USD"
        },
        "validity": "Single entry up to 90 days; multiple entry up to 1 year",
        "stay": "Single: up to 60 days; multiple: up to 30 days per entry",
        "entries": "Single",
        "feeNote": "MFA consular fee for a single-entry business visa. Multiple entry: US$200 (1 year), up to US$1,000 (5 years). B1 visas (conferences, events: up to 60 days stay) are charged the same."
      },
      {
        "name": "Business e-Visa B3 (vmp.gov.kz)",
        "purpose": "Business negotiations/contracts on a registered invitation",
        "fee": null,
        "validity": "Up to 90 days",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "Not confirmed from an official page; a secondary source citing the Visa Rules gives US$80, non-refundable. Under the February 2026 amendment to the Visa Rules, Pakistanis can get only this B3 business e-visa, and the Pakistan entry applies only until 31 December 2026. It needs an MIA invitation number plus a Federation of Pakistan Chambers of Commerce letter confirming financial standing. Entry and exit by international airports only.",
        "processing": "Up to 5 working days"
      },
      {
        "name": "Transit Visa B13",
        "purpose": "Transit through Kazakhstan to a third country",
        "fee": {
          "amount": 20,
          "currency": "USD"
        },
        "validity": "Single entry up to 90 days",
        "stay": "Up to 5 days in one direction",
        "entries": "Single",
        "feeNote": "MFA consular fee table; multiple-entry transit is US$90. Needs onward ticket and visa for the destination."
      }
    ],
    "documents": [
      "Original Pakistani passport with at least 2 blank visa pages, valid for at least 3 months after the visa expires, with no extension marks, damage or corrections.",
      "Visa application form in Kazakh, Russian or English, signed by the applicant.",
      "One photo 3.5 x 4.5 cm.",
      "Invitation issued through the Ministry of Internal Affairs of Kazakhstan (visa support number) by the host, tour operator or company.",
      "Original proof of consular fee payment to the Embassy bank account.",
      "Flight booking and hotel reservation (tourist).",
      "Bank statement for the last 6 months.",
      "Travel medical insurance.",
      "Online appointment booking and in-person submission with interview; fingerprints for applicants aged 16 and over.",
      "For family visits: documents proving the relationship (e.g. NADRA Family Registration Certificate) and the host's request."
    ],
    "notes": [
      "Pakistani citizens are not visa-exempt. The QazETA electronic entry permit applies to visa-exempt nationals, not to Pakistanis.",
      "The Embassy in Islamabad does not accept postal applications; submit in person by appointment (Mon, Wed, Fri 10:30-12:30).",
      "Tourist e-visa is not available to Pakistanis. The only e-visa option, the B3 business e-visa, is listed only until 31 December 2026; check vmp.gov.kz for any change from 2027.",
      "Consular fees are non-refundable, even if the visa is refused.",
      "Do not buy non-refundable tickets before the visa is issued; extra checks can take up to 30 days."
    ],
    "sources": [
      "https://www.gov.kz/memleket/entities/mfa-islamabad/press/article/details/163143?lang=en",
      "https://www.gov.kz/memleket/entities/mfa-islamabad/activities/6354?lang=en",
      "https://www.gov.kz/org/mfa/press/article/details/6768?lang=en",
      "https://charyn.kz/eng/practical/visa/pakistan/",
      "https://www.visasupdate.com/post/kazakhstan-qazeta-electronic-entry-permit-2026",
      "https://oq.gov.kz/en/qazalemnews/1429"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "embassy-visa",
        "name": "Visa from the Embassy of Kazakhstan, Islamabad",
        "kind": "Embassy visa",
        "summary": "Pakistanis need a visa from the Kazakh Embassy. You need an invitation (visa support number) registered with Kazakhstan's Ministry of Internal Affairs by your host, tour operator or company, and you must apply in person by appointment.",
        "requiresAny": [],
        "conditions": [
          "Invitation registered with the Ministry of Internal Affairs (MIA) of Kazakhstan, or a petition from the inviting party.",
          "In-person submission by online appointment. No postal applications. Fingerprints for applicants aged 16 and over.",
          "Pakistanis are not visa-exempt and cannot use the QazETA (that is for visa-exempt nationals)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See visa types. Paid to the Embassy's MCB Islamic Bank account. Non-refundable.",
        "stay": "Tourist up to 30 days; private visit for the visa's validity; business up to 60 days (single)",
        "validity": "Up to 90 days single entry (longer for multiple entry)",
        "processing": "5 working days from submission; extra checks can take up to 30 days",
        "howToApply": "Book an online appointment on gov.kz (Embassy in Islamabad). Submit on Mon/Wed/Fri 10:30-12:30 at House 31, Street 18, F-6/2, and collect 16:00-17:00."
      },
      {
        "id": "business-evisa-b3",
        "name": "Business e-Visa B3 (vmp.gov.kz)",
        "kind": "eVisa",
        "summary": "Pakistan is on the list for a single-entry electronic business visa (B3) only, and only until 31 December 2026. It is for negotiations and signing contracts.",
        "requiresAny": [],
        "conditions": [
          "Business purpose only (negotiations, contracts). There is no tourist or private-visit e-visa for Pakistanis.",
          "Needs an MIA-registered invitation from the Kazakh company.",
          "Official notice: Pakistan is eligible 'until December 31, 2026'. Check vmp.gov.kz for any extension from 2027.",
          "A secondary source (charyn.kz) adds a Federation of Pakistan Chambers of Commerce & Industry (FPCCI) letter confirming financial standing, and entry/exit by international airports only. This is not confirmed on an official page."
        ],
        "fee": null,
        "feeNote": "See 'Business e-Visa B3 (vmp.gov.kz)' type. Fee not officially confirmed.",
        "stay": "Up to 30 days",
        "validity": "Up to 90 days, single entry",
        "processing": "Up to 5 working days",
        "howToApply": "The inviting Kazakh company registers the invitation. You then apply online at vmp.gov.kz with the invitation number and print the e-visa.",
        "documents": [
          {
            "name": "Invitation number",
            "detail": "MIA-registered invitation from the Kazakh company."
          },
          {
            "name": "Passport scan",
            "detail": "Valid at least 3 months beyond the visa, with 2 blank pages."
          },
          {
            "name": "FPCCI letter (reported)",
            "detail": "Confirmation of financial standing and business reputation from the Federation of Pakistan Chambers of Commerce & Industry. Reported by a secondary source only."
          },
          {
            "name": "Printed e-visa",
            "detail": "Carry it with your passport. Enter and exit through an international airport."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Apply at a Kazakh consulate in your country of residence",
        "kind": "Embassy visa",
        "summary": "Pakistanis living abroad (e.g. in the UAE) can apply at the Kazakh mission there instead of in Islamabad. The visa type and invitation rules are the same.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Valid residence, work or study status in the country where you apply.",
          "Still needs an MIA invitation. Residence does not remove the visa requirement.",
          "Requirements per mission. The Dubai Consulate General list (residence visa copy, invitation, photo, form, request letter, in-person appointment) comes from a secondary source."
        ],
        "fee": null,
        "feeNote": "Same consular fee scale; payable as instructed by that mission.",
        "stay": "As per visa type",
        "validity": "As per visa type",
        "processing": "As per mission",
        "howToApply": "Book with the Kazakh embassy or consulate in your country of residence, e.g. the Consulate General in Dubai.",
        "documents": [
          {
            "name": "Residence visa / permit copy",
            "detail": "Valid residence permit of the country where you apply."
          }
        ]
      },
      {
        "id": "airside-transit",
        "name": "Airside transit (no visa)",
        "kind": "Visa-free",
        "summary": "No Kazakh visa is needed if you stay in the international transit area. To leave the airport you need a B13 transit visa.",
        "requiresAny": [],
        "conditions": [
          "Must not pass immigration."
        ],
        "fee": null,
        "feeNote": "Free",
        "stay": "Airside only",
        "howToApply": "No application. Confirm with the airline."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Authentic and undamaged. No marks, erasures, corrections or torn/loose pages. At least 2 blank visa pages. Valid at least 3 months beyond the visa's expiry. No renewal/extension marks."
          },
          {
            "name": "Passport copy",
            "detail": "Copy of the bio page (listed in the embassy's tourist checklist as relayed by charyn.kz)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Visa application form",
            "detail": "Filled in legibly by hand or machine in Kazakh, Russian or English. Every question answered. Signed by the applicant. Parents/legal guardians sign for minors."
          },
          {
            "name": "Photo",
            "detail": "One colour or black-and-white photo, 3.5 x 4.5 cm, recent, clear full face. No dark glasses. Headwear only for religious/national reasons and only if it is also in the passport photo."
          },
          {
            "name": "Fingerprints",
            "detail": "Applicants aged 16 and over must give fingerprints in person at the Embassy."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "Personal bank statement for the last 6 months (embassy tourist checklist, relayed by charyn.kz). No minimum balance is published."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "MIA invitation / visa support number",
            "detail": "Invitation issued through the Ministry of Internal Affairs of Kazakhstan by the host, tour operator or company (or a petition from the inviting party)."
          },
          {
            "name": "Flight booking",
            "detail": "Return flight reservation (tourist checklist)."
          },
          {
            "name": "Hotel booking",
            "detail": "Hotel reservation for the stay (tourist checklist)."
          },
          {
            "name": "Travel medical insurance",
            "detail": "Valid for the stay in Kazakhstan (tourist checklist). No minimum cover is published."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Form signed by parent/guardian",
            "detail": "The child's lawful representative completes and signs the application. Children under 16 are exempt from fingerprinting."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Original fee payment receipt",
            "detail": "Original proof of consular fee payment to the Embassy account (MCB Islamic Bank, IBAN PK MCIB 1151002342820002). Non-refundable."
          },
          {
            "name": "Online appointment + interview",
            "detail": "All applicants book an appointment online and come for an interview. No postal applications."
          },
          {
            "name": "Do not buy non-refundable tickets",
            "detail": "Extra checks can take up to 30 days."
          }
        ]
      }
    ],
    "typeExtras": {
      "Private Visit Visa B10 (family/friends)": [
        {
          "name": "Host's MIA invitation",
          "detail": "Invitation registered by the relative or friend in Kazakhstan."
        },
        {
          "name": "Proof of relationship",
          "detail": "e.g. NADRA Family Registration Certificate (FRC), notarised. Pakistani public documents may need an apostille (Pakistan has been an Apostille Convention member since 2023). Confirm with the Embassy."
        },
        {
          "name": "Supporting documents for the reason",
          "detail": "For illness or funeral visits: the medical or death documents."
        }
      ],
      "Business Visa B3": [
        {
          "name": "Company invitation (MIA)",
          "detail": "Invitation from the Kazakh company for negotiations or contracts, registered with the MIA."
        },
        {
          "name": "Employer/company letter",
          "detail": "Covering letter from the Pakistani company on letterhead stating the purpose. Commonly requested, but not on the official checklist."
        }
      ],
      "Business e-Visa B3 (vmp.gov.kz)": [
        {
          "name": "Invitation number",
          "detail": "MIA-registered invitation from the Kazakh company."
        },
        {
          "name": "FPCCI letter (reported)",
          "detail": "Federation of Pakistan Chambers of Commerce & Industry confirmation of financial standing and business reputation. From a secondary source, so check on vmp.gov.kz."
        }
      ],
      "Transit Visa B13": [
        {
          "name": "Onward travel documents",
          "detail": "Ticket to the next country."
        },
        {
          "name": "Visa for the destination",
          "detail": "Visa already issued for the onward country."
        },
        {
          "name": "Driving documents (overland)",
          "detail": "Driving licence and vehicle documents if transiting in your own vehicle."
        }
      ],
      "Tourist Visa B12": [
        {
          "name": "Tour operator visa support",
          "detail": "Visa support number registered with the MIA by a Kazakh tour operator or host."
        }
      ],
      "Tourist Visa B12 (multiple entry)": [
        {
          "name": "Tour operator visa support",
          "detail": "Visa support number registered with the MIA by a Kazakh tour operator or host, for multiple entry."
        }
      ]
    }
  },
  {
    "slug": "kyrgyzstan",
    "kind": "eVisa",
    "processing": "5 working days standard; 2 business days with the paid expedited option (evisa.e-gov.kg)",
    "types": [
      {
        "name": "Tourist e-Visa (TS)",
        "purpose": "Tourism",
        "fee": {
          "amount": 4503.68,
          "currency": "KGS"
        },
        "validity": "1 month",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "Price shown on evisa.e-gov.kg for Pakistani ordinary passports (about US$51.50). Multiple entry (1 month): KGS 5,404.41 (about US$61.80). Expedited 2-business-day review: KGS 13,511.03 (about US$154.50) single / KGS 16,213.23 (about US$185.40) multiple. Non-refundable, paid by card. Cannot be issued while in Kyrgyzstan."
      },
      {
        "name": "Relatives Visa (RL) - family visit",
        "purpose": "Visiting close relatives",
        "fee": {
          "amount": 4503.68,
          "currency": "KGS"
        },
        "validity": "1 month (single); multiple entry 1-3 months",
        "stay": "Up to 90 days maximum validity",
        "entries": "Single",
        "feeNote": "evisa.e-gov.kg price for Pakistan (about US$51.50, 1 month single). Multiple entry: 1 month KGS 5,404.41, 2 months KGS 6,755.51, 3 months KGS 8,106.62 (about US$61.80 / 77.25 / 92.70). Expedited review costs about 3 times as much."
      },
      {
        "name": "Business e-Visa (B)",
        "purpose": "Negotiations, conferences, meetings, sports events or medical treatment on invitation of a Kyrgyz legal entity (no employment)",
        "fee": {
          "amount": 5404.41,
          "currency": "KGS"
        },
        "validity": "1 month single; multiple entry 1, 2 or 3 months",
        "stay": "Up to 90 days",
        "entries": "Multiple",
        "feeNote": "evisa.e-gov.kg price for Pakistan, multiple entry 1 month (about US$61.80). Single entry 1 month: KGS 4,503.68 (about US$51.50); multiple 2 months KGS 6,755.51 (about US$77.25); 3 months KGS 8,106.62 (about US$92.70). Expedited review costs about 3 times as much."
      },
      {
        "name": "Transit e-Visa (TR)",
        "purpose": "Transit through Kyrgyzstan to a third country",
        "fee": {
          "amount": 2251.84,
          "currency": "KGS"
        },
        "validity": "3 days",
        "stay": "Up to 3 days",
        "entries": "Single",
        "feeNote": "evisa.e-gov.kg price for Pakistan (about US$25.75); expedited KGS 6,755.51 (about US$77.25). No visa is needed if you stay inside the international transit area."
      }
    ],
    "documents": [
      "Pakistani passport valid for at least 6 months after the visa expires, with at least 2 blank pages and no damage or unofficial marks.",
      "Scanned colour copy of the passport bio page.",
      "Recent digital passport-style photo.",
      "Written statement/invitation letter from the Kyrgyz host (tour company for tourist visa, legal entity for business, relative for RL), using the portal's sample format.",
      "Supporting documents in Kyrgyz or Russian, or translated into one of them.",
      "Credit/debit card open to international payments (does not need to be in the applicant's name).",
      "Valid email address to verify the application within 72 hours."
    ],
    "notes": [
      "Pakistani ordinary passport holders are not visa-exempt and must get a visa (e-visa) before travel.",
      "Pakistanis holding a residence card of the UAE, Kuwait, Qatar, Brunei, Oman, Bahrain or Saudi Arabia can use a simplified procedure for a tourist visa of up to 1 month.",
      "Foreigners must register at their place of stay within 5 working days of entry unless exempt.",
      "e-Visa fees are not refunded if the application is refused or contains errors; fill in data exactly as in the passport.",
      "Do not buy air tickets before the e-visa is approved.",
      "Each traveller, including infants, needs a separate e-visa.",
      "Fees are charged in Kyrgyz som; the USD figures shown by the portal vary with the exchange rate."
    ],
    "sources": [
      "https://www.evisa.e-gov.kg/",
      "https://evisa.e-gov.kg/get_information.php?lng=en",
      "https://www.evisa.e-gov.kg/step_1.php?lng=en",
      "https://www.evisa.e-gov.kg/get_information.php?lng=en",
      "https://www.evisa.e-gov.kg/api.php?method=getVisaTypeInfo (Pakistan eligibility response)",
      "https://www.evisa.e-gov.kg/images/turism_ts.pdf",
      "https://www.evisa.e-gov.kg/images/business_b.pdf",
      "https://www.evisa.e-gov.kg/images/grajdanin.pdf",
      "https://24.kg/english/262769_Cabinet_of_Ministers_extends_facilitated_visa_regime_for_11_countries_",
      "https://www.turkestantravel.com/en/visa-regulations-kyrgyzstan/"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "e-visa",
        "name": "Kyrgyz e-Visa (evisa.e-gov.kg)",
        "kind": "eVisa",
        "summary": "Pakistani ordinary passport holders are not visa-free and need a visa before travel. The official e-visa portal accepts Pakistani applications for tourist, relatives, business and transit visas. Each needs a signed statement letter in the portal's format.",
        "requiresAny": [],
        "conditions": [
          "Visa-free regime for Pakistani ordinary passports: no (official portal eligibility check). Service/diplomatic passports: up to 30 days visa-free.",
          "Statement letter: from you (tourist/relatives) or from the inviting Kyrgyz organisation (business/organised tourism), using the portal's sample.",
          "Supporting documents in Kyrgyz or Russian, or translated. The form is filled in English.",
          "Cannot be applied for while inside Kyrgyzstan."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See visa types (charged in KGS by card; non-refundable).",
        "stay": "Tourist up to 30 days; relatives/business up to 90 days; transit 3 days",
        "validity": "1-3 months depending on type",
        "processing": "5 working days (paid 2-business-day option available)",
        "howToApply": "Apply online at www.evisa.e-gov.kg. Verify your email within 72 hours, upload documents, pay by card and print the e-visa."
      },
      {
        "id": "gcc-resident-tourist",
        "name": "Simplified tourist e-visa for holders of a GCC/Brunei resident card",
        "kind": "eVisa",
        "summary": "Pakistanis holding a resident card of the UAE, Kuwait, Qatar, Brunei, Oman, Bahrain or Saudi Arabia can get a tourist visa of up to 1 month through a simplified procedure.",
        "requiresAny": [
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "Valid resident card (temporary residence permit) of the UAE, Kuwait, Qatar, Brunei Darussalam, Oman, Bahrain or Saudi Arabia.",
          "Tourist category only, up to 1 month.",
          "Gulf press says the resident card/Emirates ID should be valid at least 6 months. Not stated on the Kyrgyz portal."
        ],
        "fee": null,
        "feeNote": "Same as Tourist e-Visa (TS).",
        "stay": "Up to 30 days",
        "validity": "1 month",
        "processing": "5 working days",
        "howToApply": "Apply on evisa.e-gov.kg, choosing Pakistan and ordinary passport, and upload your resident card.",
        "documents": [
          {
            "name": "Resident card copy",
            "detail": "Clear scan of the valid GCC/Brunei residence card (e.g. Emirates ID / residence visa)."
          },
          {
            "name": "Passport scan + photo",
            "detail": "Passport valid 6 months beyond the visa, 2 blank pages."
          }
        ]
      },
      {
        "id": "airside-transit",
        "name": "Airside transit (no visa)",
        "kind": "Visa-free",
        "summary": "No visa is needed if you do not leave the international transit area (official e-visa FAQ).",
        "requiresAny": [],
        "conditions": [
          "Must stay in the international transit area."
        ],
        "fee": null,
        "feeNote": "Free",
        "stay": "Airside only",
        "howToApply": "No application."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid at least 6 months after the requested visa expires. At least 2 blank pages. Undamaged, with no unofficial remarks."
          },
          {
            "name": "Passport scan",
            "detail": "Scanned colour copy of the passport bio page, uploaded to the application."
          },
          {
            "name": "Data must match passport",
            "detail": "Any mismatch makes the e-visa invalid or rejected, with no refund."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application (in English)",
            "detail": "Completed on evisa.e-gov.kg. The email verification link is valid for 72 hours."
          },
          {
            "name": "Digital photo",
            "detail": "Recent passport-style digital photo uploaded with the application. The portal does not publish exact specs; use a plain light background, full face."
          },
          {
            "name": "Statement letter",
            "detail": "Signed statement letter addressed to the Consular Department, MFA of the Kyrgyz Republic, in the portal's sample format: your name, citizenship, passport details, visa category/type, period and reason, plus an undertaking to follow the Law 'On External Migration'."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Payment card",
            "detail": "Credit/debit card open to international payments. It need not be in your name. Fee non-refundable."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Do not buy tickets first",
            "detail": "The portal advises buying air tickets only after the e-visa is approved."
          },
          {
            "name": "Registration on arrival",
            "detail": "Register at your place of stay within 5 working days of entry unless exempt."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Separate e-visa for each child",
            "detail": "Every traveller, including infants, needs their own e-visa application."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Translations",
            "detail": "All supporting documents in Kyrgyz or Russian, or translated into one of them."
          },
          {
            "name": "Printed e-visa",
            "detail": "Print the approved e-visa and carry it with your passport."
          }
        ]
      }
    ],
    "typeExtras": {
      "Tourist e-Visa (TS)": [
        {
          "name": "Tourist statement letter",
          "detail": "Either your own statement (sample 'Tourist visa TS' - individual) or a letter on the letterhead of a Kyrgyz tour company confirming the invitation and that it will arrange accommodation and excursions, signed and stamped."
        }
      ],
      "Relatives Visa (RL) - family visit": [
        {
          "name": "Statement letter (individual)",
          "detail": "Statement in the portal's 'citizen' sample stating the family reason. It can be submitted by the relative on your behalf, stating the relationship."
        },
        {
          "name": "Proof of relationship",
          "detail": "e.g. birth/marriage certificate or NADRA FRC, translated into Russian or Kyrgyz."
        },
        {
          "name": "Relative's ID",
          "detail": "Copy of the Kyrgyz relative's passport/ID."
        }
      ],
      "Business e-Visa (B)": [
        {
          "name": "Business statement/invitation letter",
          "detail": "On the Kyrgyz organisation's letterhead, signed by its head and stamped. States the activity (negotiations, conference, meeting, sports event, medical treatment), the duration and that no employment or profit is involved."
        },
        {
          "name": "Company registration of the host",
          "detail": "Registration details of the inviting Kyrgyz legal entity, if requested."
        }
      ],
      "Transit e-Visa (TR)": [
        {
          "name": "Onward ticket and visa",
          "detail": "Ticket leaving Kyrgyzstan within 3 days and visa for the next country if needed."
        }
      ]
    }
  },
  {
    "slug": "morocco",
    "kind": "Embassy visa",
    "processing": "Embassy visa: typically 1-3 weeks (not officially published). Conditional e-visa: about 3 working days standard, longer if security checks are needed",
    "types": [
      {
        "name": "Short-stay Tourist Visa (Embassy)",
        "purpose": "Tourism and leisure",
        "fee": null,
        "validity": "Up to 3 months",
        "stay": "Up to 30 days typically (as granted)",
        "entries": "Single",
        "feeNote": "No official fee schedule found for the Moroccan Embassy in Islamabad. Secondary sources quote about 770 MAD (single entry). Confirm with the Embassy before submission."
      },
      {
        "name": "Family/Friends Visit Visa (Embassy)",
        "purpose": "Visiting relatives or friends living in Morocco",
        "fee": null,
        "validity": "Up to 3 months",
        "stay": "As granted",
        "entries": "Single",
        "feeNote": "Official fee not published online; confirm with the Embassy of Morocco in Islamabad."
      },
      {
        "name": "Business Visa (Embassy)",
        "purpose": "Meetings, conferences and trade visits on invitation of a Moroccan company (no employment)",
        "fee": null,
        "validity": "Up to 3 months (multiple entry possible)",
        "stay": "As granted",
        "entries": "Single",
        "feeNote": "Official fee not published online; confirm with the Embassy. Multiple-entry visas cost more."
      },
      {
        "name": "Conditional e-Visa (acces-maroc.ma)",
        "purpose": "Tourism, family visit or business, for Pakistanis holding a qualifying third-country visa or residence permit",
        "fee": null,
        "validity": "Up to 180 days from issue",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "The fee is shown on acces-maroc.ma only during the application and could not be confirmed officially. Secondary sources cite 770 MAD standard. Eligibility needs a valid multiple-entry, physically stamped visa (Schengen, USA, UK, Canada, Australia, Japan, Ireland, New Zealand) valid at least 90 days, or a residence permit (including UAE) valid at least 180 days. Non-refundable.",
        "processing": "About 3 working days; longer if security checks are needed"
      }
    ],
    "documents": [
      "Pakistani passport valid for at least 6 months beyond the travel date, with at least one blank page.",
      "Completed visa application form (online pre-application through acces-maroc.ma where required) and recent passport-size photos.",
      "Copy of CNIC.",
      "Covering letter addressed to the Embassy stating purpose and dates of travel.",
      "Confirmed return air ticket reservation.",
      "Hotel booking or invitation/host letter with the host's Moroccan ID or residence proof (family visit).",
      "Personal bank statement for recent months showing sufficient funds.",
      "Latest income tax return or NTN certificate; for business people, business profile/registration documents.",
      "For business visa: invitation letter from the Moroccan company.",
      "For e-visa route: copy of the valid qualifying visa or residence permit (Schengen/US/UK/Canada/Australia/Japan/Ireland/NZ visa, or UAE residence)."
    ],
    "notes": [
      "Pakistani ordinary passport holders are not visa-exempt and there is no visa on arrival; apply at the Embassy of Morocco in Islamabad (House 6, Gomal Road, E-7) unless eligible for the conditional e-visa.",
      "The conditional e-visa is only for Pakistanis holding a valid multiple-entry visa or residence permit from the listed countries; electronic visas do not count, only physical stickers or residence cards.",
      "The Embassy may ask for an interview and may refuse without giving reasons.",
      "Fees and checklists are not published on an accessible official Moroccan page; confirm current requirements with the Embassy before submission.",
      "Use only the official portal acces-maroc.ma for e-visa applications; many look-alike sites charge mark-ups."
    ],
    "sources": [
      "https://www.acces-maroc.ma/",
      "https://en.wikipedia.org/wiki/Visa_policy_of_Morocco",
      "https://en.dailypakistan.com.pk/28-Dec-2022/morocco-s-visit-visa-from-pakistan-made-easy-here-is-the-process",
      "https://www.apricottours.pk/morocco-visit-visa-from-pakistan/",
      "https://www.urdupoint.com/travel/visa/morocco.html",
      "https://www.acces-maroc.ma/assets/langues/locale-en.json (official portal eligibility messages)"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "embassy-visa",
        "name": "Visa from the Embassy of Morocco, Islamabad (or Consulate, Karachi)",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders without a qualifying third-country visa or residence permit must get a sticker visa from the Moroccan Embassy in Islamabad or the Consulate in Karachi. There is no visa on arrival.",
        "requiresAny": [],
        "conditions": [
          "No visa on arrival.",
          "The Embassy may call you for an interview and may refuse without giving reasons.",
          "Fees and document lists are not published on an official Moroccan website. Confirm with the Embassy before submitting."
        ],
        "fee": null,
        "main": true,
        "feeNote": "Not officially published (secondary sources: about 770 MAD single entry).",
        "stay": "Up to 30 days typically (as granted)",
        "validity": "Up to 3 months",
        "processing": "About 2-3 weeks (secondary sources)",
        "howToApply": "Submit in person at the Embassy of Morocco, House 6, Gomal Road, E-7, Islamabad (+92 51 265 4744/45), or at the Consulate in Karachi."
      },
      {
        "id": "conditional-evisa",
        "name": "Conditional e-Visa (acces-maroc.ma) for holders of a qualifying visa or residence permit",
        "kind": "eVisa",
        "summary": "Pakistanis holding a valid multiple-entry visa or a residence permit from the Schengen area, the US, UK, Canada, Australia, Japan, Ireland or New Zealand, or a UAE residence permit, can apply online for a single-entry 30-day e-visa.",
        "requiresAny": [
          "US_VISA",
          "UK_VISA",
          "SCHENGEN_VISA",
          "CANADA_VISA",
          "AUSTRALIA_VISA",
          "NZ_VISA",
          "JAPAN_VISA",
          "IRELAND_VISA",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE",
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "The additional visa must be MULTIPLE ENTRY, already in force and valid for more than 90 days (official portal rule).",
          "A residence permit must be valid for more than 180 days (official portal rule).",
          "Only physical visa stickers stamped in the passport or physical residence cards count. Electronic visas (e.g. UK eVisa, ETA/ESTA) do not.",
          "GCC_RESIDENCE: only a UAE residence permit qualifies. Other GCC residence permits do not.",
          "Residence permits from Canada, Australia, Japan, Ireland and NZ also qualify.",
          "Passport valid more than 90 days (official portal rule; 6 months advised).",
          "Your exit date cannot be after the expiry of your passport, residence permit or additional visa."
        ],
        "fee": null,
        "feeNote": "Shown only during the application. Secondary sources cite about 770 MAD (not officially confirmed). Non-refundable.",
        "stay": "Up to 30 days, single entry",
        "validity": "Up to 180 days from issue (shown on the e-visa)",
        "processing": "About 3 working days (secondary). Longer if extra checks are needed.",
        "howToApply": "Apply only at www.acces-maroc.ma. Check eligibility, create an account, upload documents, pay online and print the e-visa (AEVM).",
        "documents": [
          {
            "name": "Passport scan",
            "detail": "Bio page. Passport valid more than 90 days (6 months recommended)."
          },
          {
            "name": "Photo",
            "detail": "Recent digital passport photo uploaded on the portal."
          },
          {
            "name": "Qualifying visa or residence card",
            "detail": "Scan of the physical multiple-entry visa (valid more than 90 days) or residence card (valid more than 180 days), with its number."
          },
          {
            "name": "Hotel booking / host address",
            "detail": "Accommodation details in Morocco."
          },
          {
            "name": "Return ticket",
            "detail": "Booking leaving Morocco within 30 days."
          },
          {
            "name": "Printed e-visa",
            "detail": "Carry it with your passport and the qualifying visa/residence card."
          }
        ]
      },
      {
        "id": "apply-from-country-of-residence",
        "name": "Sticker visa at a Moroccan consulate in your country of residence",
        "kind": "Embassy visa",
        "summary": "Pakistanis legally resident abroad can apply at the Moroccan mission where they live (secondary sources).",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Valid residence permit of the country of application.",
          "Mission-specific requirements apply."
        ],
        "fee": null,
        "feeNote": "As per that mission.",
        "stay": "As granted",
        "validity": "As granted",
        "processing": "As per mission",
        "howToApply": "Contact the Moroccan embassy/consulate in your country of residence."
      },
      {
        "id": "airside-transit",
        "name": "Airside transit (no visa)",
        "kind": "Visa-free",
        "summary": "Airside transit without a visa is generally allowed for up to 24 hours if you do not leave the international zone (secondary source, so check with your airline).",
        "requiresAny": [],
        "conditions": [
          "Do not pass immigration.",
          "Connecting flight within 24 hours."
        ],
        "fee": null,
        "feeNote": "Free",
        "stay": "Airside only",
        "howToApply": "No application."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Original passport",
            "detail": "Biometric passport valid at least 6 months beyond travel, with at least one blank page. Attach previous passports (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "Passport photocopies",
            "detail": "Bio pages plus all pages with visas from other countries, on full uncut A4 sheets (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of the national identity card (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "Family Registration Certificate",
            "detail": "NADRA FRC / birth registration certificate (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Visa application form",
            "detail": "Completed and signed. Details must match the passport (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "Photos",
            "detail": "2-3 recent photos, 4 x 3 cm, white (some sources say white or blue) background (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "Covering letter",
            "detail": "Addressed to the Embassy of the Kingdom of Morocco, Islamabad, stating purpose, dates and itinerary (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statement",
            "detail": "Last 6 months, showing sufficient funds. No official minimum. Agencies suggest about PKR 300,000 (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "Tax documents",
            "detail": "Latest income tax return or NTN certificate (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employment letter",
            "detail": "Job certificate/employer reference letter showing position and salary (salaried) (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "Business proof",
            "detail": "Business profile and registration documents (business owners) (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Flight reservation",
            "detail": "Confirmed return air ticket reservation (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "Hotel booking",
            "detail": "Hotel reservation for the whole stay, or host invitation (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "Travel insurance",
            "detail": "Travel medical insurance for the stay. Listed by some agencies (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter",
            "detail": "From the host in Morocco, attested by Morocco's Ministry of Foreign Affairs, with a copy of the host's Moroccan ID or residence permit (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Fee confirmation",
            "detail": "Confirm the visa fee with the Embassy/Consulate before submitting. The fee is not published officially (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          },
          {
            "name": "Interview",
            "detail": "The Embassy may call you for an interview in Islamabad and can refuse without reasons (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
          }
        ]
      }
    ],
    "typeExtras": {
      "Family/Friends Visit Visa (Embassy)": [
        {
          "name": "Attested invitation from family",
          "detail": "Invitation from the relative in Morocco, attested by the Ministry of Foreign Affairs, African Cooperation and Moroccan Expatriates, with a copy of their CNIE/ID (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
        },
        {
          "name": "Undertaking for costs",
          "detail": "Attested undertaking by the host to cover medical treatment or repatriation if needed (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
        },
        {
          "name": "Relationship proof",
          "detail": "Marriage/birth certificate with Arabic or English translation if in Urdu (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
        }
      ],
      "Business Visa (Embassy)": [
        {
          "name": "Moroccan company invitation",
          "detail": "Letter from the Moroccan company stating the purpose and dates (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
        },
        {
          "name": "Pakistani company documents",
          "detail": "Business profile, registration and NTN (unconfirmed: no official Moroccan checklist is published online; taken from Pakistani travel-agency/press summaries of the Embassy's list)."
        }
      ],
      "Conditional e-Visa (acces-maroc.ma)": [
        {
          "name": "Qualifying visa/residence card",
          "detail": "Physical multiple-entry visa (US, UK, Schengen, Canada, Australia, Japan, Ireland or NZ) valid more than 90 days and already in force, or a residence card from those countries or the UAE valid more than 180 days. E-visas are not accepted."
        },
        {
          "name": "Passport validity",
          "detail": "More than 90 days remaining (official portal rule)."
        }
      ]
    }
  },
  {
    "slug": "malaysia",
    "kind": "eVisa",
    "processing": "2-7 working days (excluding weekends and public holidays); apply at least 2 weeks before travel",
    "types": [
      {
        "name": "eVISA Single Entry (Social Visit)",
        "purpose": "Tourism, visiting family or friends, or attending short social events",
        "fee": {
          "amount": 20,
          "currency": "MYR"
        },
        "validity": "Must be used within the validity printed on the eVISA (reported as up to 3-6 months from issue)",
        "stay": "Up to 30 days per visit, as stated on the eVISA note (not extendable)",
        "entries": "Single",
        "feeNote": "RM20 is the Immigration Department visa fee for Pakistani citizens (single or multiple entry). The eVISA portal also adds an RM105 processing charge, plus a card or e-wallet convenience fee of about 0.8-1.7%, so expect about RM126 in total. The fee is not refunded if the visa is refused.",
        "processing": "2-7 working days"
      },
      {
        "name": "eVISA Multiple Entry",
        "purpose": "Repeat visits; currently limited to business, medical treatment, wedding and fly-cruise travel",
        "fee": {
          "amount": 20,
          "currency": "MYR"
        },
        "validity": "3 to 12 months from issue, depending on approval",
        "stay": "Up to 30 days per entry; extension not allowed",
        "entries": "Multiple",
        "feeNote": "The official IMI fee table lists RM20 for Pakistan for single or multiple entry. The RM105 eVISA processing charge and payment convenience fee are added on top. A secondary source says multiple entry has been limited to business, medical, cruise and wedding trips since 1 September 2026. This was not confirmed on an official page.",
        "processing": "2-7 working days"
      },
      {
        "name": "Transit Visa",
        "purpose": "Leaving the airport while in transit to another country",
        "fee": {
          "amount": 20,
          "currency": "MYR"
        },
        "validity": "As stated on the visa",
        "stay": "Short transit only",
        "entries": "Single",
        "feeNote": "The IMI fee table lists RM20 as the transit visa fee for Pakistan. A visa is not needed if you stay inside the airport and continue on the same flight. Any processing charges if applied through the eVISA portal are extra."
      }
    ],
    "documents": [
      "Passport valid for more than 6 months from the date of travel, with the biodata page scanned.",
      "Recent studio passport photo on a white or blue background.",
      "Confirmed return air ticket.",
      "Proof of paid hotel booking, or the address where you will stay in Malaysia.",
      "Bank statements for the last 3 months showing enough funds for the trip.",
      "If staying with a host: a cover letter with the host's details and a copy of their ID.",
      "Birth certificate for applicants under 18 (or under 12, per some agencies).",
      "For business multiple entry: an invitation or letter from the Malaysian company.",
      "Malaysia Digital Arrival Card (MDAC), free, submitted online within 3 days before arrival."
    ],
    "notes": [
      "Pakistani citizens need a visa for Malaysia and are not eligible for eNTRI, which is only for Indian and Chinese nationals.",
      "You must apply from outside Malaysia through the official portal at malaysiavisa.imi.gov.my.",
      "An eVISA does not allow work, study or journalism.",
      "Approval does not guarantee entry. The immigration officer may ask to see the return ticket, hotel booking and proof of funds at the counter.",
      "Applications not paid or submitted within 7 working days expire. If you miss a document request or interview confirmation by more than 5 days, the application is rejected automatically (per a secondary summary of the portal notice board).",
      "The IMI multiple-entry visa page asks for proof of enough funds and a confirmed return ticket, and says tour groups are not eligible."
    ],
    "sources": [
      "https://www.imi.gov.my/index.php/en/main-services/visa/visa-fees/",
      "https://www.imi.gov.my/index.php/en/main-services/visa/types-of-visas/",
      "https://malaysiavisa.imi.gov.my/evisa/evisa.jsp",
      "https://pakera.pk/malaysia-evisa-pakistan/",
      "https://www.imi.gov.my/index.php/en/main-services/visa/visa-requirement-by-country/",
      "https://malaysiavisa.imi.gov.my/evisa/assets/images/samples/sample-passport-photo-req.png",
      "https://www.kln.gov.my/web/pak_islamabad/requirement_foreigner",
      "https://www.kln.gov.my/web/ind_new-delhi/post/transit-visa",
      "https://thesun.my/news/malaysia-news/news-malaysia-news-126-foreign-nationals-denied-entry-at-klia-for-breaching-entry-rules-oa14724082/"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "malaysia-evisa",
        "name": "Malaysia eVISA (online)",
        "kind": "eVisa",
        "summary": "Pakistani citizens must get a visa before travelling. The only standard route is the online eVISA on the Immigration Department of Malaysia portal.",
        "requiresAny": [],
        "conditions": [
          "Apply from outside Malaysia",
          "Passport must be valid for more than 6 months (the portal rejects passports expiring within 6 months)",
          "Multiple-entry eVISA is for business and other limited purposes, not tour groups"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types: the RM20 Immigration fee, plus the portal's processing charge and a card fee.",
        "stay": "Up to 30 days per visit",
        "validity": "As printed on the eVISA (single entry is normally 3 months from issue)",
        "processing": "2 to 10 working days according to the High Commission in Islamabad; longer if IMI asks for more documents or an interview",
        "howToApply": "Create an account on malaysiavisa.imi.gov.my, upload your photo, passport pages, return ticket and accommodation proof, then pay online. The eVISA is emailed to you; print it."
      },
      {
        "id": "malaysia-airside-transit",
        "name": "Airside transit (no visa)",
        "kind": "Visa-free",
        "summary": "You do not need a Malaysian visa if you stay inside the airport transit area and continue your journey without clearing immigration.",
        "requiresAny": [],
        "conditions": [
          "Stay inside the airport's international transit area; you may not pass immigration",
          "IMI wording: passengers who stay within the airport premises and continue on the same flight do not need a transit visa",
          "The Malaysian High Commission in New Delhi says all flights must be on one booking. Separate tickets that make you collect bags or move between KLIA and klia2 need a visa",
          "To leave the airport, get a Transit Visa or eVISA in advance. Pakistan is not on the current 120-hour Transit Without Visa list, and that facility has been reported as suspended for Pakistani travellers"
        ],
        "fee": {
          "amount": 0,
          "currency": "MYR"
        },
        "feeNote": "No visa fee when you stay airside.",
        "stay": "Airside connection only",
        "howToApply": "Nothing to apply for. Book a through ticket and check with your airline that bags are checked through to the final destination.",
        "documents": [
          {
            "name": "Through ticket",
            "detail": "A confirmed onward flight on the same booking"
          },
          {
            "name": "Visa for final destination",
            "detail": "If your final destination requires one"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid for more than 6 months from the date of travel; the eVISA portal rejects passports expiring within 6 months. Machine-readable Pakistani passport."
          },
          {
            "name": "Passport biodata page scan",
            "detail": "Clear colour scan uploaded to the portal. The system reads the details from it, so it must be uncropped and readable."
          },
          {
            "name": "Last page of passport",
            "detail": "The portal also asks for a scan of the last (observation) page of the passport."
          },
          {
            "name": "Previous passport details",
            "detail": "Give your previous passport number if you have one. If you have no previous passport, enter the current number."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online eVISA application",
            "detail": "Filled in on malaysiavisa.imi.gov.my. If it is not paid and submitted within 7 working days, it expires."
          },
          {
            "name": "Passport photo",
            "detail": "35 x 50 mm, plain white or blue background, full face looking straight ahead with eyes open, face 30-35 mm high, no border or frame. Head covering only for religious reasons. Digital upload of no more than 2 MB. The portal's photo checker rejects blurred, tilted or too-small photos."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "Last 3 months, showing enough funds for the trip. IMI does not publish a minimum balance. Upload it under 'Others' and carry it with you, because KLIA officers turn away travellers without enough funds."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return air ticket",
            "detail": "Confirmed return or onward ticket, uploaded to the portal (return flight upload)."
          },
          {
            "name": "Accommodation proof",
            "detail": "Hotel booking (paid booking advised), or the address and details of your host in Malaysia, uploaded to the portal."
          },
          {
            "name": "Malaysia Digital Arrival Card (MDAC)",
            "detail": "Free online form, submitted within 3 days before arrival."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Host cover letter and ID",
            "detail": "If you stay with a relative or friend: an invitation or cover letter giving the host's name, address and phone, with a copy of their MyKad or passport and pass. This comes from agency checklists and is not on an official IMI checklist."
          },
          {
            "name": "Visa with Reference (sponsored application)",
            "detail": "The portal offers 'Visa with Reference' for applicants with a sponsor in Malaysia, and asks for the sponsor's details."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Birth certificate / FRC",
            "detail": "Agencies ask for a NADRA birth certificate or Family Registration Certificate for children, plus the parents' passport copies. This is not shown on an official IMI checklist."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Further documents or interview",
            "detail": "IMI may ask for more documents or an online interview through your portal account. Respond within the deadline, or the application is rejected (a secondary source gives 5 days)."
          }
        ]
      }
    ],
    "typeExtras": {
      "eVISA Multiple Entry": [
        {
          "name": "Business invitation / company letter",
          "detail": "A letter from the Malaysian company or organisation explaining the purpose of the repeat visits."
        },
        {
          "name": "Proof of sufficient funds",
          "detail": "IMI asks multiple-entry applicants for proof of enough funds for their stay in Malaysia."
        },
        {
          "name": "Confirmed return ticket",
          "detail": "IMI requires a valid, confirmed return ticket. Tour groups are not eligible."
        }
      ],
      "Transit Visa": [
        {
          "name": "Onward ticket",
          "detail": "Confirmed ticket out of Malaysia to a third country."
        },
        {
          "name": "Visa for next destination",
          "detail": "If the onward country requires one."
        }
      ]
    }
  },
  {
    "slug": "thailand",
    "kind": "eVisa",
    "processing": "About 14 working days after the fee is paid and acknowledged by the Embassy",
    "types": [
      {
        "name": "Tourist Visa (TR) - Single Entry",
        "purpose": "Tourism",
        "fee": {
          "amount": 13000,
          "currency": "PKR"
        },
        "validity": "3 months",
        "stay": "Up to 60 days per entry (extendable once by 30 days in Thailand at immigration's discretion)",
        "entries": "Single",
        "feeNote": "Royal Thai Embassy Islamabad fee schedule, effective 15 July 2024. Apply online at thaievisa.go.th and pay in cash at the Embassy Visa Gate (or at the Consulate-General in Karachi, depending on where you live). The fee is not refundable.",
        "processing": "About 14 working days"
      },
      {
        "name": "Tourist Visa (TR) - Multiple Entry",
        "purpose": "Repeat tourism visits",
        "fee": {
          "amount": 65000,
          "currency": "PKR"
        },
        "validity": "6 months",
        "stay": "Up to 60 days per entry",
        "entries": "Multiple",
        "feeNote": "Embassy fee schedule effective 15 July 2024. The bank account must hold more than PKR 650,000 for 6 consecutive months. The fee is not refundable.",
        "processing": "About 14 working days"
      },
      {
        "name": "Non-Immigrant Visa B (Business visit) - Single Entry",
        "purpose": "Business meetings or contacting a private Thai company (not employment)",
        "fee": {
          "amount": 26000,
          "currency": "PKR"
        },
        "validity": "3 months",
        "stay": "Up to 90 days",
        "entries": "Single",
        "feeNote": "Embassy fee schedule effective 15 July 2024. A Non-B multiple-entry visa (1 year) costs PKR 65,000. The fee is not refundable.",
        "processing": "About 14 working days"
      },
      {
        "name": "Transit Visa (TS)",
        "purpose": "Transit through Thailand (needed for layovers over 12 hours or when leaving the airport), or taking part in a sports competition",
        "fee": {
          "amount": 11000,
          "currency": "PKR"
        },
        "validity": "3 months (single), 6 months (double), 9 months (triple)",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "Double transit costs PKR 22,000 and triple transit PKR 33,000 (Embassy PDF). You need a copy of the visa for your onward destination country.",
        "processing": "About 14 working days"
      }
    ],
    "documents": [
      "Online application completed on thaievisa.go.th while you are physically in Pakistan.",
      "Personal cover letter with your name, passport number, purpose of visit and travel dates.",
      "Letter from your employer or your own business giving your position, a no-objection to travel and approved leave dates.",
      "Registration papers of the employing organisation (not needed for government or international organisations).",
      "Two copies of your CNIC.",
      "Two copies of the passport biodata page, plus copies of any previous visas.",
      "Confirmed, non-refundable air ticket.",
      "Hotel booking or other proof of accommodation.",
      "Original bank statement covering at least 1 year, with a certified covering letter from the bank.",
      "For TR multiple entry: a bank balance above PKR 650,000 maintained for 6 consecutive months.",
      "For business (Non-B): invitation letter from the Thai company, its DBD registration certificate (issued within 1 year), company registration papers, recent financial statements and an ID copy of the inviter.",
      "For transit: a copy of the visa for the onward destination and a ticket showing all destinations.",
      "Documents showing you will return to Pakistan, and any other supporting documents.",
      "Thailand Digital Arrival Card (TDAC) completed online before arrival."
    ],
    "notes": [
      "Pakistani passport holders need a visa. Applications go through the Thai e-Visa system (in effect since 1 January 2025), filed with the Royal Thai Embassy Islamabad or the Royal Thai Consulate-General Karachi, depending on where you live.",
      "You must be physically in Pakistan for the whole e-Visa process.",
      "Visa fees are paid in cash at the Embassy Visa Gate on working days, roughly 09:30-13:00 and 14:00-15:30. Fees are not refundable.",
      "Required bank history is long: an original statement covering at least 1 year, and for TR multiple entry a balance above PKR 650,000 for 6 months.",
      "The Destination Thailand Visa (DTV) costs PKR 130,000 at the Islamabad Embassy. It is a long-stay workcation and soft-power-activity visa, not a standard tourist visa, so it is left out of the types above."
    ],
    "sources": [
      "https://islamabad.thaiembassy.org/en/page/consular-and-visa-fees?menu=618424c4aa82a6768e4c2552",
      "https://image.mfa.go.th/mfa/0/eb9u2bRVs7/ค่าธรรมเนียมฝ่ายกงสุล/2567/Consular_Service_Fees_(15-07-24)_1.png",
      "https://islamabad.thaiembassy.org/en/publicservice/65421-tourist-visa",
      "https://image.mfa.go.th/mfa/0/eb9u2bRVs7/ค่าธรรมเนียมฝ่ายกงสุล/2566/Visa_Categories_19-06-23/Tourist_Visa.pdf",
      "https://image.mfa.go.th/mfa/0/eb9u2bRVs7/ค่าธรรมเนียมฝ่ายกงสุล/2566/Visa_Categories_19-06-23/Transit_Visa.pdf",
      "https://image.mfa.go.th/mfa/0/eb9u2bRVs7/ค่าธรรมเนียมฝ่ายกงสุล/2566/Visa_Categories_19-06-23/Non-Immigrant_Visa_–_Business.pdf",
      "https://islamabad.thaiembassy.org/en/content/faqs-on-thailand-s-e-visa",
      "https://www.thaievisa.go.th/",
      "https://image.mfa.go.th/mfa/0/eb9u2bRVs7/VISA/2025/FAQs_on_Thailand_s_e-visa/FAQs_on_Thailand.pdf",
      "https://image.mfa.go.th/mfa/0/TkZZJfspCP/2021/Infographic-Guidelines-for-International-Flight-Transit-Transfer-1.pdf",
      "https://seoul.thaiembassy.org/en/publicservice/travellers-who-wish-to-transit-transfer-at-suvarnnabhumi-international",
      "https://nairobi.thaiembassy.org/th/publicservice/tourist-visa-visa-on-arrival"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "thailand-evisa-pakistan",
        "name": "Thai e-Visa (filed in Pakistan)",
        "kind": "eVisa",
        "summary": "Pakistani citizens need a visa. You apply online on the official Thai e-Visa site, filed with the Royal Thai Embassy in Islamabad or the Consulate-General in Karachi, then pay the fee in cash.",
        "requiresAny": [],
        "conditions": [
          "You must be physically in Pakistan for the whole e-Visa process, and upload proof of your current location",
          "File with the Embassy in Islamabad or the Consulate-General in Karachi, whichever covers where you live",
          "Fake tickets or hotel bookings lead to rejection and possible blacklisting"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types. Islamabad: cash at the Embassy Visa Gate after you submit online. Not refundable.",
        "stay": "Depends on visa type (TR: up to 60 days)",
        "validity": "Depends on visa type",
        "processing": "About 14 working days after the fee is received and acknowledged",
        "howToApply": "Create an account on thaievisa.go.th (one account can file up to 10 family applications), upload the documents, then pay in cash at the Embassy Visa Gate (09:30-13:00 and 14:00-15:30 on working days). The approved e-Visa is emailed to you and must be printed."
      },
      {
        "id": "thailand-evisa-country-of-residence",
        "name": "Thai e-Visa through the Thai mission where you live (Pakistanis resident abroad)",
        "kind": "eVisa",
        "summary": "Pakistanis living in the Gulf, UK, US or EU apply through the same Thai e-Visa site, but to the Royal Thai Embassy or Consulate covering their country of residence.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be physically in that country while applying, and upload proof of residence (for example a residence permit or Emirates ID)",
          "Fees, payment method and checklists are set by that mission and differ from Islamabad's"
        ],
        "fee": null,
        "feeNote": "Set by the Thai mission in the country of residence and paid in local currency.",
        "stay": "Same as the visa type issued",
        "validity": "Same as the visa type issued",
        "processing": "Set by the receiving mission",
        "howToApply": "Apply on thaievisa.go.th and choose the Thai Embassy or Consulate for your country of residence. Follow that mission's own checklist.",
        "documents": [
          {
            "name": "Residence permit",
            "detail": "A valid residence visa or permit for the country you are applying from, as proof of location"
          },
          {
            "name": "Local bank statement and employment letter",
            "detail": "As listed on that mission's checklist"
          }
        ]
      },
      {
        "id": "thailand-airside-transit",
        "name": "Airside transit (no visa)",
        "kind": "Visa-free",
        "summary": "Passengers connecting at Suvarnabhumi or Don Mueang without leaving the international transit area do not need a Thai visa, if the layover is no more than 12 hours.",
        "requiresAny": [],
        "conditions": [
          "Layover of no more than 12 hours, according to the Thai MFA and CAAT transit guidelines",
          "You must stay in the international transit area and not clear immigration",
          "Self-transfer between separate tickets, where you must collect bags, needs a visa",
          "Embassy fee sheet: a layover of more than 12 hours needs a Transit Visa (TS)"
        ],
        "fee": {
          "amount": 0,
          "currency": "THB"
        },
        "feeNote": "No visa fee for airside transit.",
        "stay": "Airside, no more than 12 hours",
        "howToApply": "No application. Book a through ticket with bags checked to the final destination.",
        "documents": [
          {
            "name": "Through ticket",
            "detail": "Onward flight within 12 hours on the same booking"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid passport. Upload the biodata page to the e-Visa system."
          },
          {
            "name": "Passport copies",
            "detail": "Two copies of the passport page showing the holder's details, plus copies of pages with previous visas."
          },
          {
            "name": "CNIC copies",
            "detail": "Two copies of the applicant's CNIC."
          },
          {
            "name": "Proof of current location in Pakistan",
            "detail": "Upload proof that you are in Pakistan, such as a rental agreement, utility bill or Pakistan immigration stamps. Applications without it are rejected."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online e-Visa application",
            "detail": "Filled in on thaievisa.go.th and filed with the Royal Thai Embassy Islamabad or the Consulate-General Karachi."
          },
          {
            "name": "Photo",
            "detail": "Recent passport-size photo taken within the last 6 months, uploaded as JPG or JPEG of up to 3 MB. The Embassy gives no mm size; 35 x 45 mm is the usual Thai format."
          },
          {
            "name": "Personal cover letter",
            "detail": "Giving your name, passport number, purpose of visit, travel dates and other key information."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Original bank statement",
            "detail": "Covering at least 1 year, with a certified covering letter from the bank. For a Tourist multiple-entry visa, the balance must be above PKR 650,000 for 6 consecutive months."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employer or own-business letter",
            "detail": "On letterhead, stating your position, a no-objection to travel and your approved leave dates."
          },
          {
            "name": "Organisation registration papers",
            "detail": "Registration documents of the employer or your own business. Not needed for government or international organisations."
          },
          {
            "name": "Documents showing you will return",
            "detail": "The Embassy asks for 'documents showing the trustworthiness of the applicant', such as property papers, a tax return or family ties."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Air ticket",
            "detail": "A confirmed, non-refundable air ticket, as stated on the Embassy checklist."
          },
          {
            "name": "Accommodation",
            "detail": "Hotel booking or other proof of where you will stay. It must be genuine."
          },
          {
            "name": "Thailand Digital Arrival Card (TDAC)",
            "detail": "Completed online before arrival."
          },
          {
            "name": "Printed e-Visa",
            "detail": "Print the approved e-Visa and show it at check-in and to Thai immigration. The Embassy says mobile or electronic copies are not accepted."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Birth certificate and parental consent",
            "detail": "The Islamabad checklist does not cover children. Other Thai embassies ask for the child's birth certificate and a consent letter signed by both parents when a minor travels without them. Use a NADRA birth certificate or FRC and the parents' CNICs. This is not confirmed for Islamabad."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Other supporting documents",
            "detail": "The Embassy may ask for any other relevant document. Fees are not refunded if you withdraw or are refused."
          }
        ]
      }
    ],
    "typeExtras": {
      "Tourist Visa (TR) - Multiple Entry": [
        {
          "name": "PKR 650,000 balance",
          "detail": "The bank account must hold more than PKR 650,000 for 6 consecutive months."
        }
      ],
      "Non-Immigrant Visa B (Business visit) - Single Entry": [
        {
          "name": "Invitation letter from the Thai company",
          "detail": "Giving the company name, your name and passport number, the purpose and the meeting dates."
        },
        {
          "name": "Certified ID or passport copy of the inviter",
          "detail": "From the person signing the invitation."
        },
        {
          "name": "DBD registration confirmation",
          "detail": "Thai company's registration certificate from the Department of Business Development, issued within the last 1 year."
        },
        {
          "name": "Thai company registration papers",
          "detail": "Company registration documents."
        },
        {
          "name": "Thai company financial statement",
          "detail": "Copy of the company's financial balance for the most recent year."
        }
      ],
      "Transit Visa (TS)": [
        {
          "name": "Visa for destination country",
          "detail": "Copy of the visa for your onward destination."
        },
        {
          "name": "Ticket showing all destinations",
          "detail": "Confirmed, non-refundable ticket covering the full route."
        },
        {
          "name": "Accommodation",
          "detail": "Only if you are staying in Thailand."
        }
      ]
    }
  },
  {
    "slug": "singapore",
    "kind": "Embassy visa",
    "processing": "Usually 3 working days (excluding the day of submission); some cases take longer",
    "types": [
      {
        "name": "Singapore Entry Visa (Social / Tourist Visit)",
        "purpose": "Tourism or visiting family and friends",
        "fee": {
          "amount": 30,
          "currency": "SGD"
        },
        "validity": "As stated on the e-Visa",
        "stay": "Set by the ICA officer on arrival and shown on the electronic Visit Pass (e-Pass); it is not tied to the visa's validity",
        "entries": "Single",
        "feeNote": "ICA visa fee of S$30, not refundable, paid online by Visa or MasterCard. Authorised visa agents or strategic partners charge their own service fees on top, and these are not set by ICA.",
        "processing": "Usually 3 working days"
      },
      {
        "name": "Singapore Entry Visa (Business Visit)",
        "purpose": "Meetings and business discussions on behalf of, or with, a Singapore-registered business (not work)",
        "fee": {
          "amount": 30,
          "currency": "SGD"
        },
        "validity": "As stated on the e-Visa",
        "stay": "Set at entry on the e-Pass",
        "entries": "Single",
        "feeNote": "ICA visa fee of S$30, not refundable. Agent service fees are extra. ICA may issue multiple-journey visas case by case; their fees and validity for Pakistanis were not confirmed on an official page.",
        "processing": "Usually 3 working days"
      }
    ],
    "documents": [
      "Passport valid for at least 6 months from the date of entry.",
      "Form 14A (Application for Entry Visa), signed by the applicant.",
      "One recent colour passport-size photo taken within the last 3 months.",
      "Photocopy of the passport biodata page.",
      "Letter of Introduction (Form V39A) from a local contact in Singapore. The contact must be a Singapore citizen or PR aged 21 or over with Singpass; for a business visit, a Singapore-registered company.",
      "If no local Letter of Introduction is available, an LOI from your embassy may be accepted.",
      "Official English translations of any documents not in English; originals and copies may be requested.",
      "Any other documents ICA asks for, such as bank statements, employment letter, return ticket or hotel booking.",
      "SG Arrival Card submitted online within 3 days before arrival, with a valid email address to receive the e-Pass."
    ],
    "notes": [
      "Pakistani travel document holders need a visa to enter Singapore.",
      "Singapore has no resident embassy in Pakistan; there is an Honorary Consulate-General in Karachi.",
      "Applications are filed through ICA's e-Service by a local contact or strategic partner in Singapore, or through an authorised visa agent appointed by a Singapore Overseas Mission. ICA does not publish a Pakistan-specific list of authorised agents.",
      "Apply no more than 30 days before arrival. ICA does not accept visa applications at immigration counters.",
      "Pakistani nationals are not eligible for the Visa-Free Transit Facility, so a visa is needed to leave the airport.",
      "A visa does not guarantee entry. The ICA officer at the checkpoint decides entry and how long you may stay."
    ],
    "sources": [
      "https://www.ica.gov.sg/enter-transit-depart/entering-singapore/visa_requirements/visa-detail-page/pakistan",
      "https://www.ica.gov.sg/enter-transit-depart/entering-singapore/visa_requirements",
      "https://www.ica.gov.sg/enter-transit-depart/entering-singapore/visa_requirements/apply-for-an-entry-visa",
      "https://karachi.mfa.gov.sg/",
      "https://www.mfa.gov.sg/countries-regions/p/pakistan/travel-page",
      "https://ica.gov.sg/docs/default-source/ica/forms/formv39a.pdf",
      "https://www.ica.gov.sg/docs/default-source/ica/forms/form14a.pdf",
      "https://ask.gov.sg/ica/questions/clos83fvx01lz5k0wkrclrdwg",
      "https://ask.gov.sg/ica/questions/clos83fvy01mj5k0wbi82dvm7",
      "https://www.ica.gov.sg/information-and-e-services/entry-and-departure/entering-singapore/transiting-through-singapore",
      "https://ica.gov.sg/enter-transit-depart/entering-singapore/visa-free-transit-facility",
      "https://abudhabi.mfa.gov.sg/consular-services/"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "singapore-entry-visa-local-contact",
        "name": "Singapore Entry Visa via local contact or authorised agent",
        "kind": "eVisa",
        "summary": "Pakistani passport holders need an entry visa. It is filed online with ICA, either by a local contact in Singapore or by an authorised visa agent or strategic partner, and is issued as an e-Visa.",
        "requiresAny": [],
        "conditions": [
          "Apply no more than 30 days before arrival",
          "ICA does not accept visa applications at immigration counters",
          "Local contact: a Singapore citizen or PR aged 21 or over with Singpass, or, for business visits, a Singapore-registered company",
          "Without a local contact, an LOI from your embassy may be accepted"
        ],
        "fee": null,
        "main": true,
        "feeNote": "S$30 ICA fee (see the visa types). Agent or partner service fees are extra.",
        "stay": "Decided at the checkpoint and shown on the e-Pass",
        "validity": "As stated on the e-Visa",
        "processing": "About 3 working days, excluding the day of submission",
        "howToApply": "Your Singapore contact submits Form 14A and Form V39A through ICA's online system, or a travel agency in Pakistan lodges it through its Singapore-based ICA strategic partner. Print the e-Visa and carry it."
      },
      {
        "id": "singapore-authorised-agent-gcc",
        "name": "Through a Singapore mission's authorised visa agent (Gulf residents)",
        "kind": "eVisa",
        "summary": "Pakistanis living in the Gulf can lodge the same entry visa through the authorised visa agent appointed by the Singapore mission in their country of residence.",
        "requiresAny": [
          "GCC_RESIDENCE"
        ],
        "conditions": [
          "Only where the local Singapore mission has appointed an agent. For example, the Embassy in Abu Dhabi names Omeir Travel Agency and endorses no other agency",
          "The mission itself does not accept visa applications",
          "The same ICA documents and S$30 fee apply"
        ],
        "fee": null,
        "feeNote": "S$30 ICA fee plus the agent's service charge.",
        "stay": "Decided at the checkpoint",
        "validity": "As stated on the e-Visa",
        "processing": "About 3 working days at ICA, plus agent handling time",
        "howToApply": "Submit the documents to the authorised agent named on the Singapore mission's website for your country.",
        "documents": [
          {
            "name": "Residence visa or permit",
            "detail": "Valid residence permit for the Gulf country, such as a UAE residence visa or Emirates ID"
          }
        ]
      },
      {
        "id": "singapore-airside-transit",
        "name": "Airside transit at Changi (no visa)",
        "kind": "Visa-free",
        "summary": "If you connect at Changi without clearing Singapore immigration, you do not need a Singapore visa.",
        "requiresAny": [],
        "conditions": [
          "You must stay in the transit area and not clear arrival immigration",
          "ICA says most passengers arriving on, or connecting to, a low-cost carrier must clear immigration, so they need a visa",
          "Pakistani nationals are not eligible for the 96-hour Visa-Free Transit Facility, so you cannot leave the airport without a visa"
        ],
        "fee": {
          "amount": 0,
          "currency": "SGD"
        },
        "feeNote": "No fee.",
        "stay": "Airside only",
        "howToApply": "No application. Check with your airline that you can stay in the transit area for your connection.",
        "documents": [
          {
            "name": "Through ticket",
            "detail": "Confirmed onward flight"
          },
          {
            "name": "Visa for destination",
            "detail": "If your destination requires one"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid for at least 6 months from the date of entry."
          },
          {
            "name": "Passport biodata page copy",
            "detail": "Photocopy or scan of the biodata page."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Form 14A",
            "detail": "Application for Entry Visa, filled in fully and signed by the applicant. ICA decides the application on the information in this form."
          },
          {
            "name": "Photo",
            "detail": "One recent colour passport-size photo taken within the last 3 months, on a white background with a matt or semi-matt finish. For online submission: JPEG, no more than 60 KB, 400 x 514 pixels."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Form V39A (Letter of Introduction)",
            "detail": "Filled in by the local contact: a Singapore citizen or PR aged 21 or over with Singpass, or a Singapore-registered company. A company's own letter of support can replace V39A if it has the same details."
          },
          {
            "name": "Embassy LOI (no local contact)",
            "detail": "If you cannot get an LOI from a local contact, ICA may accept a Letter of Introduction from your embassy."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "ICA may ask for it case by case. ICA sets no fixed period or minimum. Agencies usually ask for 6 months with a bank letter (not an official requirement)."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employment letter / business proof",
            "detail": "May be requested case by case. Not on the core ICA list for Pakistan."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return ticket and hotel booking",
            "detail": "Not on the core ICA list, but they may be requested and are usually checked at the checkpoint."
          },
          {
            "name": "SG Arrival Card",
            "detail": "Submit online within 3 days before arrival. Use a valid email address, because the e-Pass is sent there."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Translations",
            "detail": "Official English translations of any document not in English. Originals and copies may be requested."
          },
          {
            "name": "Additional documents",
            "detail": "ICA may ask for more documents case by case. A visa does not guarantee entry."
          }
        ]
      }
    ],
    "typeExtras": {
      "Singapore Entry Visa (Business Visit)": [
        {
          "name": "Local contact must be a company",
          "detail": "For business visits, the local contact must act for a Singapore-registered business and fill in the company section of V39A: UEN, signatory's name and NRIC. A company letter of support with the same details is also accepted."
        }
      ],
      "Singapore Entry Visa (Social / Tourist Visit)": [
        {
          "name": "Individual local contact",
          "detail": "A Singapore citizen or PR relative or friend, aged 21 or over with Singpass, fills in the individual section of V39A."
        }
      ]
    }
  },
  {
    "slug": "indonesia",
    "kind": "eVisa",
    "processing": "About 5 working days after the visa fee is paid",
    "types": [
      {
        "name": "C1 Tourism Visitor Visa (Single Entry)",
        "purpose": "Tourism, family or friend visits, attending meetings, exhibitions or conventions, cruise trips",
        "fee": {
          "amount": 1000000,
          "currency": "IDR"
        },
        "validity": "90 days from issue (you must enter within this period)",
        "stay": "Up to 60 days from arrival; can be extended in Indonesia up to 180 days in total",
        "entries": "Single",
        "feeNote": "Government PNBP fee of IDR 1,000,000, with verification costs of IDR 0, per the Directorate General of Immigration. Paid through designated Indonesian banks or channels using the billing code from the evisa.imigrasi.go.id system. Extensions are charged separately in Indonesia.",
        "processing": "About 5 working days"
      },
      {
        "name": "D1 Tourism Visitor Visa (Multiple Entry)",
        "purpose": "Repeat tourism, family visits, MICE events or transit",
        "fee": {
          "amount": 3000000,
          "currency": "IDR"
        },
        "validity": "1, 2 or 5 years",
        "stay": "Up to 60 days per arrival; extendable up to 180 days",
        "entries": "Multiple",
        "feeNote": "IDR 3,000,000 for a 1-year visa, IDR 5,000,000 for 2 years and IDR 10,000,000 for 5 years. Needs an Indonesian sponsor (company, institution or Indonesian family member). Also needs a CV, travel itinerary and a letter from the sponsor explaining the relationship.",
        "processing": "About 5 working days"
      },
      {
        "name": "C2 Business Visitor Visa (Single Entry)",
        "purpose": "Business meetings, negotiations, signing agreements, purchasing or inspecting goods (no work)",
        "fee": {
          "amount": 2000000,
          "currency": "IDR"
        },
        "validity": "90 days from issue",
        "stay": "Up to 60 days; extendable up to 180 days",
        "entries": "Single",
        "feeNote": "IDR 2,000,000 in total: the C2 visa fee of IDR 1,000,000 plus a Verification I fee of IDR 1,000,000. Needs an invitation or letter from an Indonesian government agency or private company.",
        "processing": "About 5 working days"
      },
      {
        "name": "D2 Business Visitor Visa (Multiple Entry)",
        "purpose": "Repeat business visits (meetings, negotiations, purchasing)",
        "fee": {
          "amount": 3000000,
          "currency": "IDR"
        },
        "validity": "1, 2 or 5 years",
        "stay": "Up to 60 days per arrival; extendable up to 180 days",
        "entries": "Multiple",
        "feeNote": "IDR 3,000,000 for 1 year, IDR 5,000,000 for 2 years and IDR 10,000,000 for 5 years. Each also carries a Verification I fee of IDR 1,000,000, so the 1-year visa totals IDR 4,000,000. A sponsor is required.",
        "processing": "About 5 working days"
      }
    ],
    "documents": [
      "Passport valid for at least 6 months.",
      "Recent colour photograph.",
      "Bank statement for the last 3 months, in your name or your sponsor's, showing at least USD 2,000 or the equivalent.",
      "For business visas (C2/D2): an invitation or letter from the Indonesian company or government agency.",
      "For multiple-entry visas (D1/D2): a sponsor letter, a CV and a travel itinerary. For family visits, a letter from the Indonesian spouse or parent plus a family card.",
      "Return or onward ticket and hotel booking are recommended and may be checked at the border.",
      "Arrival declaration completed online through the All Indonesia system before arrival."
    ],
    "notes": [
      "Pakistan is not on Indonesia's visa-free or visa-on-arrival / e-VOA (B1) list, according to secondary sources. Pakistani travellers must get a C-type or D-type visa before departure through evisa.imigrasi.go.id.",
      "Pakistan is not on the calling-visa list, and the official portal shows Pakistan as a selectable nationality. A C1 tourist visa can be applied for without a sponsor.",
      "Visa validity is different from length of stay. A C1 must be used within 90 days of issue.",
      "Visitor visas do not allow selling goods or services or receiving any payment in Indonesia. C1 holders may not appear as speakers at events.",
      "Use only the official portal evisa.imigrasi.go.id. Many look-alike sites charge extra service fees."
    ],
    "sources": [
      "https://www.imigrasi.go.id/wna/daftar-visa-indonesia/C1?lang=en-US",
      "https://www.imigrasi.go.id/wna/daftar-visa-indonesia/D1?lang=en-US",
      "https://www.imigrasi.go.id/wna/daftar-visa-indonesia/C2?lang=en-US",
      "https://www.imigrasi.go.id/wna/daftar-visa-indonesia/D2?lang=en-US",
      "https://evisa.imigrasi.go.id/web/visa-selection",
      "https://e-visa-indonesia.com/blog/indonesia-visa-for-pakistani-citizens/",
      "https://evisa.imigrasi.go.id/",
      "https://www.bal.com/bal-news/pakistan-removed-from-extra-scrutiny-list-for-visa-processing",
      "https://dawn.com/news/1352609/pakistan-removed-from-indonesia-calling-visa-list"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "indonesia-evisa",
        "name": "Indonesian e-Visa (evisa.imigrasi.go.id)",
        "kind": "eVisa",
        "summary": "Pakistani citizens need a visa before travel. The C1 tourist visa and C2 business visa can be applied for online without a sponsor. Multiple-entry D1 and D2 visas need an Indonesian sponsor.",
        "requiresAny": [],
        "conditions": [
          "Pakistan is not eligible for visa-free entry or visa on arrival (secondary sources; the official country lists could not be loaded)",
          "C1 and C2 need no sponsor; D1 and D2 need an Indonesian sponsor",
          "Visa validity is not the same as length of stay. A C1 or C2 must be used within 90 days of issue"
        ],
        "fee": null,
        "main": true,
        "feeNote": "Government PNBP fees are listed under each visa type, paid with the billing code from the system at designated Indonesian banks or channels.",
        "stay": "Up to 60 days per arrival, extendable in Indonesia up to 180 days in total",
        "validity": "C-type: 90 days from issue. D-type: 1, 2 or 5 years",
        "processing": "5 working days after payment is received",
        "howToApply": "Create an account on evisa.imigrasi.go.id, upload the documents, pay with the billing code, and download the e-Visa. Use only the official portal; look-alike sites charge extra."
      },
      {
        "id": "indonesia-embassy-visa",
        "name": "Visa at an Indonesian embassy or consulate",
        "kind": "Embassy visa",
        "summary": "C1 and C2 visas can also be lodged in person at an Indonesian mission (Islamabad, Karachi, or the mission in your Gulf, UK, US or EU country of residence). The officer scans your documents into the same system.",
        "requiresAny": [],
        "conditions": [
          "Applies to the C1 and C2 single-entry visas; D1 and D2 are processed only through the Directorate General of Immigration with a sponsor",
          "Same documents and fees as online"
        ],
        "fee": null,
        "feeNote": "Same PNBP fees as the e-Visa.",
        "stay": "Up to 60 days, extendable",
        "validity": "90 days from issue",
        "processing": "5 working days after payment",
        "howToApply": "Contact the Indonesian Embassy in Islamabad, the Consulate-General in Karachi, or the Indonesian mission where you live, and submit the documents in person."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid for at least 6 months. Upload a scan of the biodata page. Non-national travel documents need 12 months' validity plus a re-entry permit."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application",
            "detail": "Filled in on evisa.imigrasi.go.id. Electronic files must follow the portal's file-format rules."
          },
          {
            "name": "Photo",
            "detail": "Recent colour photograph uploaded as a digital file. The portal gives the format; the official page does not state a size in mm."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "For the last 3 months, in your own name or your sponsor's, showing at least USD 2,000 or the equivalent in another currency."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Return or onward ticket",
            "detail": "Not on the official C1 list for passport holders, but it may be checked at the border. It is mandatory for holders of non-national travel documents."
          },
          {
            "name": "Hotel booking / itinerary",
            "detail": "Recommended for C1. A travel itinerary is required for D1 and D2."
          },
          {
            "name": "All Indonesia arrival declaration",
            "detail": "Filled in online before arrival."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Activities not allowed",
            "detail": "You may not sell goods or services, or receive salary or payment from anyone in Indonesia. C1 holders may not appear as speakers at events."
          }
        ]
      }
    ],
    "typeExtras": {
      "D1 Tourism Visitor Visa (Multiple Entry)": [
        {
          "name": "Sponsor",
          "detail": "An Indonesian sponsor (company, institution or Indonesian family member) must file the application from their evisa.imigrasi.go.id account."
        },
        {
          "name": "Sponsor letter",
          "detail": "A letter from a government agency or private institution explaining its connection with you, or a letter from your Indonesian spouse or parent explaining the family tie and your planned activities, with their family card (Kartu Keluarga) or an equivalent document."
        },
        {
          "name": "Curriculum vitae",
          "detail": "Your CV."
        },
        {
          "name": "Travel itinerary",
          "detail": "Planned itinerary for your visits."
        }
      ],
      "C2 Business Visitor Visa (Single Entry)": [
        {
          "name": "Business invitation / letter",
          "detail": "A statement, invitation or letter from an Indonesian government agency or private company explaining its association with you."
        }
      ],
      "D2 Business Visitor Visa (Multiple Entry)": [
        {
          "name": "Sponsor",
          "detail": "An Indonesian sponsor must file the application."
        },
        {
          "name": "Sponsor letter",
          "detail": "A letter from the government agency or private company explaining its connection with you, or a family letter with the family card."
        },
        {
          "name": "Curriculum vitae",
          "detail": "Your CV."
        },
        {
          "name": "Travel itinerary",
          "detail": "Planned itinerary."
        }
      ]
    }
  },
  {
    "slug": "vietnam",
    "kind": "eVisa",
    "processing": "About 3 working days (no official express service)",
    "types": [
      {
        "name": "E-Visa Single Entry",
        "purpose": "Tourism, family visits or short business trips (meetings, trade fairs, conferences)",
        "fee": {
          "amount": 25,
          "currency": "USD"
        },
        "validity": "Up to 90 days",
        "stay": "Up to 90 days, within the e-visa validity",
        "entries": "Single",
        "feeNote": "Government fee of USD 25, paid online on evisa.gov.vn (fee rates under Circular 28/2026/TT-BTC, effective 1 April 2026). Not refundable if the visa is refused. Unofficial agent sites charge extra.",
        "processing": "About 3 working days"
      },
      {
        "name": "E-Visa Multiple Entry",
        "purpose": "Several trips into Vietnam, for tourism or business visits",
        "fee": {
          "amount": 50,
          "currency": "USD"
        },
        "validity": "Up to 90 days",
        "stay": "Up to 90 days in total, within the e-visa validity",
        "entries": "Multiple",
        "feeNote": "Government fee of USD 50, paid online. Not refundable.",
        "processing": "About 3 working days"
      }
    ],
    "documents": [
      "Passport valid for at least 30 days beyond the e-visa end date (6 months recommended).",
      "Scan of the passport biodata page.",
      "Recent portrait photo, 4x6 cm, white background, no glasses.",
      "Online form on evisa.gov.vn with intended entry and exit dates and the exact border gate or airport you will use.",
      "International card (Visa or Mastercard) to pay online.",
      "Temporary address in Vietnam (hotel) and trip details.",
      "Children under 14 must travel with a parent or guardian."
    ],
    "notes": [
      "Since Law 23/2023/QH15 took effect on 15 August 2023, citizens of all countries, including Pakistan, can apply for the e-visa. Some older agency pages wrongly say Pakistanis cannot.",
      "Visa on arrival is not available in general. It is only possible with a pre-approval obtained by a Vietnamese sponsor.",
      "You must enter and exit through one of the designated international border gates listed on the e-visa portal.",
      "Phu Quoc island allows visa-free stays of up to 30 days when arriving directly by international flight, but going on to the mainland needs an e-visa.",
      "The e-visa cannot be used for work or study, which need sponsor-requested visas.",
      "Approval is at the immigration department's discretion and does not guarantee entry."
    ],
    "sources": [
      "https://evisa.gov.vn/",
      "https://en.baochinhphu.vn/understanding-viet-nams-e-visa-111250218154519057.htm",
      "https://en.baochinhphu.vn/renewed-fees-on-entry-exit-transit-residence-in-viet-nam-111260401112530125.htm",
      "https://thuvienphapluat.vn/van-ban/EN/Thue-Phi-Le-Phi/Circular-28-2026-TT-BTC-fee-amounts-collection-in-the-field-of-exit-entry-transit-and-residence-in-Vietnam/701240/tieng-anh.aspx",
      "https://www.vietnamtourism.com/en/visa/pakistan",
      "https://en.vietnamplus.vn/visa-exemption-means-international-tourists-can-visit-phu-quoc-for-up-to-30-days-post250328.vnp",
      "https://www.vietnamairlines.com/gb/en/plan-book/travel/travel-guide/phu-quoc-vietnam-visa",
      "https://www.vietnamtourism.com/en/visa/photo"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "vietnam-evisa",
        "name": "Vietnam e-Visa",
        "kind": "eVisa",
        "summary": "Since 15 August 2023, citizens of every country, including Pakistan, can apply online for a Vietnam e-Visa of up to 90 days, single or multiple entry.",
        "requiresAny": [],
        "conditions": [
          "Enter and leave only through the border gates named on the e-Visa portal",
          "Apply only on the official evisa.gov.vn site"
        ],
        "fee": null,
        "main": true,
        "feeNote": "USD 25 single entry or USD 50 multiple entry (see the visa types), paid online by card. Not refundable.",
        "stay": "Up to 90 days, within the e-Visa validity",
        "validity": "Up to 90 days",
        "processing": "About 3 working days",
        "howToApply": "Fill in the form on evisa.gov.vn, upload your portrait and passport scan, give your entry and exit gates and address in Vietnam, and pay by card. Download and print the e-Visa using your registration code."
      },
      {
        "id": "vietnam-phu-quoc-visa-free",
        "name": "Phu Quoc island visa exemption (30 days)",
        "kind": "Visa-free",
        "summary": "Foreigners who go to Phu Quoc island and stay only there can visit without a visa for up to 30 days. Official Vietnamese state media say this covers all foreigners, so it includes Pakistanis.",
        "requiresAny": [],
        "conditions": [
          "Arrive through a Phu Quoc international gate (Phu Quoc International Airport, Duong Dong Port or Ha Tien), or transit through another Vietnamese international gate staying in its transit area",
          "Stay only on Phu Quoc, for no more than 30 days. Going to mainland Vietnam needs an e-Visa",
          "Return or onward ticket leaving within 30 days. Passport valid for at least 6 months (commonly cited)",
          "Not extendable. Entry is at the border officer's discretion"
        ],
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "feeNote": "No visa fee.",
        "stay": "Up to 30 days, Phu Quoc only",
        "howToApply": "No application. Book a direct international flight to Phu Quoc, or a connection that stays airside, with a return ticket.",
        "documents": [
          {
            "name": "Return or onward ticket",
            "detail": "Leaving Phu Quoc within 30 days"
          },
          {
            "name": "Hotel booking on Phu Quoc",
            "detail": "Recommended"
          }
        ]
      },
      {
        "id": "vietnam-sponsored-visa",
        "name": "Sponsor-approved visa (embassy or on arrival)",
        "kind": "On arrival",
        "summary": "A Vietnamese company or organisation can ask the Immigration Department to approve your visa. You then collect the visa at a Vietnamese embassy or, where approved, at an international airport on arrival.",
        "requiresAny": [],
        "conditions": [
          "Needs a sponsoring agency, organisation or company in Vietnam, which files the request with the Immigration Department",
          "Visa on arrival is only possible with this pre-approval. There is no general visa on arrival for Pakistanis",
          "Mainly used for business visits and invited delegations"
        ],
        "fee": null,
        "feeNote": "Visa stamping fees follow Circular 28/2026/TT-BTC. The sponsor or agent may charge for the approval letter. The exact fee for this route was not confirmed.",
        "stay": "As approved",
        "validity": "As approved",
        "processing": "Depends on the sponsor's request to the Immigration Department",
        "howToApply": "Your Vietnamese host company applies to the Immigration Department. You receive an approval letter and present it with your passport and photo at the embassy or the airport visa counter.",
        "documents": [
          {
            "name": "Immigration Department approval letter",
            "detail": "Obtained by your Vietnamese sponsor"
          },
          {
            "name": "Entry and exit form and photo",
            "detail": "Filled in at the embassy or the airport counter"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid for at least 30 days beyond the e-Visa's end date (6 months recommended), with blank pages."
          },
          {
            "name": "Passport biodata page scan",
            "detail": "Full, uncropped scan with the machine-readable lines readable. Upload it as an image file."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online e-Visa form",
            "detail": "Filled in on evisa.gov.vn: intended entry and exit dates, the exact entry and exit border gates or airports, purpose, and your address in Vietnam."
          },
          {
            "name": "Portrait photo",
            "detail": "4 x 6 cm, straight-on face, plain white background, no glasses. Must be a different file from the passport scan. These specs come from the portal and secondary guides."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Means of payment",
            "detail": "International Visa or Mastercard to pay the e-Visa fee online."
          },
          {
            "name": "Proof of funds",
            "detail": "Not uploaded with the e-Visa, but immigration may ask for it on arrival. Carry a recent bank statement (advisory)."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Temporary address in Vietnam",
            "detail": "Hotel name and address, entered in the form."
          },
          {
            "name": "Return ticket and hotel booking",
            "detail": "Not part of the e-Visa upload, but carry them for the border check (advisory)."
          },
          {
            "name": "Printed e-Visa",
            "detail": "Print the e-Visa and carry it with your passport."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Separate e-Visa per child",
            "detail": "Each child needs their own e-Visa application. Children under 14 must travel with a parent or guardian."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Purpose limits",
            "detail": "The e-Visa is for tourism and short business visits; it cannot be used for work or study."
          }
        ]
      }
    ],
    "typeExtras": {
      "E-Visa Single Entry": [
        {
          "name": "Business invitation (if a business visit)",
          "detail": "If your purpose is meetings or a trade fair, enter the Vietnamese host company's details. An invitation letter is advisable to carry."
        }
      ],
      "E-Visa Multiple Entry": [
        {
          "name": "Dates and gates for the whole period",
          "detail": "List the full validity period. You must use the gates entered for entry and exit."
        }
      ]
    }
  },
  {
    "slug": "cambodia",
    "kind": "eVisa",
    "processing": "About 3 working days",
    "types": [
      {
        "name": "e-Visa T (Tourist)",
        "purpose": "Tourism",
        "fee": {
          "amount": 30,
          "currency": "USD"
        },
        "validity": "3 months from issue",
        "stay": "Up to 30 days",
        "entries": "Single",
        "feeNote": "Royal Government of Cambodia cut the fee from USD 36 to USD 30 from 1 January 2025, and USD 30 is reported as all-inclusive. evisa.gov.kh could not be opened to confirm whether any processing or card charge is added at payment.",
        "processing": "About 3 working days"
      },
      {
        "name": "e-Visa E (Ordinary / Business)",
        "purpose": "Business visits",
        "fee": {
          "amount": 35,
          "currency": "USD"
        },
        "validity": "3 months from issue",
        "stay": "Up to 30 days (extendable in Cambodia)",
        "entries": "Single",
        "feeNote": "Reduced from USD 42 to USD 35 from 1 January 2025 (government announcement as reported). Not confirmed directly on evisa.gov.kh.",
        "processing": "About 3 working days"
      }
    ],
    "documents": [
      "Passport valid for at least 6 months from the date of entry.",
      "Recent passport-style photo (digital, JPEG).",
      "Online application and card payment on evisa.gov.kh.",
      "Address of your hotel in Cambodia and planned arrival date.",
      "Return or onward air ticket, hotel booking and bank statement, which agents recommend carrying for the border.",
      "Cambodia e-Arrival card completed online before arrival."
    ],
    "notes": [
      "Several travel sources list Pakistan among nationalities that must arrange a Cambodian visa in advance (no visa on arrival). Pakistani travellers should get the e-Visa before travel. Other sources say any nationality can get a visa on arrival, so do not rely on it.",
      "Apply only on the official portal evisa.gov.kh. Many look-alike sites charge much higher fees.",
      "Cambodia has no resident embassy in Pakistan, so the e-Visa is the practical route.",
      "Check that your planned entry point accepts the e-Visa (the main international airports and listed land borders)."
    ],
    "sources": [
      "https://www.evisa.gov.kh/",
      "https://www.tourismcambodia.com/news/localnews/28166/royal-government-of-cambodia-reduce-e-visa-fees.htm",
      "https://kpmg.com/kh/en/home/insights/2025/01/technical-update.html",
      "https://mekongtourism.org/cambodia-reducing-e-visa-fees-to-boost-tourism-in-2025/",
      "https://www.intrepidtravel.com/au/cambodia/do-you-need-a-visa-for-cambodia",
      "https://en.wikipedia.org/wiki/Visa_policy_of_Cambodia",
      "https://arrival.gov.kh/",
      "https://www.visatraveler.com/visa/cambodia/evisa/",
      "https://www.gov.uk/foreign-travel-advice/cambodia/entry-requirements",
      "https://www.lonelyplanet.com/articles/visa-requirements-for-cambodia",
      "https://www.trips.pk/visa/cambodia"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "cambodia-evisa",
        "name": "Cambodia e-Visa",
        "kind": "eVisa",
        "summary": "Pakistani travellers should get the Cambodia e-Visa online before travel. Cambodia has no embassy in Pakistan, and visa on arrival for Pakistanis is not reliably confirmed.",
        "requiresAny": [],
        "conditions": [
          "Enter only through ports that accept the e-Visa (the main international airports and listed land borders)",
          "Apply only on evisa.gov.kh; look-alike sites charge much more"
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types (USD 30 tourist, USD 35 business, from 1 January 2025).",
        "stay": "Up to 30 days",
        "validity": "3 months from issue",
        "processing": "About 3 working days",
        "howToApply": "Apply and pay by card on evisa.gov.kh, which can also be reached through the Cambodia e-Arrival system at arrival.gov.kh. The e-Visa is emailed as a PDF. Print it and carry it."
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid for at least 6 months from the date of entry, with a blank page."
          },
          {
            "name": "Passport biodata page scan",
            "detail": "Clear scan of the biodata page, JPG, JPEG or PNG, under 2 MB (secondary sources)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online e-Visa form",
            "detail": "Filled in on evisa.gov.kh, with your planned arrival date and port of entry."
          },
          {
            "name": "Photo",
            "detail": "Recent passport-style colour photo as a digital JPEG or PNG file, plain background, face straight on (secondary sources). The official spec could not be confirmed."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Card payment",
            "detail": "Credit or debit card to pay the fee online."
          },
          {
            "name": "Bank statement",
            "detail": "Not uploaded, but agents advise carrying a recent statement for the border (advisory)."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Hotel address in Cambodia",
            "detail": "Entered in the form."
          },
          {
            "name": "Return or onward ticket",
            "detail": "Carry it for the border (advisory)."
          },
          {
            "name": "Cambodia e-Arrival",
            "detail": "Fill in the e-Arrival form on arrival.gov.kh before arrival (required for air arrivals)."
          },
          {
            "name": "Printed e-Visa",
            "detail": "Print the e-Visa PDF and carry it with your passport."
          }
        ]
      }
    ],
    "typeExtras": {
      "e-Visa E (Ordinary / Business)": [
        {
          "name": "Business purpose details",
          "detail": "Name and address of the Cambodian company you are visiting. An invitation letter is advisable to carry. This is not confirmed as an upload requirement."
        }
      ]
    }
  },
  {
    "slug": "philippines",
    "kind": "eVisa",
    "processing": "About 7-15 working days (agency estimates; the Embassy has not published an official time)",
    "types": [
      {
        "name": "9(a) Temporary Visitor e-Visa - Single Entry",
        "purpose": "Tourism, visiting family or friends, or short business meetings",
        "fee": null,
        "validity": "3 months",
        "stay": "Up to 59 days as authorised on the e-Visa (the e-Visa stay cannot be extended)",
        "entries": "Single",
        "feeNote": "No official Islamabad fee schedule could be confirmed. Pakistani agencies quote PKR 12,000 (and PKR 4,000 extra for express). Many Philippine posts charge USD 30 for single entry, with higher rates for 'restricted' nationals. Pay by direct bank transfer or at the Embassy, as instructed.",
        "processing": "About 7-10 working days (agency estimate)"
      },
      {
        "name": "9(a) Temporary Visitor Visa - Multiple Entry (6 months)",
        "purpose": "Repeat tourism or business visits",
        "fee": null,
        "validity": "6 months",
        "stay": "Up to 59 days per entry",
        "entries": "Multiple",
        "feeNote": "Not confirmed from an official source. Pakistani agencies quote PKR 24,000, and many Philippine posts charge USD 60.",
        "processing": "About 10-15 working days (agency estimate)"
      },
      {
        "name": "9(a) Temporary Visitor Visa - Multiple Entry (1 year)",
        "purpose": "Frequent tourism or business visits",
        "fee": null,
        "validity": "1 year",
        "stay": "Up to 59 days per entry",
        "entries": "Multiple",
        "feeNote": "Not confirmed from an official source. Pakistani agencies quote PKR 36,000, and many Philippine posts charge USD 90.",
        "processing": "About 10-15 working days (agency estimate)"
      }
    ],
    "documents": [
      "Passport valid for at least 6 months beyond the intended stay, plus a copy of the biodata page.",
      "Completed online e-Visa application on evisa.gov.ph with uploaded documents. The Embassy may ask for originals.",
      "Recent passport-size photo on a white background.",
      "Bank statements for the last 6 months, signed and stamped by the bank.",
      "Proof of employment (job letter) or business registration documents.",
      "Copy of your CNIC.",
      "Confirmed round-trip air ticket and travel itinerary.",
      "Hotel booking or an invitation letter from a host in the Philippines.",
      "Family Registration Certificate (FRC) for family or child applicants.",
      "Police character certificate, which agencies often ask for.",
      "eTravel registration on etravel.gov.ph, completed after the e-Visa is issued and within 72 hours before arrival."
    ],
    "notes": [
      "Pakistani passport holders need a visa for the Philippines. Visa on arrival is not available.",
      "The Philippine Embassy in Islamabad launched the e-Visa system for Pakistan on a limited basis on 5 October 2026 and made it fully operational from 1 December 2026. Eligible Pakistan residents now apply online at evisa.gov.ph.",
      "The e-Visa is only for temporary visits. Study, work or other non-tourism travel still needs a regular visa sticker from the Embassy in Islamabad.",
      "The e-Visa cannot be converted to another visa type, and its authorised stay cannot be extended.",
      "Approved e-Visas are not stuck in the passport. Show them on a phone or as a printout.",
      "Fees are not refundable. Each traveller, including children, needs a separate visa."
    ],
    "sources": [
      "https://evisa.gov.ph/",
      "https://pakobserver.net/pakistanis-can-apply-for-philippine-e-visas-online-from-december-1/",
      "https://en.dailypakistan.com.pk/01-Dec-2026/another-country-launches-e-visa-system-in-pakistan",
      "https://www.fm.gov.om/en/60034/",
      "https://www.apricottours.pk/philippines-visit-visa-from-pakistan/",
      "https://philembassy.org.nz/consular/schedule-of-fees",
      "https://evisa.gov.ph/page/policy",
      "https://evisa.gov.ph/frequently-ask-questions"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "philippines-evisa-pakistan",
        "name": "Philippine e-Visa 9(a) through the Embassy in Islamabad",
        "kind": "eVisa",
        "summary": "Pakistan is not on the Philippine visa-free list, so Pakistanis need a 9(a) temporary visitor visa. Since 1 December 2026, residents of Pakistan apply for it online on evisa.gov.ph, processed by the Philippine Embassy in Islamabad.",
        "requiresAny": [],
        "conditions": [
          "Only for temporary visits (tourism, family visits, business). Study or work needs a regular visa sticker from the Embassy",
          "Passport valid for 6 months beyond your departure from the Philippines. Only machine-readable or e-passports are accepted",
          "Pay within 48 hours, or the application must be lodged again",
          "The e-Visa cannot be converted to another visa or extended"
        ],
        "fee": null,
        "main": true,
        "feeNote": "Fees are not officially published for Islamabad (see the visa types). Pay by direct bank transfer, or at the Embassy where applicable. Not refundable.",
        "stay": "Up to 59 days as authorised (not extendable)",
        "validity": "Depends on visa type",
        "processing": "7-12 working days for single entry and 15-21 working days for multiple entry (official e-Visa FAQ)",
        "howToApply": "Register on evisa.gov.ph, fill in the form, upload the documents and pay. Submit originals or attend an interview only if the Embassy asks. The e-Visa is emailed and can be shown on a phone or printed."
      },
      {
        "id": "philippines-evisa-country-of-residence",
        "name": "Philippine visa from the Philippine post where you legally reside",
        "kind": "eVisa",
        "summary": "Pakistanis living in the Gulf, UK, US or EU can apply for the 9(a) visa to the Philippine Embassy or Consulate covering their country of legal residence, online where that post uses the e-Visa system.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Valid residence permit for the country of the Philippine post",
          "The post's own fees and checklist apply. Some posts still issue sticker visas"
        ],
        "fee": null,
        "feeNote": "Set by the receiving Philippine post.",
        "stay": "Up to 59 days as authorised",
        "validity": "As issued",
        "processing": "Set by the receiving post",
        "howToApply": "Apply on evisa.gov.ph and choose the Philippine post for your country of residence, or follow that post's visa instructions.",
        "documents": [
          {
            "name": "Residence permit",
            "detail": "Valid residence visa or permit for the country you apply from"
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Machine-readable or e-passport, valid for at least 6 months beyond your departure from the Philippines. Upload the biodata page."
          },
          {
            "name": "CNIC copy",
            "detail": "Copy of your CNIC. Agencies ask for it; it is not on the DFA minimum list."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online visa application",
            "detail": "Filled in on evisa.gov.ph. Family members (spouse, minor children, parents, siblings) may file for you only if you cannot file yourself, with proof of the relationship."
          },
          {
            "name": "Photo",
            "detail": "Recent passport-size photo uploaded to the portal. DFA does not publish a Pakistan-specific size; agencies say white background."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Proof of financial capacity (any one)",
            "detail": "Bank statement for the latest 6 months, or tax payments; or an employment certificate with salary; or proof of business income; or a sponsor's guarantee letter with the sponsor's proof of funds. Agencies advise a statement signed and stamped by the bank."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Ties to Pakistan (any one)",
            "detail": "Employment certificate, or property documents, showing you will return."
          },
          {
            "name": "Proof of bona fide status",
            "detail": "Documents proving you are a genuine tourist or businessperson."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Flight reservation",
            "detail": "Tickets or a flight reservation for entry and exit (return or onward journey)."
          },
          {
            "name": "Itinerary",
            "detail": "Day-by-day travel plan."
          },
          {
            "name": "Accommodation",
            "detail": "Hotel booking or proof of lodging, such as a host's invitation and address."
          },
          {
            "name": "eTravel registration",
            "detail": "Register on etravel.gov.ph after the e-Visa is issued and within 72 hours before arrival."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Sponsor guarantee letter",
            "detail": "If a relative or friend in the Philippines is paying for or hosting you: a letter of guarantee with the sponsor's proof of financial capacity and proof of lodging."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Parental permission letter",
            "detail": "Required for a minor not travelling with a parent or guardian: a letter of permission from the parent or guardian."
          },
          {
            "name": "Separate visa per child",
            "detail": "Each child needs their own visa. Agencies also ask for the NADRA FRC or birth certificate (not on the DFA list)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Originals or interview on request",
            "detail": "The visa officer may ask for original documents or an interview at the Embassy in Islamabad, and may ask for any extra documents."
          },
          {
            "name": "Police character certificate",
            "detail": "Often requested by agencies. Not on the DFA minimum list."
          }
        ]
      }
    ],
    "typeExtras": {
      "9(a) Temporary Visitor e-Visa - Single Entry": [
        {
          "name": "Business visit (9(a-1)) – business owners",
          "detail": "Invitation from a Philippine government or private entity, or endorsement from a recognised chamber of commerce; proof of business operations or income; business permit, licence or registration; 6-month bank statement or tax payments; hotel booking."
        },
        {
          "name": "Business visit (9(a-1)) – employees",
          "detail": "Certificate of employment at managerial level or above; endorsement letter from your company; employment certificate with salary, or a guarantee letter from the company or sponsor; hotel booking."
        }
      ],
      "9(a) Temporary Visitor Visa - Multiple Entry (6 months)": [
        {
          "name": "Reason for repeat visits",
          "detail": "Documents supporting several visits, such as an ongoing business relationship or family ties. Processing is 15-21 working days."
        }
      ],
      "9(a) Temporary Visitor Visa - Multiple Entry (1 year)": [
        {
          "name": "Reason for repeat visits",
          "detail": "Documents supporting frequent visits. Processing is 15-21 working days."
        }
      ]
    }
  },
  {
    "slug": "uk",
    "kind": "Embassy visa",
    "processing": "Usually within 3 weeks of the biometrics appointment (UKVI standard); priority options may be offered at the visa application centre.",
    "types": [
      {
        "name": "Standard Visitor visa (up to 6 months)",
        "purpose": "Tourism, visiting family or friends, business meetings, short courses and other permitted visitor activities.",
        "fee": {
          "amount": 135,
          "currency": "GBP"
        },
        "validity": "6 months",
        "stay": "Up to 6 months per visit",
        "entries": "Multiple",
        "feeNote": "Home Office fee from 8 April 2026, unchanged in the 8 October 2026 fee table. Visa application centre (VFS) optional services cost extra.",
        "processing": "Usually within 3 weeks"
      },
      {
        "name": "Long-term Standard Visitor visa (2 years)",
        "purpose": "For frequent visitors; same activities as the Standard Visitor visa.",
        "fee": {
          "amount": 506,
          "currency": "GBP"
        },
        "validity": "2 years",
        "stay": "Up to 6 months per visit",
        "entries": "Multiple",
        "feeNote": "Fee not refunded if a shorter visa is granted or the application is refused.",
        "processing": "Usually within 3 weeks"
      },
      {
        "name": "Long-term Standard Visitor visa (5 years)",
        "purpose": "For frequent visitors; same activities as the Standard Visitor visa.",
        "fee": {
          "amount": 903,
          "currency": "GBP"
        },
        "validity": "5 years",
        "stay": "Up to 6 months per visit",
        "entries": "Multiple",
        "feeNote": "Fee not refunded if a shorter visa is granted or the application is refused.",
        "processing": "Usually within 3 weeks"
      },
      {
        "name": "Long-term Standard Visitor visa (10 years)",
        "purpose": "For frequent visitors; same activities as the Standard Visitor visa.",
        "fee": {
          "amount": 1128,
          "currency": "GBP"
        },
        "validity": "10 years",
        "stay": "Up to 6 months per visit",
        "entries": "Multiple",
        "feeNote": "Fee not refunded if a shorter visa is granted or the application is refused.",
        "processing": "Usually within 3 weeks"
      },
      {
        "name": "Direct Airside Transit visa (DATV)",
        "purpose": "Changing flights at a UK airport without passing through UK border control.",
        "fee": {
          "amount": 41.5,
          "currency": "GBP"
        },
        "validity": "Per journey",
        "stay": "Airside only, onward flight the same day",
        "entries": "Single",
        "feeNote": "Pakistan is on the DATV list. Not needed if you hold a valid visa for Australia, Canada, New Zealand or the USA, an EEA/Swiss residence permit, or another listed exemption."
      },
      {
        "name": "Visitor in Transit visa",
        "purpose": "Passing through UK border control in transit to another country.",
        "fee": {
          "amount": 74.5,
          "currency": "GBP"
        },
        "validity": "Per journey",
        "stay": "Up to 48 hours",
        "entries": "Single",
        "feeNote": "Listed as 'Transit visit visa (landside transit)' in the Home Office fee table. Some holders of Australia, Canada, New Zealand or USA visas can transit landside without a visa if leaving by 23:59 the next day."
      }
    ],
    "documents": [
      "Online application on GOV.UK and payment of the visa fee.",
      "Passport valid for the whole stay, with a blank page, plus previous passports.",
      "Biometrics (fingerprints and photo) at a visa application centre in Pakistan; the passport is returned the same day.",
      "Travel dates, UK accommodation details and estimated trip cost.",
      "Proof of funds such as recent personal bank statements.",
      "Proof of employment or business, such as an employer letter or business registration.",
      "Travel history for the past 10 years.",
      "Sponsor or host details and an invitation letter when visiting family or friends.",
      "Certified English translations of any documents not in English or Welsh.",
      "A TB test certificate from an approved clinic in Pakistan only if staying more than 6 months."
    ],
    "notes": [
      "Pakistan is a UK visa national: a visa is needed before travel. The ETA is not available to Pakistani passport holders.",
      "Each visit on a long-term visitor visa can last up to 6 months; repeated long stays can lead to cancellation.",
      "Fees rose on 8 April 2026 (6-month visa £127 to £135); the 8 October 2026 table left visit fees unchanged.",
      "Pakistan is on the Direct Airside Transit Visa list, so even airside transit needs a DATV unless an exemption applies (e.g. a valid US/Canada/Australia/NZ visa)."
    ],
    "sources": [
      "https://www.gov.uk/government/publications/visa-regulations-revised-table/home-office-immigration-and-nationality-fees-8-october-2026",
      "https://www.gov.uk/government/publications/visa-regulations-revised-table/home-office-immigration-and-nationality-fees-8-april-2026",
      "https://www.gov.uk/government/publications/uk-visas-and-immigration-fees",
      "https://www.gov.uk/standard-visitor/apply-standard-visitor-visa",
      "https://www.gov.uk/transit-visa",
      "https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-visitor-visa-national-list",
      "https://assets.publishing.service.gov.uk/media/69c4144a23fcbcd838a6f6be/Transit-v9.pdf",
      "https://assets.publishing.service.gov.uk/media/6a708e7f2d9e185c82e5b444/UK_Visa_requirements_August_2026.pdf",
      "https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk",
      "https://www.gov.uk/government/publications/visitor-visa-guide-to-supporting-documents/guide-to-supporting-documents-visiting-the-uk",
      "https://www.gov.uk/transit-visa/check-if-you-need-a-visa"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "standard-visitor-visa",
        "name": "Standard Visitor visa",
        "kind": "Embassy visa",
        "summary": "Pakistani passport holders need a visitor visa before travelling to the UK. You apply online, then give fingerprints and a photo at a visa application centre.",
        "requiresAny": [],
        "conditions": [
          "Apply online on GOV.UK, no earlier than 3 months before you travel.",
          "If you live in the GCC, the US or the EU, you can apply and give biometrics at the visa application centre in your country of residence. Include proof of legal residence there if your passport does not show it.",
          "The ETA is not open to Pakistani passport holders."
        ],
        "fee": null,
        "main": true,
        "feeNote": "Fees are set by visa length (6 months, 2, 5 or 10 years). See the visa types.",
        "stay": "Up to 6 months per visit",
        "validity": "6 months, or 2, 5 or 10 years for long-term visas",
        "processing": "Usually within 3 weeks after the biometrics appointment",
        "howToApply": "Apply and pay on GOV.UK, then book a biometrics appointment at the visa application centre (VFS Global). Approved visas are issued as an eVisa, which you view in a UKVI account."
      },
      {
        "id": "direct-airside-transit-visa",
        "name": "Direct Airside Transit visa (DATV)",
        "kind": "Embassy visa",
        "summary": "Pakistan is on the UK's airside-transit visa list. You need a DATV to change planes at a UK airport without passing border control, unless you hold one of the exempting documents below.",
        "requiresAny": [],
        "conditions": [
          "Your onward flight must leave from the same airport, and you must stay airside.",
          "You need confirmed onward travel and any visa needed for your destination."
        ],
        "fee": null,
        "feeNote": "See the DATV type for the fee.",
        "stay": "Airside only",
        "validity": "Per journey",
        "processing": "Usually within 3 weeks",
        "howToApply": "Apply online on GOV.UK and give biometrics at a visa application centre.",
        "documents": [
          {
            "name": "Confirmed onward ticket",
            "detail": "Booking showing the connecting flight from the same UK airport."
          },
          {
            "name": "Entry permission for your destination",
            "detail": "A visa or other proof that you can enter the country you are flying to."
          }
        ]
      },
      {
        "id": "airside-transit-without-visa",
        "name": "Airside transit without a visa (DATV exemption)",
        "kind": "Visa-free",
        "summary": "You can change planes airside at a UK airport without a DATV if you hold one of the documents listed in the UK's Passenger Transit Visa Order.",
        "requiresAny": [
          "US_VISA",
          "CANADA_VISA",
          "AUSTRALIA_VISA",
          "NZ_VISA",
          "IRELAND_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "A valid visa for Australia, Canada, New Zealand or the USA counts. You do not have to be travelling to that country.",
          "An expired visa for one of those four countries also counts if you last entered that country on a valid visa less than 6 months ago.",
          "A valid Irish biometric visa counts.",
          "These residence documents count: a valid US green card (I-551), a Canadian PR card issued on or after 28 June 2002, an Australian or New Zealand permanent resident visa, or an EEA or Swiss residence permit in the common format.",
          "A long-stay national (type D) visa from an EEA state or Switzerland counts. An ordinary short-stay Schengen (C) visa is not on the list.",
          "Electronic visas, and printouts of them, are not accepted unless the airline can verify them.",
          "You must stay airside and leave from the same airport."
        ],
        "fee": {
          "amount": 0,
          "currency": "GBP"
        },
        "feeNote": "No UK visa fee.",
        "stay": "Airside only, same-day connection",
        "howToApply": "No application. Carry the exempting document and show it at check-in and at the transfer desk.",
        "documents": [
          {
            "name": "Exempting document (original)",
            "detail": "A physical visa or residence card from the list. eVisas and printouts are not accepted unless the airline can verify them."
          },
          {
            "name": "Onward boarding pass or ticket",
            "detail": "A same-day connecting flight from the same airport."
          }
        ]
      },
      {
        "id": "visitor-in-transit-visa",
        "name": "Visitor in Transit visa (landside, up to 48 hours)",
        "kind": "Embassy visa",
        "summary": "This visa is for passing through UK border control on the way to another country, for example to change airports or collect bags. You must leave within 48 hours.",
        "requiresAny": [],
        "conditions": [
          "You must be genuinely travelling to a country outside the Common Travel Area. Travel to Ireland via the UK needs a Standard Visitor visa.",
          "You need confirmed onward travel within 48 hours and evidence that you can enter your destination.",
          "If you will stay longer than 48 hours, or transit often over 6 months, you need a Standard Visitor visa instead."
        ],
        "fee": null,
        "feeNote": "See the Visitor in Transit visa type for the fee.",
        "stay": "Up to 48 hours",
        "validity": "Per journey",
        "processing": "Usually within 3 weeks",
        "howToApply": "Apply online on GOV.UK and give biometrics at a visa application centre.",
        "documents": [
          {
            "name": "Confirmed onward travel within 48 hours",
            "detail": "Ticket or booking leaving the UK within 48 hours of arrival."
          },
          {
            "name": "Entry permission for your destination",
            "detail": "A visa or residence permit for the country you are going to, if you need one."
          }
        ]
      },
      {
        "id": "landside-transit-without-visa",
        "name": "Transit Without Visa scheme (landside, leave by 23:59 next day)",
        "kind": "Visa-free",
        "summary": "If you hold certain US, Canadian, Australian, New Zealand, Irish or EEA documents, a UK Border Force officer can let you transit landside without a UK visa. You must arrive and leave by air and fly out by 23:59 the day after you arrive.",
        "requiresAny": [
          "US_VISA",
          "CANADA_VISA",
          "AUSTRALIA_VISA",
          "NZ_VISA",
          "IRELAND_VISA",
          "US_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must arrive and leave by air, with a confirmed flight leaving the UK before 23:59 on the day after you arrive.",
          "You must be travelling to or from Australia, Canada, New Zealand or the USA (or on a reasonable route to or from it) and hold a valid visa for that country. If you are coming from one of them, you can instead have entered it on a valid visa less than 6 months ago.",
          "These also qualify: Australian, Canadian (issued after 28 June 2002) or New Zealand permanent residence, a US green card (I-551) issued on or after 21 April 1998, an EEA or Swiss common-format residence permit, or an EEA or Swiss type D visa.",
          "An Irish biometric visa qualifies if you are travelling on to Ireland, or if you are coming from Ireland and were admitted there on it less than 3 months ago.",
          "Electronic visas, including printouts, are not accepted.",
          "The route must be reasonable, and you must be assured of entry to your destination. A Border Force officer decides at the border.",
          "The scheme was dropped from the Immigration Rules by mistake in March 2026. It now runs as a published concession on the same terms (Home Office transit guidance v9, 25 March 2026)."
        ],
        "fee": {
          "amount": 0,
          "currency": "GBP"
        },
        "feeNote": "No UK visa fee.",
        "stay": "Until 23:59 on the day after arrival",
        "processing": "Decided at the UK border",
        "howToApply": "No application. Show the qualifying document and your onward booking to Border Force on arrival.",
        "documents": [
          {
            "name": "Qualifying document (original, physical)",
            "detail": "A valid visa or residence document from the list. Electronic versions are not accepted."
          },
          {
            "name": "Confirmed onward flight",
            "detail": "A booking in your name leaving before 23:59 on the day after arrival."
          },
          {
            "name": "Entry permission for your destination",
            "detail": "A visa or residence permit for the onward country, if one is needed."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Current passport",
            "detail": "Must be valid for the whole of your stay in the UK. Bring the original to the visa application centre; it is returned the same day."
          },
          {
            "name": "Previous passports",
            "detail": "Copies of old passports showing travel to other countries. The online form asks for 10 years of travel history."
          },
          {
            "name": "Proof of legal residence (if applying outside Pakistan)",
            "detail": "For example a GCC residence permit, a US green card or an EU residence card, if your passport does not already show your right to live where you apply."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online visa application",
            "detail": "Completed and paid on GOV.UK, no earlier than 3 months before travel. You give your travel dates, UK address, trip cost, home address, parents' details, income and any criminal or immigration history."
          },
          {
            "name": "Biometrics appointment",
            "detail": "Fingerprints and a digital photo are taken at the visa application centre, so you do not need to bring a printed photo."
          },
          {
            "name": "Appointment confirmation and document upload",
            "detail": "Upload or scan your supporting documents through the visa application centre service before or at the appointment. Where possible, use digital images of originals, not photocopies."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Personal bank statements",
            "detail": "Must clearly show you can access the funds and where the money comes from. Statements or bank letters must be less than 1 year old; recent months are most useful. Credit-card statements and photocopies of bank cards are not useful."
          },
          {
            "name": "Proof of income",
            "detail": "Salary slips or an employer letter confirming salary. Property or rental income documents and tax returns can also help show ties and income."
          },
          {
            "name": "Sponsor's finances (if someone else pays)",
            "detail": "Evidence that the sponsor has enough money for themselves, their dependants and your trip, and what support they give and how. Their utility or council tax bills are not useful."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employer letter",
            "detail": "On company letterhead, stating your role, salary and length of employment, plus employer contact details. It should confirm your approved leave if possible."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Business registration documents or recent invoices. In Pakistan this is typically SECP or chamber registration and NTN or tax records."
          },
          {
            "name": "Students",
            "detail": "A letter from your school or university confirming enrolment and your leave of absence."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Travel dates and planned activities",
            "detail": "Give these in the online form. Hotel and flight bookings are listed by the Home Office as not useful evidence, unless you are transiting."
          },
          {
            "name": "Accommodation details",
            "detail": "Your UK address or host's address. If a host provides accommodation, include their letter (see below)."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter from the host",
            "detail": "Says who you are visiting, your relationship, how long you will stay, and what accommodation or money they provide."
          },
          {
            "name": "Host's UK immigration status",
            "detail": "A copy of the host's British passport, eVisa share code or other residence document."
          },
          {
            "name": "Proof of relationship",
            "detail": "For example a birth certificate, a marriage certificate or a NADRA Family Registration Certificate (FRC), with a certified English translation if it is not in English."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Proof of relationship to a parent or guardian",
            "detail": "Mandatory. A birth certificate, adoption papers or equivalent legal document."
          },
          {
            "name": "Parent's passport copy",
            "detail": "If the parent or guardian is not also applying, a copy of the photo page of their passport showing their signature and passport number."
          },
          {
            "name": "Parental consent letter (if not travelling with a parent)",
            "detail": "Signed by the parent or guardian. It must give consent to the trip, who the child travels with (with that adult's passport number), who will care for the child in the UK, and how the child will travel. The application may be refused without it."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Certified translations",
            "detail": "Every document not in English or Welsh needs a full translation. It must include the translator's confirmation of accuracy, the date, the translator's full name and signature, and contact details. Urdu documents such as NADRA records are included."
          },
          {
            "name": "TB test certificate",
            "detail": "Only if staying more than 6 months. It must come from a Home Office-approved clinic in Pakistan."
          }
        ]
      }
    ],
    "typeExtras": {
      "Standard Visitor visa (up to 6 months)": [
        {
          "name": "Business invitation (business visits)",
          "detail": "A letter from the UK company or event organiser describing the activity, dates, and whether they cover any costs. For intra-company visits, an employer letter confirming the purpose and that client work is not the main purpose."
        },
        {
          "name": "Medical treatment (if visiting for treatment)",
          "detail": "A doctor's letter giving the condition, estimated cost and length of treatment, and where it will happen, plus proof that you can pay."
        }
      ],
      "Long-term Standard Visitor visa (2 years)": [
        {
          "name": "Evidence of a continuing need to visit",
          "detail": "For example regular family visits or repeated business trips, plus a travel history showing previous visits complied with visa conditions. If refused for the long-term visa, the fee is not refunded even if a shorter visa is granted."
        }
      ],
      "Long-term Standard Visitor visa (5 years)": [
        {
          "name": "Evidence of a continuing need to visit",
          "detail": "The same as for the 2-year visa: a record of compliant UK visits and a clear reason for frequent travel."
        }
      ],
      "Long-term Standard Visitor visa (10 years)": [
        {
          "name": "Evidence of a continuing need to visit",
          "detail": "The same as for the 2-year visa: a record of compliant UK visits and a clear reason for frequent travel."
        }
      ],
      "Direct Airside Transit visa (DATV)": [
        {
          "name": "Confirmed onward ticket",
          "detail": "A same-day connecting flight from the same UK airport."
        },
        {
          "name": "Visa or entry permission for your destination",
          "detail": "Proof that you can enter the final country."
        }
      ],
      "Visitor in Transit visa": [
        {
          "name": "Onward travel within 48 hours",
          "detail": "A confirmed booking leaving the UK within 48 hours of arrival."
        },
        {
          "name": "Visa or entry permission for your destination",
          "detail": "Proof that you can enter the final country."
        }
      ]
    }
  },
  {
    "slug": "usa",
    "kind": "Embassy visa",
    "processing": "Interview wait times at Islamabad and Karachi vary and can run to many months; administrative processing after the interview can add weeks.",
    "types": [
      {
        "name": "B1/B2 Visitor visa (business/tourism)",
        "purpose": "Tourism, visiting family or friends, medical treatment, business meetings and conferences.",
        "fee": {
          "amount": 185,
          "currency": "USD"
        },
        "validity": "Up to 60 months (consular officer may issue less)",
        "stay": "Set by CBP at entry, usually up to 6 months",
        "entries": "Multiple",
        "feeNote": "MRV application fee, non-refundable and payable before the interview. No reciprocity issuance fee for Pakistan. A statutory Visa Integrity Fee of at least USD 250 (H.R.1, 2025) is payable at issuance once implemented; official confirmation that it is being collected could not be obtained, so check the US Embassy fee page before travel."
      },
      {
        "name": "C1 Transit visa",
        "purpose": "Immediate and continuous transit through the United States to another country.",
        "fee": {
          "amount": 185,
          "currency": "USD"
        },
        "validity": "Per reciprocity schedule (could not be confirmed)",
        "stay": "Up to 29 days for transit",
        "entries": "Multiple",
        "feeNote": "Same MRV fee as B1/B2. A valid B1/B2 can also be used for transit. The Visa Integrity Fee would also apply once collection starts."
      }
    ],
    "documents": [
      "Online DS-160 form with a photo that meets US requirements, and its confirmation page.",
      "Passport valid for at least 6 months beyond the intended stay, plus old passports.",
      "MRV fee payment receipt and interview appointment confirmation.",
      "In-person interview at the US Embassy Islamabad or Consulate General Karachi, with fingerprints taken.",
      "Evidence of strong ties to Pakistan such as employment, business, property and family.",
      "Financial documents such as bank statements and tax records (NTN), shown if the officer asks.",
      "An invitation letter from the host for family visits, or a letter from a US company for business visits.",
      "A travel itinerary describing the purpose of the trip."
    ],
    "notes": [
      "Most applicants must attend an in-person interview: interview waivers were sharply limited from 2 September 2025.",
      "Apply in Pakistan (country of nationality or residence); applying in third countries is restricted.",
      "Pakistan is not on the 2026 entry-ban proclamation list, so visitor visas are still being issued.",
      "The 2026 immigrant-visa pause that covers Pakistan does not affect B1/B2 visitor visas.",
      "Reported as not included in the visa bond program; recheck before applying.",
      "US government sites (travel.state.gov, pk.usembassy.gov) could not be loaded directly; recheck the current fees and wait times there."
    ],
    "sources": [
      "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html",
      "https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Pakistan.html",
      "https://travel.state.gov/content/travel/en/News/visas-news/niv-fee-increases-to-take-effect-june-17-2023.html",
      "https://gy.usembassy.gov/nonimmigrant-visas/",
      "https://bg.usembassy.gov/wp-content/uploads/sites/231/2026/04/2026-03-30_Schedule-of-Fees-Poster.pdf",
      "https://pk.usembassy.gov/visas/",
      "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html",
      "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html",
      "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/frequently-asked-questions.html",
      "https://pk.usembassy.gov/consular-services-update-april-3-2026/",
      "https://www.dawn.com/news/2020480/pakistan-gets-a-pass-on-new-us-visa-bond-rule",
      "https://www.boundless.com/blog/us-embassy-and-consulate-statuses"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "b1-b2-visitor-visa",
        "name": "B1/B2 visitor visa",
        "kind": "Embassy visa",
        "summary": "Pakistanis need a B1/B2 visa for tourism, family visits or business trips. You fill in the online DS-160 form, pay the fee and attend an in-person interview.",
        "requiresAny": [],
        "conditions": [
          "You must apply in your country of nationality or residence.",
          "Pakistan is not on the visa-bond country list (secondary reports, October 2026)."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the fee. A separate Visa Integrity Fee may be charged when the visa is issued; its collection could not be confirmed officially.",
        "stay": "Set by US border officers at entry, usually up to 6 months",
        "validity": "Up to 60 months, at the consular officer's discretion",
        "processing": "Interview waits in Pakistan are long. Islamabad was reported at about a year ahead in October 2026 (secondary estimate). Some cases need extra administrative processing after the interview.",
        "howToApply": "Complete the DS-160 online, pay the MRV fee and book an interview through the official US visa appointment service for Pakistan. The interview is at the US Embassy in Islamabad or the Consulate General in Karachi."
      },
      {
        "id": "b1-b2-in-country-of-residence",
        "name": "B1/B2 visa applied for in your country of residence",
        "kind": "Embassy visa",
        "summary": "Pakistanis who live legally in another country, such as a GCC state, the UK or an EU country, can apply for the same B1/B2 visa at the US embassy or consulate there instead of in Pakistan.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must be a resident of that country. US rules from September 2025 say visa applicants should apply in their country of nationality or residence.",
          "Bring proof of your residence status, such as a residence permit or Emirates ID."
        ],
        "fee": null,
        "feeNote": "Same MRV fee as the B1/B2 visa.",
        "stay": "Usually up to 6 months per entry",
        "validity": "Up to 60 months",
        "processing": "Depends on wait times at that post",
        "howToApply": "Use the US visa appointment service for that country and attend an interview there.",
        "documents": [
          {
            "name": "Residence permit or visa of the country where you apply",
            "detail": "A valid residence permit, plus an ID card where one is issued, such as an Emirates ID or Saudi Iqama."
          }
        ]
      },
      {
        "id": "c1-transit-visa",
        "name": "C1 transit visa",
        "kind": "Embassy visa",
        "summary": "This visa is for immediate, continuous transit through the US to another country. A valid B1/B2 visa can also be used for transit.",
        "requiresAny": [],
        "conditions": [
          "The US has no transit-without-visa option for Pakistani passport holders. All international passengers pass through US immigration, even when connecting.",
          "You need an onward ticket and any visa needed for your final destination."
        ],
        "fee": null,
        "feeNote": "See the C1 transit visa type for the fee.",
        "stay": "Up to 29 days for transit",
        "validity": "Not confirmed",
        "processing": "Same interview process as the B1/B2 visa",
        "howToApply": "Same process as the B1/B2: DS-160, fee payment and an interview.",
        "documents": [
          {
            "name": "Onward ticket",
            "detail": "Confirmed onward travel out of the US."
          },
          {
            "name": "Visa for your final destination",
            "detail": "If your destination country requires one."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Current passport",
            "detail": "Valid for at least 6 months beyond your intended stay in the US, unless a country-specific agreement exempts you. Must have a blank page."
          },
          {
            "name": "Previous passports",
            "detail": "Bring all old passports, especially any with earlier US visas or other travel."
          },
          {
            "name": "CNIC",
            "detail": "Your Pakistani national ID card. Usual practice for Pakistani applicants; bring it to the interview."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "DS-160 confirmation page",
            "detail": "Print the confirmation page with the barcode from the online nonimmigrant visa application, and keep the application ID."
          },
          {
            "name": "Photo",
            "detail": "Color, 2 x 2 inches (51 x 51 mm), taken within the last 6 months, plain white or off-white background, full face, no glasses (since 1 November 2016), not digitally altered. It is uploaded with the DS-160, and some posts ask for a printed copy."
          },
          {
            "name": "MRV fee receipt and appointment letter",
            "detail": "Proof of payment of the non-refundable application fee and your interview appointment confirmation."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statements",
            "detail": "Recent personal bank statements showing you can pay for the trip. Show them only if the officer asks."
          },
          {
            "name": "Tax records",
            "detail": "Income tax returns or NTN certificate (FBR) showing declared income."
          },
          {
            "name": "Property and assets",
            "detail": "Property documents or other assets that show ties to Pakistan."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employer letter",
            "detail": "On letterhead, stating your position, salary, length of service and approved leave."
          },
          {
            "name": "Business documents (business owners)",
            "detail": "Business registration (SECP, chamber or partnership deed) and business bank statements or tax records."
          },
          {
            "name": "Student documents",
            "detail": "An enrolment letter from your school or university, if applicable."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Trip purpose and itinerary",
            "detail": "A short description of where you will go and why. Do not buy non-refundable tickets before the visa is issued."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter from the host",
            "detail": "Gives the host's name, US address and status (citizen, green card holder or visa holder), your relationship and visit dates. Bring it if you have one; it is not mandatory."
          },
          {
            "name": "Host's status documents (copies)",
            "detail": "A copy of the host's US passport, green card or visa, if you are visiting family."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Birth certificate and B-Form (CRC)",
            "detail": "Proof of the child's relationship to the parents. Usual practice; check the embassy instructions for children's interview attendance."
          },
          {
            "name": "Parents' documents",
            "detail": "Copies of the parents' passports and visas. If one parent is not travelling, a consent letter is advisable (usual practice, not an official list)."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Ties to Pakistan",
            "detail": "Anything showing you will return: family, job, business, property or studies. The interviewing officer assesses this."
          },
          {
            "name": "Social media identifiers",
            "detail": "The DS-160 asks for the social media handles you have used in the last 5 years. Answer completely."
          }
        ]
      }
    ],
    "typeExtras": {
      "B1/B2 Visitor visa (business/tourism)": [
        {
          "name": "Business invitation (B1 trips)",
          "detail": "A letter from the US company or conference organiser describing the purpose, dates and who pays. Add a letter from your Pakistani employer confirming the business trip."
        },
        {
          "name": "Medical treatment (if visiting for treatment)",
          "detail": "A letter from the US doctor or hospital with the diagnosis, treatment plan and estimated cost, plus proof of funds to pay."
        }
      ],
      "C1 Transit visa": [
        {
          "name": "Onward ticket",
          "detail": "A confirmed booking for the onward flight out of the US."
        },
        {
          "name": "Destination visa",
          "detail": "A visa or residence permit for the final country, if needed."
        }
      ]
    }
  },
  {
    "slug": "canada",
    "kind": "Embassy visa",
    "processing": "Varies; check the IRCC processing-times tool for Pakistan (biometrics at VFS Global in Islamabad, Lahore or Karachi; passport sent for visa counterfoil after approval).",
    "types": [
      {
        "name": "Visitor visa (Temporary Resident Visa) - single entry",
        "purpose": "Tourism, visiting family or friends, or business visits.",
        "fee": {
          "amount": 100,
          "currency": "CAD"
        },
        "validity": "Set by the officer (single trip)",
        "stay": "Usually up to 6 months, as set by the border officer",
        "entries": "Single",
        "feeNote": "Plus mandatory biometrics fee CAD 85 per person (CAD 170 maximum for a family applying together). Family maximum processing fee CAD 500 for 5 or more people."
      },
      {
        "name": "Visitor visa (Temporary Resident Visa) - multiple entry",
        "purpose": "Repeat tourism, family visits or business trips.",
        "fee": {
          "amount": 100,
          "currency": "CAD"
        },
        "validity": "Up to 10 years or until passport/biometrics expiry, whichever is first",
        "stay": "Usually up to 6 months per entry",
        "entries": "Multiple",
        "feeNote": "Same CAD 100 fee as single entry, plus biometrics CAD 85 (family max CAD 170). The officer decides single or multiple entry."
      },
      {
        "name": "Super Visa (parents and grandparents)",
        "purpose": "Long family visits by parents or grandparents of Canadian citizens or permanent residents.",
        "fee": {
          "amount": 100,
          "currency": "CAD"
        },
        "validity": "Up to 10 years",
        "stay": "Up to 5 years per entry",
        "entries": "Multiple",
        "feeNote": "Same CAD 100 visitor visa fee plus CAD 85 biometrics. Private Canadian medical insurance and proof of the host's minimum income are required."
      },
      {
        "name": "Transit visa",
        "purpose": "Connecting between international flights at a Canadian airport.",
        "fee": {
          "amount": 0,
          "currency": "CAD"
        },
        "validity": "Per journey",
        "stay": "48 hours or less, airport only",
        "entries": "Single",
        "feeNote": "Free, and biometrics for this visa are also free. Can be issued for 1 or 2 entries. A longer stay, or travel by land or sea, needs a visitor visa."
      }
    ],
    "documents": [
      "Online application through the IRCC Portal, paying fees by credit or debit card.",
      "Digital copy of a passport valid at least 6 months beyond the travel date: bio page and all stamped or visa pages.",
      "Biometrics (fingerprints and photo) at a VFS Global centre after receiving the biometric instruction letter.",
      "Travel history evidence, such as previous visas.",
      "Bank statements covering at least the last 6 months.",
      "An employer letter dated within 3 months, or business proof.",
      "A travel itinerary.",
      "For family visits, an invitation letter and proof of relationship to the host.",
      "For minors travelling without both parents, a letter authorising travel.",
      "Any extra documents on the personalised online checklist or requested by the visa office."
    ],
    "notes": [
      "Pakistani passport holders need a visa to visit or transit Canada; the eTA does not apply.",
      "Pakistan is not eligible for Canada's Transit Without Visa program (only China, Indonesia, Philippines, Thailand and Taiwan, with conditions).",
      "Visitors usually get up to 6 months per entry; the border officer can set a shorter stay.",
      "IRCC fee list last modified 25 November 2026; fees unchanged at CAD 100 and biometrics CAD 85."
    ],
    "sources": [
      "https://ircc.canada.ca/english/information/fees/fees.asp",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/apply-visitor-visa.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/transit.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/transit/transit-visa.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/transit/transit-visa/apply.html",
      "https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=420&top=16",
      "https://ircc.canada.ca/english/pdf/kits/forms/IMM5853E.pdf",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/letter-invitation.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa/eligibility.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa/get-documents.html",
      "https://visa.vfsglobal.com/pak/en/can/passport-submission"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "visitor-visa-trv",
        "name": "Visitor visa (Temporary Resident Visa)",
        "kind": "Embassy visa",
        "summary": "Pakistanis need a visitor visa for Canada; the eTA is not open to them. You apply online and give biometrics at a visa application centre. After approval you send in your passport for the visa to be stamped.",
        "requiresAny": [],
        "conditions": [
          "Your passport should be valid for at least 6 months from your travel date.",
          "Pakistanis living in a GCC country apply online in the same way and give biometrics at a VFS centre in that country. Include a copy of your Gulf residence visa if it is not in your current passport."
        ],
        "fee": null,
        "main": true,
        "feeNote": "CAD 100 processing fee plus CAD 85 biometrics. See the visa types.",
        "stay": "Usually up to 6 months, as set by the border officer",
        "validity": "Single or multiple entry; multiple-entry visas run up to 10 years or until the passport expires",
        "processing": "Varies; check the IRCC processing-times tool. Applications filed in Pakistan are handled by the Abu Dhabi visa office.",
        "howToApply": "Apply on the IRCC Portal, pay online, and book biometrics at VFS Global in Islamabad, Lahore or Karachi after you receive the instruction letter. If approved, send your passport with the IRCC passport request letter to VFS."
      },
      {
        "id": "super-visa",
        "name": "Super Visa (parents and grandparents)",
        "kind": "Embassy visa",
        "summary": "This is a long-stay multiple-entry visa for parents and grandparents of Canadian citizens or permanent residents. It allows stays of up to 5 years per entry.",
        "requiresAny": [],
        "conditions": [
          "The host must be your child or grandchild (biological or adopted), aged 18 or over, living in Canada, and a Canadian citizen, permanent resident or registered Indian.",
          "The host must meet the minimum income for the family size (LICO) and sign an invitation letter promising financial support for the whole visit.",
          "You need private health insurance from a Canadian insurer or an approved foreign insurer. It must cover at least CAD 100,000 for emergencies and be valid for at least 1 year from entry.",
          "You need an immigration medical exam.",
          "You must be outside Canada when you apply."
        ],
        "fee": null,
        "feeNote": "Same CAD 100 visa fee plus CAD 85 biometrics.",
        "stay": "Up to 5 years per entry",
        "validity": "Up to 10 years",
        "processing": "Varies",
        "howToApply": "Apply on the IRCC Portal under the super visa option, then give biometrics at VFS Global.",
        "documents": [
          {
            "name": "Invitation letter with promise of financial support",
            "detail": "From the child or grandchild in Canada, listing everyone counted in the family size."
          },
          {
            "name": "Proof of host's income",
            "detail": "Evidence that the host meets the LICO minimum income for their family size."
          },
          {
            "name": "Proof of relationship",
            "detail": "Birth certificates showing the parent or grandparent link to the host."
          },
          {
            "name": "Medical insurance",
            "detail": "Canadian or approved insurer, at least CAD 100,000 coverage, valid at least 1 year from entry."
          },
          {
            "name": "Immigration medical exam",
            "detail": "Done by an IRCC panel physician."
          }
        ]
      },
      {
        "id": "transit-visa",
        "name": "Transit visa (airport connection under 48 hours)",
        "kind": "Embassy visa",
        "summary": "This visa is for connecting between international flights at a Canadian airport within 48 hours. It is free.",
        "requiresAny": [],
        "conditions": [
          "Pakistan is not eligible for Canada's Transit Without Visa program, so a transit visa is needed even to stay airside.",
          "Stays over 48 hours, or travel by land or sea, need a visitor visa."
        ],
        "fee": {
          "amount": 0,
          "currency": "CAD"
        },
        "feeNote": "Free, including biometrics.",
        "stay": "48 hours or less, in the airport",
        "validity": "Per journey (1 or 2 entries)",
        "processing": "Varies",
        "howToApply": "Apply on the IRCC Portal and choose the transit option.",
        "documents": [
          {
            "name": "Onward ticket",
            "detail": "A connecting flight within 48 hours."
          },
          {
            "name": "Visa for your destination",
            "detail": "If needed for the final country."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Current passport (scan)",
            "detail": "Valid for at least 6 months from your travel date, with at least one blank page. Each traveller, including children, needs their own passport."
          },
          {
            "name": "Copies of current and previous passports",
            "detail": "For applications through the Islamabad, Lahore or Karachi visa centres: copies of the bio page and every non-blank page of current and previous passports. Submit a copy for each application even if you also submit the original."
          },
          {
            "name": "Original passport after approval",
            "detail": "Sent to VFS with the IRCC passport request letter so the visa can be stamped in."
          },
          {
            "name": "Gulf residence visa (GCC residents)",
            "detail": "A copy if your latest Gulf residence visa is not in your current passport."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online application (IRCC Portal)",
            "detail": "The visitor visa application with all questions answered. A personalised checklist is generated from your answers."
          },
          {
            "name": "Family Information form (IMM 5645)",
            "detail": "Required if it appears on your checklist. It covers your spouse, parents and children."
          },
          {
            "name": "Schedule 1 (IMM 5257 SCH1)",
            "detail": "Only if you answered yes to any background question on the application form."
          },
          {
            "name": "Biometrics",
            "detail": "Fingerprints and photo at a VFS Global centre after you receive the biometric instruction letter. Book soon after the letter arrives to avoid delays. Valid for 10 years."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statements",
            "detail": "IRCC asks for at least 6 months of account history including balances, showing the bank's name and contact details and your name and address. The Abu Dhabi office checklist asks for at least the last 3 months."
          },
          {
            "name": "Other income proof",
            "detail": "Employment letter, pay slips, pension, investments, property or business registration documents."
          },
          {
            "name": "Sponsor documents (if someone else pays)",
            "detail": "A signed letter from the payer explaining the relationship, a copy of their passport or photo ID, and a bank certificate proving sufficient funds, all dated within 3 months of applying."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employer letter",
            "detail": "Confirms your position, salary, length of service and approved leave. IRCC guidance asks for one dated within 3 months."
          },
          {
            "name": "Business owners / self-employed",
            "detail": "Copies of the company trade licence or registration showing its expiry date and number of shareholders, with an English or French translation, plus personal bank statements for the last 3 months."
          },
          {
            "name": "Students",
            "detail": "An official document confirming your enrolment at an academic institution."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Purpose of travel and itinerary",
            "detail": "How long you will stay and what you will do in Canada, including registrations for any events or programs."
          },
          {
            "name": "Flight itinerary, hotel booking and travel insurance",
            "detail": "Where applicable. Do not buy non-refundable tickets before approval."
          },
          {
            "name": "Travel history",
            "detail": "Copies of previous passports or visas used for travel outside Pakistan in the last 10 years. Recommended."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Letter of invitation",
            "detail": "From the host. About you: name, date of birth, address and phone, relationship, purpose, length of stay, where you will stay and who pays, and departure date. About the host: name, date of birth, Canadian address and phone, job title, status in Canada, and family details."
          },
          {
            "name": "Host's status proof",
            "detail": "A copy of the host's Canadian passport, citizenship certificate, PR card or IMM 1000/5292, or Indian status card."
          },
          {
            "name": "Proof of relationship",
            "detail": "For example a birth certificate, marriage certificate or NADRA FRC, translated into English or French if needed."
          }
        ]
      },
      {
        "group": "Minors (under 18)",
        "items": [
          {
            "name": "Consent letter from the non-travelling parent",
            "detail": "Required if the child travels alone or with only one parent. Attach a copy of that parent's ID showing their signature, such as the passport bio and signature pages."
          },
          {
            "name": "Proof of custody",
            "detail": "Where applicable, instead of or as well as the consent letter."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Certified translations",
            "detail": "Required for every document not in English or French."
          }
        ]
      }
    ],
    "typeExtras": {
      "Super Visa (parents and grandparents)": [
        {
          "name": "Invitation letter with promise of financial support",
          "detail": "Must also list the people counted in the host's family size."
        },
        {
          "name": "Host's minimum income proof",
          "detail": "Proof that the host's income meets the LICO minimum for their family size, using the documents IRCC specifies (for example a CRA notice of assessment)."
        },
        {
          "name": "Private medical insurance",
          "detail": "From a Canadian insurer or an approved foreign insurer, at least CAD 100,000 emergency coverage, valid at least 1 year from entry."
        },
        {
          "name": "Immigration medical exam",
          "detail": "Done by an IRCC panel physician in Pakistan."
        },
        {
          "name": "Proof of parent or grandparent relationship",
          "detail": "Birth certificates linking you to the host."
        }
      ],
      "Transit visa": [
        {
          "name": "Onward ticket within 48 hours",
          "detail": "A confirmed international connecting flight."
        },
        {
          "name": "Visa for your destination",
          "detail": "If needed."
        }
      ],
      "Visitor visa (Temporary Resident Visa) - single entry": [
        {
          "name": "Business visit documents (if travelling for business)",
          "detail": "Letters from your employer and the Canadian host company outlining the purpose of the visit and who pays the travel costs."
        }
      ],
      "Visitor visa (Temporary Resident Visa) - multiple entry": [
        {
          "name": "Business visit documents (if travelling for business)",
          "detail": "Letters from your employer and the Canadian host company outlining the purpose of the visit and who pays the travel costs."
        }
      ]
    }
  },
  {
    "slug": "mexico",
    "kind": "Embassy visa",
    "processing": "Official target is 10 working days after the consular interview. There is no Mexican visa-issuing office in Pakistan: the Embassy of Mexico in Tehran covers Pakistan, and honorary consuls in Karachi and Lahore cannot issue visas.",
    "types": [
      {
        "name": "Visitor visa without permission to work (Visa de Visitante sin permiso para realizar actividades remuneradas)",
        "purpose": "Tourism, family visits, business meetings or transit without paid activity in Mexico.",
        "fee": {
          "amount": 56,
          "currency": "USD"
        },
        "validity": "Usually 180 days for entry",
        "stay": "Up to 180 days, as set by immigration at entry",
        "entries": "Single",
        "feeNote": "2026 consular fee for ordinary visas under the Ley Federal de Derechos, paid in local currency at the consulate. A 2027 fee law approved by the Chamber of Deputies in October 2026 may change visa fees from January 2027. Mexico also charges a separate entry fee (Derecho de Estancia, about MXN 983 in 2026), usually included in the air ticket.",
        "processing": "10 working days (official)"
      },
      {
        "name": "Long-term visitor visa without permission to work (10 years)",
        "purpose": "Frequent visitors for tourism, family or business.",
        "fee": {
          "amount": 54,
          "currency": "USD"
        },
        "validity": "Up to 10 years",
        "stay": "Up to 180 days per entry",
        "entries": "Multiple",
        "feeNote": "2026 Ley Federal de Derechos fee; eligibility is at the consul's discretion."
      }
    ],
    "documents": [
      "Valid passport (original) and a completed visa application form.",
      "Consular appointment booked through the MiConsulado (citas.sre.gob.mx) system, and a personal interview.",
      "Proof of legal stay in the country of application if applying outside Pakistan.",
      "Proof of financial solvency: recent bank or investment statements with the required average balance, or proof of employment and income.",
      "Recent passport-size photograph.",
      "Payment of the consular fee.",
      "Supporting documents such as a return ticket, itinerary, hotel booking or invitation letter, if requested."
    ],
    "notes": [
      "Pakistani citizens holding a valid US, Canada, UK, Japan or Schengen visa, or permanent residence in those countries or the Pacific Alliance, can enter Mexico as visitors without a Mexican visa, for up to 180 days.",
      "A visa does not guarantee entry; the immigration officer at the port of entry decides and sets the length of stay (1 to 180 days).",
      "Mexico has no embassy in Islamabad. The Embassy of Mexico in Iran has jurisdiction over Pakistan, so apply there or at a Mexican consulate in a country where you hold legal residence.",
      "Mexico's own visa-information pages (embamex, portales.sre.gob.mx) were blocked by a bot check; confirm the current appointment route directly."
    ],
    "sources": [
      "https://www.gob.mx/public/tramites/detalleTramite.xhtml?homoclave=SRE-01-031",
      "https://consulmex.sre.gob.mx/sanjose/images/PDFs/2026/LFD_2026.pdf",
      "https://www.gob.mx/sre/acciones-y-programas/visas-para-extranjeros-8036",
      "https://portales.sre.gob.mx/guiadeviaje/103-ficha-de-paises/390-pakistan",
      "https://embamex.sre.gob.mx/iran/index.php/en/honorary-consul",
      "https://pakobserver.net/mexico-shares-official-visit-visa-requirements-for-pakistani-citizens/",
      "https://consulmex.sre.gob.mx/sandiego/images/visasespanol2026/1b_Turista_-_Solvencia_economica.pdf",
      "https://embamex.sre.gob.mx/iran/index.php/en/visas",
      "https://embamex.sre.gob.mx/iran/index.php/en/legalization",
      "https://embamex.sre.gob.mx/iran/index.php/en/alertas-de-viaje",
      "https://consulmex.sre.gob.mx/guangzhou/index.php/avisos/659-visas-y-permisos-de-residencia-de-otros-paises-para-entrar-a-mexico",
      "https://embamex.sre.gob.mx/serbia/index.php/consular/traveling-to-mexico",
      "https://embamex.sre.gob.mx/suecia/index.php/en/travel-to-mexico/visa-information/exemption-from-the-mexican-visa",
      "https://consulmex.sre.gob.mx/delrio/index.php/servicios-para-extranjeros/visas"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "visitor-visa-embassy",
        "name": "Visitor visa without permission to work",
        "kind": "Embassy visa",
        "summary": "Pakistanis without a qualifying US, UK, Canadian, Japanese or Schengen visa or residence need a Mexican visitor visa. Mexico has no visa-issuing office in Pakistan; the Embassy of Mexico in Tehran covers Pakistan.",
        "requiresAny": [],
        "conditions": [
          "You must attend in person at the embassy for fingerprints, a photo and an interview. The interview is held in Spanish or English.",
          "The honorary consuls in Karachi and Lahore cannot issue visas.",
          "The Embassy of Mexico in Iran's travel alert (March 2026) advises against non-essential travel to Iran, so check that visa services are open before you plan."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types for the fee: USD 56 in cash, non-refundable, under the 2026 fee law.",
        "stay": "Up to 180 days, as set by immigration at entry",
        "validity": "Usually 180 days to enter; up to 10 years for the long-term visa",
        "processing": "1 to 10 working days after the interview (official target)",
        "howToApply": "Book an appointment through MiConsulado (citas.sre.gob.mx) with the Embassy of Mexico in Tehran, then attend with original documents. Book only once you have every document, because the fee is charged before review."
      },
      {
        "id": "visa-free-with-us-uk-canada-japan-schengen-visa",
        "name": "Visa-free entry with a valid US, UK, Canadian, Japanese or Schengen visa",
        "kind": "Visa-free",
        "summary": "If you hold a valid US, UK, Canadian, Japanese or Schengen visa, you can enter Mexico for tourism, business or transit without a Mexican visa, for up to 180 days.",
        "requiresAny": [
          "US_VISA",
          "UK_VISA",
          "CANADA_VISA",
          "JAPAN_VISA",
          "SCHENGEN_VISA"
        ],
        "conditions": [
          "The visa must be valid and multiple-entry. Mexican consular pages describe it as 'valid and multiple entries'.",
          "Some consulates say the visa must stay valid for your whole stay in Mexico; the safest course is a visa valid beyond your departure date.",
          "Work permits do not count.",
          "Applies to tourism, business and transit only. You cannot do paid work.",
          "The immigration officer at the port of entry checks the document, can refuse entry and sets the length of stay (up to 180 days).",
          "Not confirmed: whether electronic visas, such as a UK eVisa with no sticker, are accepted. Ask the airline or a Mexican consulate before relying on one."
        ],
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "feeNote": "No visa fee. Mexico's non-resident entry fee (Derecho de Estancia), usually included in the air fare, still applies.",
        "stay": "Up to 180 days",
        "howToApply": "No application. Show your passport with the qualifying visa at check-in and to Mexican immigration.",
        "documents": [
          {
            "name": "Passport",
            "detail": "Valid Pakistani passport."
          },
          {
            "name": "Qualifying visa (original, in passport)",
            "detail": "A valid multiple-entry US, UK, Canadian, Japanese or Schengen visa."
          },
          {
            "name": "Return or onward ticket and accommodation details",
            "detail": "Immigration may ask for these, plus proof of funds."
          },
          {
            "name": "Completed FMM / entry form",
            "detail": "The immigration entry record, completed as directed at entry."
          }
        ]
      },
      {
        "id": "visa-free-with-permanent-residence",
        "name": "Visa-free entry with permanent residence in the US, Canada, UK, Japan, Schengen area or Pacific Alliance",
        "kind": "Visa-free",
        "summary": "Permanent residents of the US, Canada, the UK, Japan, a Schengen country, or a Pacific Alliance member (Chile, Colombia or Peru) can visit Mexico without a visa for up to 180 days.",
        "requiresAny": [
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "It must be permanent residence. Mexican consulates state that temporary residence cards do not qualify.",
          "Canadian, Japanese and Pacific Alliance permanent residence also qualify, though no tag covers them here.",
          "For tourism, business or transit only. The immigration officer sets the stay, up to 180 days."
        ],
        "fee": {
          "amount": 0,
          "currency": "USD"
        },
        "feeNote": "No visa fee. The entry fee (Derecho de Estancia) applies.",
        "stay": "Up to 180 days",
        "howToApply": "No application. Show your passport and your permanent residence card at check-in and on arrival.",
        "documents": [
          {
            "name": "Permanent residence card (original)",
            "detail": "For example a US green card, Canadian PR card or UK ILR. It must be permanent, not temporary."
          }
        ]
      },
      {
        "id": "visitor-visa-in-country-of-residence",
        "name": "Visitor visa from a Mexican consulate in your country of residence",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad, for example in the GCC, can apply for the same visitor visa at the Mexican embassy or consulate in that country instead of Tehran.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "You must show proof of legal stay in the country where you apply.",
          "Documents issued outside Mexico and that country may need an apostille and an official Spanish translation, depending on the post."
        ],
        "fee": null,
        "feeNote": "Same consular fee as the visitor visa.",
        "stay": "Up to 180 days",
        "validity": "Usually 180 days to enter",
        "processing": "1 to 10 working days after the interview",
        "howToApply": "Book through MiConsulado (citas.sre.gob.mx) with the Mexican embassy or consulate covering your place of residence.",
        "documents": [
          {
            "name": "Residence permit (original and copy)",
            "detail": "Proof of legal stay in the country where you apply, such as a UAE residence visa with Emirates ID or a Saudi Iqama."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport (original)",
            "detail": "Valid and current. Bring copies of the data page, the last page, and all pages with visas or stamps."
          },
          {
            "name": "Proof of legal stay (if not applying in your own country)",
            "detail": "Original and copy of your residence permit for the country where you apply."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Visa application form",
            "detail": "The Mexican visa application form, fully completed."
          },
          {
            "name": "Photograph",
            "detail": "One recent passport-size colour photo: face uncovered, front view, no glasses, white background, printed on photo paper."
          },
          {
            "name": "MiConsulado appointment",
            "detail": "Booked on citas.sre.gob.mx in the visa department. Appointments cannot be transferred between departments."
          },
          {
            "name": "Biometrics and interview",
            "detail": "You must attend in person for fingerprints, a photo and a consular interview in Spanish or English."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank or investment statements (option 1)",
            "detail": "Original monthly statements for the last 3 months with your full name and address, bank-stamped or with an official bank letter, showing the required minimum average monthly balance. The 2026 figure at the Mexican consulate in San Diego is USD 4,510. The figure set by the embassy covering Pakistan could not be confirmed."
          },
          {
            "name": "Proof of employment or pension income (option 2)",
            "detail": "Original documents showing monthly income for the last 3 months above the consulate's threshold (USD 1,460 a month at San Diego in 2026; figures are tied to Mexico's UMA and vary by post). The employment letter must show at least 1 year of service, your name, nationality, role and monthly salary, and the employer's legal name, business, address and contact details. Attach a photo-ID copy of the signer, with matching name and signature."
          },
          {
            "name": "University students",
            "detail": "Proof of enrolment plus employment, pension or scholarship income meeting the student threshold (USD 860 a month at San Diego in 2026)."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employer letter",
            "detail": "On company letterhead, signed. See the details under Financial proof."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Itinerary, return ticket and hotel booking",
            "detail": "The officer may request these. Do not buy tickets before the visa is issued; the consulate advises against it."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter",
            "detail": "From the host or company in Mexico, if requested. The officer may ask for one."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Apostille and translation",
            "detail": "Documents must be in Spanish or English. Pakistani public documents for Mexico must be apostilled by Pakistan's Ministry of Foreign Affairs (Pakistan has been in the Apostille Convention since 11 January 2024); the Embassy of Mexico no longer legalises them. Posts outside Pakistan may ask for an official Spanish translation of foreign documents."
          },
          {
            "name": "Consular fee",
            "detail": "USD 56 in cash, non-refundable, paid at the appointment. It is charged whether or not the visa is approved."
          }
        ]
      }
    ],
    "typeExtras": {
      "Visitor visa without permission to work (Visa de Visitante sin permiso para realizar actividades remuneradas)": [
        {
          "name": "Business invitation (business visits)",
          "detail": "A letter from the Mexican company describing the meetings, dates and who pays. The officer may request it."
        }
      ],
      "Long-term visitor visa without permission to work (10 years)": [
        {
          "name": "Same documents as the visitor visa",
          "detail": "Issued at the consul's discretion. No extra document list could be confirmed from official sources."
        }
      ]
    }
  },
  {
    "slug": "brazil",
    "kind": "Embassy visa",
    "processing": "Applications are reviewed after all documents are uploaded; the embassy then sets an in-person interview by email. No official processing time is published.",
    "types": [
      {
        "name": "Visit visa - VIVIS (tourism/family visit)",
        "purpose": "Tourism or visiting family and friends in Brazil.",
        "fee": null,
        "validity": "Usually up to 1 year from issue (reciprocity may change this)",
        "stay": "Up to 90 days, extendable by the Federal Police to 180 days in any 12 months",
        "entries": "Multiple",
        "feeNote": "The Embassy in Islamabad's visa page (seen only as a search excerpt; the page is behind a captcha) asks for a consular-fee deposit receipt of USD 100. The page date could not be verified, and older embassy sheets listed lower amounts, so confirm with the embassy."
      },
      {
        "name": "Visit visa - VIVIS (business)",
        "purpose": "Business meetings, trade fairs and negotiations without employment in Brazil.",
        "fee": null,
        "validity": "Usually up to 1 year from issue (reciprocity may change this)",
        "stay": "Up to 90 days, extendable to 180 days in any 12 months",
        "entries": "Multiple",
        "feeNote": "Same VIVIS consular fee as tourism (see note above); not confirmed. Under Brazilian law, VIVIS also covers transit, so there is no separate transit visa."
      }
    ],
    "documents": [
      "Online visa application form, completed in full; incomplete applications are not accepted.",
      "Passport valid for at least 6 months, with copies.",
      "Recent colour passport photograph.",
      "Hotel reservation or invitation letter from the host in Brazil.",
      "Travel itinerary and flight reservation.",
      "Bank statements for the last 6 months.",
      "Employer letter or business documents; for business visits, an invitation letter from the Brazilian company.",
      "Birth certificate (or marriage certificate if married) attested by Pakistan's Ministry of Foreign Affairs.",
      "Family Registration Certificate (FRC) from NADRA attested by Pakistan's Ministry of Foreign Affairs.",
      "Police character certificate attested by Pakistan's Ministry of Foreign Affairs.",
      "Receipt of the consular fee deposit.",
      "Originals presented at a personal interview at the Embassy in Islamabad."
    ],
    "notes": [
      "Pakistani nationals need a VIVIS visa before travel; Brazil's e-visa is not available to Pakistanis.",
      "Apply to the Embassy of Brazil in Islamabad directly or through Brazilian honorary consulates in Pakistan; a personal interview is required.",
      "Extensions beyond 90 days must be requested from the Federal Police in Brazil before the stay expires.",
      "Brazilian government pages (gov.br) were behind a captcha; requirements and fee come from search-index excerpts of the embassy pages and must be reconfirmed."
    ],
    "sources": [
      "https://www.gov.br/mre/pt-br/embaixada-islamabad/setor-consular/vistos",
      "https://www.gov.br/mre/pt-br/embaixada-islamabad/english/consular-sector/copy_of_vivis-tourism-or-business-visa",
      "https://ec-islamabad.itamaraty.gov.br/",
      "https://www.gov.br/mre/pt-br/embaixada-viena/vistos/vivis",
      "https://www.gov.br/mre/pt-br/embaixada-liubliana/servicos-consulares-1/vistos-vizumi-visas-1/visto-de-visita-vivis",
      "https://www.gov.br/mre/pt-br/consulado-londres/visa-section/types-of-visa/visitor-visa-vivis/visitor-visa-vivis-tourism-and-transit",
      "https://www.gov.br/mre/pt-br/embaixada-abu-dhabi/abu-dhabi-arquivos/english/consular-services/visa",
      "https://www.gov.br/mre/pt-br/embaixada-abu-dhabi/abu-dhabi-arquivos/english/consular-services/visa/types-of-visa/business-visa-vitem-ii",
      "http://www.altayaba.com/images/visa/Punjab&NWFPRegion/VisaRequirments/Brazil.pdf",
      "https://mofa.gov.pk/press-releases/pakistan-brazil-exchanged-diplomatic-notes-on-business-visas"
    ],
    "checkedOn": "Dec 2026",
    "routes": [
      {
        "id": "vivis-embassy-islamabad",
        "name": "Visit visa (VIVIS)",
        "kind": "Embassy visa",
        "summary": "Pakistanis need a VIVIS visit visa for Brazil for tourism, family visits, business or transit. You apply to the Embassy of Brazil in Islamabad and attend a personal interview.",
        "requiresAny": [],
        "conditions": [
          "Brazil's e-visa is not open to Pakistani passport holders.",
          "The application must be complete; incomplete files are not accepted."
        ],
        "fee": null,
        "main": true,
        "feeNote": "See the visa types; the fee is not officially confirmed.",
        "stay": "Up to 90 days, extendable by the Federal Police to 180 days in any 12 months",
        "validity": "Usually up to 1 year",
        "processing": "No official processing time is published. The embassy reviews the uploaded documents and then sets an interview by email.",
        "howToApply": "Fill in the online visa form and submit your documents to the Embassy of Brazil in Islamabad (House 72, Street 72, F-8/3), directly or through a Brazilian honorary consulate. Bring originals to the interview."
      },
      {
        "id": "vivis-in-country-of-residence",
        "name": "VIVIS from a Brazilian embassy or consulate in your country of residence",
        "kind": "Embassy visa",
        "summary": "Pakistanis living legally abroad, for example in the GCC, may apply for the VIVIS at the Brazilian embassy or consulate covering where they live.",
        "requiresAny": [
          "GCC_RESIDENCE",
          "US_RESIDENCE",
          "UK_RESIDENCE",
          "EU_RESIDENCE"
        ],
        "conditions": [
          "Unconfirmed: each post sets its own rules. For a business visa, the Embassy of Brazil in Abu Dhabi asks for a UAE residence visa issued at least one year earlier; whether the same applies to the VIVIS could not be confirmed.",
          "Applications are usually by appointment only. Some nationalities need clearance from Brazil, which can take up to 30 days (Abu Dhabi embassy)."
        ],
        "fee": null,
        "feeNote": "The post's own VIVIS fee applies.",
        "stay": "Up to 90 days",
        "validity": "Usually up to 1 year",
        "processing": "At least 5 working days, or up to 30 days if clearance from Brazil is needed (Abu Dhabi)",
        "howToApply": "Contact the Brazilian embassy or consulate in your country of residence and book an appointment.",
        "documents": [
          {
            "name": "Residence permit",
            "detail": "A copy of your valid residence visa or permit for the country where you apply. Some posts require it to be at least a year old."
          },
          {
            "name": "Passport",
            "detail": "Valid for at least 6 months with at least two blank visa pages (Abu Dhabi embassy)."
          }
        ]
      }
    ],
    "docGroups": [
      {
        "group": "Passport & identity",
        "items": [
          {
            "name": "Passport",
            "detail": "Valid for at least 6 months beyond your stay, with blank visa pages. Include a copy of the data page on A4 paper."
          },
          {
            "name": "Previous passport",
            "detail": "Brazilian consular VIVIS lists ask for your previous passport, if you have one."
          },
          {
            "name": "Birth certificate",
            "detail": "A NADRA birth certificate, or a marriage certificate if married. It must be attested or apostilled by Pakistan's Ministry of Foreign Affairs."
          },
          {
            "name": "Family Registration Certificate (FRC)",
            "detail": "From NADRA, attested or apostilled by Pakistan's Ministry of Foreign Affairs. Listed on the embassy page (seen only as a search excerpt)."
          }
        ]
      },
      {
        "group": "Application form & photo",
        "items": [
          {
            "name": "Online visa application form",
            "detail": "Completed in full on the Brazilian visa form system and printed. Incomplete applications are not accepted."
          },
          {
            "name": "Photograph",
            "detail": "A recent colour photo, 3x4 cm size under Brazilian consular practice. An older Islamabad embassy sheet asked for two photos."
          },
          {
            "name": "Personal interview",
            "detail": "In person at the embassy, with originals of all documents."
          }
        ]
      },
      {
        "group": "Financial proof",
        "items": [
          {
            "name": "Bank statement",
            "detail": "Personal statement for the last 6 months."
          },
          {
            "name": "Consular fee deposit receipt",
            "detail": "Original bank deposit slip for the visa fee. The current amount is not officially confirmed."
          }
        ]
      },
      {
        "group": "Employment / business",
        "items": [
          {
            "name": "Employer letter",
            "detail": "From your current employer, stating your position and salary."
          },
          {
            "name": "Business documents (business owners)",
            "detail": "Business registration and recent trade documents."
          }
        ]
      },
      {
        "group": "Travel plans",
        "items": [
          {
            "name": "Flight reservation",
            "detail": "Round-trip reservation or itinerary."
          },
          {
            "name": "Hotel booking",
            "detail": "Required if you do not have an invitation letter from a host in Brazil."
          }
        ]
      },
      {
        "group": "Sponsor / host (if visiting someone)",
        "items": [
          {
            "name": "Invitation letter from the host in Brazil",
            "detail": "Gives the host's details and address, your relationship, and the dates of your stay. Include a copy of the host's Brazilian ID or residence document."
          }
        ]
      },
      {
        "group": "Other",
        "items": [
          {
            "name": "Police character certificate",
            "detail": "From the police in your province, verified, attested or apostilled by Pakistan's Ministry of Foreign Affairs."
          },
          {
            "name": "Attestation / apostille",
            "detail": "Pakistan and Brazil are both in the Apostille Convention (Pakistan since 11 January 2024), so an MOFA apostille is likely to replace attestation. Not confirmed by the embassy; ask which it requires."
          }
        ]
      }
    ],
    "typeExtras": {
      "Visit visa - VIVIS (business)": [
        {
          "name": "Invitation letter from the Brazilian company",
          "detail": "Original letter addressed to the Embassy, in Portuguese, describing the business activities and dates (from an older Islamabad embassy sheet)."
        },
        {
          "name": "Recent import/export or trade documents",
          "detail": "Showing business links with Brazil (from an older Islamabad embassy sheet)."
        },
        {
          "name": "Letter from your company in Pakistan",
          "detail": "Confirms your position and the purpose of the trip, and who pays the costs."
        }
      ],
      "Visit visa - VIVIS (tourism/family visit)": [
        {
          "name": "Proof of relationship (family visits)",
          "detail": "NADRA FRC, birth certificate or marriage certificate linking you to the host, attested or apostilled by MOFA."
        }
      ]
    }
  }
];
