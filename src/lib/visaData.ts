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
      "https://www.dawn.com/news/1924360/fact-check-china-has-not-removed-pakistan-from-list-of-countries-with-visa-free-entry-pakistan-was-never-part-of-the-list"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.mofa.go.jp/j_info/visit/visa/procedure/pagewe_000001_00391.html"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.visa-requirements.io/visa-requirements/south-korea/tourist-visa/"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.legco.gov.hk/yr2025/english/subleg/negative/2025ln141-e.pdf"
    ],
    "checkedOn": "Dec 2026"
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
      "https://arynews.tv/turkey-single-entry-multiple-entry-visa-fee-in-pakistan-2026"
    ],
    "checkedOn": "Dec 2026"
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
      "https://oc-media.org/georgia-tightens-entry-rules-for-citizens-of-17-countries"
    ],
    "checkedOn": "Dec 2026"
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
      "https://report.az/en/amp/foreign-politics/azerbaijan-launches-e-visa-service-for-pakistani-citizens"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.netherlandsworldwide.nl/consular-fees/pakistan"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.auswaertiges-amt.de/en/-/2658682"
    ],
    "checkedOn": "Dec 2026"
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
      "https://thepakistanconnect.com/france-new-visa-system-pakistanis/"
    ],
    "checkedOn": "Dec 2026"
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
      "https://conskarachi.esteri.it/en/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/quanto-costa-un-visto-e-come-pagare/"
    ],
    "checkedOn": "Dec 2026"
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
      "https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en"
    ],
    "checkedOn": "Dec 2026"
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
      "https://visa.vfsglobal.com/one-pager/switzerland/pakistan/english/"
    ],
    "checkedOn": "Dec 2026"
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
      "https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.mfa.gr/missionsabroad/en/pakistan-en/visas/general-schengen-visa-requirements.html"
    ],
    "checkedOn": "Dec 2026"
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
      "https://en.wikipedia.org/wiki/Visa_policy_of_Ireland"
    ],
    "checkedOn": "Dec 2026"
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
      "https://gulfnews.com/living-in-uae/visa-immigration/how-much-do-different-types-of-uae-visit-visas-cost-1.1663688013206"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.dawn.com/news/1536405"
    ],
    "checkedOn": "Dec 2026"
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
      "https://hayya.qa/en/faqs"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.omanairports.co.om/en/e-visa"
    ],
    "checkedOn": "Dec 2026"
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
    "checkedOn": "Dec 2026"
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
      "https://en.wikipedia.org/wiki/Visa_policy_of_Jordan"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.gov.uk/foreign-travel-advice/egypt/entry-requirements"
    ],
    "checkedOn": "Dec 2026"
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
          "US_UK_EU_RESIDENCE"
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
          "US_UK_EU_RESIDENCE",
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
          "US_UK_EU_RESIDENCE"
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
      "https://pakera.pk/malaysia-evisa-pakistan/"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.thaievisa.go.th/"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.mfa.gov.sg/countries-regions/p/pakistan/travel-page"
    ],
    "checkedOn": "Dec 2026"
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
      "https://e-visa-indonesia.com/blog/indonesia-visa-for-pakistani-citizens/"
    ],
    "checkedOn": "Dec 2026"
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
      "https://www.vietnamtourism.com/en/visa/pakistan"
    ],
    "checkedOn": "Dec 2026"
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
      "https://en.wikipedia.org/wiki/Visa_policy_of_Cambodia"
    ],
    "checkedOn": "Dec 2026"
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
      "https://philembassy.org.nz/consular/schedule-of-fees"
    ],
    "checkedOn": "Dec 2026"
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
          "US_UK_EU_RESIDENCE"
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
          "US_UK_EU_RESIDENCE"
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
          "US_UK_EU_RESIDENCE"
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
          "US_UK_EU_RESIDENCE"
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
          "US_UK_EU_RESIDENCE"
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
          "US_UK_EU_RESIDENCE"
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
