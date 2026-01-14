// Word list - common 5-letter words
const WORDS = [
    'ABOUT', 'ABOVE', 'ABUSE', 'ACTOR', 'ACUTE', 'ADMIT', 'ADOPT', 'ADULT',
    'AFTER', 'AGAIN', 'AGENT', 'AGREE', 'AHEAD', 'ALARM', 'ALBUM', 'ALERT',
    'ALIEN', 'ALIGN', 'ALIKE', 'ALIVE', 'ALLOW', 'ALONE', 'ALONG', 'ALTER',
    'AMONG', 'ANGER', 'ANGLE', 'ANGRY', 'APART', 'APPLE', 'APPLY', 'ARENA',
    'ARGUE', 'ARISE', 'ARRAY', 'ARROW', 'ASIDE', 'ASSET', 'AVOID', 'AWAKE',
    'AWARD', 'AWARE', 'BADLY', 'BAKER', 'BASES', 'BASIC', 'BEACH', 'BEGAN',
    'BEGIN', 'BEING', 'BELOW', 'BENCH', 'BILLY', 'BIRTH', 'BLACK', 'BLAME',
    'BLANK', 'BLAST', 'BLIND', 'BLOCK', 'BLOOD', 'BLOOM', 'BLOWN', 'BLUES',
    'BOARD', 'BOAST', 'BOBBY', 'BONUS', 'BOOST', 'BOOTH', 'BOUND', 'BRAIN',
    'BRAND', 'BRASS', 'BRAVE', 'BREAD', 'BREAK', 'BREED', 'BRIEF', 'BRING',
    'BROAD', 'BROKE', 'BROWN', 'BRUSH', 'BUDDY', 'BUILD', 'BUILT', 'BUNCH',
    'BURST', 'CABIN', 'CABLE', 'CACHE', 'CANDY', 'CANON', 'CARGO', 'CARRY',
    'CATCH', 'CAUSE', 'CHAIN', 'CHAIR', 'CHAOS', 'CHARM', 'CHART', 'CHASE',
    'CHEAP', 'CHECK', 'CHESS', 'CHEST', 'CHIEF', 'CHILD', 'CHINA', 'CHIPS',
    'CHOSE', 'CHUNK', 'CIVIL', 'CLAIM', 'CLASH', 'CLASS', 'CLEAN', 'CLEAR',
    'CLICK', 'CLIMB', 'CLOCK', 'CLOSE', 'CLOUD', 'COACH', 'COAST', 'CODES',
    'COINS', 'COLOR', 'COMBO', 'COMIC', 'CORAL', 'CORPS', 'COSTS', 'COULD',
    'COUNT', 'COURT', 'COVER', 'CRACK', 'CRAFT', 'CRANE', 'CRASH', 'CRAZY',
    'CREAM', 'CRIME', 'CROSS', 'CROWD', 'CROWN', 'CRUDE', 'CURVE', 'CYCLE',
    'DAILY', 'DANCE', 'DATED', 'DEALT', 'DEATH', 'DEBUT', 'DELAY', 'DELTA',
    'DEMON', 'DENSE', 'DEPTH', 'DOING', 'DOUBT', 'DOZEN', 'DRAFT', 'DRAMA',
    'DRANK', 'DRAWN', 'DREAM', 'DRESS', 'DRIED', 'DRIFT', 'DRILL', 'DRINK',
    'DRIVE', 'DROVE', 'DRUNK', 'EARLY', 'EARTH', 'EIGHT', 'ELITE', 'EMPTY',
    'ENEMY', 'ENJOY', 'ENTER', 'ENTRY', 'EQUAL', 'ERROR', 'EVENT', 'EVERY',
    'EXACT', 'EXIST', 'EXTRA', 'FAITH', 'FALSE', 'FANCY', 'FATAL', 'FAULT',
    'FAVOR', 'FEARS', 'FEEDS', 'FEELS', 'FENCE', 'FIBER', 'FIELD', 'FIERY',
    'FIFTH', 'FIFTY', 'FIGHT', 'FINAL', 'FINDS', 'FIRED', 'FIRES', 'FIRST',
    'FIXED', 'FLAGS', 'FLAME', 'FLASH', 'FLEET', 'FLESH', 'FLOAT', 'FLOOD',
    'FLOOR', 'FLORA', 'FLOWN', 'FLUID', 'FOCUS', 'FOLKS', 'FONTS', 'FORCE',
    'FORMS', 'FORTH', 'FORTY', 'FORUM', 'FOUND', 'FRAME', 'FRANK', 'FRAUD',
    'FRESH', 'FRONT', 'FROST', 'FRUIT', 'FULLY', 'FUNNY', 'GAMES', 'GATES',
    'GAUGE', 'GENRE', 'GHOST', 'GIANT', 'GIFTS', 'GIRLS', 'GIVEN', 'GIVES',
    'GLASS', 'GLOBE', 'GLORY', 'GLOVE', 'GOALS', 'GODLY', 'GOING', 'GOODS',
    'GRACE', 'GRADE', 'GRAIN', 'GRAND', 'GRANT', 'GRASS', 'GRAVE', 'GREAT',
    'GREEN', 'GREET', 'GRIEF', 'GRIND', 'GROSS', 'GROUP', 'GROWN', 'GROWS',
    'GUARD', 'GUESS', 'GUEST', 'GUIDE', 'GUILT', 'HABIT', 'HANDS', 'HAPPY',
    'HARSH', 'HATCH', 'HEADS', 'HEARD', 'HEART', 'HEAVY', 'HEDGE', 'HELLO',
    'HENCE', 'HILLS', 'HINTS', 'HIRED', 'HOBBY', 'HOLDS', 'HOLES', 'HONOR',
    'HOPED', 'HOPES', 'HORSE', 'HOTEL', 'HOURS', 'HOUSE', 'HUMAN', 'HURRY',
    'ICONS', 'IDEAL', 'IDEAS', 'IMAGE', 'IMPLY', 'INBOX', 'INDEX', 'INNER',
    'INPUT', 'INTRO', 'ISSUE', 'ITEMS', 'JACKS', 'JAZZY', 'JEANS', 'JELLY',
    'JEWEL', 'JOINS', 'JOINT', 'JOKES', 'JUDGE', 'JUICE', 'JUMPS', 'KARMA',
    'KEEPS', 'KICKS', 'KINDS', 'KINGS', 'KNEES', 'KNIFE', 'KNOCK', 'KNOWN',
    'KNOWS', 'LABEL', 'LACKS', 'LADEN', 'LAKES', 'LAMPS', 'LANDS', 'LARGE',
    'LASER', 'LATER', 'LAUGH', 'LAYER', 'LEADS', 'LEARN', 'LEASE', 'LEAST',
    'LEAVE', 'LEGAL', 'LEMON', 'LEVEL', 'LIGHT', 'LIKED', 'LIKES', 'LIMIT',
    'LINES', 'LINKS', 'LIONS', 'LISTS', 'LIVED', 'LIVER', 'LIVES', 'LOANS',
    'LOCAL', 'LOCKS', 'LODGE', 'LOGIC', 'LOOSE', 'LORDS', 'LOSES', 'LOVED',
    'LOVER', 'LOVES', 'LOWER', 'LUCKY', 'LUNCH', 'LYING', 'MAGIC', 'MAJOR',
    'MAKER', 'MAKES', 'MALES', 'MARCH', 'MARKS', 'MARRY', 'MATCH', 'MAYBE',
    'MAYOR', 'MEALS', 'MEANS', 'MEANT', 'MEATS', 'MEDAL', 'MEDIA', 'MEETS',
    'MELON', 'MERCY', 'MERGE', 'MERIT', 'MERRY', 'MESSY', 'METAL', 'METER',
    'METRO', 'MIDST', 'MIGHT', 'MILES', 'MILKY', 'MINDS', 'MINES', 'MINOR',
    'MINUS', 'MIXED', 'MIXER', 'MODEL', 'MODES', 'MONEY', 'MONTH', 'MORAL',
    'MOTOR', 'MOUNT', 'MOUSE', 'MOUTH', 'MOVED', 'MOVES', 'MOVIE', 'MUSIC',
    'NAKED', 'NAMED', 'NAMES', 'NASTY', 'NEEDS', 'NERVE', 'NEVER', 'NEWLY',
    'NIGHT', 'NOBLE', 'NOISE', 'NOISY', 'NORTH', 'NOSES', 'NOTED', 'NOTES',
    'NOVEL', 'NURSE', 'NYLON', 'OASIS', 'OCCUR', 'OCEAN', 'OFFER', 'OFTEN',
    'OLIVE', 'OMEGA', 'ONION', 'OPENS', 'OPERA', 'OPTED', 'ORBIT', 'ORDER',
    'ORGAN', 'OTHER', 'OUGHT', 'OUNCE', 'OUTER', 'OWNED', 'OWNER', 'OXIDE',
    'PACKS', 'PAGES', 'PAINS', 'PAINT', 'PAIRS', 'PANEL', 'PANIC', 'PANTS',
    'PAPER', 'PARKS', 'PARTS', 'PARTY', 'PASTA', 'PASTE', 'PATCH', 'PATHS',
    'PATIO', 'PAUSE', 'PEACE', 'PEACH', 'PEAKS', 'PEARL', 'PEDAL', 'PENNY',
    'PERKS', 'PHASE', 'PHONE', 'PHOTO', 'PIANO', 'PICKS', 'PIECE', 'PILES',
    'PILOT', 'PINES', 'PINKY', 'PIPES', 'PITCH', 'PIZZA', 'PLACE', 'PLAIN',
    'PLANE', 'PLANS', 'PLANT', 'PLATE', 'PLAYS', 'PLAZA', 'PLOTS', 'PLUGS',
    'POEMS', 'POETS', 'POINT', 'POKER', 'POLAR', 'POLES', 'POLKA', 'PONDS',
    'POOLS', 'PORCH', 'PORES', 'PORTS', 'POSED', 'POSES', 'POSTS', 'POUND',
    'POWER', 'PRESS', 'PRICE', 'PRIDE', 'PRIME', 'PRINT', 'PRIOR', 'PRIZE',
    'PROBE', 'PROOF', 'PROPS', 'PROUD', 'PROVE', 'PULSE', 'PUNCH', 'PUPIL',
    'PURSE', 'QUACK', 'QUAKE', 'QUART', 'QUEEN', 'QUERY', 'QUEST', 'QUEUE',
    'QUICK', 'QUIET', 'QUILL', 'QUILT', 'QUIRK', 'QUITE', 'QUITS', 'QUOTA',
    'QUOTE', 'RACED', 'RACER', 'RACES', 'RACKS', 'RADAR', 'RADIO', 'RAIDS',
    'RAILS', 'RAINS', 'RAINY', 'RAISE', 'RALLY', 'RAMPS', 'RANCH', 'RANGE',
    'RANKS', 'RAPID', 'RATED', 'RATES', 'RATIO', 'REACH', 'REACT', 'READS',
    'READY', 'REALM', 'REBEL', 'REFER', 'RELAX', 'RELAY', 'RELIC', 'REMIT',
    'RENEW', 'REPAY', 'REPLY', 'RESET', 'RESIN', 'RHYME', 'RIDER', 'RIDES',
    'RIDGE', 'RIFLE', 'RIGHT', 'RIGID', 'RINGS', 'RINSE', 'RISES', 'RISKS',
    'RIVER', 'ROADS', 'ROAST', 'ROBIN', 'ROBOT', 'ROCKS', 'ROCKY', 'ROLES',
    'ROLLS', 'ROMAN', 'ROOMS', 'ROOTS', 'ROPES', 'ROSES', 'ROUGH', 'ROUND',
    'ROUSE', 'ROUTE', 'ROVER', 'ROYAL', 'RUBBY', 'RULER', 'RULES', 'RUMOR',
    'RUNGS', 'RURAL', 'RUSTY', 'SADLY', 'SAFER', 'SALAD', 'SALES', 'SALON',
    'SALTY', 'SANDY', 'SATIN', 'SAUCE', 'SAVED', 'SAVES', 'SAVOR', 'SCALE',
    'SCALP', 'SCANS', 'SCARE', 'SCARF', 'SCARY', 'SCENE', 'SCENT', 'SCOOP',
    'SCOPE', 'SCORE', 'SCORN', 'SCOUT', 'SCRAP', 'SCREW', 'SEALS', 'SEAMS',
    'SEATS', 'SEEDS', 'SEEKS', 'SEEMS', 'SEIZE', 'SELLS', 'SENDS', 'SENSE',
    'SERVE', 'SETUP', 'SEVEN', 'SHADE', 'SHAFT', 'SHAKE', 'SHALL', 'SHAME',
    'SHAPE', 'SHARE', 'SHARK', 'SHARP', 'SHAVE', 'SHEEP', 'SHEER', 'SHEET',
    'SHELF', 'SHELL', 'SHIFT', 'SHINE', 'SHINY', 'SHIPS', 'SHIRT', 'SHOCK',
    'SHOES', 'SHOOK', 'SHOOT', 'SHOPS', 'SHORE', 'SHORT', 'SHOTS', 'SHOUT',
    'SHOVE', 'SHOWN', 'SHOWS', 'SIDES', 'SIEge', 'SIGHT', 'SIGNS', 'SILLY',
    'SINCE', 'SINGS', 'SINKS', 'SIREN', 'SITES', 'SIXTH', 'SIXTY', 'SIZED',
    'SIZES', 'SKATE', 'SKIES', 'SKILL', 'SKINS', 'SKIPS', 'SKIRT', 'SKULL',
    'SLACK', 'SLAIN', 'SLAMS', 'SLASH', 'SLATE', 'SLAVE', 'SLEEK', 'SLEEP',
    'SLEPT', 'SLICE', 'SLICK', 'SLIDE', 'SLIME', 'SLIMY', 'SLING', 'SLIPS',
    'SLOPE', 'SLOTS', 'SLOW', 'SLUMP', 'SMACK', 'SMALL', 'SMART', 'SMEAR',
    'SMELL', 'SMILE', 'SMITH', 'SMOKE', 'SNAKE', 'SNACK', 'SNAPS', 'SNARE',
    'SNARL', 'SNEAK', 'SNEER', 'SNIFF', 'SNORE', 'SNORT', 'SNOUT', 'SNOWY',
    'SNUBS', 'SNUFF', 'SOAKS', 'SOAPS', 'SOBER', 'SOCKS', 'SOFAS', 'SOFTY',
    'SOILS', 'SOLAR', 'SOLID', 'SOLOS', 'SOLVE', 'SONGS', 'SONIC', 'SORRY',
    'SORTS', 'SOULS', 'SOUND', 'SOUPS', 'SOUR', 'SOUTH', 'SPACE', 'SPADE',
    'SPANS', 'SPARE', 'SPARK', 'SPASM', 'SPAWN', 'SPEAK', 'SPEAR', 'SPECK',
    'SPEED', 'SPELL', 'SPEND', 'SPENT', 'SPICE', 'SPICY', 'SPIKE', 'SPILL',
    'SPINE', 'SPINS', 'SPIRE', 'SPITE', 'SPLIT', 'SPOIL', 'SPOKE', 'SPOON',
    'SPORE', 'SPORT', 'SPOTS', 'SPOUT', 'SPRAY', 'SPREE', 'SPRIG', 'SPUNK',
    'SPURN', 'SPURS', 'SPURT', 'SQUAD', 'SQUAT', 'SQUAW', 'SQUID', 'STACK',
    'STAFF', 'STAGE', 'STAID', 'STAKE', 'STALE', 'STALK', 'STALL', 'STAMP',
    'STAND', 'STANK', 'STARE', 'STARK', 'STARS', 'START', 'STATE', 'STAVE',
    'STAYS', 'STEAD', 'STEAK', 'STEAL', 'STEAM', 'STEED', 'STEEL', 'STEEP',
    'STEER', 'STEMS', 'STEPS', 'STERN', 'STICK', 'STIFF', 'STILL', 'STILT',
    'STING', 'STINK', 'STINT', 'STIRS', 'STOCK', 'STOIC', 'STOKE', 'STOLE',
    'STOMP', 'STONE', 'STONY', 'STOOD', 'STOOL', 'STOOP', 'STOPS', 'STORE',
    'STORK', 'STORM', 'STORY', 'STOUT', 'STOVE', 'STOWS', 'STRAP', 'STRAW',
    'STRAY', 'STREW', 'STRIP', 'STROP', 'STRUM', 'STRUT', 'STUCK', 'STUDY',
    'STUFF', 'STUMP', 'STUNG', 'STUNK', 'STUNS', 'STUNT', 'STYLE', 'SUAVE',
    'SUGAR', 'SUING', 'SUITE', 'SUITS', 'SULLY', 'SUNNY', 'SUPER', 'SURGE',
    'SWAMP', 'SWANK', 'SWANS', 'SWARM', 'SWASH', 'SWATH', 'SWATS', 'SWAYS',
    'SWEAR', 'SWEAT', 'SWEEP', 'SWEET', 'SWELL', 'SWEPT', 'SWIFT', 'SWILL',
    'SWIMS', 'SWINE', 'SWING', 'SWIPE', 'SWIRL', 'SWISH', 'SWISS', 'SWOON',
    'SWOOP', 'SWORD', 'SWORE', 'SWORN', 'SWUNG', 'SYLPH', 'SYNOD', 'SYRUP',
    'TABLE', 'TABOO', 'TACIT', 'TACKS', 'TACKY', 'TACOS', 'TAFFY', 'TAILS',
    'TAINT', 'TAKEN', 'TAKER', 'TAKES', 'TALES', 'TALKS', 'TALLY', 'TALON',
    'TAMER', 'TAMES', 'TANGO', 'TANKS', 'TAPER', 'TAPES', 'TAPIR', 'TARDY',
    'TARES', 'TAROT', 'TARTS', 'TASTE', 'TATTY', 'TAUNT', 'TAWNY', 'TAXED',
    'TAXER', 'TAXES', 'TEACH', 'TEAMS', 'TEARS', 'TEASE', 'TEENS', 'TEETH',
    'TELLS', 'TEMPO', 'TEMPT', 'TENET', 'TENOR', 'TENSE', 'TENTS', 'TERMS',
    'TERSE', 'TESTS', 'TEXAS', 'TEXTS', 'THANK', 'THEFT', 'THEIR', 'THEME',
    'THERE', 'THESE', 'THICK', 'THIEF', 'THIGH', 'THING', 'THINK', 'THIRD',
    'THONG', 'THORN', 'THOSE', 'THREE', 'THREW', 'THROB', 'THROW', 'THRUM',
    'THUMB', 'THUMP', 'THUNK', 'THYME', 'TIARA', 'TIBIA', 'TIDAL', 'TIDES',
    'TIERS', 'TIGER', 'TIGHT', 'TILDE', 'TILES', 'TILLS', 'TILTS', 'TIMER',
    'TIMES', 'TIMID', 'TINGE', 'TINGS', 'TINNY', 'TINTS', 'TIPSY', 'TITAN',
    'TITHE', 'TITLE', 'TITRE', 'TOAST', 'TODAY', 'TODDY', 'TOFFY', 'TOGAS',
    'TOILS', 'TOKEN', 'TOKES', 'TOLLS', 'TOMBS', 'TOMES', 'TONAL', 'TONED',
    'TONES', 'TONGS', 'TONIC', 'TOOLS', 'TOOTH', 'TOOTS', 'TOPAZ', 'TOPIC',
    'TOPPY', 'TOQUE', 'TORCH', 'TORSO', 'TORTE', 'TORTS', 'TOTAL', 'TOTEM',
    'TOTES', 'TOUCH', 'TOUGH', 'TOURS', 'TOUTS', 'TOWED', 'TOWEL', 'TOWER',
    'TOWNS', 'TOXIC', 'TOYED', 'TRACE', 'TRACK', 'TRACT', 'TRADE', 'TRAIL',
    'TRAIN', 'TRAIT', 'TRAMP', 'TRAMS', 'TRANS', 'TRAPS', 'TRASH', 'TREAT',
    'TREES', 'TREND', 'TRIAD', 'TRIAL', 'TRIBE', 'TRICE', 'TRICK', 'TRIED',
    'TRIER', 'TRIES', 'TRILL', 'TRIMS', 'TRIPS', 'TRITE', 'TROLL', 'TROMP',
    'TROOP', 'TROPE', 'TROTS', 'TROUT', 'TROVE', 'TRUCE', 'TRUCK', 'TRUER',
    'TRULY', 'TRUMP', 'TRUNK', 'TRUSS', 'TRUST', 'TRUTH', 'TUBAL', 'TUBAS',
    'TUBBY', 'TUBER', 'TUBES', 'TUCKS', 'TUFTY', 'TULIP', 'TULLE', 'TUMID',
    'TUMMY', 'TUMOR', 'TUNAS', 'TUNED', 'TUNER', 'TUNES', 'TUNIC', 'TUNNY',
    'TUPLE', 'TUQUE', 'TURBO', 'TURFS', 'TURFY', 'TURNS', 'TURPS', 'TUSKS',
    'TUTOR', 'TUTTI', 'TUTTY', 'TWAIN', 'TWANG', 'TWEAK', 'TWEED', 'TWEEN',
    'TWEET', 'TWERP', 'TWICE', 'TWIGS', 'TWILL', 'TWINS', 'TWIRL', 'TWIST',
    'TWITS', 'TWIXT', 'TYING', 'TYKES', 'TYPED', 'TYPES', 'TYPOS', 'TYRES',
    'UDDER', 'ULCER', 'ULTRA', 'UMBRA', 'UMIAK', 'UMPTY', 'UNARM', 'UNARY',
    'UNBAN', 'UNBAR', 'UNBOX', 'UNCLE', 'UNCUT', 'UNDER', 'UNDID', 'UNDUE',
    'UNFED', 'UNFIT', 'UNIFY', 'UNION', 'UNITE', 'UNITS', 'UNITY', 'UNLIT',
    'UNMET', 'UNPIN', 'UNSAY', 'UNSET', 'UNTIE', 'UNTIL', 'UNWED', 'UNZIP',
    'UPEND', 'UPPER', 'UPSET', 'URBAN', 'URGED', 'URGES', 'URINE', 'USAGE',
    'USERS', 'USHER', 'USING', 'USUAL', 'USURP', 'USURY', 'UTTER', 'UVULA',
    'VACUA', 'VAGUE', 'VALES', 'VALET', 'VALID', 'VALOR', 'VALUE', 'VALVE',
    'VAMPS', 'VAPID', 'VAPOR', 'VARIA', 'VARUS', 'VASTS', 'VATIC', 'VAULT',
    'VAUNT', 'VEGAN', 'VEILS', 'VEINS', 'VELAR', 'VELDS', 'VELDT', 'VELUM',
    'VENAL', 'VENDS', 'VENOM', 'VENTS', 'VENUE', 'VERBS', 'VERGE', 'VERSE',
    'VERSO', 'VERST', 'VESTS', 'VEXED', 'VEXES', 'VEXIL', 'VIALS', 'VIBES',
    'VICAR', 'VICES', 'VIDEO', 'VIEWS', 'VIGIL', 'VIGOR', 'VILER', 'VILLA',
    'VINED', 'VINES', 'VINYL', 'VIOLA', 'VIPER', 'VIRAL', 'VIRES', 'VIRUS',
    'VISAS', 'VISES', 'VISIT', 'VISOR', 'VISTA', 'VITAL', 'VITRO', 'VIVID',
    'VIXEN', 'VIZIR', 'VIZOR', 'VOCAB', 'VOCAL', 'VODKA', 'VOGUE', 'VOICE',
    'VOIDS', 'VOILA', 'VOLES', 'VOLTA', 'VOLTE', 'VOLTS', 'VOMIT', 'VOTED',
    'VOTER', 'VOTES', 'VOUCH', 'VOWED', 'VOWEL', 'VOWER', 'VROOM', 'VROWS',
    'VULVA', 'VYING', 'WACKO', 'WACKY', 'WADED', 'WADER', 'WADES', 'WADIS',
    'WAFER', 'WAFTS', 'WAGED', 'WAGER', 'WAGES', 'WAGON', 'WAHOO', 'WAIFS',
    'WAILS', 'WAINS', 'WAIRS', 'WAIST', 'WAITS', 'WAIVE', 'WAKED', 'WAKEN',
    'WAKER', 'WAKES', 'WALKS', 'WALLS', 'WALTZ', 'WANDS', 'WANED', 'WANES',
    'WANLY', 'WANTS', 'WARDS', 'WARED', 'WARES', 'WARMS', 'WARNS', 'WARPS',
    'WARTS', 'WARTY', 'WASHY', 'WASPS', 'WASTE', 'WASTS', 'WATCH', 'WATER',
    'WATTS', 'WAVED', 'WAVER', 'WAVES', 'WAVEY', 'WAXED', 'WAXEN', 'WAXER',
    'WAXES', 'WEAKS', 'WEALS', 'WEANS', 'WEARS', 'WEARY', 'WEAVE', 'WEDGE',
    'WEEDS', 'WEEKS', 'WEEPS', 'WEEPY', 'WEEVY', 'WEFTS', 'WEIGH', 'WEIRD',
    'WEIRS', 'WELLS', 'WELSH', 'WELTS', 'WENCH', 'WENDS', 'WENNY', 'WESTS',
    'WETLY', 'WHACK', 'WHALE', 'WHAMS', 'WHANG', 'WHAPS', 'WHARF', 'WHATS',
    'WHEAL', 'WHEAT', 'WHEEL', 'WHEEN', 'WHEEP', 'WHELP', 'WHENS', 'WHERE',
    'WHETS', 'WHEWS', 'WHEYS', 'WHICH', 'WHIFF', 'WHIGS', 'WHILE', 'WHIMS',
    'WHINE', 'WHINS', 'WHIPS', 'WHIPT', 'WHIRL', 'WHIRS', 'WHISH', 'WHISK',
    'WHIST', 'WHITE', 'WHITS', 'WHIZZ', 'WHOLE', 'WHOMP', 'WHOOP', 'WHOPS',
    'WHORE', 'WHORL', 'WHORT', 'WHOSE', 'WHOSO', 'WHUMP', 'WHUPS', 'WICKS',
    'WIDEN', 'WIDER', 'WIDES', 'WIDOW', 'WIDTH', 'WIELD', 'WIFED', 'WIFES',
    'WIFEY', 'WIGGY', 'WIGHT', 'WILCO', 'WILDS', 'WILED', 'WILES', 'WILLS',
    'WILTS', 'WIMPS', 'WIMPY', 'WINCE', 'WINCH', 'WINDS', 'WINDY', 'WINED',
    'WINES', 'WINGE', 'WINGS', 'WINKS', 'WINOS', 'WINZE', 'WIPED', 'WIPER',
    'WIPES', 'WIRED', 'WIRER', 'WIRES', 'WISED', 'WISER', 'WISES', 'WISPS',
    'WISPY', 'WISTS', 'WITCH', 'WITED', 'WITES', 'WITHE', 'WITHY', 'WITTY',
    'WIVED', 'WIVER', 'WIVES', 'WIZEN', 'WIZES', 'WOADS', 'WOALD', 'WODGE',
    'WOFUL', 'WOKEN', 'WOLDS', 'WOLFS', 'WOMAN', 'WOMBS', 'WOMBY', 'WOMEN',
    'WOMYN', 'WONKS', 'WONKY', 'WONTS', 'WOODS', 'WOODY', 'WOOED', 'WOOER',
    'WOOFS', 'WOOLS', 'WOOLY', 'WOOPS', 'WOOSE', 'WOOSH', 'WOOZY', 'WORDS',
    'WORDY', 'WORKS', 'WORLD', 'WORMS', 'WORMY', 'WORRY', 'WORSE', 'WORST',
    'WORTH', 'WORTS', 'WOULD', 'WOUND', 'WOVEN', 'WOWED', 'WOWEE', 'WOWSE',
    'WRACK', 'WRANG', 'WRAPS', 'WRAPT', 'WRAST', 'WRATE', 'WRATH', 'WREAK',
    'WRECK', 'WRENS', 'WREST', 'WRICK', 'WRIDE', 'WRIED', 'WRIER', 'WRIES',
    'WRING', 'WRIST', 'WRITE', 'WRITS', 'WRITT', 'WROKE', 'WRONG', 'WROTE',
    'WROTH', 'WRUNG', 'WRYER', 'WRYLY', 'WUDDY', 'WURST', 'WUSSY', 'WYLED',
    'WYLES', 'WYNDS', 'WYNNS', 'WYTED', 'WYTES', 'XEBEC', 'XENIA', 'XENIC',
    'XENON', 'XERIC', 'XEROX', 'XERUS', 'XINGU', 'XYLAN', 'XYLEM', 'XYLIC',
    'XYLOL', 'XYLYL', 'XYSTI', 'XYSTS', 'YACHT', 'YACKS', 'YAFFS', 'YAGER',
    'YAGIS', 'YAHOO', 'YAIRD', 'YAKOW', 'YALES', 'YAMEN', 'YAMUN', 'YANGS',
    'YANKS', 'YAPOK', 'YAPON', 'YAPPS', 'YAPPY', 'YARAK', 'YARDS', 'YARER',
    'YARFA', 'YARKS', 'YARNS', 'YARRS', 'YARTA', 'YARTH', 'YARTS', 'YASHT',
    'YAUDS', 'YAULD', 'YAUPS', 'YAWED', 'YAWLS', 'YAWNS', 'YAWNY', 'YAWPS',
    'YBORE', 'YCLAD', 'YCLED', 'YCOND', 'YD RAD', 'YEADS', 'YEANS', 'YEARL',
    'YEARN', 'YEARS', 'YEAST', 'YECCH', 'YECHS', 'YECHY', 'YEESH', 'YEGGS',
    'YELKS', 'YELLS', 'YELPS', 'YELTS', 'YENTA', 'YENTE', 'YERBA', 'YERKS',
    'YESES', 'YESKS', 'YESTY', 'YETIS', 'YETTS', 'YEUKS', 'YEUKY', 'YEVEN',
    'YEZDI', 'YEZID', 'YFERE', 'YIELD', 'YIKED', 'YIKES', 'YILLS', 'YINCE',
    'YIPES', 'YIPPY', 'YIRDS', 'YIRKS', 'YIRRS', 'YIRTH', 'YITES', 'YITIE',
    'YLEMS', 'YLIKE', 'YLKES', 'YMOLT', 'YMPES', 'YOBBO', 'YOCCO', 'YOCKS',
    'YODEL', 'YODHS', 'YODLE', 'YOGAS', 'YOGEE', 'YOGHS', 'YOGIC', 'YOGIN',
    'YOGIS', 'YOICK', 'YOJAN', 'YOKED', 'YOKEL', 'YOKER', 'YOKES', 'YOKUL',
    'YOLKS', 'YOLKY', 'YOMIM', 'YOMPS', 'YONIC', 'YONIS', 'YONKS', 'YOOFS',
    'YOOPS', 'YOUSE', 'YOUTH', 'YOWED', 'YOWES', 'YOWIE', 'YOWLS', 'YOWZA',
    'YRAPT', 'YRENT', 'YRIDD', 'YRIVD', 'YRNEH', 'YSAME', 'YTOST', 'YUANS',
    'YUCAS', 'YUCCA', 'YUCCH', 'YUCHS', 'YUCKS', 'YUCKY', 'YUFTS', 'YUGAS',
    'YUKED', 'YUKES', 'YUKKY', 'YUKOS', 'YULAN', 'YULES', 'YUMMO', 'YUMMY',
    'YUMPS', 'YUNKS', 'YUPON', 'YUPPY', 'YURTA', 'YURTS', 'YUSES', 'YUTZY',
    'YUZUS', 'ZAIRE', 'ZAKAT', 'ZAMAN', 'ZAMBO', 'ZAMIA', 'ZANJA', 'ZANTE',
    'ZAPPA', 'ZAPPY', 'ZARFS', 'ZARIS', 'ZATIS', 'ZAXES', 'ZAYIN', 'ZAZEN',
    'ZEALS', 'ZEBEC', 'ZEBRA', 'ZEBUB', 'ZEBUS', 'ZEDAS', 'ZEINS', 'ZEMNI',
    'ZEMST', 'ZENDO', 'ZERDA', 'ZERKS', 'ZEROS', 'ZESTS', 'ZESTY', 'ZETAS',
    'ZEXES', 'ZEZES', 'ZHOMO', 'ZIBET', 'ZIFFS', 'ZIGAN', 'ZILAS', 'ZILCH',
    'ZILLA', 'ZILLS', 'ZIMBI', 'ZIMBS', 'ZINCO', 'ZINCS', 'ZINCY', 'ZINEB',
    'ZINES', 'ZINGS', 'ZINGY', 'ZINKE', 'ZINKY', 'ZIPPO', 'ZIPPY', 'ZIRAM',
    'ZITIS', 'ZIZEL', 'ZIZIT', 'ZLOTE', 'ZLOTY', 'ZOAEA', 'ZOBOS', 'ZOBUS',
    'ZOCCO', 'ZOEAE', 'ZOEAL', 'ZOEAS', 'ZOGAN', 'ZOHAR', 'ZOISM', 'ZOIST',
    'ZOMBI', 'ZONAE', 'ZONAL', 'ZONDA', 'ZONED', 'ZONER', 'ZONES', 'ZONIC',
    'ZONKS', 'ZOOEA', 'ZOOEY', 'ZOOID', 'ZOOIE', 'ZOOKS', 'ZOOMS', 'ZOONS',
    'ZOOTY', 'ZOPPA', 'ZOPPO', 'ZORIL', 'ZORIS', 'ZORRO', 'ZOUKS', 'ZOWEE',
    'ZOWIE', 'ZULUS', 'ZUPAN', 'ZUPAS', 'ZUPPS', 'ZURFS', 'ZUZIM', 'ZYGAL',
    'ZYGON', 'ZYMES', 'ZYMIC'
];

// Valid words for guesses (can be same as WORDS or different)
const VALID_WORDS = WORDS;

// Game state
let currentWord = '';
let currentGuess = '';
let currentRow = 0;
let gameOver = false;
let gameWon = false;
let currentDate = '';
let gameStarted = false;

// Statistics structure
let stats = {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    bestStreak: 0,
    guessDistribution: {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
        6: 0,
        fail: 0
    },
    lastPlayedDate: null
};

// Load statistics from localStorage
function loadStats() {
    const savedStats = localStorage.getItem('wordleStats');
    if (savedStats) {
        stats = JSON.parse(savedStats);
    }
}

// Save statistics to localStorage
function saveStats() {
    localStorage.setItem('wordleStats', JSON.stringify(stats));
}

// Get today's date string (YYYY-MM-DD)
function getTodayDateString() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

// Seeded random number generator for daily word
function seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

// Get daily word based on date
function getDailyWord() {
    const today = getTodayDateString();
    const dateObj = new Date(today);
    const seed = dateObj.getTime();
    const index = Math.floor(seededRandom(seed) * WORDS.length);
    return WORDS[index].toUpperCase();
}

// Check if game was already played today
function hasPlayedToday() {
    const today = getTodayDateString();
    return stats.lastPlayedDate === today;
}

// Update statistics after game ends
function updateStats(won, guesses) {
    const today = getTodayDateString();
    
    // Check if this is a new day and they missed yesterday
    if (stats.lastPlayedDate && stats.lastPlayedDate !== today) {
        // They missed a day, reset streak
        stats.currentStreak = 0;
    }
    
    stats.gamesPlayed++;
    
    if (won) {
        stats.gamesWon++;
        stats.currentStreak++;
        if (stats.currentStreak > stats.bestStreak) {
            stats.bestStreak = stats.currentStreak;
        }
        // Update guess distribution
        if (guesses >= 1 && guesses <= 6) {
            stats.guessDistribution[guesses]++;
        }
    } else {
        stats.currentStreak = 0;
        stats.guessDistribution.fail++;
    }
    
    stats.lastPlayedDate = today;
    saveStats();
    updateStatsDisplay();
}

// Initialize game
function initGame() {
    // Get today's date
    const today = getTodayDateString();
    
    // Check if we need to reset (new day or first time)
    const needsReset = currentDate !== today || !gameStarted;
    
    if (needsReset) {
        currentDate = today;
        gameStarted = true;
        
        // Get daily word
        currentWord = getDailyWord();
        console.log('Daily Word:', currentWord); // For debugging
        console.log('Date:', currentDate);
        
        currentGuess = '';
        currentRow = 0;
        gameOver = false;
        gameWon = false;
        
        // Create game board
        const gameBoard = document.getElementById('game-board');
        gameBoard.innerHTML = '';
        
        for (let i = 0; i < 6; i++) {
            const row = document.createElement('div');
            row.className = 'game-row';
            row.id = `row-${i}`;
            
            for (let j = 0; j < 5; j++) {
                const tile = document.createElement('div');
                tile.className = 'tile';
                tile.id = `tile-${i}-${j}`;
                row.appendChild(tile);
            }
            
            gameBoard.appendChild(row);
        }
        
        // Create keyboard
        createKeyboard();
        
        // Clear message
        document.getElementById('message').textContent = '';
    }
    
    // Check if already completed today
    if (hasPlayedToday()) {
        // Show message that game is already completed
        showMessage('You\'ve already completed today\'s puzzle! Come back tomorrow.');
        gameOver = true;
    }
}

function createKeyboard() {
    const keyboard = document.getElementById('keyboard');
    keyboard.innerHTML = '';
    
    const layout = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK']
    ];
    
    layout.forEach(row => {
        const keyboardRow = document.createElement('div');
        keyboardRow.className = 'keyboard-row';
        
        row.forEach(key => {
            const keyBtn = document.createElement('button');
            keyBtn.className = 'key';
            keyBtn.textContent = key;
            keyBtn.id = `key-${key}`;
            
            if (key === 'ENTER' || key === 'BACK') {
                keyBtn.classList.add('wide');
            }
            
            keyBtn.addEventListener('click', () => handleKeyPress(key));
            keyboardRow.appendChild(keyBtn);
        });
        
        keyboard.appendChild(keyboardRow);
    });
}

function handleKeyPress(key) {
    if (gameOver) return;
    
    if (key === 'ENTER') {
        submitGuess();
    } else if (key === 'BACK') {
        deleteLetter();
    } else {
        addLetter(key);
    }
}

function addLetter(letter) {
    if (currentGuess.length < 5) {
        currentGuess += letter;
        updateTiles();
    }
}

function deleteLetter() {
    if (currentGuess.length > 0) {
        currentGuess = currentGuess.slice(0, -1);
        updateTiles();
    }
}

function updateTiles() {
    const row = document.getElementById(`row-${currentRow}`);
    const tiles = row.querySelectorAll('.tile');
    
    tiles.forEach((tile, index) => {
        if (index < currentGuess.length) {
            tile.textContent = currentGuess[index];
            tile.classList.add('filled');
        } else {
            tile.textContent = '';
            tile.classList.remove('filled');
        }
    });
}

function submitGuess() {
    if (currentGuess.length !== 5) {
        showMessage('Not enough letters');
        shakeRow();
        return;
    }
    
    if (!VALID_WORDS.includes(currentGuess)) {
        showMessage('Not a valid word');
        shakeRow();
        return;
    }
    
    // Check guess
    const result = checkGuess(currentGuess);
    updateTilesWithResult(result);
    updateKeyboard(result);
    
    // Check win condition
    if (currentGuess === currentWord) {
        gameWon = true;
        gameOver = true;
        const guesses = currentRow + 1;
        updateStats(true, guesses);
        showMessage('You win!');
    } else if (currentRow === 5) {
        gameOver = true;
        updateStats(false, 0);
        showMessage(`Game over! The word was ${currentWord}`);
    } else {
        currentRow++;
        currentGuess = '';
    }
}

function checkGuess(guess) {
    const result = [];
    const wordArray = currentWord.split('');
    const guessArray = guess.split('');
    const used = new Array(5).fill(false);
    
    // First pass: check for correct positions (green)
    for (let i = 0; i < 5; i++) {
        if (guessArray[i] === wordArray[i]) {
            result[i] = 'correct';
            used[i] = true;
        } else {
            result[i] = null;
        }
    }
    
    // Second pass: check for present letters (yellow)
    for (let i = 0; i < 5; i++) {
        if (result[i] === null) {
            for (let j = 0; j < 5; j++) {
                if (!used[j] && guessArray[i] === wordArray[j]) {
                    result[i] = 'present';
                    used[j] = true;
                    break;
                }
            }
            if (result[i] === null) {
                result[i] = 'absent';
            }
        }
    }
    
    return result;
}

function updateTilesWithResult(result) {
    const row = document.getElementById(`row-${currentRow}`);
    const tiles = row.querySelectorAll('.tile');
    
    tiles.forEach((tile, index) => {
        tile.classList.remove('correct', 'present', 'absent');
        tile.classList.add(result[index]);
    });
}

function updateKeyboard(result) {
    const guessArray = currentGuess.split('');
    
    guessArray.forEach((letter, index) => {
        const key = document.getElementById(`key-${letter}`);
        const state = result[index];
        
        // Only update if key doesn't have a better state
        if (state === 'correct') {
            key.classList.remove('present', 'absent');
            key.classList.add('correct');
        } else if (state === 'present' && !key.classList.contains('correct')) {
            key.classList.remove('absent');
            key.classList.add('present');
        } else if (state === 'absent' && !key.classList.contains('correct') && !key.classList.contains('present')) {
            key.classList.add('absent');
        }
    });
}

function shakeRow() {
    const row = document.getElementById(`row-${currentRow}`);
    const tiles = row.querySelectorAll('.tile');
    
    tiles.forEach(tile => {
        tile.classList.add('shake');
        setTimeout(() => {
            tile.classList.remove('shake');
        }, 500);
    });
}

function showMessage(text) {
    const message = document.getElementById('message');
    message.textContent = text;
}

// Update statistics display
function updateStatsDisplay() {
    document.getElementById('stat-games-played').textContent = stats.gamesPlayed;
    
    const winPercentage = stats.gamesPlayed > 0 
        ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) 
        : 0;
    document.getElementById('stat-win-percentage').textContent = winPercentage + '%';
    
    document.getElementById('stat-current-streak').textContent = stats.currentStreak;
    document.getElementById('stat-best-streak').textContent = stats.bestStreak;
    
    // Update guess distribution
    const distributionList = document.getElementById('guess-distribution-list');
    distributionList.innerHTML = '';
    
    const maxCount = Math.max(...Object.values(stats.guessDistribution));
    
    for (let i = 1; i <= 6; i++) {
        const count = stats.guessDistribution[i] || 0;
        const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;
        
        const item = document.createElement('div');
        item.className = 'distribution-item';
        item.innerHTML = `
            <span class="distribution-number">${i}</span>
            <div class="distribution-bar-container">
                <div class="distribution-bar" style="width: ${percentage}%"></div>
            </div>
            <span class="distribution-count">${count}</span>
        `;
        distributionList.appendChild(item);
    }
    
    // Add fail row
    const failCount = stats.guessDistribution.fail || 0;
    const failPercentage = maxCount > 0 ? (failCount / maxCount) * 100 : 0;
    const failItem = document.createElement('div');
    failItem.className = 'distribution-item';
    failItem.innerHTML = `
        <span class="distribution-number">X</span>
        <div class="distribution-bar-container">
            <div class="distribution-bar fail-bar" style="width: ${failPercentage}%"></div>
        </div>
        <span class="distribution-count">${failCount}</span>
    `;
    distributionList.appendChild(failItem);
}

// Reset statistics
function resetStats() {
    if (confirm('Are you sure you want to reset all statistics? This cannot be undone.')) {
        stats = {
            gamesPlayed: 0,
            gamesWon: 0,
            currentStreak: 0,
            bestStreak: 0,
            guessDistribution: {
                1: 0,
                2: 0,
                3: 0,
                4: 0,
                5: 0,
                6: 0,
                fail: 0
            },
            lastPlayedDate: null
        };
        saveStats();
        updateStatsDisplay();
    }
}

// Keyboard event listeners
document.addEventListener('keydown', (e) => {
    if (gameOver && gameWon) {
        // Don't allow restarting daily word
        showMessage('Come back tomorrow for a new word!');
        return;
    }
    
    if (gameOver) {
        // Don't allow restarting daily word
        showMessage('Come back tomorrow for a new word!');
        return;
    }
    
    const key = e.key.toUpperCase();
    
    if (key === 'ENTER') {
        submitGuess();
    } else if (key === 'BACKSPACE') {
        deleteLetter();
    } else if (key.length === 1 && key >= 'A' && key <= 'Z') {
        addLetter(key);
    }
});

// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

// Check for saved theme preference or default to dark mode
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    updateThemeIcon('light');
} else {
    updateThemeIcon('dark');
}

function updateThemeIcon(theme) {
    if (theme === 'light') {
        themeIcon.innerHTML = `
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        `;
    } else {
        themeIcon.innerHTML = `
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        `;
    }
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const currentTheme = body.classList.contains('light-mode') ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon(currentTheme);
});

// Modal functionality
const helpBtn = document.getElementById('help-btn');
const closeModal = document.getElementById('close-modal');
const modalOverlay = document.getElementById('modal-overlay');

helpBtn.addEventListener('click', () => {
    modalOverlay.classList.add('active');
});

closeModal.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});

// Statistics modal functionality
const statsBtn = document.getElementById('stats-btn');
const statsModalOverlay = document.getElementById('stats-modal-overlay');
const closeStatsModal = document.getElementById('close-stats-modal');
const resetStatsBtn = document.getElementById('reset-stats-btn');

statsBtn.addEventListener('click', () => {
    updateStatsDisplay();
    statsModalOverlay.classList.add('active');
});

closeStatsModal.addEventListener('click', () => {
    statsModalOverlay.classList.remove('active');
});

statsModalOverlay.addEventListener('click', (e) => {
    if (e.target === statsModalOverlay) {
        statsModalOverlay.classList.remove('active');
    }
});

resetStatsBtn.addEventListener('click', resetStats);

// Initialize game on load
loadStats();
initGame();
updateStatsDisplay();
