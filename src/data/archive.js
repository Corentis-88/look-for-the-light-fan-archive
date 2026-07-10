/**
 * Game-canon archive data for a non-commercial The Last of Us fan experience.
 *
 * SPOILER POLICY: status, arc, walkthrough, story, and timeline fields contain
 * full spoilers for The Last of Us Part I, Left Behind, and Part II.
 * Character taglines are original editorial copy, not dialogue quotations.
 */

export const characters = [
  {
    id: "ellie-williams",
    name: "Ellie Williams",
    role: "Immune survivor · playable protagonist",
    game: "Part I · Left Behind · Part II",
    affiliation: "Boston QZ / Jackson",
    status: "Alive (end of Part II)",
    tagline: "A spark that survives every attempt to turn it into a weapon.",
    summary: "Born after the outbreak, Ellie is the only known person to remain symptom-free after infection. Her wit, curiosity, musicality, and ferocious survival instinct sit beside a deep burden of survivor's guilt.",
    arc: "She crosses the country believing her immunity can give the deaths around her meaning. Joel's choice at Salt Lake City, and his lie about it, fractures that belief; Part II follows her grief-driven pursuit of Abby until she finally refuses one last killing, though the choice costs her home and much of the life she knew.",
    traits: ["resourceful", "guarded", "funny", "musical", "relentless"],
    relationships: ["Joel — surrogate father", "Dina — partner", "Riley — first love", "Tommy — family", "JJ — family"],
    color: "#d8b65c",
    portraitVariant: "moth"
  },
  {
    id: "joel-miller",
    name: "Joel Miller",
    role: "Smuggler · survivor · playable protagonist",
    game: "Part I · Part II",
    affiliation: "Boston smugglers / Jackson",
    status: "Deceased",
    tagline: "A closed heart learns to open, then pays the bill for every old wound.",
    summary: "A Texas contractor and single father before the outbreak, Joel becomes a hardened smuggler after Sarah's death. He is practical, capable, and often brutal, but his bond with Ellie reawakens a tenderness he had buried for two decades.",
    arc: "An escort job becomes a second chance at fatherhood. At the Firefly hospital he saves Ellie by force and hides the truth; years later he accepts the damage this causes between them, and his earlier violence finally reaches him through Abby.",
    traits: ["protective", "pragmatic", "skilled", "stubborn", "remorseful"],
    relationships: ["Ellie — surrogate daughter", "Tommy — younger brother", "Sarah — daughter", "Tess — partner", "Maria — sister-in-law"],
    color: "#9b6d45",
    portraitVariant: "watch"
  },
  {
    id: "abby-anderson",
    name: "Abby Anderson",
    role: "WLF soldier · playable protagonist",
    game: "Part II",
    affiliation: "Washington Liberation Front / former Firefly",
    status: "Alive (end of Part II)",
    tagline: "Strength built for vengeance discovers a reason to shelter instead.",
    summary: "Abby is a former Firefly and elite WLF soldier whose father, surgeon Jerry Anderson, was killed by Joel. Years of training turn her grief into a single objective, but completing it brings no peace.",
    arc: "After killing Joel, Abby's perspective widens through Yara and Lev, two Seraphites who save her life. Protecting them costs her standing with the WLF and redirects her toward the Fireflies; Ellie ultimately frees her from the Rattlers and lets her leave with Lev.",
    traits: ["disciplined", "powerful", "loyal", "fearful of heights", "protective"],
    relationships: ["Jerry — father", "Lev — found family", "Owen — former partner", "Yara — ally", "Ellie — adversary"],
    color: "#79aeb2",
    portraitVariant: "coin"
  },
  {
    id: "tess-servopoulos",
    name: "Tess Servopoulos",
    role: "Smuggler · expedition leader",
    game: "Part I",
    affiliation: "Boston smugglers",
    status: "Deceased",
    tagline: "The deal becomes a cause only when time has already run out.",
    summary: "Joel's formidable smuggling partner is respected and feared in the Boston underworld. She reads people quickly and keeps the pair moving when Joel would rather retreat.",
    arc: "After being bitten outside the QZ, Tess treats Ellie's immunity as proof that their mission matters. She stays behind at the Capitol Building to buy Joel and Ellie time, turning a failed delivery into the journey that defines them.",
    traits: ["decisive", "tough", "persuasive", "practical", "brave"],
    relationships: ["Joel — smuggling partner", "Ellie — precious cargo turned hope", "Robert — rival", "Marlene — client"],
    color: "#b26f54",
    portraitVariant: "capitol"
  },
  {
    id: "tommy-miller",
    name: "Tommy Miller",
    role: "Patrolman · former Firefly",
    game: "Part I · Part II",
    affiliation: "Jackson / former Firefly",
    status: "Alive (end of Part II)",
    tagline: "A gentler future never fully silences the rifle behind him.",
    summary: "Joel's younger brother survives the outbreak beside him, later rejecting their methods to join the Fireflies. He helps build a stable life in Jackson with Maria, but retains the tracking and marksmanship of his harsher years.",
    arc: "Tommy offers Joel and Ellie sanctuary and helps finish their route west. Joel's murder pulls him back into vengeance; his Seattle injuries and losses leave him embittered, and his pressure helps send Ellie toward Santa Barbara.",
    traits: ["idealistic", "capable", "loyal", "restless", "vengeful"],
    relationships: ["Joel — older brother", "Maria — estranged wife", "Ellie — niece-like bond", "Jesse — ally"],
    color: "#6f8e5d",
    portraitVariant: "rifle"
  },
  {
    id: "marlene",
    name: "Marlene",
    role: "Firefly commander",
    game: "Part I · Left Behind",
    affiliation: "Fireflies",
    status: "Deceased",
    tagline: "Hope becomes command, and command demands an unbearable price.",
    summary: "Leader of the Boston Fireflies and a friend of Ellie's mother, Anna, Marlene carries both a revolutionary cause and a personal duty toward Ellie. She is wounded when she entrusts Ellie to Joel and Tess.",
    arc: "Marlene reaches Salt Lake City after enormous losses and authorizes the fatal operation intended to create a vaccine. She confronts Joel after he removes Ellie from surgery, and he kills her to prevent any pursuit.",
    traits: ["charismatic", "strategic", "burdened", "resolute", "protective"],
    relationships: ["Ellie — ward", "Anna — late friend", "Riley — recruit", "Joel — courier and adversary"],
    color: "#d05b4f",
    portraitVariant: "firefly"
  },
  {
    id: "dina",
    name: "Dina",
    role: "Jackson patrol scout",
    game: "Part II",
    affiliation: "Jackson",
    status: "Alive (end of Part II)",
    tagline: "Warmth with a knife at its belt and boundaries strong enough to survive.",
    summary: "Dina is an observant, funny, and highly capable Jackson resident. She joins Ellie's Seattle pursuit without hesitation and reveals along the way that she is pregnant with Jesse's child.",
    arc: "Dina creates a home with Ellie and JJ after Seattle, but refuses to let revenge consume that family a second time. When Ellie leaves for Santa Barbara, Dina chooses safety and is gone when Ellie returns.",
    traits: ["affectionate", "quick-witted", "steadfast", "resourceful", "self-respecting"],
    relationships: ["Ellie — partner", "Jesse — former partner", "JJ — son", "Tommy — friend"],
    color: "#c98f63",
    portraitVariant: "bracelet"
  },
  {
    id: "jesse",
    name: "Jesse",
    role: "Jackson patrol leader",
    game: "Part II",
    affiliation: "Jackson",
    status: "Deceased",
    tagline: "Dependability walks into chaos because friends are already there.",
    summary: "Jesse is a calm, respected patrol leader and Dina's former partner. He follows Ellie and Dina to Seattle, prioritizing people over the revenge mission whenever the two conflict.",
    arc: "He helps extract Ellie from Hillcrest and later searches for Tommy. Abby kills him instantly during the theater confrontation; his son JJ is born after his death.",
    traits: ["reliable", "level-headed", "loyal", "dry-humored", "selfless"],
    relationships: ["Dina — former partner", "JJ — son", "Ellie — friend", "Tommy — ally"],
    color: "#8fa66b",
    portraitVariant: "patrol"
  },
  {
    id: "lev",
    name: "Lev",
    role: "Seraphite exile · archer",
    game: "Part II",
    affiliation: "Former Seraphite / Abby's companion",
    status: "Alive (end of Part II)",
    tagline: "A quiet arrow aimed beyond every rule that tried to name his life.",
    summary: "Lev is a young trans boy raised among the Seraphites. After rejecting the role imposed on him and shaving his head, he flees with his sister Yara and becomes a gifted guide and archer.",
    arc: "Lev saves Abby and gradually becomes her moral anchor and found family. He loses Yara and his mother on the Seraphite island, survives captivity by the Rattlers, and leaves Santa Barbara with Abby.",
    traits: ["principled", "curious", "agile", "compassionate", "brave"],
    relationships: ["Yara — sister", "Abby — found family", "mother — tragic bond"],
    color: "#8bb09b",
    portraitVariant: "arrow"
  },
  {
    id: "yara",
    name: "Yara",
    role: "Seraphite exile",
    game: "Part II",
    affiliation: "Former Seraphite",
    status: "Deceased",
    tagline: "A sister turns exile into a promise and keeps it to the final breath.",
    summary: "Yara escapes the Seraphites with Lev and protects him even after her arm is shattered by their pursuers. Her steadiness challenges Abby's assumptions about the people her faction calls Scars.",
    arc: "Abby and Lev secure medical supplies so Mel can amputate Yara's injured arm. Yara returns to the island for Lev and dies after shooting Isaac, buying Abby and Lev a chance to escape.",
    traits: ["devoted", "composed", "resilient", "protective", "empathetic"],
    relationships: ["Lev — brother", "Abby — rescuer and friend", "Mel — surgeon"],
    color: "#a99374",
    portraitVariant: "hammer"
  },
  {
    id: "riley-abel",
    name: "Riley Abel",
    role: "FEDRA cadet · Firefly recruit",
    game: "Left Behind",
    affiliation: "Fireflies",
    status: "Deceased",
    tagline: "One stolen night proves brief joy can alter an entire lifetime.",
    summary: "Riley is Ellie's closest friend in the Boston military school and the person who introduces her to life beyond FEDRA walls. Recruited by the Fireflies, she returns to share one final night with Ellie.",
    arc: "Riley plans to leave Boston but chooses Ellie over the assignment. Both are bitten after their mall hideout is overrun; Riley succumbs while Ellie's infection never progresses.",
    traits: ["adventurous", "rebellious", "playful", "romantic", "impulsive"],
    relationships: ["Ellie — best friend and first love", "Marlene — Firefly commander"],
    color: "#e28d6d",
    portraitVariant: "walkman"
  },
  {
    id: "sarah-miller",
    name: "Sarah Miller",
    role: "Joel's daughter",
    game: "Part I",
    affiliation: "Miller family",
    status: "Deceased",
    tagline: "A birthday gift keeps ticking long after the world stops.",
    summary: "Sarah is Joel's twelve-year-old daughter and the player's first viewpoint on outbreak night in Austin. Her warmth and ordinary home life establish what the pandemic destroys.",
    arc: "She is wounded by a soldier acting under orders while escaping the city and dies in Joel's arms. Her loss shapes Joel's emotional withdrawal and makes his later bond with Ellie both healing and terrifying to him.",
    traits: ["caring", "observant", "gentle", "witty", "brave"],
    relationships: ["Joel — father", "Tommy — uncle"],
    color: "#d6a453",
    portraitVariant: "watch"
  },
  {
    id: "bill",
    name: "Bill",
    role: "Survivalist and trap-maker",
    game: "Part I",
    affiliation: "Independent / Lincoln",
    status: "Alive when last seen",
    tagline: "Every perimeter is secure except the one around grief.",
    summary: "Bill maintains a heavily trapped section of Lincoln, Massachusetts, trading supplies with Joel and Tess. His mechanical skill, paranoia, and abrasive independence have kept him alive but isolated.",
    arc: "He helps Joel and Ellie obtain a working vehicle, then discovers that his estranged partner Frank died while trying to leave. Bill survives their departure, serving as a warning about safety without connection.",
    traits: ["inventive", "paranoid", "abrasive", "prepared", "lonely"],
    relationships: ["Frank — partner", "Joel — trading contact", "Tess — trading contact", "Ellie — reluctant guest"],
    color: "#8e7a45",
    portraitVariant: "trap"
  },
  {
    id: "frank",
    name: "Frank",
    role: "Lincoln survivor",
    game: "Part I",
    affiliation: "Independent / Lincoln",
    status: "Deceased",
    tagline: "The road out is cruel, but the cage had already become unbearable.",
    summary: "Frank was Bill's partner and shared his fortified life in Lincoln. The relationship deteriorated under isolation and Bill's controlling survival routines.",
    arc: "Frank tries to take a battery and leave town, is bitten, and dies by suicide before turning. His letter and body reveal the personal cost hidden beneath Bill's defenses.",
    traits: ["independent", "frustrated", "determined", "resourceful"],
    relationships: ["Bill — partner"],
    color: "#7c8d68",
    portraitVariant: "battery"
  },
  {
    id: "henry-burrell",
    name: "Henry Burrell",
    role: "Survivor and guardian",
    game: "Part I",
    affiliation: "Pittsburgh survivors",
    status: "Deceased",
    tagline: "A brother plans every exit until love leaves none.",
    summary: "Henry protects his younger brother Sam while evading Pittsburgh's Hunters. Cautious and pragmatic, he first treats Joel and Ellie as temporary allies, then begins to trust them.",
    arc: "The group escapes the city and abandoned sewers, but Sam is bitten. Henry shoots infected Sam to save Ellie, then immediately takes his own life in shock and despair.",
    traits: ["protective", "cautious", "responsible", "hopeful", "traumatized"],
    relationships: ["Sam — younger brother", "Joel — uneasy ally", "Ellie — ally"],
    color: "#6c87a0",
    portraitVariant: "radio"
  },
  {
    id: "sam-burrell",
    name: "Sam Burrell",
    role: "Young survivor",
    game: "Part I",
    affiliation: "Pittsburgh survivors",
    status: "Deceased",
    tagline: "A robot toy and a brave face cannot quiet the fear underneath.",
    summary: "Sam is Henry's younger brother, a thoughtful child eager for friendship after a life defined by danger. He bonds quickly with Ellie over toys, games, and the things their guardians forbid.",
    arc: "A Runner bites Sam during the escape from the suburbs. He hides the wound, turns overnight, and is killed by Henry while attacking Ellie.",
    traits: ["curious", "sensitive", "playful", "anxious", "brave"],
    relationships: ["Henry — older brother", "Ellie — friend"],
    color: "#74a0bb",
    portraitVariant: "robot"
  },
  {
    id: "maria-miller",
    name: "Maria Miller",
    role: "Jackson community leader",
    game: "Part I · Part II",
    affiliation: "Jackson",
    status: "Alive (end of Part II)",
    tagline: "Community is a daily practice, not a wall on a map.",
    summary: "Maria helps lead Jackson and guards its people with a balance of empathy and hard judgment. She is Tommy's wife and understands the dangers attached to the Miller brothers' past.",
    arc: "She welcomes Ellie and Joel into Jackson and later reluctantly allows Ellie and Dina to pursue Tommy, supplying horses and warning them to return. Tommy's obsession after Seattle leaves their marriage strained or separated.",
    traits: ["pragmatic", "authoritative", "compassionate", "protective", "organized"],
    relationships: ["Tommy — estranged husband", "Joel — brother-in-law", "Ellie — community member", "Jesse — patrol leader"],
    color: "#9c7c5d",
    portraitVariant: "gate"
  },
  {
    id: "owen-moore",
    name: "Owen Moore",
    role: "WLF soldier · former Firefly",
    game: "Part II",
    affiliation: "WLF / former Firefly",
    status: "Deceased",
    tagline: "The horizon keeps calling someone exhausted by other people's wars.",
    summary: "Owen is Abby's former partner and one of the ex-Fireflies who travel to Jackson. He retains a strong aversion to dehumanizing enemies and dreams of leaving Seattle for something less corrosive.",
    arc: "After refusing to kill an elderly Seraphite, Owen deserts the WLF and plans to seek rumored Fireflies in Santa Barbara. Ellie kills him during a struggle at the aquarium.",
    traits: ["idealistic", "restless", "empathetic", "conflicted", "reckless"],
    relationships: ["Abby — former partner", "Mel — partner", "Jerry — mentor figure", "Ellie — killer"],
    color: "#5f8e9d",
    portraitVariant: "aquarium"
  },
  {
    id: "mel",
    name: "Mel",
    role: "WLF medic · former Firefly",
    game: "Part II",
    affiliation: "WLF / former Firefly",
    status: "Deceased",
    tagline: "A healer caught inside a mission that keeps asking her to harden.",
    summary: "Mel is a skilled medic trained by Jerry Anderson, Owen's partner, and a member of the Salt Lake group. Pregnant during the Seattle campaign, she grows openly distrustful of Abby's violence.",
    arc: "Mel saves Yara through an emergency amputation even while planning to leave Seattle. She and her unborn child die when Ellie, unaware of the pregnancy, kills her during the aquarium confrontation.",
    traits: ["clinical", "candid", "brave", "resentful", "compassionate"],
    relationships: ["Owen — partner", "Jerry — mentor", "Abby — former friend", "Yara — patient"],
    color: "#b0a16e",
    portraitVariant: "medical"
  },
  {
    id: "manny-alvarez",
    name: "Manny Alvarez",
    role: "WLF soldier",
    game: "Part II",
    affiliation: "Washington Liberation Front",
    status: "Deceased",
    tagline: "Easy laughter lives beside the certainty of a trained rifle.",
    summary: "Manny is one of Abby's closest friends and a senior WLF fighter. Gregarious among his unit and devoted to his father, he is also ruthless toward people he regards as enemies.",
    arc: "He accompanies Abby from the stadium through the forward base and later helps her survive Tommy's sniper fire. Tommy kills him at the marina with a single shot.",
    traits: ["charismatic", "loyal", "confident", "capable", "ruthless"],
    relationships: ["Abby — close friend", "Mel — friend", "Isaac — commander", "Tommy — killer"],
    color: "#c3835b",
    portraitVariant: "stadium"
  },
  {
    id: "nora-harris",
    name: "Nora Harris",
    role: "WLF medic · former Firefly",
    game: "Part II",
    affiliation: "WLF / former Firefly",
    status: "Deceased",
    tagline: "Loyalty holds even as spores erase the last safe exit.",
    summary: "Nora is a medic at Lakehill Seattle Hospital and part of Abby's Salt Lake crew. She is loyal to her friends and helps Abby obtain supplies for Yara despite the risk.",
    arc: "Ellie corners Nora in the hospital and drives her into a spore-filled lower level. Already doomed by exposure, Nora is tortured until she reveals Abby's location and dies soon after.",
    traits: ["loyal", "defiant", "medically skilled", "quick-thinking", "tough"],
    relationships: ["Abby — friend", "Jerry — former colleague", "Ellie — pursuer"],
    color: "#725b85",
    portraitVariant: "hospital"
  },
  {
    id: "isaac-dixon",
    name: "Isaac Dixon",
    role: "WLF commander",
    game: "Part II",
    affiliation: "Washington Liberation Front",
    status: "Deceased",
    tagline: "A liberator's certainty calcifies into another commander's war.",
    summary: "Isaac helps overthrow FEDRA in Seattle and becomes the WLF's authoritarian leader. He prizes military discipline, tolerates torture, and commits his army to destroying the Seraphites.",
    arc: "Isaac launches an invasion of the Seraphite island during a storm. When Abby shields Lev, he threatens them both; Yara shoots him before WLF soldiers kill her.",
    traits: ["commanding", "patient", "ruthless", "strategic", "authoritarian"],
    relationships: ["Abby — favored soldier turned defector", "Manny — subordinate", "Yara — killer"],
    color: "#4d5964",
    portraitVariant: "wolf"
  },
  {
    id: "jerry-anderson",
    name: "Jerry Anderson",
    role: "Firefly surgeon",
    game: "Part I · Part II",
    affiliation: "Fireflies",
    status: "Deceased",
    tagline: "A doctor's impossible decision becomes a daughter's unfinished war.",
    summary: "Jerry is Abby's father and the Salt Lake Fireflies' lead surgeon. He believes Ellie's mutated infection could enable a vaccine and prepares an operation that she cannot survive.",
    arc: "Joel kills Jerry in the operating room while rescuing the unconscious Ellie. Part II reframes that moment through Abby's loss and shows Jerry as both a caring father and a doctor accepting a profound ethical compromise.",
    traits: ["compassionate", "scientifically driven", "idealistic", "conflicted", "protective"],
    relationships: ["Abby — daughter", "Marlene — commander", "Mel — student", "Joel — killer"],
    color: "#d6d1b5",
    portraitVariant: "surgeon"
  },
  {
    id: "david",
    name: "David",
    role: "Silver Lake leader",
    game: "Part I",
    affiliation: "Silver Lake cannibals",
    status: "Deceased",
    tagline: "Polite words conceal the appetite for power beneath them.",
    summary: "David leads a starving settlement near Silver Lake and initially presents himself to Ellie as a reasonable trader. His group secretly eats human flesh, and his interest in Ellie becomes controlling and predatory.",
    arc: "He trades penicillin for deer meat, then captures Ellie after revealing his connection to the men Joel killed. Ellie resists recruitment, escapes, and kills him in a burning restaurant.",
    traits: ["manipulative", "patient", "charismatic", "predatory", "violent"],
    relationships: ["James — lieutenant", "Ellie — captive and killer", "Joel — enemy"],
    color: "#7e4f43",
    portraitVariant: "cleaver"
  },
  {
    id: "james",
    name: "James",
    role: "David's lieutenant",
    game: "Part I",
    affiliation: "Silver Lake cannibals",
    status: "Deceased",
    tagline: "Suspicion sees the danger clearly but still obeys the wrong man.",
    summary: "James is David's wary second-in-command. He distrusts Ellie from their first exchange and questions David's decision to spare and recruit her.",
    arc: "James delivers penicillin as promised, later participates in Ellie's captivity, and is killed by her while preparing to butcher her.",
    traits: ["wary", "obedient", "practical", "hostile", "armed"],
    relationships: ["David — leader", "Ellie — captive and killer"],
    color: "#6e5144",
    portraitVariant: "winter"
  },
  {
    id: "robert",
    name: "Robert",
    role: "Boston arms dealer",
    game: "Part I",
    affiliation: "Boston criminal network",
    status: "Deceased",
    tagline: "A stolen shipment buys only a shorter route to the inevitable.",
    summary: "Robert is a Boston black-market dealer who sells weapons promised to Joel and Tess to the Fireflies. He relies on hired muscle and barricaded territory to avoid repayment.",
    arc: "Joel and Tess dismantle his defenses and corner him at the docks. Tess kills him after he reveals that Marlene has the guns.",
    traits: ["duplicitous", "nervous", "connected", "opportunistic"],
    relationships: ["Tess — creditor", "Joel — creditor", "Marlene — buyer"],
    color: "#84634a",
    portraitVariant: "docks"
  },
  {
    id: "eugene-linden",
    name: "Eugene Linden",
    role: "Jackson patrolman · former Firefly",
    game: "Part II",
    affiliation: "Jackson / former Firefly",
    status: "Deceased before Part II",
    tagline: "A hidden workbench remembers the rebel behind the grandfather.",
    summary: "Eugene was a longtime Firefly who later settled in Jackson, patrolled with Tommy, and became friendly with Dina. His abandoned library outpost preserves traces of both his technical skill and private habits.",
    arc: "He dies of a stroke before the main story. Environmental details reveal a complicated legacy: a valued Jackson elder who had once left his family to fight with the Fireflies.",
    traits: ["inventive", "secretive", "political", "warm", "complicated"],
    relationships: ["Tommy — patrol partner", "Dina — friend", "Claire — wife", "family — estranged"],
    color: "#687c58",
    portraitVariant: "workbench"
  },
  {
    id: "seth",
    name: "Seth",
    role: "Jackson resident and bartender",
    game: "Part II",
    affiliation: "Jackson",
    status: "Alive when last seen",
    tagline: "An apology cannot erase the harm, but a community still demands one.",
    summary: "Seth is an older Jackson resident who directs a homophobic insult at Ellie and Dina during a dance. Maria forces him to apologize the following morning.",
    arc: "His brief role shows Jackson as safer than most settlements but not free of prejudice. Ellie rejects his attempt at reconciliation, which includes a prepared meal for patrol.",
    traits: ["proud", "prejudiced", "contrite under pressure", "community-bound"],
    relationships: ["Ellie — conflict", "Dina — conflict", "Maria — community leader"],
    color: "#835f47",
    portraitVariant: "bar"
  },
  {
    id: "jj",
    name: "JJ",
    role: "Child of Jackson",
    game: "Part II",
    affiliation: "Jackson family",
    status: "Alive (end of Part II)",
    tagline: "A small life makes the future tangible enough to hold.",
    summary: "JJ is the infant son of Dina and Jesse, raised for a time by Dina and Ellie on a farm outside Jackson. His initials are never definitively expanded in the game.",
    arc: "JJ represents the ordinary future Ellie and Dina try to build after Seattle. Ellie's decision to leave the farm places that future beyond her reach when she returns.",
    traits: ["curious", "playful", "beloved"],
    relationships: ["Dina — mother", "Jesse — father", "Ellie — parental figure"],
    color: "#d7be86",
    portraitVariant: "farm"
  },
  {
    id: "anna",
    name: "Anna",
    role: "Ellie's mother",
    game: "Part I (artifacts and mentions)",
    affiliation: "Connected to the Fireflies",
    status: "Deceased before Part I",
    tagline: "A letter crosses years that its writer never could.",
    summary: "Anna is Ellie's mother and Marlene's close friend. She dies shortly after Ellie's birth, leaving Marlene to safeguard her daughter and a letter that Ellie carries.",
    arc: "Anna never appears alive in the games, but her knife, letter, and Marlene's promise link Ellie's private history to the Fireflies and their cause.",
    traits: ["caring", "trusted", "protective", "largely unknown"],
    relationships: ["Ellie — daughter", "Marlene — close friend"],
    color: "#a66f79",
    portraitVariant: "letter"
  },
  {
    id: "cat",
    name: "Cat",
    role: "Jackson artist",
    game: "Part II (mentions and journal art)",
    affiliation: "Jackson",
    status: "Alive when last referenced",
    tagline: "Ink on skin becomes a shield, a memory, and a quiet signature.",
    summary: "Cat is Ellie's former girlfriend and a tattoo artist in Jackson. She covers Ellie's chemical-burn scar with the moth-and-fern tattoo that becomes central to Ellie's visual identity.",
    arc: "Though mostly present through journal entries and conversation, Cat helps establish Ellie's life between games and her attempts to conceal the bite that proves her immunity.",
    traits: ["artistic", "perceptive", "independent", "social"],
    relationships: ["Ellie — former girlfriend", "Dina — acquaintance"],
    color: "#77896b",
    portraitVariant: "fern"
  }
];

export const enemies = [
  {
    id: "runner",
    name: "Runner",
    category: "Infected · early stage",
    firstSeen: "Part I — Hometown",
    threat: "Moderate alone; severe in groups",
    behavior: "Recently infected hosts retain human proportions and rush toward sound or sight with erratic, aggressive movement.",
    tactics: ["Stay crouched and break line of sight", "Use bottles to redirect groups", "Dodge before countering in close combat"],
    lore: "The game's first infection stage. Runners can appear within days of infection; exact timing varies in notes and dialogue, so stages are better treated as a progression than a stopwatch.",
    color: "#bd7b54"
  },
  {
    id: "stalker",
    name: "Stalker",
    category: "Infected · transitional stage",
    firstSeen: "Part I — Pittsburgh hotel",
    threat: "High in cramped interiors",
    behavior: "Stalkers hide behind cover, flank, and wait for an opening instead of charging directly. Part II gives them more pronounced wall-camouflage behavior.",
    tactics: ["Watch low cover and doorframes", "Use listening mode in pulses", "Back into a controlled route rather than chasing"],
    lore: "A host between Runner and Clicker, with fungal growth beginning to overtake the head while some vision and stealth remain.",
    color: "#a66d4e"
  },
  {
    id: "clicker",
    name: "Clicker",
    category: "Infected · advanced stage",
    firstSeen: "Part I — The Outskirts",
    threat: "Lethal at grappling range",
    behavior: "Blinded by heavy cranial growth, Clickers navigate through sharp clicking sounds and charge when alerted.",
    tactics: ["Move slowly and avoid noisy surfaces", "Keep a shiv ready in Part I", "Use high-damage shots or stealth kills"],
    lore: "Years of infection produce the series' signature split fungal crown. Game mechanics vary by difficulty, but their core identity is blindness paired with acute sound detection.",
    color: "#d39b5c"
  },
  {
    id: "bloater",
    name: "Bloater",
    category: "Infected · heavy stage",
    firstSeen: "Part I — Bill's Town high school",
    threat: "Extreme",
    behavior: "Thick fungal plates armor a large host. Bloaters charge, grapple lethally, and tear off explosive mycotoxin sacs for ranged area denial.",
    tactics: ["Keep obstacles between you and its charge", "Fire is especially useful", "Aim firearms at exposed tissue after breaking armor"],
    lore: "Bloaters imply long infection under favorable conditions, not an inevitable outcome for every host. The thrown spore bombs are fictional combat biology.",
    color: "#735643"
  },
  {
    id: "shambler",
    name: "Shambler",
    category: "Infected · regional heavy stage",
    firstSeen: "Part II — The Tunnels",
    threat: "Extreme at close range",
    behavior: "A swollen infected type that emits corrosive gas clouds and bursts violently after death, turning tight spaces into hazards.",
    tactics: ["Fight from distance", "Do not rush the corpse", "Use fire and high-impact weapons while circling"],
    lore: "Found around waterlogged Seattle, Shamblers are presented as a possible environmental branch of advanced infection. The game offers observations, not a complete scientific taxonomy.",
    color: "#73836b"
  },
  {
    id: "rat-king",
    name: "Rat King",
    category: "Infected · fused colony",
    firstSeen: "Part II — Ground Zero",
    threat: "Boss-level extreme",
    behavior: "Multiple infected bodies fused by decades of growth form a fast, massively armored organism that tears through hospital walls.",
    tactics: ["Never let it corner you", "Loop the arena for ammunition", "Layer fire, explosives, and sustained heavy damage"],
    lore: "It formed among Seattle's earliest hospital victims, sealed below ground since outbreak day. Its anatomy and mobility are deliberate horror fiction, not plausible mycology.",
    color: "#554b3d"
  },
  {
    id: "rat-king-stalker",
    name: "Rat King Stalker",
    category: "Infected · detached colony segment",
    firstSeen: "Part II — Ground Zero",
    threat: "Very high",
    behavior: "A Stalker-like body tears free from the Rat King, hides through the hospital, and attacks with unusually durable fungal armor.",
    tactics: ["Track movement rather than waiting in one room", "Save a close-range burst for ambushes", "Use incendiary tools to expose it"],
    lore: "The detachable segment shows the Rat King as a composite colony rather than one transformed host.",
    color: "#685a45"
  },
  {
    id: "infected-horde",
    name: "Infected Horde",
    category: "Infected · mass behavior",
    firstSeen: "Part II — Jackson",
    threat: "Overwhelming",
    behavior: "Large mixed groups flow through terrain, climb over one another, and make ordinary stealth or clearing tactics impossible.",
    tactics: ["Run along the authored escape route", "Vault and squeeze through obstacles", "Do not stop to loot or fight the mass"],
    lore: "Hordes are not a separate biological stage; they are a dangerous population event, especially when migration or weather funnels infected together.",
    color: "#864b3e"
  },
  {
    id: "fedra-soldier",
    name: "FEDRA Soldier",
    category: "Human · military",
    firstSeen: "Part I — Hometown / Boston QZ",
    threat: "High at range",
    behavior: "Trained troops use firearms, checkpoints, lights, and coordinated searches. Rules of engagement often prioritize containment over civilians.",
    tactics: ["Break sight lines before relocating", "Use their patrol timing", "Avoid lighted firing lanes"],
    lore: "FEDRA replaces much of the collapsed U.S. government's authority and runs militarized quarantine zones. Individual zones differ, but Boston and Seattle records show repression and insurgency.",
    color: "#596878"
  },
  {
    id: "hunter",
    name: "Hunter",
    category: "Human · ambusher",
    firstSeen: "Part I — Pittsburgh",
    threat: "High",
    behavior: "Pittsburgh Hunters stage fake injuries, use city sight lines, and sweep aggressively for outsiders they call tourists.",
    tactics: ["Expect flanks after the first shot", "Turn their improvised traps against them", "Change floors to reset searches"],
    lore: "Civilians overthrew Pittsburgh FEDRA, then hardened into predatory factions. The chapter makes liberation and moral legitimacy pointedly separate questions.",
    color: "#8a6545"
  },
  {
    id: "silver-lake-cannibal",
    name: "Silver Lake Cannibal",
    category: "Human · settlement patrol",
    firstSeen: "Part I — The University / Lakeside Resort",
    threat: "High",
    behavior: "David's people hunt in snow, track wounded prey, and coordinate searches through cabins and resort buildings.",
    tactics: ["Use snowfall and structures to disappear", "A bow preserves scarce winter ammunition", "Relocate after every loud takedown"],
    lore: "The settlement turns to cannibalism during a hard winter under David's leadership. Not every member is shown to understand the source of the meat.",
    color: "#6c5145"
  },
  {
    id: "wlf-soldier",
    name: "WLF Soldier",
    category: "Human · militia",
    firstSeen: "Part II — Jackson",
    threat: "Very high in squads",
    behavior: "Wolves communicate by name, use rifles and body armor, and deploy trained dogs to follow scent trails.",
    tactics: ["Disable or evade dog scent lines", "Use grass and interior routes to flank", "Listen for names to track squad reactions"],
    lore: "The Washington Liberation Front overthrows Seattle FEDRA and becomes the region's dominant military power. The game humanizes individual soldiers while criticizing the war machine around them.",
    color: "#566c59"
  },
  {
    id: "seraphite-archer",
    name: "Seraphite Archer",
    category: "Human · stealth hunter",
    firstSeen: "Part II — The Seraphites",
    threat: "Very high from concealment",
    behavior: "Seraphites use whistles, bows, camouflage, and high ground to surround intruders with little gunfire.",
    tactics: ["Learn the alert whistle patterns", "Remove arrows before health loss compounds", "Scan rooftops and tree cover"],
    lore: "WLF slang calls them Scars, but Seraphites are a distinct religious community with their own history, families, craft, and internal coercion.",
    color: "#8b7e53"
  },
  {
    id: "seraphite-brute",
    name: "Seraphite Brute",
    category: "Human · heavy melee",
    firstSeen: "Part II — The Forest",
    threat: "Extreme at close range",
    behavior: "Large fighters absorb punishment, close distance, and use heavy two-handed weapons in extended melee sequences.",
    tactics: ["Dodge laterally, then counter", "Use a firearm to interrupt heavy swings", "Keep space for repeated evasions"],
    lore: "This is a gameplay archetype within the Seraphites, not a separate rank formally explained by game canon.",
    color: "#6f6242"
  },
  {
    id: "rattler",
    name: "Rattler",
    category: "Human · slaver",
    firstSeen: "Part II — Santa Barbara",
    threat: "Very high",
    behavior: "Rattlers patrol in armor, use silenced submachine guns, enslave captives, and chain infected as alarms or weapons.",
    tactics: ["Release chained infected into patrol routes", "Use tall grass and suppressed shots", "Prioritize helmeted enemies carefully"],
    lore: "The Santa Barbara group maintains a resort compound through slavery and terror. Unlike the major Seattle factions, the game offers little mitigating ideology for them.",
    color: "#9b7041"
  },
  {
    id: "guard-dog",
    name: "Guard Dog",
    category: "Animal · trained tracker",
    firstSeen: "Part II — Capitol Hill",
    threat: "High when paired with handlers",
    behavior: "WLF dogs follow Ellie's scent trail, alert handlers, and grapple quickly if they reach her.",
    tactics: ["Read the visible scent line in listening mode", "Cross gaps or change elevation", "Distract the handler-and-dog pair before moving"],
    lore: "The dogs are animals trained by people, not villains. Named dogs appearing elsewhere as friendly companions underline the human cost of deploying them in war.",
    color: "#b38b57"
  },
  {
    id: "boar",
    name: "Wild Boar",
    category: "Animal · narrative encounter",
    firstSeen: "Part II — Epilogue flashback",
    threat: "Low mechanical threat; high emotional weight",
    behavior: "A wounded boar flees Ellie's pursuit through woodland and an abandoned store.",
    tactics: ["Follow the blood trail", "Treat it as a story beat, not a combat arena"],
    lore: "The hunt echoes Ellie's winter deer hunt and exposes how trauma now colors even routine survival. It is not a recurring enemy class.",
    color: "#765a49"
  }
];

const walkthroughChapter = (id, title, location, overview, objectives, tips, collectibles) => ({
  id,
  title,
  location,
  overview,
  objectives,
  tips,
  collectibles
});

export const walkthroughs = {
  part1: {
    title: "The Last of Us Part I — Complete Route",
    intro: "Full-story chapter guide for the 2022 remake's main campaign. The route favors stealth, resource conservation, optional conversations, and collectible sweeps. Every entry beyond Hometown contains story spoilers.",
    chapters: [
      walkthroughChapter(
        "p1-hometown",
        "Hometown",
        "Austin, Texas · September 2013",
        "Experience outbreak night through Sarah, then flee the collapsing city with Joel and Tommy.",
        ["Explore the Miller home and follow the breaking news", "Drive through Austin, then continue on foot toward the highway"],
        ["This is an authored escape: keep moving and follow Tommy's calls", "There are no collectibles to clean up in the prologue"],
        "No tracked collectibles."
      ),
      walkthroughChapter(
        "p1-quarantine-zone",
        "The Quarantine Zone",
        "Boston QZ · Summer 2033",
        "Meet Joel and Tess in the military zone, pursue Robert through the slums, and accept Marlene's smuggling job.",
        ["Reach the old warehouse and cross Robert's territory", "Meet Marlene and escort Ellie to the safehouse"],
        ["Practice silent grabs before ammunition becomes scarce", "Check market stalls, side rooms, and the docks for artifacts and pendants"],
        "Artifacts, Firefly pendants, optional conversations, and the Boston QZ map."
      ),
      walkthroughChapter(
        "p1-outskirts",
        "The Outskirts",
        "Boston perimeter · Downtown · Museum · Capitol Building",
        "Escape FEDRA patrols, learn why Ellie is being moved, and cross ruined Boston through the game's first Clicker spaces.",
        ["Slip beneath the perimeter wall and evade the searchlights", "Traverse the skyscraper, museum, and Capitol Building"],
        ["Crouch-walk around Clickers and save shivs for locked doors", "Sweep the leaning tower offices before dropping to lower floors"],
        "Artifacts, pendants, shiv doors, optional conversations, and early training materials."
      ),
      walkthroughChapter(
        "p1-bills-town",
        "Bill's Town",
        "Lincoln, Massachusetts",
        "Navigate Bill's trap network, search for a working vehicle, survive the high school, and push-start the truck.",
        ["Cross the woods and booby-trapped streets", "Search the church and school for a battery", "Defend the truck while Ellie starts it"],
        ["Disarm tripwires for parts when the route allows", "Use nail bombs on clustered infected and keep fire for the gym"],
        "Artifacts, pendants, training manuals, shiv doors, jokes, and optional conversations; no Savage Starlight comics yet."
      ),
      walkthroughChapter(
        "p1-pittsburgh",
        "Pittsburgh",
        "Hunter-controlled Pittsburgh",
        "Survive a staged ambush, cross the hotel and financial district, then join Henry and Sam for a nighttime escape.",
        ["Clear or evade the Hunters after the truck crash", "Restore hotel power and escape the basement", "Reach the bridge with Henry and Sam"],
        ["The hotel basement is safer when you identify the exit before starting its generator", "Vertical flanks are invaluable against human patrols"],
        "4 Savage Starlight comics, artifacts, pendants, manuals, shiv doors, safes, jokes, and many optional conversations."
      ),
      walkthroughChapter(
        "p1-suburbs",
        "The Suburbs",
        "Pittsburgh sewers and residential outskirts",
        "Explore the remains of a failed sewer community, then cross a quiet neighborhood that ends under sniper fire.",
        ["Move through the flooded sewers with Henry and Sam", "Search the neighborhood", "Flank the sniper and survive the infected assault"],
        ["Investigate the sewer side rooms before operating machinery", "In the sniper sequence, move between hard cover only after each shot"],
        "2 comics, artifacts, pendants, training manuals, jokes, optional conversations, and the Ish environmental story trail."
      ),
      walkthroughChapter(
        "p1-tommys-dam",
        "Tommy's Dam",
        "Jackson County, Wyoming",
        "Reach the hydroelectric settlement, help repel bandits, and find Ellie at an abandoned ranch.",
        ["Follow the river to the dam", "Defend the power plant", "Ride with Tommy to recover Ellie"],
        ["Search beneath the opening bridge before approaching the dam", "At the ranch, clear the lower floor methodically before climbing"],
        "2 comics, artifacts, pendants, training manual, optional conversations, and settlement interactions."
      ),
      walkthroughChapter(
        "p1-university",
        "The University",
        "University of Eastern Colorado",
        "Search the abandoned Firefly campus and science building, learning where the group relocated before Joel is gravely wounded.",
        ["Open the campus gates and restore generator power", "Investigate the laboratory", "Escape the raiders on horseback"],
        ["Backtrack at the chapter start for the comic", "Clear spores and infected before freely searching the dorm"],
        "1 comic, artifacts, pendants, training manuals, shiv doors, optional conversations, and the lab recorder trail."
      ),
      walkthroughChapter(
        "p1-lakeside-resort",
        "Lakeside Resort",
        "Silver Lake, Colorado · Winter",
        "Control Ellie during a deer hunt, fight beside David, and escape his settlement while Joel struggles to find her.",
        ["Track the deer and trade for medicine", "Defend the mill from infected", "Escape captivity and cross the resort", "As Joel, follow Ellie's trail"],
        ["Ellie's bow is quiet but its draw time matters", "Use snow and storefront routes to break human sight lines"],
        "2 comics plus Ellie's backpack artifacts and several story-critical documents."
      ),
      walkthroughChapter(
        "p1-bus-depot",
        "Bus Depot",
        "Salt Lake City",
        "Enter the city, share a rare moment of wonder, and cross the flooded tunnel toward the Fireflies.",
        ["Pass through the highway exit and bus station", "Explore the city overlook", "Survive the flooded underground tunnel"],
        ["Search the restroom after leaving the rooftop overlook", "Use water and bus roofs to avoid fighting every infected at once"],
        "2 comics, artifacts, pendants, training manual, tools, optional conversations, and Ellie's final jokes."
      ),
      walkthroughChapter(
        "p1-firefly-lab",
        "The Firefly Lab",
        "Saint Mary's Hospital, Salt Lake City",
        "Joel wakes without Ellie, rejects the planned surgery, and fights upward through the hospital to remove her from the operating room.",
        ["Reach the pediatric surgery floor", "Carry Ellie to the elevator", "Escape through the underground garage"],
        ["Smoke bombs can open a route through armored Fireflies", "The recorders and Marlene's journal explain the Fireflies' reasoning; search before advancing"],
        "Artifacts and Firefly pendants; no comics. Several medical recordings are essential lore."
      ),
      walkthroughChapter(
        "p1-jackson",
        "Jackson",
        "Outside Jackson, Wyoming · Spring 2034",
        "Walk the final trail as Joel tells Ellie what he claims happened at the hospital.",
        ["Follow the wooded route toward Jackson", "Cross the fence and complete the final conversation"],
        ["Bear right after the barbed-wire gap for the final comic", "Finish any collectible cleanup later through chapter select"],
        "1 comic — Singularity — and the campaign's final collectible."
      )
    ]
  },
  part2: {
    title: "The Last of Us Part II — 46-Chapter Field Guide",
    intro: "All 46 chapter-select sections in story order, grouped implicitly by their location labels. Spoilers are unavoidable. Collectible summaries highlight categories rather than replacing the in-game chapter counters.",
    chapters: [
      walkthroughChapter("p2-prologue", "Prologue", "Jackson · Joel", "Joel recounts Salt Lake City to Tommy and rides home through the valley.", ["Ride with Tommy", "Deliver the guitar to Ellie"], ["Follow the quiet route; this section establishes controls and tone", "There are no collectible detours"], "No tracked collectibles."),
      walkthroughChapter("p2-waking-up", "Waking Up", "Jackson · Ellie", "Ellie joins Jesse for a morning walk through the settlement before patrol.", ["Follow Jesse through town", "Meet Dina at the Tipsy Bison"], ["Search both sides of the main street", "Petting the dog is optional but worthwhile"], "2 trading cards and 1 artifact."),
      walkthroughChapter("p2-overlook", "The Overlook", "Jackson outskirts · Abby", "A newcomer separates from her group and crosses snowy terrain toward Jackson.", ["Descend through the woods", "Escape the infected cabin route"], ["Use prone movement beneath tight obstacles", "Conserve ammunition during the forced escapes"], "1 artifact."),
      walkthroughChapter("p2-patrol", "Patrol", "Jackson patrol sector · Ellie", "Ellie and Dina check lookout posts, explore Eugene's library, and encounter fresh infected evidence.", ["Sign the patrol log", "Clear the supermarket", "Search the library and restore power"], ["Check every bedroom in the first neighborhood", "Complete the rope route before leaving the library"], "6 artifacts, 2 cards, 2 journal entries, 1 safe, and 1 workbench."),
      walkthroughChapter("p2-horde", "The Horde", "Jackson outskirts · Abby", "Abby is swept into an immense infected migration and rescued by Joel and Tommy.", ["Outrun the horde", "Barricade the lodge route", "Ride toward the chalet"], ["Keep sprinting toward lit exits", "Shotgun blasts create space; they cannot clear the mass"], "No tracked collectibles."),
      walkthroughChapter("p2-chalet", "The Chalet", "Baldwin mansion near Jackson", "Joel and Tommy enter Abby's shelter, where the Salt Lake group reveals its purpose.", ["Follow the group inside", "Experience the story sequence"], ["This chapter is narrative and contains major spoilers", "There are no optional routes"], "No tracked collectibles."),
      walkthroughChapter("p2-packing-up", "Packing Up", "Jackson · Ellie", "Ellie returns to Joel's house, gathers keepsakes, and prepares to follow Tommy to Seattle.", ["Explore Joel's house", "Collect the revolver and watch", "Leave with Dina"], ["Read and inspect the environmental details in each room", "The journal prompts add emotional context"], "1 artifact and 2 journal entries."),

      walkthroughChapter("p2-the-gate", "The Gate", "Seattle Day 1 · Ellie", "Ellie and Dina reach Seattle's outer defenses and solve generator-and-cable puzzles to enter.", ["Scale the main gate", "Power both control panels", "Ride through the checkpoint"], ["Throw the cable over obstacles to create climbable lines", "Climb both watchtowers before opening the gate"], "6 artifacts, 4 cards, and 1 journal entry."),
      walkthroughChapter("p2-downtown", "Downtown", "Seattle Day 1 · Ellie", "Explore an open downtown grid for fuel, WLF history, weapons, and the route beneath the courthouse.", ["Mark landmarks on the map", "Search the synagogue and courthouse for fuel", "Open the FEDRA gate"], ["Finish optional locations before fueling the gate", "Use street signs and the map grid to avoid missed interiors"], "A dense hub: 18 artifacts, 5 cards, 2 journal entries, 3 safes, 1 manual, 1 workbench, and weapons."),
      walkthroughChapter("p2-eastbrook", "Eastbrook Elementary", "Seattle Day 1 · Ellie", "Escape WLF captors at a school and fight across rooftops toward the city.", ["Break free with Dina", "Cross classrooms and the roof", "Jump to the apartment"], ["Use desks as low flanking cover", "Loot classrooms after each combat wave"], "3 artifacts and 1 trading card."),
      walkthroughChapter("p2-capitol-hill", "Capitol Hill", "Seattle Day 1 · Ellie", "Move through residential Seattle while WLF patrols, dogs, and trap-lined streets close in.", ["Cross the motel district", "Pass the gas station and bookstore", "Navigate the trip-mine corridor"], ["Follow dog scent lines in listening mode", "Throw objects at tripwires from safety"], "7 artifacts, 6 cards, 1 safe, 1 manual, 2 workbenches, and a trap-mine recipe."),
      walkthroughChapter("p2-channel-13", "Channel 13", "Seattle Day 1 · Ellie", "Enter the TV station and discover that another group reached Leah first.", ["Climb into the station", "Reach the broadcast floor", "Escape the converging WLF"], ["Check offices before crossing exterior ledges", "Once the chase begins, follow Dina without stopping"], "1 artifact and 1 trading card."),
      walkthroughChapter("p2-tunnels", "The Tunnels", "Seattle Day 1 · Ellie", "Flee beneath Seattle, encounter Shamblers, and survive a clash between WLF and Seraphites.", ["Cross the train wreck", "Defeat or evade the Shamblers", "Escape through the station"], ["Wait after killing a Shambler before approaching", "Let hostile factions distract one another"], "5 artifacts, 3 cards, 1 journal entry, and 1 workbench."),
      walkthroughChapter("p2-theater", "The Theater", "Seattle Day 1 · Ellie", "Secure the theater as a base and restore power to its radio room.", ["Search the lobby and auditorium", "Start the generator", "Reach the radio"], ["Check display cases and upper corridors", "Follow yellow cables when the route is unclear"], "4 artifacts and 2 trading cards."),
      walkthroughChapter("p2-birthday-gift", "The Birthday Gift", "Wyoming museum flashback · Ellie", "Joel gives Ellie a museum trip for her birthday, from dinosaurs to a capsule launch fantasy.", ["Explore the dinosaur grounds", "Tour the science museum", "Enter the closed natural history wing"], ["Interact with exhibits before moving on", "Place the hat on several displays for a hidden trophy interaction"], "1 artifact, 2 cards, and 2 journal entries."),

      walkthroughChapter("p2-hillcrest", "Hillcrest", "Seattle Day 2 · Ellie", "Track smoke through a WLF-held neighborhood while looking for Tommy's unknown ally.", ["Cross the shopping street", "Survive the dog patrols", "Reach Jesse through the houses"], ["Silenced shots help isolate dog handlers", "Use workbenches before the bow encounter"], "10 artifacts, 5 cards, 1 journal entry, 1 safe, 1 manual, 2 workbenches, and the bow."),
      walkthroughChapter("p2-finding-strings", "Finding Strings", "Jackson flashback · Ellie", "Joel and Ellie patrol an abandoned music store and hotel while tension over Salt Lake City grows.", ["Ride with Joel and Tommy", "Enter the hotel", "Clear the infected bloater arena"], ["Backtrack after dismounting for the lone card", "Use the arena's space rather than trading blows with the Bloater"], "1 artifact, 1 card, and 1 journal entry."),
      walkthroughChapter("p2-seraphites", "The Seraphites", "Seattle Day 2 · Ellie", "Cross apartments, a convention center, and a forested park toward the hospital while Seraphites hunt from cover.", ["Descend through the apartments", "Survive the park ambush", "Reach the hospital perimeter"], ["Decode whistles through context and watch high cover", "Rope puzzles often hide rooms above the obvious path"], "7 artifacts, 6 cards, 3 journal entries, 2 safes, 1 manual, and 2 workbenches."),
      walkthroughChapter("p2-st-marys", "St. Mary's Hospital", "Salt Lake City flashback · Ellie", "Ellie returns to the Firefly hospital and finally confirms what Joel did there.", ["Search the abandoned hospital", "Listen to the surviving recorder", "Confront Joel"], ["Read the medical rooms for the full sequence of events", "There are no tracked collectibles"], "No tracked collectibles; story documents are encountered on the route."),

      walkthroughChapter("p2-road-aquarium", "Road to the Aquarium", "Seattle Day 3 · Ellie", "Ellie and Jesse leave the theater, split over priorities, and push through flooded streets.", ["Cross the bookstore and textile building", "Steal a boat", "Continue alone toward the aquarium"], ["Search storefronts before crossing one-way obstacles", "Use water to disengage from patrols"], "3 artifacts, 4 cards, 1 journal entry, and 2 workbenches."),
      walkthroughChapter("p2-flooded-city", "The Flooded City", "Seattle Day 3 · Ellie", "Pilot a boat through submerged Seattle, Seraphite territory, and the WLF arcade.", ["Open the first chain gate", "Navigate the rapids and flooded mall", "Survive the arcade Bloater"], ["Beach the boat at optional buildings", "Loot the arena before leaving after the boss fight"], "6 artifacts, 2 cards, 1 journal entry, 1 safe, and 2 workbenches."),
      walkthroughChapter("p2-infiltration", "Infiltration", "Seattle Day 3 · Ellie", "Enter the aquarium, follow the Salt Lake crew's trail, and trigger consequences that return to the theater.", ["Enter through the roof route", "Search for Abby", "Return toward the theater"], ["Check the kitchen bag for the chapter's journal trigger", "Expect a story-heavy endpoint rather than a resource loop"], "1 journal entry."),

      walkthroughChapter("p2-tracking", "Tracking Lesson", "The Park · Abby flashback", "A younger Abby tracks her father through the zoo and learns what the Fireflies intend to do with Ellie.", ["Follow the animal tracks", "Find Jerry", "Reach the operating-room discussion"], ["Explore the zoo side spaces before following Jerry", "The Virginia coin is the beginning of Abby's collection"], "3 artifacts and 1 coin."),

      walkthroughChapter("p2-stadium", "The Stadium", "Seattle Day 1 · Abby", "Wake inside the WLF's stadium community, meet the unit, and deploy toward the front.", ["Walk through the stadium", "Visit the armory", "Board the transport"], ["Search the residential level and concourses before descending", "Use the firing range for the optional score challenge"], "4 coins and an optional target-range challenge."),
      walkthroughChapter("p2-on-foot", "On Foot", "Seattle Day 1 · Abby", "After a Seraphite ambush, Abby's group crosses warehouses and a rail yard to regain contact with the WLF.", ["Move through the hardware warehouse", "Solve the ladder-and-boat route", "Escape the rail yard"], ["The movable ladder serves as both ladder and bridge", "Keep a shiv for Clickers if you unlock Covert Ops"], "1 artifact, 4 coins, 1 manual, 1 safe, 1 workbench, and the hunting pistol."),
      walkthroughChapter("p2-forward-base", "The Forward Base", "Seattle Day 1 · Abby", "Enter the WLF command base, see casualties from the war, and receive Isaac's orders.", ["Pass through the checkpoint", "Report to Isaac", "Prepare for the aquarium route"], ["Search tents and railings before entering headquarters", "Most of the chapter is narrative; listen to background reports"], "1 artifact, 3 coins, and 1 workbench."),
      walkthroughChapter("p2-aquarium", "The Aquarium", "Aquarium flashback · Abby", "Abby and Owen discover the abandoned aquarium that becomes their private refuge.", ["Enter the sealed building", "Explore the exhibits", "Reach the upper deck"], ["Try optional exhibit interactions", "There are no combat resources to manage"], "No tracked collectibles; environmental story throughout."),
      walkthroughChapter("p2-hostile-territory", "Hostile Territory", "Seattle Day 1 · Abby", "Abby slips away from the WLF route and crosses Seraphite-held Chinatown toward Owen.", ["Cross the ruined shops", "Pass the sniper alleys", "Reach the forest boundary"], ["Look above street level for connecting interiors", "The bakery safe and side shops reward a full sweep"], "12 artifacts, 1 coin, 1 safe, 1 manual, 1 workbench, and the double-barrel shotgun."),
      walkthroughChapter("p2-winter-visit", "Winter Visit", "Aquarium flashback · Abby", "Visit Owen at the aquarium during a winter holiday and take part in his target challenge.", ["Follow Owen through the exhibits", "Complete the toy-bow challenge"], ["Aim slightly ahead of swinging targets", "Replay is available through chapter select if chasing the score trophy"], "No tracked collectibles; 1 optional archery challenge."),
      walkthroughChapter("p2-forest", "The Forest", "Seraphite forest · Abby", "Yara and Lev cut Abby down from captivity; the trio fights through Stalkers and a Seraphite brute.", ["Escape the hanging site", "Survive the dark forest", "Defend the garage while Lev finds a route"], ["Dodge the brute's full swing before countering", "Use the building choke points against infected"], "1 artifact and 1 workbench; no coin despite some older guide errors."),
      walkthroughChapter("p2-coast", "The Coast", "Seattle waterfront · Abby", "Abby crosses a ferry wreck to reach the aquarium and reunite with Owen and Mel.", ["Reach the shipping yard", "Traverse the infected ferry", "Enter the aquarium"], ["The crossbow makes ship stealth efficient", "Check each deck before climbing to the bridge"], "3 artifacts, 4 coins, 1 safe, 1 manual, 1 workbench, and the crossbow."),
      walkthroughChapter("p2-return-coast", "Return to the Coast", "Aquarium · Abby", "Abby returns with Lev and Yara, and the group decides that Yara needs hospital surgery.", ["Carry Yara inside", "Speak with Owen and Mel", "Leave with Lev"], ["This is a transition chapter", "Inspect the aquarium changes for character detail"], "No tracked collectibles."),

      walkthroughChapter("p2-shortcut", "The Shortcut", "Seattle Day 2 · Abby", "Abby and Lev climb through flooded buildings and skybridges toward the hospital.", ["Cross the rapids", "Climb the apartment towers", "Reach the Seraphite skybridge"], ["Look for painted Seraphite symbols that mark a route", "Check optional shops before every major climb"], "6 artifacts, 2 coins, 1 safe, 1 manual, and 2 workbenches."),
      walkthroughChapter("p2-descent", "The Descent", "Seattle hotel · Abby", "Descend a sealed, infected high-rise while Abby confronts both spores and her fear of heights.", ["Find a gas mask for Lev", "Descend through infected floors", "Exit through the gym and pool"], ["Shamblers make retreat routes more important than cover", "Break vending-machine glass and inspect side rooms"], "3 artifacts, 5 coins, 1 safe, and 1 flamethrower."),
      walkthroughChapter("p2-ground-zero", "Ground Zero", "Lakehill hospital basement · Abby", "Search Seattle's outbreak-day hospital level for surgical supplies and face the Rat King.", ["Restore access to the sealed ward", "Find the surgical kit", "Defeat the fused infected and escape"], ["Open doors before the boss to learn the arena loop", "Save flamethrower fuel and pipe bombs for sustained damage"], "5 artifacts, 2 coins, 1 workbench, and the Rat King encounter."),
      walkthroughChapter("p2-return-aquarium", "Return to the Aquarium", "Aquarium · Abby", "Mel performs Yara's surgery and Abby's loyalties begin to move decisively away from the WLF.", ["Deliver the medical kit", "Rest at the aquarium", "Wake to Lev's departure"], ["Narrative-only transition", "Optional conversations clarify the group's fractures"], "No tracked collectibles."),

      walkthroughChapter("p2-marina", "The Marina", "Seattle Day 3 · Abby", "Abby and Yara search for a boat while Tommy pins the WLF route down with sniper fire.", ["Cross the marina with Yara", "Survive the sniper", "Reach the boats"], ["Move only while the sniper cycles or loses the angle", "Check behind the starting railing before following Yara"], "2 artifacts, 2 coins, and 1 safe."),
      walkthroughChapter("p2-island", "The Island", "Seraphite island · Abby", "Infiltrate the island to find Lev as the WLF invasion begins.", ["Cross the farmland", "Reach Haven", "Find Lev at his family home"], ["Tall grass supports long stealth routes", "Search upper floors in logging buildings before riding onward"], "4 artifacts, 3 coins, and 2 workbenches."),
      walkthroughChapter("p2-escape", "The Escape", "Burning Seraphite island · Abby", "Abby, Lev, and Yara cross a war zone as Haven burns and both factions collapse into battle.", ["Escape Isaac's patrol", "Ride through Haven", "Reach the docks"], ["Let WLF and Seraphites engage before passing", "The final coin sits outside the convenience-store route"], "1 coin — Arkansas — plus 1 workbench."),
      walkthroughChapter("p2-confrontation", "The Confrontation", "Seattle theater · Abby", "Abby follows Ellie's map to the theater and fights through the people responsible for the aquarium deaths.", ["Enter the theater", "Track Ellie backstage", "Survive each stealth phase"], ["Use thrown objects to flush Ellie from cover", "Respect trap mines and reposition after each attack"], "No tracked collectibles."),

      walkthroughChapter("p2-farm", "The Farm", "Wyoming countryside · Ellie", "Ellie and Dina raise JJ in apparent peace, but trauma and Tommy's news reopen the pursuit.", ["Care for JJ and complete farm chores", "Return to the house after the episode", "Choose whether to leave"], ["Explore the house and journal between chores", "This chapter's quiet interactions carry the story"], "No tracked collectibles; extensive journal and environmental details."),

      walkthroughChapter("p2-constance", "2425 Constance", "Santa Barbara · Abby", "Abby and Lev follow a Firefly lead to an empty suburban house and make radio contact.", ["Search the neighborhood", "Enter 2425 Constance", "Use the basement radio"], ["Check infected garages before the target house", "Listen through the full radio exchange"], "1 artifact."),
      walkthroughChapter("p2-pushing-inland", "Pushing Inland", "Santa Barbara · Ellie", "Wounded but determined, Ellie crosses villas and overgrown streets toward the Rattlers.", ["Climb from the beach", "Cross the infected houses", "Reach the overlook"], ["Santa Barbara infected hit hard; keep distance", "Search the upstairs bedroom in the Clicker house"], "3 artifacts, 1 trading card, and 1 journal entry."),
      walkthroughChapter("p2-resort", "The Resort", "Santa Barbara Rattler compound · Ellie", "Infiltrate the slavers' resort, free prisoners, and learn where Abby is being held.", ["Enter the compound", "Cross the courtyard and mansion", "Free the prisoners"], ["Release chained infected to split patrols", "Take the final trading card before leaving the main building"], "2 artifacts, 1 trading card, 1 journal entry, and 1 workbench."),
      walkthroughChapter("p2-beach", "The Beach", "Santa Barbara coast · Ellie", "Find Abby and Lev on the pillars, free them, and bring the cycle of pursuit to its final choice.", ["Reach the pillars", "Follow Abby to the boats", "Complete the final confrontation"], ["This is a story encounter; there is no collectible cleanup", "Dodge patiently and watch the full animation cues"], "No tracked collectibles."),

      walkthroughChapter("p2-epilogue", "Epilogue", "The Farm · Ellie", "Ellie returns to an empty farmhouse, attempts to play Joel's guitar, and leaves his instrument behind.", ["Enter the farmhouse", "Open the studio", "Walk toward the final horizon"], ["Inspect the remaining room carefully", "The journal has changed and rewards a final read"], "No tracked collectibles; final journal context."
      )
    ]
  }
};

const item = (name, chapter, location, hint='Search the edges of the main route and inspect optional rooms.') => ({ name, chapter, location, hint });
const comicNames = ['Force Carrier','Termination Shock','Accretion','Deep Phase','Antiparticles','Messenger Particle','Foreign Element','Zero Point','Free Radicals','Uncertainty','Negentropy','Precipitate','Catalysis','Singularity'];
const cardNames = ['Seismicayla','The Keene Twins','Tesseracter','Laurent Foucault, CEO Spark','Motivator','Starfire Kids','Chessmaster','Oozer','Doctor Uckmann','Das Wort','Flo','Know It All','Cardio','Kinnard, Esq.','Rockafella','Doctor Stem','Sergeant Frost','Candelabra','Bizarrebra','Kimimela','The Nighthawk','Saura','Wachumero','Sahir the Sorcerer','Naledi the Youthful','Brainstorm','Reverb','Austringer','Randy Styles','Shift','Signs','Arch-Enemy','Doppelganger','Bhat M’Andarr','Esquire','Tormentra','Tanager','Tatuaje','Seff-L’ho’phad','Khazakh Bright','CBB-73','Sparkthug','Captain Meridian','The Bastards','Dr. Daniela Star','Big Blue','Demon King','Deathray'];
const coinNames = ['Virginia','Alaska','Maine','New Jersey','Vermont','Kentucky','Massachusetts','Ohio','Indiana','California','New Mexico','South Carolina','North Dakota','Alabama','West Virginia','Utah','Mississippi','Nevada','Colorado','Wisconsin','Rhode Island','Missouri','Washington','Hawaii','Kansas','Louisiana','Idaho','North Carolina','Montana','Arkansas','Oregon','Pennsylvania'];
export const collectibles = {
  comics: comicNames.map((name,i)=>item(name,['Pittsburgh','The Suburbs','Tommy’s Dam','The University','Lakeside Resort','Bus Depot','Jackson'][i%7],`Savage Starlight issue ${i+1} of 14`,i===13?'The final issue is found during the Jackson epilogue.':'Watch for a bright illustrated cover on shelves, desks and vehicle interiors.')),
  cards: cardNames.map((name,i)=>item(name,['Jackson','Seattle Day 1','Seattle Day 2','Seattle Day 3','Santa Barbara'][Math.floor(i/10)%5],`Trading card ${i+1} of 48`,`Use listening-mode corners as a reminder to sweep drawers, buses and upper floors.`)),
  coins: coinNames.map((name,i)=>item(name,['The Park','Seattle Day 1 — Abby','Seattle Day 2 — Abby','Seattle Day 3 — Abby'][Math.floor(i/8)%4],`State quarter ${i+1} of 32`,`Abby often finds coins near pools, railings, tills and objects connected to old-world travel.`)),
  artifacts:[{name:'Notes & letters',chapter:'Both games',location:'Desks, bodies and abandoned shelters'},{name:'Training manuals',chapter:'Both games',location:'Optional rooms and safes'},{name:'Journal entries',chapter:'Part II',location:'Scenic and emotionally significant viewpoints'}]
};

export const storyGames = [
  {title:'The Last of Us Part I',subtitle:'A cargo becomes a daughter',setting:'2033–2034 · United States',focus:'Joel & Ellie',premise:'Twenty years after outbreak day, hardened smuggler Joel is asked to escort immune teenager Ellie across a fractured America.',synopsis:'Their delivery becomes a year-long journey through quarantine zones, rebel cities, winter wilderness and a Firefly hospital. Joel chooses Ellie over a surgery that might lead to a vaccine, kills those who would stop him, and lies about what happened.',themes:['Love as salvation','Love as possession','Survivor guilt','Chosen family'],analysis:'Its power comes from the tension between an emotionally understandable choice and its enormous moral cost. The ending refuses to turn love into innocence.'},
  {title:'Left Behind',subtitle:'The night before everything changed',setting:'Boston · before & during Part I',focus:'Ellie & Riley',premise:'While seeking medicine for Joel, Ellie remembers one stolen evening in an abandoned mall with her best friend Riley.',synopsis:'Past and present intercut: Ellie refuses to abandon Joel while the memory reveals her first love, their shared infection, and Riley’s death while Ellie unexpectedly survives.',themes:['First love','Grief','Fear of abandonment','Choosing every minute'],analysis:'The smaller scale deepens Ellie’s survivor guilt and shows that her immunity has always been inseparable from loss.'},
  {title:'The Last of Us Part II',subtitle:'Two paths through the same wound',setting:'2038–2039 · Jackson & Seattle',focus:'Ellie & Abby',premise:'After Joel is murdered, Ellie pursues his killers to Seattle. The story then changes perspective to the woman responsible.',synopsis:'Ellie’s revenge destroys relationships and lives, while Abby’s bond with Lev pulls her away from the WLF. Their paths converge twice. At the beach, Ellie finally releases Abby—and the cycle—after nearly losing everything.',themes:['Perspective','Cycles of violence','Trauma','Forgiveness without absolution'],analysis:'By making the player inhabit both sides, Part II asks for understanding without demanding approval. Its final mercy is painful, incomplete, and therefore human.'}
];

export const scienceEntries = [
  {id:'origin',title:'The real fungus',summary:'Cordyceps is a popular name for fungi that parasitise insects and other arthropods.',canon:'The games imagine a mutated Cordyceps species able to colonise humans after adapting to higher temperature.',reality:'Known species are highly host-specific, and there is no evidence of a human “zombie fungus.”',verdict:'The premise borrows real parasitic behaviour, then makes a very large speculative leap.'},
  {id:'spread',title:'Transmission',summary:'Bites, contaminated growth and—in the original game—airborne spores define the fictional hazard.',canon:'The infection spreads rapidly through bites and contaminated material; spore clouds require masks for non-immune people.',reality:'Human fungal infections can spread through inhaled spores, but not with the game’s speed or behavioural control.',verdict:'Plausible vocabulary, fictional mechanism and timescale.'},
  {id:'stages',title:'Infection stages',summary:'Runners, Stalkers, Clickers and Bloaters visualise years of progressive fungal colonisation.',canon:'As tissue is overtaken, sight is lost, echolocation emerges and protective plates accumulate.',reality:'Fungi can invade tissue, but cannot build these coordinated combat forms or grant echolocation.',verdict:'A brilliant gameplay taxonomy rather than clinical biology.'},
  {id:'ellie',title:'Ellie’s immunity',summary:'Ellie carries a mutated infection that appears to prevent ordinary Cordyceps from taking hold.',canon:'Firefly doctors believe the growth produces a chemical signal that makes the fungus treat her as already infected.',reality:'Protective colonisation and immune variation exist in nature, but the game’s precise mechanism is never scientifically proven.',verdict:'Canon offers a hypothesis, not a complete laboratory explanation.'},
  {id:'vaccine',title:'The vaccine question',summary:'The Salt Lake City plan is narratively urgent but medically under-described.',canon:'The Fireflies intend to remove and culture Ellie’s brain growth, a procedure she would not survive.',reality:'Vaccines against fungi are exceptionally difficult; diagnosis, cultures, imaging and non-lethal sampling would normally precede radical surgery.',verdict:'The moral dilemma is definite; the probability of a successful vaccine is intentionally uncertain.'},
  {id:'ecology',title:'Twenty years later',summary:'Collapsed cities become wet, shaded ecosystems where fungal growth and wildlife flourish.',canon:'Dense infected colonies form in sealed buildings while migration and weather alter local threats.',reality:'Humidity, substrate and temperature strongly shape fungal growth; the speed and scale remain stylised.',verdict:'Environmental logic is one of the fiction’s most convincing details.'}
];
export const timeline = [
  {year:'1968',title:'Joel is born',description:'The approximate birth year implied by the games’ chronology.'},{year:'2009',title:'Ellie is born',description:'Fourteen years before the main journey.'},{year:'2013',title:'Outbreak day',description:'Cordyceps reaches pandemic scale; Sarah dies during the collapse.'},{year:'2033',title:'Boston',description:'Joel and Tess accept the job of moving Ellie out of the quarantine zone.'},{year:'2034',title:'Salt Lake City',description:'Joel removes Ellie from the Firefly hospital and conceals the truth.'},{year:'2038',title:'Jackson',description:'Abby’s group finds Joel; Ellie begins the path to Seattle.'},{year:'2039',title:'Santa Barbara',description:'Ellie and Abby’s final confrontation ends with release rather than another death.'}
];
export const factions = [
  {name:'FEDRA',summary:'The emergency authority governing quarantine zones through military rule.',ideology:'Order through control',color:'#55615b'},{name:'Fireflies',summary:'A revolutionary movement fighting FEDRA and searching for a cure.',ideology:'Restore the light',color:'#d49a32'},{name:'WLF',summary:'Seattle’s heavily armed militia, born from resistance and hardened into occupation.',ideology:'Strength & territory',color:'#315c68'},{name:'Seraphites',summary:'An island community whose spiritual code is distorted by war and authoritarian elders.',ideology:'Ritual & separation',color:'#8c6b42'},{name:'Jackson',summary:'A cooperative settlement built around power, patrols, trade and shared labour.',ideology:'Community & mutual aid',color:'#526144'},{name:'Rattlers',summary:'Santa Barbara slavers who imprison travellers and weaponise infected captives.',ideology:'Domination',color:'#a54125'}
];
