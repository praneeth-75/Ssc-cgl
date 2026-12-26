import { FormulaSection } from './types';

export const GENERAL_STUDIES_SECTIONS: FormulaSection[] = [
  {
    id: 'gs-polity',
    number: '01',
    title: 'Indian Polity & Constitution',
    subtitle: 'Must-know Articles, Schedules, Amendments, Parliament, President & Supreme Court',
    category: 'gs-polity',
    cards: [
      {
        id: 'gs-polity-articles',
        title: 'Most Repeated Constitutional Articles',
        level: 'Tier-1',
        tags: ['polity', 'articles', 'constitution', 'fundamental rights', 'dpsp', 'president', 'emergency'],
        miniTable: {
          headers: ['Article', 'Provision'],
          rows: [
            ['Art. 14–18', 'Right to Equality (17: Untouchability, 18: Titles)'],
            ['Art. 19–22', 'Right to Freedom (21: Life, 21A: Education 6–14 yrs)'],
            ['Art. 32', 'Constitutional Remedies (Writs — Heart & Soul)'],
            ['Art. 40 / 44', 'Gram Panchayats (40) · Uniform Civil Code (44)'],
            ['Art. 51A', 'Fundamental Duties (11 duties, Part IV-A)'],
            ['Art. 52 / 61 / 72', 'President · Impeachment · Pardoning Power'],
            ['Art. 110 / 112', 'Money Bill (110) · Annual Financial Budget (112)'],
            ['Art. 123 / 213', 'Ordinance: President (123) · Governor (213)'],
            ['Art. 280 / 324', 'Finance Commission (280) · Election Commission (324)'],
            ['Art. 352 / 356 / 360', 'National · State (President Rule) · Financial Emergency'],
          ],
        },
        back: {
          example: {
            problem: 'PYQ: Which Article of the Constitution abolishes Untouchability?',
            steps: [
              'Falls under Right to Equality (Articles 14–18).',
              'Article 17 strictly abolishes Untouchability.',
            ],
            answer: 'Article 17',
          },
          shortcuts: [
            'Mirror trick: Centre Article + 89/90 ≈ State Article! (PM/CoM 74→163, Ordinance 123→213, AG 76→165).',
            'Emergency jump +4: 352 (National) → 356 (State) → 360 (Financial).',
            'Art. 368 = Constitutional Amendment Procedure (borrowed from South Africa).',
          ],
        },
      },
      {
        id: 'gs-polity-amendments-schedules',
        title: 'Key Amendments, Schedules & Borrowed Features',
        level: 'Tier-2',
        tags: ['amendment', '42nd', '44th', '73rd', '86th', '101st', 'schedule', 'borrowed'],
        formulas: [
          { label: '42nd Amend. (1976 — Mini Const.)', formula: 'Added Socialist, Secular, Integrity + Fundamental Duties (Swaran Singh)' },
          { label: '44th Amend. (1978)', formula: 'Right to Property moved from Art. 31 → Art. 300A (Legal Right)' },
          { label: '61st (1989) & 73rd/74th (1992)', formula: 'Voting age 21→18 · Panchayati Raj (11th Sch) · Municipalities (12th)' },
          { label: '86th (2002) & 101st (2016)', formula: 'Art. 21A Right to Education · Goods & Services Tax (GST)' },
          { label: '10th Schedule (52nd Amend.)', formula: 'Anti-Defection Law · 7th Schedule: Union, State, Concurrent lists' },
          { label: 'Borrowed Features', formula: 'UK: Parliament · USA: FR, Judicial Review · Ireland: DPSP · Canada: Federation' },
        ],
        back: {
          example: {
            problem: 'PYQ: Which Amendment reduced the voting age from 21 to 18 years?',
            steps: [
              'Enacted in 1988/89 under Rajiv Gandhi’s government.',
              '61st Constitutional Amendment Act (Art. 326).',
            ],
            answer: '61st Amendment Act',
          },
          shortcuts: [
            '12 Schedules mnemonic: "TEARS OF OLD PM" (Territories, Emoluments, Affirmations, RS seats, Sch areas, Other tribal, Federal lists, Official langs, Land reforms, Defection, Panchayats, Municipalities).',
            '42nd added things; 44th corrected emergency excesses.',
            '104th ended Anglo-Indian reservation; 106th = Nari Shakti Vandan (Women’s Reservation).',
          ],
        },
      },
    ],
  },
  {
    id: 'gs-history',
    number: '02',
    title: 'History',
    subtitle: 'Ancient dynasties, medieval empires & Modern Indian freedom struggle timeline',
    category: 'gs-history',
    cards: [
      {
        id: 'gs-history-ancient-medieval',
        title: 'Ancient & Medieval India Chronology',
        level: 'Tier-1',
        tags: ['history', 'indus', 'maurya', 'gupta', 'delhi sultanate', 'mughal', 'battles'],
        formulas: [
          { label: 'Indus Valley Sites', formula: 'Harappa (Ravi, 1921) · Mohenjo-daro (Indus, Great Bath) · Lothal (Dockyard)' },
          { label: 'Buddhist Councils (4)', formula: '1: Rajgir (Ajatashatru) · 2: Vaishali · 3: Pataliputra (Ashoka) · 4: Kashmir (Kanishka)' },
          { label: 'Delhi Sultanate Order', formula: 'Slave (1206) → Khilji → Tughlaq → Sayyid → Lodi (1526)' },
          { label: 'Mughal Rulers Order', formula: 'Babur → Humayun → Akbar → Jahangir → Shah Jahan → Aurangzeb' },
          { label: 'Decisive Battles', formula: 'Tarain 1191/92 · Panipat 1526/1556/1761 · Plassey 1757 · Buxar 1764' },
        ],
        back: {
          example: {
            problem: 'PYQ: Who founded the Slave Dynasty and built the start of Qutub Minar?',
            steps: [
              'Slave (Mamluk) Dynasty started in 1206 after Muhammad Ghori.',
              'Founded by Qutb-ud-din Aibak (known as Lakh Baksh). Completed by Iltutmish.',
            ],
            answer: 'Qutb-ud-din Aibak',
          },
          shortcuts: [
            'Delhi Sultanate mnemonic: "S-K-T-S-L" → "Sab Khate Toh So Lete".',
            'Mughals mnemonic: "BHAJSA" (Babur, Humayun, Akbar, Jahangir, Shah Jahan, Aurangzeb).',
            'Buddhist Council places mnemonic: "R-V-P-K" (Rajgir, Vaishali, Pataliputra, Kashmir).',
          ],
        },
      },
      {
        id: 'gs-history-modern',
        title: 'Modern History Timeline (1857–1947)',
        level: 'Tier-1',
        tags: ['modern history', 'gandhi', 'inc', '1857', 'quit india', 'partition', 'viceroy'],
        miniTable: {
          headers: ['Year', 'Key Event / Movement'],
          rows: [
            ['1857 / 1885', 'First War of Independence · INC Founded (A.O. Hume, Bombay)'],
            ['1905 / 1906', 'Partition of Bengal (Curzon) · Muslim League (Dhaka)'],
            ['1917 / 1919', 'Champaran Satyagraha · Jallianwala Bagh & Rowlatt Act'],
            ['1920 / 1922', 'Non-Cooperation Movement · Chauri Chaura (suspended)'],
            ['1928 / 1930', 'Simon Commission · Dandi March & Civil Disobedience'],
            ['1931 / 1935', 'Gandhi-Irwin Pact · Govt of India Act 1935'],
            ['1942 / 1946', 'Quit India ("Do or Die") · Cabinet Mission Plan'],
            ['1947', 'Mountbatten Plan & Indian Independence (15 Aug)'],
          ],
        },
        back: {
          example: {
            problem: 'PYQ: Who presided over the 1929 Lahore Session of INC (Purna Swaraj)?',
            steps: [
              'Historic demand for complete independence (Purna Swaraj).',
              '26 Jan 1930 was declared first Independence Day.',
            ],
            answer: 'Jawaharlal Nehru',
          },
          shortcuts: [
            'Gandhi’s early movements mnemonic: "CAK" → Champaran (1917), Ahmedabad (1918), Kheda (1918).',
            '1st Governor-General of India: William Bentinck (1833) · 1st Viceroy: Lord Canning (1858).',
            'First Indian woman INC President: Sarojini Naidu (1925, Kanpur) · First woman overall: Annie Besant (1917).',
          ],
        },
      },
    ],
  },
  {
    id: 'gs-geography',
    number: '03',
    title: 'Geography',
    subtitle: 'Indian rivers, mountain passes, soils, national parks, solar system & atmosphere',
    category: 'gs-geography',
    cards: [
      {
        id: 'gs-geo-rivers-passes',
        title: 'Indian Rivers, Tributaries & Mountain Passes',
        level: 'Tier-1',
        tags: ['geography', 'rivers', 'tributaries', 'passes', 'ganga', 'brahmaputra', 'west flowing'],
        formulas: [
          { label: 'West-Flowing Rivers (Arabian Sea)', formula: 'Narmada, Tapi, Mahi (cuts Tropic of Cancer twice), Sabarmati, Luni' },
          { label: 'Indus Tributaries (N→S)', formula: 'Jhelum → Chenab → Ravi → Beas → Sutlej' },
          { label: 'Ganga Left-Bank Tributaries', formula: 'Ramganga, Gomti, Ghaghara, Gandak, Kosi (Sorrow of Bihar)' },
          { label: 'Key Himalayan Passes', formula: 'Zoji La (Ladakh) · Nathu La (Sikkim) · Shipki La (HP) · Bomdila (AP)' },
          { label: 'Highest Peaks', formula: 'K2 / Godwin Austen (India claim) · Kangchenjunga (Sikkim) · Anaimudi (South)' },
        ],
        back: {
          example: {
            problem: 'PYQ: Which Indian river crosses the Tropic of Cancer twice?',
            steps: [
              'Tropic of Cancer (23.5°N) passes through 8 Indian states.',
              'Mahi River flows north then turns southwest across it twice.',
            ],
            answer: 'Mahi River',
          },
          shortcuts: [
            '8 Tropic of Cancer states (W→E): "GRMJ-C-J-W-T" (Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, WB, Tripura, Mizoram).',
            'West-flowing mnemonic: "NaMaSTe" (Narmada, Mahi, Sabarmati, Tapi).',
            'Narmada & Tapi flow through rift valleys and form ESTUARIES, not deltas.',
          ],
        },
      },
      {
        id: 'gs-geo-solar-atmosphere',
        title: 'Solar System, Atmosphere & Indian Soils',
        level: 'Basics',
        tags: ['solar system', 'planets', 'atmosphere', 'ozone', 'soils', 'black soil', 'alluvial'],
        formulas: [
          { label: 'Atmosphere Layers (Bottom→Top)', formula: 'Troposphere → Stratosphere (Ozone) → Mesosphere → Thermosphere → Exosphere' },
          { label: 'Planet Records', formula: 'Hottest: Venus · Largest: Jupiter · Red: Mars · Nearest Sun: Mercury' },
          { label: 'Major Indian Soils', formula: 'Alluvial (most abundant) · Black/Regur (cotton) · Red (iron oxide) · Laterite (tea/coffee)' },
          { label: 'Important Straits / Lines', formula: 'Palk Strait (India–SL) · Radcliffe (Ind–Pak) · McMahon (Ind–China)' },
        ],
        back: {
          example: {
            problem: 'PYQ: In which atmospheric layer does the Ozone layer lie?',
            steps: [
              'Weather happens in Troposphere.',
              'Ozone absorbs harmful UV rays in the Stratosphere.',
            ],
            answer: 'Stratosphere',
          },
          shortcuts: [
            'Atmosphere layers mnemonic: "Trust Me In The Exam" (Troposphere, Stratosphere, Mesosphere, Thermosphere, Exosphere).',
            'Planets order: "My Very Educated Mother Just Served Us Noodles".',
            'Notice Venus is hotter than Mercury due to its thick CO₂ greenhouse atmosphere.',
          ],
        },
      },
    ],
  },
  {
    id: 'gs-science',
    number: '04',
    title: 'General Science',
    subtitle: 'Physics SI units & formulas, Chemistry acids/alloys/gases, Biology vitamins & body',
    category: 'gs-science',
    cards: [
      {
        id: 'gs-sci-physics',
        title: 'Physics: SI Units, Laws & Optics Formulas',
        level: 'Tier-1',
        tags: ['physics', 'si units', 'ohm', 'mirror', 'lens', 'newton', 'power', 'frequency'],
        miniTable: {
          headers: ['Quantity', 'SI Unit', 'Key Formula'],
          rows: [
            ['Force / Work / Power', 'Newton / Joule / Watt', 'F = ma · W = Fs · P = W/t'],
            ['Pressure / Frequency', 'Pascal / Hertz', 'P = F/A · v = f·λ'],
            ['Charge / Current / Volt', 'Coulomb / Ampere / Volt', 'V = IR (Ohm’s Law)'],
            ['Electric Power', 'Watt (1 kWh = 3.6×10⁶ J)', 'P = VI = I²R = V²/R'],
            ['Lens Power / Mirror', 'Dioptre (D = 1/f m)', '1/v + 1/u = 1/f (mirror)'],
          ],
        },
        back: {
          example: {
            problem: 'PYQ: What is the SI unit of electrical resistance & power of a lens?',
            steps: [
              'Electrical resistance R = V/I → Ohm (Ω).',
              'Power of a lens P = 1/f (in metres) → Dioptre (D).',
            ],
            answer: 'Ohm (Ω) & Dioptre (D)',
          },
          shortcuts: [
            'Myopia (nearsighted) → Concave lens · Hypermetropia (farsighted) → Convex lens · Presbyopia → Bifocal.',
            'Speed of light max in vacuum (3×10⁸ m/s); speed of sound max in SOLIDS (zero in vacuum!).',
            'Mirror formula has PLUS (1/v + 1/u = 1/f); Lens formula has MINUS (1/v − 1/u = 1/f).',
          ],
        },
      },
      {
        id: 'gs-sci-chemistry',
        title: 'Chemistry: Acids, Compounds, Alloys & pH',
        level: 'Tier-1',
        tags: ['chemistry', 'acids', 'alloys', 'baking soda', 'washing soda', 'ph', 'gases', 'noble'],
        miniTable: {
          headers: ['Common Name', 'Formula / Composition'],
          rows: [
            ['Baking Soda / Washing Soda', 'NaHCO₃ / Na₂CO₃·10H₂O'],
            ['Bleaching Powder / POP', 'CaOCl₂ / CaSO₄·½H₂O'],
            ['Brass / Bronze / Solder', 'Cu+Zn / Cu+Sn / Pb+Sn'],
            ['Acids (Natural Sources)', 'Vinegar: Acetic · Lemon: Citric · Ant: Formic · Milk: Lactic'],
            ['pH Scale Highlights', 'Water: 7 · Blood: 7.4 · Stomach: ~1.5–2 · Acid Rain < 5.6'],
            ['Greenhouse Gases', 'CO₂, CH₄ (Methane), N₂O, Water Vapour, O₃'],
          ],
        },
        back: {
          example: {
            problem: 'PYQ: Which metals compose Bronze vs. Brass?',
            steps: [
              'Brass contains Copper + Zinc (Cu + Zn).',
              'Bronze contains Copper + Tin (Cu + Sn).',
            ],
            answer: 'Bronze = Cu + Sn · Brass = Cu + Zn',
          },
          shortcuts: [
            'Trick: "BRAS-Z" (Brass has Z = Zinc) · "BRON-Z" does NOT have Z → it has Tin (Sn)!',
            'Plaster of Paris = ½ H₂O · Gypsum = 2 H₂O (CaSO₄·2H₂O).',
            'Aqua Regia (dissolves Gold/Platinum) = 3 parts HCl : 1 part HNO₃.',
          ],
        },
      },
      {
        id: 'gs-sci-biology',
        title: 'Biology: Vitamins, Deficiencies & Human Body',
        level: 'Tier-1',
        tags: ['biology', 'vitamins', 'deficiency', 'blood group', 'cell', 'mitochondria', 'disease'],
        miniTable: {
          headers: ['Vitamin', 'Chemical Name', 'Deficiency Disease'],
          rows: [
            ['A (Fat-sol.)', 'Retinol', 'Night blindness'],
            ['B₁ / B₁₂', 'Thiamine / Cyanocobalamin', 'Beriberi / Pernicious anaemia'],
            ['C (Water-sol.)', 'Ascorbic Acid', 'Scurvy (bleeding gums)'],
            ['D (Fat-sol.)', 'Calciferol', 'Rickets (kids) / Osteomalacia'],
            ['E (Fat-sol.)', 'Tocopherol', 'Infertility / muscle weakness'],
            ['K (Fat-sol.)', 'Phylloquinone', 'Non-clotting of blood'],
          ],
        },
        back: {
          example: {
            problem: 'PYQ: Which blood group is Universal Donor and which is Universal Recipient?',
            steps: [
              'O− has no antigens (A, B, Rh) → safe to give to anyone.',
              'AB+ has no antibodies → can receive from anyone.',
            ],
            answer: 'Donor: O− · Recipient: AB+',
          },
          shortcuts: [
            'Fat-soluble vitamins: "K-E-D-A" (K, E, D, A) · Water-soluble: B & C.',
            'Cell nicknames: Mitochondria = Powerhouse · Lysosome = Suicide bag · Ribosome = Protein factory.',
            'Vitamin chemical names: "Rath Ek Toffee" (Retinol, Thiamine, Ascorbic, Calciferol, Tocopherol, Phylloquinone).',
          ],
        },
      },
    ],
  },
  {
    id: 'gs-economy-static',
    number: '05',
    title: 'Economy & Static GK',
    subtitle: 'Five-Year Plans, RBI tools, GDP/inflation, classical dances, instruments & awards',
    category: 'gs-economy-static',
    cards: [
      {
        id: 'gs-econ-basics',
        title: 'Economy: RBI Tools, Plans & GDP Terms',
        level: 'Tier-1',
        tags: ['economy', 'rbi', 'repo', 'crr', 'slr', 'gdp', 'five year plan', 'inflation', 'fiscal'],
        formulas: [
          { label: 'GDP vs. GNP vs. NNP', formula: 'GNP = GDP + NFIA · NNP = GNP − Depreciation' },
          { label: 'RBI Monetary Tools', formula: 'Repo ↑ → Loans costlier (curbs inflation) · CRR = cash with RBI · SLR = liquid reserve' },
          { label: 'Fiscal Deficit', formula: 'Total Expenditure − Total Receipts (excluding borrowings)' },
          { label: 'Key Five-Year Plans', formula: '1st (Harrod-Domar, Agri) · 2nd (Mahalanobis, Industry) · 12th (last, 2012–17)' },
          { label: 'Nationalization & Apex', formula: 'RBI est. 1935 (nat. 1949) · NABARD 1982 · SEBI 1992 · NITI Aayog 2015' },
        ],
        back: {
          example: {
            problem: 'PYQ: Which Five-Year Plan was based on the P.C. Mahalanobis model?',
            steps: [
              '1st Plan (1951–56) = Harrod-Domar (Agriculture).',
              '2nd Plan (1956–61) = P.C. Mahalanobis (Heavy Industries).',
            ],
            answer: 'Second Five-Year Plan (1956–61)',
          },
          shortcuts: [
            'To control INFLATION, RBI raises Repo/CRR/SLR (soaks liquidity out of the market).',
            'Microeconomics = individual unit (demand/supply) · Macroeconomics = whole economy (GDP, inflation).',
            'Lorenz Curve & Gini Coefficient measure income inequality.',
          ],
        },
      },
      {
        id: 'gs-static-culture',
        title: 'Static GK: 8 Classical Dances & Instruments',
        level: 'Tier-1',
        tags: ['static gk', 'dance', 'bharatanatyam', 'kathak', 'instruments', 'sitar', 'tabla', 'awards'],
        miniTable: {
          headers: ['Classical Dance', 'State', 'Famous Exponent'],
          rows: [
            ['Bharatanatyam', 'Tamil Nadu', 'Rukmini Devi, Yamini Krishnamurthy'],
            ['Kathak', 'North India (UP)', 'Pandit Birju Maharaj'],
            ['Kathakali / Mohiniyattam', 'Kerala', 'Kalamandalam Krishnan / Sunanda Nair'],
            ['Kuchipudi', 'Andhra Pradesh', 'Vempati Chinna Satyam, Radha Reddy'],
            ['Odissi / Manipuri', 'Odisha / Manipur', 'Kelucharan Mohapatra / Jhaveri Sisters'],
            ['Sattriya', 'Assam (est. 2000)', 'Srimanta Sankardeva (founder)'],
          ],
        },
        back: {
          example: {
            problem: 'PYQ: Which musical instrument is associated with Pandit Ravi Shankar & Ustad Zakir Hussain?',
            steps: [
              'Pandit Ravi Shankar → Sitar.',
              'Ustad Zakir Hussain → Tabla.',
            ],
            answer: 'Sitar & Tabla',
          },
          shortcuts: [
            'Top instruments PYQs: Bismillah Khan (Shehnai) · Hariprasad Chaurasia (Flute) · Amjad Ali Khan (Sarod) · Shivkumar Sharma (Santoor).',
            'Sattriya (Assam) was the 8th and newest dance recognized by Sangeet Natak Akademi (2000).',
            'National Sports Day = 29 Aug (Major Dhyan Chand) · Constitution Day = 26 Nov · Hindi Diwas = 14 Sep.',
          ],
        },
      },
    ],
  },
];
