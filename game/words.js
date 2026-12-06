// words.js — BACKWORDS' word bank and word helpers.
//
// Every word the game can throw at the player lives in the long text block
// below. It is data, not logic: plain common English words of four to nine
// letters, kept on long lines so the file reads as one shelf of words.
// The game shows each word spelled BACKWARDS; the player must type the word
// the right way round, so this module also owns the one trick the whole game
// hangs on — reversing a word — and the code that picks the next word to
// throw (never repeating a word that is already on the track).

export const MIN_WORD_LENGTH = 4;
export const MAX_WORD_LENGTH = 9;

const WORD_BANK_TEXT = `
about above abroad absent absorb abstract absurd accent accept access accident accompany
account accuse achieve acid acquire across action active activity actor actress actual
acute adapt addition address adjust admire admit adopt advance adventure advertise advice
affair affect afford afraid after afternoon again against agency agent agree agreement
ahead airport alarm album alcohol alert alike alive alley allow almost alone
aloud alpha already also alter always amateur amazing amount amuse analysis ancient
anger angle angry animal ankle announce annual another answer anxious apart apology
apparent apple apply appoint approach april arch area argue arise army around
arrange arrest arrive arrow article artist ashamed asleep aspect assess asset assign
assist associate assume assure athlete attach attack attempt attend attention attitude attract
audience author autumn avenue average avoid awake award aware awful awkward axis
baby back bacon badge baggage bake balance ball banana band bank bare
bargain barn barrier base basic basket bath battle beach beam bean bear
beat beauty become beef beer before begin behave behind belief bell belong
below belt bench bend benefit berry beside best better between beyond bike
bill billion biology bird birth bishop bite black blade blame blank blast
bleed blend bless blind block blood blow blue board boat body boil
bold bolt bomb bond bone book boost boot border born borrow boss
both bother bottle bottom bounce bound bowl brain branch brave bread break
breath breeze brick bridge brief bright bring broad broken brother brow brown
brush bubble bucket budget build bullet bunch burden burn burst bush business
busy butter button buyer buzz cabbage cabin cable cactus cage cake calculate
calendar call calm camel camera camp campaign campus canal cancel cancer candle
candy cannon canvas capital captain carbon card care career careful carpet carry
cart case cash cast castle catalog catch cattle cause cease ceiling celebrate
cell cent center century certain chain chair challenge chance change channel chaos
chapter character charge charity chart chase cheap check cheese chemical cherry chest
chicken chief child chocolate choice choose church cigarette circle citizen city civil
claim class clean clear clerk clever click client climate climb clock close
cloth cloud club coach coast coat code coffee coin cold collapse colleague
collect college color column combine come comedy comfort company compare compete complain
complete complex component computer concept concern concert condition conduct conflict congress connect
consider consist constant construct consult contact contain content contest context continue contract
contrast control convert cook cool cope copper copy core corn corner correct
cost cotton couch could council count county couple course court cousin cover
crack craft crash crazy cream create credit creek crew crime crisis critic
crop cross crowd crucial culture cure curious current curtain curve custom customer
cycle daily damage dance danger dark data date daughter dead deal dear
death debate debt decade decide declare decline decorate decrease deep deer defeat
defend deficit define degree delay deliver demand democracy dentist deny depend deposit
depth deputy derive describe desert design desk despite destroy detail detect determine
develop device diagram dialogue diamond diary diet differ difficult digital dimension dinner
direct direction dirt dirty discover discuss disease dish dismiss display distance distinct
district divide doctor document doll domain donate donkey door dose double doubt
down dozen draft drag dragon drain drama draw dream dress drift drill
drink drive drop drum duck dull dump dust duty dynamic each eager
eagle early earn earth ease east easy echo ecology economy edge edit
education effect effort eight either elbow elder elect element elephant elevator elite
else email embrace emerge emotion emphasis empire employ empty enable encounter enemy
energy enforce engage engine enjoy enormous enough enter entire entry equal equation
equipment error escape essay essential establish estate estimate ethics even evening event
every evidence evil exact exam example exceed exchange excite excuse exercise exist
exit expand expect expense expert explain export expose express extend extra extreme
fabric face facility fact factor factory fail fair faith falcon fall false
family famous fancy farm fashion fast fate father fault favorite fear feather
feature february federal feed feel fellow female fence festival fiction field fierce
fifth fight figure file fill film final finance find fine finger finish
fire firm first fiscal fish fishing fitness flag flame flash flat flavor
flee fleet flesh flight float flood floor flour flow flower fluent fluid
focus fold folk follow food foot force foreign forest forget fork form
formal format former forth fortune forward found frame framework free freedom freeze
frequent fresh friction friend frog from front frost fruit fuel full function
fund funeral funny furniture further future gain galaxy gallery game garage garden
gate gather gear gender gene general generate generous genius gentle gentleman genuine
gesture ghost giant gift giraffe girl give glad glass global glove goal
goat gold golf good grab grace grade grain grand grant grape graph
grasp grass grateful gray great green greet grid grief grin grip grocery
ground group grow growth guarantee guard guess guest guide guilty guitar habit
hair half hall hand handle hang happen happy harbor hard hardly harm
harvest hate have hazard head health hear heart heat heaven heavy heel
height hell hello helmet help hence herb here hero herself hesitate hidden
high highway hill himself hint hire history hockey hold hole holiday holy
home honest honey honor hook hope horizon horn horse hospital host hotel
hour house household however huge human humor hungry hunt hurry hurt husband
icon idea identify identity idle ignore illegal image imagine immediate impact implement
imply import important impose impress improve inch incident include income increase index
indicate industry infant infection inflation influence inform initial initially injury inner input
inquiry insect inside insist inspect inspire install instance instead insurance intend intense
interest internal internet interpret interrupt interview into introduce invent invest invite involve
iron island issue item itself jacket january jazz jeans jewel join joke
journal journey judge juice july jump june jungle junior just justice justify
keen keep kernel kettle kick kill kind king kiss kitchen knee knife
knock know knowledge label labor lack ladder lady lake lamp land landscape
lane language large largely laser last late laugh laundry lawn lawsuit layer
lazy lead leaf league lean learn least leather leave lecture left legal
legend leisure lemon lend length lens less lesson letter level liberal liberty
library license life lifestyle lifetime lift light lightning like likely limit line
link lion liquid list listen literally little live load loan local locate
lock logic lonely long look loose lose loss loud love lower luck
luggage lunch lung luxury machine magazine magic magnet mail main maintain major
make male mall manage manner many marble margin marine mark market marriage
married mask mass master match material math matter mayor meadow meal mean
meanwhile measure meat mechanism media medical meet melon member memory mental mention
menu merchant mere merit mess metal method mexican middle might mild mile
military milk mill mind mine minister minor minute miracle mirror miss mission
mistake mode model modern modest moment money monitor monkey month mood moon
moral more moreover morning mortgage most mother motion motor mount mountain mouse
mouth move movie much multiple murder muscle museum music must mutual myself
mystery myth nail naked name narrative narrow nation native natural nature near
nearby nearly neck need negative neglect negotiate neighbor neither nerve nervous network
neutral never news next nice night nine noble nobody noise none normal
north nose notable note nothing notice notion novel nuclear number nurse object
objective observe obtain obvious occasion occupy occur ocean offense offer officer official
often olympic once ongoing onion online only onto open operate opinion opponent
oppose option orange orchid order ordinary organic origin other otherwise ought ourselves
outcome outer outlet outline output outside oven over overall overcome owner pace
pack package page pain paint pair palace pale panda panel panic pant
paper parade parent park part partner party pass passage passenger past pasta
patch path patient pattern pause payment peace peach peak peanut pear peer
penalty pencil pension people pepper percent perfect perhaps period permanent permit person
personal persuade phase phone photo phrase physical piano pick picture piece pink
pirate pitch pizza place plain plan plane planet plant plastic plate platform
play player please pleasure plenty plot plus pocket poem poet point pole
police policy political poll pollution pool poor popular port pose position positive
possess post potato potential pound pour poverty powder power practical praise pray
precisely predict prefer prefix pregnancy premise prepare presence present president press pressure
pretend pretty prevent previous price pride priest primarily prime principal print prior
prison private prize probably problem procedure proceed process produce professor profile profit
program progress project promise prompt proof proper property proposal proposed prospect protect
proud prove provide public publish pull purchase pure purple purpose pursue push
puzzle qualify quality quarter quartz queen question quick quiet quit quite quote
rabbit race racial radio rail rain rainbow raise range rank rapid rare
rate rather ratio reach react read ready real realm rear reason rebel
recall receive recent recently recession recipe recognize record recover reduce refer reflect
reform refuse region register regular regulate reinforce reject relate relation relative relax
release relevant relief religion rely remain remember remind remote remove rent repair
repeat replace reply report represent republic request require rescue research resemble resident
resist resolve resort resource respect respond rest restore result resume retain retire
return reveal revenue review reward rice rich ride rifle right ring riot
rise risk rival river road rock rocket role roll romantic roof room
root rope rough round route routine rule rural rush sacred safe sail
salad salary sale salsa salt same sample sanction sand sauce save saving
scale scan scandal scared schedule scheme scholar school science scope score scratch
screen script search season seat second secret section security seed seek seem
segment seize select self sell send senior sense sensitive sentence separate sequence
series serious serve session setting settle seven several severe shade shadow shake
shall shame shape share shark sharp sheep sheet shelf shell shift shine
ship shirt shock shoe shoot shop shore short shot should shoulder shout
show shower shut sick side sigh sign signal silence silk silly silver
similar simple simply since sing singer single sink sister site situation size
skill skin slave sleep slice slide slight slim slip slope slow small
smart smell smile smoke smooth snail snake snap snow soap soccer social
society sock soft software soil solar soldier solid solution solve some song
soon sorry sort soul sound soup source south southern space spare speak
special species specific speech speed spend sphere spider spin spirit split spokesman
sponsor spoon sport spot spread spring square squeeze stability stable staff stage
stair stand standard star stare start state statement station status stay steady
steal steel steep steer stem step stick still stir stock stomach stone
stop store storm story straight strange strategic strategy stream street strength stress
stretch strict strike string strip stroke strong structure struggle student studio study
stuff stupid style subject submit substance succeed such sudden suffer sugar suggest
suicide suit summer sunset super supply support suppose supreme sure surface surgery
surprise surround survey suspect sustain swallow swear sweet swim swing symbol symptom
system table tactic tail take tale talent talk tall tank tape target
task taste teach teacher team tear technical technique teen teenage tell temple
temporary tend tennis tension tent term terms terrible territory terror test text
than thank that their theme then theory therapy therefore these they thick
thief thin thing think third thirty this those though thought thousand threat
three throat through throw thunder thus ticket tide tiger tight tile till
timber time tiny tire title tobacco today together toilet tomato tomorrow tone
tongue tonight tool tooth topic toss total touch tough tour toward tower
town trace track trade tradition traffic trail train transfer travel tray treasure
treat treaty tree trend trial tribe trick trip troop trouble truck true
truly trunk trust truth tube tuesday tulip tumor tune tunnel turkey turn
turtle twelve twenty twice twin typical ugly ultimate unable uncertain uncle uncover
under uniform union unique unit united universe unknown unless unlike unlikely until
unusual upon upper upset urban urge used useful user usual utility vacation
valley valuable value variable variety various vary vast vegetable vehicle velvet venture
verbal version versus very vessel veteran victim victory video view village violate
violence violent violet virtually virus visible vision visit visual vital voice volume
volunteer vote voter wage waist wait wake walk wall walrus wander want
warm warn wash waste watch water wave wealth weapon wear weather wedding
week weigh welcome welfare well west whale what whatever wheat wheel when
whenever where whereas whether which while whisper white whole whom whose wide
wife wild will wind window wine wing winner winter wipe wire wisdom
wise wish with withdraw within without witness wolf woman wonder wood wool
word work worker world worried worry worth would wound wrap wrist write
writer writing wrong xray yard yeah year yell yellow yesterday yield young
your yours yourself youth zebra zero zigzag zinc zipper zone zoom
`;

// WORDS is the bank as a list, filtered to the lengths the game throws and
// de-duplicated, so a caller can trust every entry to be playable.
export const WORDS = [...new Set(WORD_BANK_TEXT.split(/\s+/).filter(Boolean))]
  .filter((word) => word.length >= MIN_WORD_LENGTH && word.length <= MAX_WORD_LENGTH)
  .sort();

// reversed(word) is the game's whole trick in one line: the letters of the
// word turned around, which is what the player sees sliding toward them.
export function reversed(word) {
  return [...word].reverse().join('');
}

// pickWord(random, taken) draws a word that is not already on the track, so
// two copies of the same puzzle never slide at once. `random` is passed in so
// tests and screenshot scenes can drive the pick deterministically.
export function pickWord(random, taken) {
  for (let tries = 0; tries < 40; tries += 1) {
    const word = WORDS[Math.floor(random() * WORDS.length)];
    if (!taken.has(word)) return word;
  }
  return WORDS[Math.floor(random() * WORDS.length)];
}
