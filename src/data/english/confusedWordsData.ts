import { VocabWocSet } from './types';

export interface WocSessionInfo {
  id: 1 | 2 | 3;
  label: string;
  range: string;
  subtitle: string;
}

export const WOC_SESSIONS: WocSessionInfo[] = [
  { id: 1, label: 'Session 1', range: 'Sets 1–20', subtitle: 'Jealous/Zealous to Compulsion/Impulsion' },
  { id: 2, label: 'Session 2', range: 'Sets 21–40', subtitle: 'Gaudy/Bawdy to Quiet/Quite' },
  { id: 3, label: 'Session 3', range: 'Sets 41–70', subtitle: 'Jeer/Peer to Childish/Childlike' },
];

export const CONFUSED_WORDS_DATA: VocabWocSet[] = [
  // ================= SESSION 1 (Sets 1–20) =================
  {
    id: 'woc-01', number: 1, session: 1,
    words: [
      { word: 'Jealous', meaning: 'Envious of another’s success or possessions', synonyms: ['Envious'] },
      { word: 'Zealous', meaning: 'Enthusiastic, passionate, eager', synonyms: ['Enthusiastic', 'Passionate'], antonyms: ['Apathetic', 'Indifferent'] },
    ],
    example: "Don't be jealous, be zealous, if you really want to achieve something in life.",
  },
  {
    id: 'woc-02', number: 2, session: 1,
    words: [
      { word: 'Disease', meaning: 'Illness, sickness', synonyms: ['Illness', 'Sickness'] },
      { word: 'Decease', meaning: 'Death, demise', synonyms: ['Death', 'Demise'] },
    ],
    example: 'Heart disease caused his decease.',
  },
  {
    id: 'woc-03', number: 3, session: 1,
    words: [
      { word: 'Differ', meaning: 'Disagree, dissent, clash', synonyms: ['Disagree', 'Dissent'], antonyms: ['Agree'] },
      { word: 'Defer', meaning: 'Postpone, put off, adjourn, procrastinate', synonyms: ['Postpone', 'Adjourn', 'Procrastinate'], antonyms: ['Advance', 'Prepone'] },
    ],
    example: 'I differ with you to defer the meeting.',
  },
  {
    id: 'woc-04', number: 4, session: 1,
    words: [
      { word: 'Contagious', meaning: 'Spreading by contact; infectious', synonyms: ['Infectious', 'Spreading'] },
      { word: 'Contiguous', meaning: 'Adjacent, neighbouring, abutting', synonyms: ['Adjacent', 'Neighbouring', 'Abutting'], antonyms: ['Distant'] },
    ],
    example: 'A contagious disease can easily spread to contiguous places.',
  },
  {
    id: 'woc-05', number: 5, session: 1,
    words: [
      { word: 'Naughty', meaning: 'Mischievous, disobedient', synonyms: ['Mischievous', 'Disobedient'], antonyms: ['Obedient'] },
      { word: 'Knotty', meaning: 'Complex, complicated, difficult', synonyms: ['Complex', 'Complicated'], antonyms: ['Simple'] },
    ],
    example: 'A naughty boy gave a knotty problem to the teacher.',
  },
  {
    id: 'woc-06', number: 6, session: 1,
    words: [
      { word: 'Prescribe', meaning: 'Suggest, recommend, advise', synonyms: ['Recommend', 'Advise'], antonyms: ['Forbid'] },
      { word: 'Proscribe', meaning: 'Prohibit, forbid, disallow, ban', synonyms: ['Prohibit', 'Forbid', 'Ban'], antonyms: ['Allow'] },
    ],
    example: 'The doctor prescribed insulin and proscribed sweets to a diabetic patient.',
  },
  {
    id: 'woc-07', number: 7, session: 1,
    words: [
      { word: 'Affect', meaning: 'Verb: to influence or produce a change in' },
      { word: 'Effect', meaning: 'Verb: to bring about / cause; Noun: a result or consequence' },
    ],
    example: 'The thoughtless changes he effected in the administration have adversely affected growth of the organisation.',
    mnemonic: 'A = Action (usually verb: affect), E = End result (usually noun: effect).',
  },
  {
    id: 'woc-08', number: 8, session: 1,
    words: [
      { word: 'Ingenious', meaning: 'Inventive, innovative, creative, clever', synonyms: ['Inventive', 'Innovative', 'Creative'] },
      { word: 'Ingenuous', meaning: 'Frank, sincere, honest, innocent', synonyms: ['Frank', 'Sincere', 'Honest'], antonyms: ['Sly', 'Deceitful'] },
    ],
    example: 'Abdul Kalam is not only an ingenious scientist but also an ingenuous statesman.',
  },
  {
    id: 'woc-09', number: 9, session: 1,
    words: [
      { word: 'Adapt', meaning: 'Adjust, acclimatize to new conditions', synonyms: ['Adjust', 'Acclimatize'] },
      { word: 'Adopt', meaning: 'Take on, choose, accept as one’s own' },
      { word: 'Adept', meaning: 'Skilful, expert, proficient', synonyms: ['Skilful', 'Proficient'], antonyms: ['Clumsy', 'Inept'] },
    ],
    example: 'He is adept in adapting himself to the changing times and adopting new ideas for personal and professional growth.',
    mnemonic: 'adApt = Adjust · adOpt = Option/choose · adEpt = Expert.',
  },
  {
    id: 'woc-10', number: 10, session: 1,
    words: [
      { word: 'Anonymous', meaning: 'Unknown, unidentified', synonyms: ['Unknown', 'Unidentified'], antonyms: ['Known'] },
      { word: 'Unanimous', meaning: 'Fully in agreement, united', synonyms: ['United'], antonyms: ['Divided'] },
    ],
    example: 'An anonymous person was unanimously elected as the president.',
  },
  {
    id: 'woc-11', number: 11, session: 1,
    words: [
      { word: 'Uninterested', meaning: 'Not interested, apathetic', synonyms: ['Apathetic'], antonyms: ['Interested', 'Zealous', 'Enthusiastic'] },
      { word: 'Disinterested', meaning: 'Impartial, unbiased, unprejudiced', synonyms: ['Impartial', 'Unbiased'], antonyms: ['Biased'] },
    ],
    example: 'A judge should be disinterested but not uninterested while giving the judgement.',
  },
  {
    id: 'woc-12', number: 12, session: 1,
    words: [
      { word: 'Elicit', meaning: 'Draw out, extract (information or response)', synonyms: ['Extract', 'Draw out'] },
      { word: 'Illicit', meaning: 'Illegal, unlawful, illegitimate', synonyms: ['Illegal', 'Unlawful'], antonyms: ['Legal', 'Legitimate'] },
    ],
    example: 'The police are trying to elicit information from an illicit lover about the murder.',
  },
  {
    id: 'woc-13', number: 13, session: 1,
    words: [
      { word: 'Judicial', meaning: 'Relating to the legal system, courts, or judges' },
      { word: 'Judicious', meaning: 'Wise, sensible, prudent, sagacious', synonyms: ['Wise', 'Prudent', 'Sagacious'], antonyms: ['Foolish'] },
    ],
    example: 'It is a judicious decision to order a judicial enquiry into that case.',
  },
  {
    id: 'woc-14', number: 14, session: 1,
    words: [
      { word: 'Alteration', meaning: 'Change, adjustment, modification', synonyms: ['Modification', 'Adjustment'] },
      { word: 'Altercation', meaning: 'Noisy argument, dispute, fracas', synonyms: ['Fracas', 'Argument'], antonyms: ['Accord', 'Agreement'] },
    ],
    example: 'A minor alteration in the programme has led to an altercation between the two groups.',
  },
  {
    id: 'woc-15', number: 15, session: 1,
    words: [
      { word: 'Accomplish', meaning: 'Achieve or complete successfully' },
      { word: 'Accomplice', meaning: 'Partner in crime; abettor, accessory', synonyms: ['Abettor', 'Accessory'] },
    ],
    example: "I can't be your accomplice to accomplish an unworthy goal.",
  },
  {
    id: 'woc-16', number: 16, session: 1,
    words: [
      { word: 'Pragmatic', meaning: 'Practical, down-to-earth, realistic', synonyms: ['Practical', 'Realistic'], antonyms: ['Impractical', 'Unrealistic'] },
      { word: 'Dogmatic', meaning: 'Stubborn, adamant, inflexible in beliefs', synonyms: ['Adamant', 'Inflexible'], antonyms: ['Open-minded'] },
    ],
    example: "Don't be dogmatic, be pragmatic, if you want to be liked by others.",
  },
  {
    id: 'woc-17', number: 17, session: 1,
    words: [
      { word: 'Wander', meaning: 'Walk aimlessly' },
      { word: 'Squander', meaning: 'Spend extravagantly / waste; dissipate', synonyms: ['Waste', 'Dissipate'], antonyms: ['Save'] },
      { word: 'Ponder', meaning: 'Think carefully; contemplate, reflect, meditate', synonyms: ['Contemplate', 'Reflect', 'Meditate'] },
    ],
    example: 'He squandered all his money wandering here and there and later began to ponder over his folly.',
  },
  {
    id: 'woc-18', number: 18, session: 1,
    words: [
      { word: 'Wench', meaning: 'A young woman' },
      { word: 'Trench', meaning: 'Long, narrow ditch' },
      { word: 'Drench', meaning: 'Get completely wet; soak', synonyms: ['Soak'] },
      { word: 'Stench', meaning: 'Strong unpleasant smell', antonyms: ['Fragrant'] },
    ],
    example: 'A wench got drenched in a trench and entered the room with a stench.',
  },
  {
    id: 'woc-19', number: 19, session: 1,
    words: [
      { word: 'Eject', meaning: 'Throw out, expel', synonyms: ['Expel'] },
      { word: 'Reject', meaning: 'Refuse, decline, discard', synonyms: ['Decline', 'Discard'], antonyms: ['Accept'] },
      { word: 'Dejected', meaning: 'Sad, depressed, despondent, crestfallen, dispirited', synonyms: ['Despondent', 'Crestfallen'], antonyms: ['Cheerful', 'Happy'] },
    ],
    example: 'The dejected lover rejected her invitation and ejected it into the dustbin.',
  },
  {
    id: 'woc-20', number: 20, session: 1,
    words: [
      { word: 'Compulsion', meaning: 'Force, obligation, external pressure', synonyms: ['Obligation', 'Force'] },
      { word: 'Impulsion', meaning: 'Strong inner urge to do something' },
    ],
    example: 'Whatever you do, do out of impulsion not out of compulsion.',
  },

  // ================= SESSION 2 (Sets 21–40) =================
  {
    id: 'woc-21', number: 21, session: 2,
    words: [
      { word: 'Gaudy', meaning: 'Extravagantly bright, showy, tasteless', synonyms: ['Showy'] },
      { word: 'Bawdy', meaning: 'Indecent, vulgar, obscene', synonyms: ['Indecent', 'Vulgar', 'Obscene'], antonyms: ['Clean', 'Decent'] },
    ],
    example: 'A gaudy dress may attract bawdy comments from others.',
  },
  {
    id: 'woc-22', number: 22, session: 2,
    words: [
      { word: 'Apprehension', meaning: 'Fear, worry, anxiety about the future', synonyms: ['Fear', 'Anxiety', 'Worry'], antonyms: ['Confidence'] },
      { word: 'Comprehension', meaning: 'Understanding, grasp', synonyms: ['Understanding', 'Grasp'] },
    ],
    example: 'His apprehension is beyond our comprehension.',
  },
  {
    id: 'woc-23', number: 23, session: 2,
    words: [
      { word: 'Essay', meaning: 'Composition, article, dissertation' },
      { word: 'Assay', meaning: 'Assess, evaluate, estimate, appraise', synonyms: ['Assess', 'Evaluate', 'Appraise'] },
    ],
    example: 'If you write an essay I can assay your worth.',
  },
  {
    id: 'woc-24', number: 24, session: 2,
    words: [
      { word: 'Apprise', meaning: 'Inform, tell, brief', synonyms: ['Inform', 'Brief'] },
      { word: 'Appraise', meaning: 'Assess, evaluate, estimate, assay', synonyms: ['Assess', 'Evaluate', 'Estimate'] },
    ],
    example: 'The central team visited the flood-hit areas to appraise the loss and apprise it to the government.',
  },
  {
    id: 'woc-25', number: 25, session: 2,
    words: [
      { word: 'Agitate', meaning: 'Protest, campaign, or argue vigorously' },
      { word: 'Cogitate', meaning: 'Think deeply; ponder, contemplate', synonyms: ['Ponder', 'Contemplate'], antonyms: ['Ignore', 'Disregard'] },
    ],
    example: 'People should cogitate before they agitate for something.',
  },
  {
    id: 'woc-26', number: 26, session: 2,
    words: [
      { word: 'Attire', meaning: 'Dress, clothing', synonyms: ['Clothing', 'Dress'] },
      { word: 'Satire', meaning: 'Mockery, ridicule, derision, sarcasm', synonyms: ['Mockery', 'Ridicule', 'Sarcasm'] },
    ],
    example: "Your attire in public places shouldn't be an object of satire.",
  },
  {
    id: 'woc-27', number: 27, session: 2,
    words: [
      { word: 'Industrious', meaning: 'Hardworking, diligent, assiduous, sedulous', synonyms: ['Diligent', 'Assiduous', 'Sedulous'], antonyms: ['Indolent', 'Lazy', 'Lethargic'] },
      { word: 'Illustrious', meaning: 'Eminent, famous, distinguished, renowned, acclaimed', synonyms: ['Renowned', 'Eminent', 'Distinguished'] },
    ],
    example: 'If you are industrious today you will become illustrious tomorrow.',
    mnemonic: 'D-I-S-H-A = Diligent, Industrious, Sedulous, Hardworking, Assiduous.',
  },
  {
    id: 'woc-28', number: 28, session: 2,
    words: [
      { word: 'Implore', meaning: 'Request earnestly; beg, entreat, beseech', synonyms: ['Entreat', 'Beseech', 'Beg'] },
      { word: 'Explore', meaning: 'Search through and discover' },
    ],
    example: 'The villagers implored the minister to explore ways to solve the water problem.',
  },
  {
    id: 'woc-29', number: 29, session: 2,
    words: [
      { word: 'Tenacious', meaning: 'Holding tightly; dogged, resolute, firm, persistent', synonyms: ['Resolute', 'Persistent', 'Dogged'], antonyms: ['Loose', 'Yielding'] },
      { word: 'Tenuous', meaning: 'Weak, thin, flimsy', synonyms: ['Weak', 'Flimsy', 'Thin'], antonyms: ['Strong', 'Thick'] },
    ],
    example: 'Once human relations were very tenacious, now they have become tenuous.',
  },
  {
    id: 'woc-30', number: 30, session: 2,
    words: [
      { word: 'Confirm', meaning: 'Make sure, verify, corroborate', synonyms: ['Corroborate', 'Verify'], antonyms: ['Contradict', 'Negate'] },
      { word: 'Conform', meaning: 'Comply with, obey, follow rules', synonyms: ['Comply', 'Follow'], antonyms: ['Flout'] },
    ],
    example: 'Please confirm whether you will be able to conform to the rules.',
  },
  {
    id: 'woc-31', number: 31, session: 2,
    words: [
      { word: 'Funeral', meaning: 'Burial, interment ceremony', synonyms: ['Burial', 'Interment'] },
      { word: 'Funereal', meaning: 'Sad, sorrowful, gloomy like a funeral', synonyms: ['Gloomy', 'Sorrowful'], antonyms: ['Cheerful', 'Lively'] },
    ],
    example: 'People attending a funeral usually appear funereal.',
  },
  {
    id: 'woc-32', number: 32, session: 2,
    words: [
      { word: 'Affluent', meaning: 'Rich, wealthy, prosperous, opulent', synonyms: ['Wealthy', 'Opulent', 'Prosperous'], antonyms: ['Poor', 'Impoverished'] },
      { word: 'Effluents', meaning: 'Liquid waste or sewage discharged into rivers/seas' },
    ],
    example: 'Affluent countries are releasing more effluents into the environment.',
  },
  {
    id: 'woc-33', number: 33, session: 2,
    words: [
      { word: 'Cuddle', meaning: 'Hug, embrace affectionately', synonyms: ['Hug', 'Embrace'] },
      { word: 'Coddle', meaning: 'Pamper, overprotect, cosset', synonyms: ['Pamper', 'Cosset'], antonyms: ['Abuse', 'Maltreat'] },
    ],
    example: 'A mother can cuddle her children but should not coddle them.',
  },
  {
    id: 'woc-34', number: 34, session: 2,
    words: [
      { word: 'Confident', meaning: 'Having faith in oneself', antonyms: ['Diffident'] },
      { word: 'Confidant', meaning: 'Close friend trusted with secrets', antonyms: ['Enemy', 'Foe'] },
    ],
    example: 'Are you confident of your confidant?',
  },
  {
    id: 'woc-35', number: 35, session: 2,
    words: [
      { word: 'Assent', meaning: 'Approval, consent, agreement', synonyms: ['Consent', 'Approval'], antonyms: ['Dissent'] },
      { word: 'Ascent', meaning: 'Climbing up, scaling', synonyms: ['Scaling', 'Climb'], antonyms: ['Descent'] },
    ],
    example: 'My father gave his assent to the ascent of the mountain.',
  },
  {
    id: 'woc-36', number: 36, session: 2,
    words: [
      { word: 'Sensitive', meaning: 'Delicate, easily affected, touchy', synonyms: ['Delicate', 'Touchy'] },
      { word: 'Sensible', meaning: 'Wise, prudent, discreet, judicious, sagacious', synonyms: ['Wise', 'Prudent', 'Judicious'], antonyms: ['Foolish'] },
    ],
    example: 'We need a sensible person to deal with such a sensitive issue.',
  },
  {
    id: 'woc-37', number: 37, session: 2,
    words: [
      { word: 'Maternal', meaning: 'Relating to a mother', antonyms: ['Paternal'] },
      { word: 'Eternal', meaning: 'Everlasting, perpetual, immortal', synonyms: ['Everlasting', 'Perpetual'], antonyms: ['Transient', 'Momentary', 'Short-lived'] },
    ],
    example: 'Maternal love is eternal.',
  },
  {
    id: 'woc-38', number: 38, session: 2,
    words: [
      { word: 'Canon', meaning: 'Rule, standard, or accepted principle', synonyms: ['Rule', 'Principle'] },
      { word: 'Cannon', meaning: 'Large heavy gun mounted on wheels in wars' },
    ],
    example: 'Canon before cannon is a principle of peace.',
  },
  {
    id: 'woc-39', number: 39, session: 2,
    words: [
      { word: 'Approach', meaning: 'Come near or closer to', antonyms: ['Leave'] },
      { word: 'Reproach', meaning: 'Blame, criticise, admonish, rebuke, reprimand, reprove', synonyms: ['Criticise', 'Admonish', 'Rebuke'], antonyms: ['Praise'] },
    ],
    example: 'When he approached his love with a rose, she reproached him.',
  },
  {
    id: 'woc-40', number: 40, session: 2,
    words: [
      { word: 'Quiet', meaning: 'Making little noise; silent', synonyms: ['Silent'], antonyms: ['Loud'] },
      { word: 'Quite', meaning: 'Fully, completely, fairly', synonyms: ['Completely', 'Fairly'], antonyms: ['Partially', 'Incompletely'] },
    ],
    example: 'If you keep quiet I will be quite happy.',
  },

  // ================= SESSION 3 (Sets 41–70) =================
  {
    id: 'woc-41', number: 41, session: 3,
    words: [
      { word: 'Jeer', meaning: 'Mock, ridicule, scoff, deride', synonyms: ['Mock', 'Ridicule', 'Deride'], antonyms: ['Cheer', 'Applaud'] },
      { word: 'Peer', meaning: 'Friend, associate, equal in age or status', synonyms: ['Associate', 'Equal'] },
    ],
    example: 'Never jeer at your peer.',
  },
  {
    id: 'woc-42', number: 42, session: 3,
    words: [
      { word: 'Fanatic', meaning: 'Zealot, extremist, radical', synonyms: ['Zealot', 'Extremist'] },
      { word: 'Lunatic', meaning: 'Mad, insane, psychotic, maniac, deranged', synonyms: ['Insane', 'Deranged'], antonyms: ['Sane'] },
    ],
    example: 'A fanatic is also a kind of lunatic.',
  },
  {
    id: 'woc-43', number: 43, session: 3,
    words: [
      { word: 'Eminent', meaning: 'Famous, renowned, illustrious, distinguished, reputed', synonyms: ['Famous', 'Renowned', 'Illustrious'], antonyms: ['Unknown'] },
      { word: 'Imminent', meaning: 'About to happen; impending, menacing, looming', synonyms: ['Impending', 'Looming'] },
    ],
    example: "The doctors say that the eminent singer's death is imminent.",
  },
  {
    id: 'woc-44', number: 44, session: 3,
    words: [
      { word: 'Fragile', meaning: 'Easily broken; brittle, delicate, frangible', synonyms: ['Brittle', 'Delicate'], antonyms: ['Robust', 'Strong', 'Sturdy'] },
      { word: 'Agile', meaning: 'Quick and easy in movement; nimble, lithe, supple', synonyms: ['Nimble', 'Lithe', 'Supple'], antonyms: ['Clumsy', 'Slow'] },
    ],
    example: 'Agile movements should be avoided around fragile glass articles.',
  },
  {
    id: 'woc-45', number: 45, session: 3,
    words: [
      { word: 'Avid', meaning: 'Enthusiastic, ardent, passionate, keen, eager', synonyms: ['Ardent', 'Eager', 'Keen'], antonyms: ['Apathetic', 'Uninterested'] },
      { word: 'Livid', meaning: 'Extremely angry; furious, infuriated, enraged, incensed, wrathful', synonyms: ['Furious', 'Enraged', 'Wrathful'], antonyms: ['Delighted', 'Pleased'] },
      { word: 'Insipid', meaning: 'Not interesting; dull, boring, bland', synonyms: ['Bland', 'Dull'], antonyms: ['Tasty', 'Interesting'] },
    ],
    example: 'The avid filmgoers were livid with the director for making such an insipid movie.',
  },
  {
    id: 'woc-46', number: 46, session: 3,
    words: [
      { word: 'Canny', meaning: 'Shrewd, judicious, astute, discerning', synonyms: ['Shrewd', 'Astute', 'Discerning'], antonyms: ['Foolish', 'Reckless'] },
      { word: 'Uncanny', meaning: 'Strange, mysterious, supernatural, eerie', synonyms: ['Eerie', 'Mysterious'], antonyms: ['Ordinary', 'Unremarkable'] },
    ],
    example: 'Even a canny person cannot resolve this uncanny problem.',
  },
  {
    id: 'woc-47', number: 47, session: 3,
    words: [
      { word: 'Exalt', meaning: 'Praise, extol, glorify', synonyms: ['Extol', 'Glorify'], antonyms: ['Disparage'] },
      { word: 'Exult', meaning: 'Rejoice, elate, delight greatly', synonyms: ['Rejoice', 'Delight'], antonyms: ['Lament', 'Grieve'] },
    ],
    example: 'He exulted when he was exalted by his friends on his success.',
  },
  {
    id: 'woc-48', number: 48, session: 3,
    words: [
      { word: 'Curious', meaning: '1. Eager to learn; 2. Strange, peculiar, bizarre', synonyms: ['Eager', 'Bizarre'], antonyms: ['Ordinary'] },
      { word: 'Spurious', meaning: 'Fake, false, bogus, counterfeit', synonyms: ['Counterfeit', 'Bogus', 'Fake'], antonyms: ['Authentic', 'Genuine'] },
      { word: 'Furious', meaning: 'Extremely angry; livid, enraged, incensed, fuming', synonyms: ['Enraged', 'Livid', 'Fuming'], antonyms: ['Calm', 'Placid'] },
    ],
    example: 'He consumed spurious liquor and behaved in a curious way before a furious mob.',
  },
  {
    id: 'woc-49', number: 49, session: 3,
    words: [
      { word: 'Perspicuous', meaning: 'Clearly expressed; lucid, limpid, pellucid', synonyms: ['Lucid', 'Limpid', 'Pellucid'], antonyms: ['Ambiguous', 'Obscure'] },
      { word: 'Perspicacious', meaning: 'Quick in noticing and judging accurately; shrewd, astute, discerning', synonyms: ['Astute', 'Shrewd', 'Discerning'], antonyms: ['Dull', 'Stupid'] },
    ],
    example: 'Only a perspicacious writer can write in a perspicuous style.',
  },
  {
    id: 'woc-50', number: 50, session: 3,
    words: [
      { word: 'Comprehensive', meaning: 'Complete, thorough, covering everything', synonyms: ['Thorough', 'Complete'], antonyms: ['Incomplete'] },
      { word: 'Comprehensible', meaning: 'Able to be understood; intelligible, lucid, limpid', synonyms: ['Intelligible', 'Lucid'], antonyms: ['Incomprehensible', 'Opaque'] },
    ],
    example: 'The study material provided by the academy is not only comprehensive but also comprehensible.',
  },
  {
    id: 'woc-51', number: 51, session: 3,
    words: [
      { word: 'Object', meaning: 'Aim, goal, or purpose' },
      { word: 'Abject', meaning: 'Miserable, wretched, despicable', synonyms: ['Miserable', 'Wretched'], antonyms: ['Proud'] },
    ],
    example: 'My object in life is to uplift people living in abject poverty.',
  },
  {
    id: 'woc-52', number: 52, session: 3,
    words: [
      { word: 'Urban', meaning: 'Relating to a city or town' },
      { word: 'Urbane', meaning: 'Refined, cultured, poised, sophisticated, civilized', synonyms: ['Sophisticated', 'Cultured', 'Refined'], antonyms: ['Uncouth'] },
    ],
    example: 'Urban people are expected to have urbane manners.',
  },
  {
    id: 'woc-53', number: 53, session: 3,
    words: [
      { word: 'Considerate', meaning: 'Kind, helpful, attentive, thoughtful, concerned', synonyms: ['Thoughtful', 'Kind'], antonyms: ['Inconsiderate', 'Unconcerned'] },
      { word: 'Considerable', meaning: 'Moderately large; substantial, sizeable', synonyms: ['Substantial', 'Sizeable'], antonyms: ['Paltry'] },
    ],
    example: 'My boss is considerably considerate.',
  },
  {
    id: 'woc-54', number: 54, session: 3,
    words: [
      { word: 'Affection', meaning: 'Fondness, liking, warm attachment', synonyms: ['Fondness'], antonyms: ['Aversion'] },
      { word: 'Affectation', meaning: 'Pretension, insincerity, artificial display', synonyms: ['Pretension', 'Insincerity'], antonyms: ['Naturalness'] },
    ],
    example: 'I need your affection, not affectation.',
  },
  {
    id: 'woc-55', number: 55, session: 3,
    words: [
      { word: 'Negligent', meaning: 'Careless, remiss, inattentive', synonyms: ['Careless', 'Remiss'], antonyms: ['Careful', 'Attentive'] },
      { word: 'Negligible', meaning: 'Too small to consider; trivial, insignificant, trifling', synonyms: ['Trivial', 'Insignificant'], antonyms: ['Significant'] },
    ],
    example: '(i) He is very negligent in his work. (ii) The difference between the two products is negligible.',
  },
  {
    id: 'woc-56', number: 56, session: 3,
    words: [
      { word: 'Assiduous', meaning: 'Showing great care and perseverance; diligent, meticulous', synonyms: ['Diligent', 'Meticulous'] },
      { word: 'Insidious', meaning: 'Gradually and secretly causing harm; stealthy', synonyms: ['Stealthy'] },
    ],
    example: "(i) Unless you are assiduous in your work you can't succeed. (ii) Cancer is an insidious disease.",
  },
  {
    id: 'woc-57', number: 57, session: 3,
    words: [
      { word: 'Conscious', meaning: 'Aware, awake, cognizant', synonyms: ['Aware', 'Cognizant'] },
      { word: 'Conscience', meaning: 'Inner sense of right and wrong; moral judge' },
      { word: 'Conscientious', meaning: 'Diligent, thorough, careful, punctilious', synonyms: ['Diligent', 'Punctilious'], antonyms: ['Casual'] },
    ],
    example: "(i) She is conscious of her mistakes. (ii) My conscience doesn't permit lies. (iii) A conscientious officer is always respected.",
  },
  {
    id: 'woc-58', number: 58, session: 3,
    words: [
      { word: 'Soar', meaning: 'Rise rapidly; shoot up, skyrocket', synonyms: ['Skyrocket'], antonyms: ['Plummet'] },
      { word: 'Sore', meaning: 'Painful raw spot, abscess, boil' },
      { word: 'Sour', meaning: 'Sharp acidic taste like lemon' },
    ],
    example: '(i) Prices are soaring. (ii) My feet were sore after walking. (iii) These plums are a bit sour.',
  },
  {
    id: 'woc-59', number: 59, session: 3,
    words: [
      { word: 'Hapless', meaning: 'Unfortunate, unlucky', synonyms: ['Unfortunate', 'Unlucky'], antonyms: ['Lucky'] },
      { word: 'Hopeless', meaning: 'Without hope; desperate, dejected', synonyms: ['Desperate', 'Dejected'], antonyms: ['Optimistic', 'Hopeful'] },
    ],
    example: 'After losing the election five times, the hapless leader was in a hopeless condition.',
  },
  {
    id: 'woc-60', number: 60, session: 3,
    words: [
      { word: 'Allusion', meaning: 'Indirect reference, insinuation', synonyms: ['Reference', 'Insinuation'] },
      { word: 'Illusion', meaning: 'False idea, delusion, misconception', synonyms: ['Delusion', 'Misconception'] },
    ],
    example: 'He made an allusion that she is under an illusion.',
  },
  {
    id: 'woc-61', number: 61, session: 3,
    words: [
      { word: 'Economic', meaning: 'Related to economics or the economy' },
      { word: 'Economical', meaning: 'Careful in spending; frugal, thrifty, provident, prudent', synonyms: ['Thrifty', 'Frugal', 'Prudent'], antonyms: ['Spendthrift', 'Prodigal', 'Profligate', 'Extravagant'] },
    ],
    example: 'Unless you are economical, you cannot improve the economic condition of your family.',
  },
  {
    id: 'woc-62', number: 62, session: 3,
    words: [
      { word: 'Censor', meaning: 'To examine and cut objectionable content' },
      { word: 'Censure', meaning: 'Criticise severely; chastise, lambast, berate, reprimand, rebuke', synonyms: ['Criticise', 'Lambast', 'Chastise'], antonyms: ['Praise', 'Commend'] },
    ],
    example: 'The censor board was censured by the public.',
  },
  {
    id: 'woc-63', number: 63, session: 3,
    words: [
      { word: 'Stationary', meaning: 'Not moving; fixed, constant', synonyms: ['Fixed', 'Still'], antonyms: ['Moving'] },
      { word: 'Stationery', meaning: 'Writing materials such as pens, pencils, erasers' },
    ],
    example: 'The stationary cart outside the school sells affordable stationery.',
    mnemonic: 'StationEry = pEns, pEncils, Erasers.',
  },
  {
    id: 'woc-64', number: 64, session: 3,
    words: [
      { word: 'Artist', meaning: 'Painter or creator of visual arts' },
      { word: 'Artiste', meaning: 'Professional entertainer, singer, actor, or dancer' },
      { word: 'Artisan', meaning: 'Skilled craftsman making items by hand' },
      { word: 'Artful', meaning: 'Clever, sly, crafty', antonyms: ['Ingenuous', 'Honest'] },
      { word: 'Artless', meaning: 'Ingenuous, innocent, childlike, naive', antonyms: ['Artful'] },
    ],
    example: '(i) Artisans lost their livelihoods. (ii) Ravi Varma is a great artist. (iii) The legendary singer was a gifted artiste.',
  },
  {
    id: 'woc-65', number: 65, session: 3,
    words: [
      { word: 'Mettle', meaning: 'Bravery, determination, fortitude, tenacity, steadfastness', synonyms: ['Fortitude', 'Steadfastness'], antonyms: ['Timidity'] },
      { word: 'Settle', meaning: 'Start living in a place or resolve a matter' },
    ],
    example: 'If you have the mettle you can settle anywhere on earth.',
  },
  {
    id: 'woc-66', number: 66, session: 3,
    words: [
      { word: 'Momentous', meaning: 'Important, significant, crucial, vital, pivotal', synonyms: ['Pivotal', 'Significant', 'Crucial'], antonyms: ['Unimportant', 'Trivial'] },
      { word: 'Momentary', meaning: 'Short-lived, transient, temporary, ephemeral', synonyms: ['Transient', 'Ephemeral'], antonyms: ['Permanent', 'Immortal', 'Eternal'] },
    ],
    example: 'A momentary lapse of concentration can ruin a momentous decision.',
  },
  {
    id: 'woc-67', number: 67, session: 3,
    words: [
      { word: 'Collision', meaning: 'Physical crash or colliding impact' },
      { word: 'Collusion', meaning: 'Secret illegal conspiracy, connivance, complicity, plotting', synonyms: ['Conspiracy', 'Complicity', 'Connivance'] },
    ],
    example: 'Two drivers died in a head-on collision; investigators found the contractor acted in collusion.',
  },
  {
    id: 'woc-68', number: 68, session: 3,
    words: [
      { word: 'Prosecute', meaning: 'Initiate legal proceedings or formally charge' },
      { word: 'Persecute', meaning: 'Harass, torture, torment, maltreat', synonyms: ['Harass', 'Torment', 'Maltreat'] },
    ],
    example: 'He was prosecuted by the court because he persecuted his wife.',
  },
  {
    id: 'woc-69', number: 69, session: 3,
    words: [
      { word: 'Compliment', meaning: 'To congratulate or express praise' },
      { word: 'Complement', meaning: 'Something that completes, matches, or perfects another' },
    ],
    example: 'I complimented my friend; her dress complements her style.',
    mnemonic: 'ComplIment = I praise · ComplEment = completes/Enhances.',
  },
  {
    id: 'woc-70', number: 70, session: 3,
    words: [
      { word: 'Childish', meaning: 'Immature, foolish (negative)', antonyms: ['Mature'] },
      { word: 'Childlike', meaning: 'Innocent, artless, naive (positive)' },
    ],
    example: "People admire childlike simplicity; don't be so childish.",
  },
];

export const TOTAL_WOC_SETS = CONFUSED_WORDS_DATA.length;
export const TOTAL_WOC_WORDS = CONFUSED_WORDS_DATA.reduce(
  (sum, s) => sum + s.words.length,
  0
);
