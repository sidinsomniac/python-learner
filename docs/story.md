# Story Bible

> This is a personal, non-commercial fan project. The canon cast appears as quest-givers. The mysteries and the villains of each year are original, so the story is new even for someone who knows the books by heart.

## The world

**Python is Parseltongue.** Everything a program does, a spell does. Every lesson happens somewhere in the castle, and every year has a mystery that **only your code can solve**. The story isn't decoration: the answer to the mystery comes out of the programs you write.

### The cast

| Character | Role in the game | Typical line |
|---|---|---|
| **Professor Ashwood** (original) | Your mentor. Speaks only in questions. | "What does your spell believe `total` is on the first pass?" |
| **Hermione** | Spec-reading twists and precision | "It says *ignore capital letters*. Did you?" |
| **Ron** | Asks the confused question the learner might be too shy to ask | "Hang on, why does `'3' * 3` give three threes?" |
| **Hagrid** | Warm introductions to new topics and creature-themed puzzles | "Nothin' to be scared of! Loops are just like feedin' Fang, over an' over." |
| **Fred & George** | Outstanding challenges, the Forbidden Forest, easter eggs | "Solemnly swear you're up to something clever?" |
| **Neville** | Potion Repair (debugging), and good at growing things | "I followed the recipe exactly... so why did it explode?" |
| **Luna** | Inversion twists, divination, thinking sideways | "Perhaps the answer is hiding at the *end* of the list." |
| **Professor McGonagall** | Refactoring (Transfiguration) and the Trials | "Correct is not the same as elegant, Mr or Miss ___." |
| **Professor Snape** | Code review after you pass. Dry, cutting, secretly fair | "Five identical if statements. Fascinating. In the way a troll is fascinating." |
| **Draco** | Your rival. His times and grades appear on your quests | "Took you *that* long?" |
| **Peeves** | Chaos: scrambles, sabotage, red herrings | "Wheee! Line three goes first now!" |
| **Dobby** | Rewards and the shop | "Dobby has brought a sock! And also some Galleons!" |
| **Dumbledore** | The end of each year, and the lesson behind the lesson | Short, warm, wise. Never long speeches. |

### Rules for writing scenes
- **2–6 lines per story beat in Year 1** (3–7 from Year 2, plus an outro). Players come here to code. The story is seasoning.
- **Every beat ends with a reason to code:** a clue, a problem, or a dare.
- **No canon quote longer than a few words.** Characters speak in their own *style*, in new lines.
- **Clues are found in program output.** The learner's correct solution *prints* the clue. They literally decode the mystery.

**From Year 2 on, the writing grows up with the player.** Year 1 is deliberately simple. Later years keep the same plots but give the cast more depth:
- **3–7 lines per scene.** Use stage directions in parentheses for subtext, and let people talk to *each other*, not just to the player.
- **Every named character has an arc** (see each year's *Character arcs*): something they want, something that gets in their way, and a small turn by the end of the year. Each line should move that arc a step, or at least show it.
- **An `outro` after the clue** (1–3 lines): someone reacts to what your code just revealed. A clue lands harder when a person feels it.
- **Callbacks.** Grimwald keeps the Pensieve, Draco remembers being framed, Hagrid still forgets things. Earlier years stay true.
- **Ashwood still only asks questions about code.** She can be warm, dry or worried about people, but she never hands over an answer.

---

## Year 1: The Jinxed Ledger

**The premise.** Hogwarts has an enchanted **Spell Ledger**, a great book in the Library that records every spell cast in the castle. The castle runs on it: staircases check it before moving, candles before lighting. This year it has started **misfiring**: spells come out backwards, sums come out wrong, staircases send students to the wrong floor.

**Suspects (red herrings):**
- **Peeves**, who is obviously causing chaos.
- **Draco**, who was caught near the Library after hours.
- A **new portrait** in the Library that no one remembers hanging.

**The truth.** The portrait is **Grimwald Knott**, the Ledger's *original* keeper. He was painted two hundred years ago and forgotten when the Library was rebuilt. Lonely and bitter, he has been *rewriting* spells in the Ledger so that someone would finally notice him. He isn't evil, just unnoticed. At the end he is given a job: keeper of the Pensieve review room. He becomes a friendly recurring character.

### Scene-by-scene

| Lesson | Where | Story beat | The clue your code reveals |
|---|---|---|---|
| Intro | Great Hall | The Hogwarts letter and the Sorting Hat. At the feast, every candle flickers at once and Ashwood frowns at the staff table. | None. The mystery begins. |
| 1 First Incantation | Parseltongue classroom | Ashwood teaches your first spell. When the class says "Hello", the blackboard writes it back *backwards*. | Your ⭐ ASCII owl reveals a smudge: **the Ledger's page 1 has been rewritten** |
| 2 The Owl Knows Your Name | Owlery | The owls are delivering letters to the wrong names. Hagrid asks for help. | The misdelivered letters were all addressed from **"the Library"** |
| 3 Peeves' Ledger | Library | Peeves has scrambled a Gringotts page. Obvious suspect? He cackles: "Not *this* one, ickle firsties!" | The fixed ledger shows a page edited **at midnight**, but Peeves was seen at the feast then |
| R1 | Library | Madam Pince quizzes you. You notice a new portrait watching. | None. Atmosphere. |
| 4 Arithmancy (Pt1/Pt2) | Arithmancy tower | Gringotts sums in the Ledger are off by tiny amounts, like float errors. | The rounding errors all add up to exactly **200**. Years? Pages? |
| 5 Transfiguration of Types | Transfiguration | McGonagall's spell turned a teacup into the *string* "teacup". | The broken spells are **old-style**: written the way wizards wrote 200 years ago |
| 6 Formatting Charms | Charms | Flitwick's prize certificates print as garbled columns. | The certificate template is signed with an old monogram: **"G.K."** |
| 7 String Charms | Common room | Draco is framed: a shouted, jumbled message in the Ledger carries his name. | Cleaning up the message proves it was written in **a different hand** |
| 8 Slicing the Scroll (Pt1/Pt2) | Library, Restricted Section | A half-burnt scroll. Only slices of it can be read. | ⭐ The scroll hides two messages: **"I WAS KEEPER"** and, backwards, **"Forgotten!"** |
| R2 | Library | Hermione lays out the clues on a table. | Summary of the clues so far |
| 9 True or False | Quidditch pitch | The Ledger has jinxed who may fly. The eligibility rules are contradictory. | The jinxed rule only fires for portraits: `is_portrait and not remembered` |
| 10 The Forked Staircase (Pt1/Pt2) | Grand Staircase | Staircases route everyone to the Library's 4th floor. | Every route ends at the same spot: **the new portrait's wall** |
| 11 While the Candles Burn | Great Hall | The candles won't stay lit; they relight forever (an infinite loop!). | The loop only stops when someone says **a forgotten name**. What name? |
| 12 For Every Student | Hall of Records | Fred & George bet you can't check every record before breakfast. | The only keeper in the records with **no portrait plaque**: G.K., 1826 (200 years ago) |
| 13 Loop Patterns (Pt1/Pt2) | Hagrid's hut | Counting Hagrid's dragon eggs, and finding the "prime" egg. | Hagrid remembers: "Old keeper Knott? Lonely fellow. Forgot 'im meself." |
| R3 | Library | Ron asks everyone the question the learner might be thinking. | Draco is cleared. The suspects narrow |
| 14 Trunks of Many Things (Pt1/Pt2) | Lost property | A trunk of lost items, all listed in the Ledger twice, because two names pointed at the same list. | The duplicate entries, deduplicated, spell **GRIMWALD** |
| 15 Wizard's Chess | Courtyard | A living chessboard is stuck. Draw it correctly to free it. | The chessboard's pattern forms a map to **the portrait's frame** |
| 🏁 Trial | Library at midnight | You confront the portrait. Grimwald Knott challenges you to rebuild the Sorting Hat's ceremony spell, the one he broke first. When you succeed, he breaks down: nobody had remembered him in 200 years. Dumbledore arrives and offers him a job, and the House Cup is decided. | Mystery solved. Grimwald becomes keeper of the Pensieve |

**Draco's thread (the rival):** he taunts you with his times early on. In the Revision III beat, after he's cleared, he admits he was trying to solve the mystery too. From Year 2 on, he is a rival who respects you.

---

## Year 2: The Hoarder's Cabinet

**The premise.** Second year begins on the Hogwarts Express. At the castle, messages in a strange code are painted on the walls - and prized things start to vanish:
- Nearly Headless Nick's head;
- Filch's confiscated treasures;
- the Quidditch Cup;
- Mrs Norris.

Everything taken is *shiny*. Everything is taken in order, counted and catalogued, as if by something that loves **collections**.

**Suspects (red herrings):**
- **Filch**, a notorious collector of confiscated things.
- **Draco**, whose family owns shares in Borgin and Burkes.
- **Peeves**, as ever.

**The truth.** Professor **Gilderoy Lockhart** bought a Vanishing Cabinet from Borgin and Burkes to display his trophies. He enchanted it with a "self-filling" spell of his own invention: *collect everything that shines, and never give it back*. Being Lockhart, he got the spell wrong. It has a **mutable default argument**: every call adds to the *same* bag, forever. The Cabinet sits in Moaning Myrtle's bathroom on the second floor. It is growing, and it writes coded messages on the walls asking to be fed.

**How it ends.** Lockhart never meant any harm. He's mortified, and he tries to take the credit anyway. Myrtle gets her bathroom back, and Nick gets his head.

**New cast:**
| Character | Role |
|---|---|
| **Moaning Myrtle** | Witness. Dramatic, lonely, and surprisingly helpful |
| **Nearly Headless Nick** | A victim, and a ghostly guide to the castle's history |
| **Ginny** | Quick and clever, joins the investigation |
| **Professor Lockhart** | Vain, cheerful, and author of the worst spells in the castle. His buggy code drives the debugging lessons |
| **Filch** | A suspect, and furious about it |

### Character arcs (Year 2)
| Character | Wants | In the way | The turn |
|---|---|---|---|
| **Ginny** | to be taken seriously, not as "Ron's little sister" | first-year shyness, and Ron talking over her | she keeps the vanishings map nobody asked for, spots the pattern in R2, and reads the Cabinet's spell aloud in L9 |
| **Lockhart** | to be adored | he is terrified of being found out as ordinary; his buggy spells are the symptom | cornered in L14, he admits, for one sentence, that he can't do the magic he writes about. Then he slips back into the smile |
| **Myrtle** | company | everyone avoids her bathroom | the Cabinet brings visitors; she is the investigation's most useful witness, and is sad when it ends |
| **Filch** | respect, and his cat back | everyone assumes he's the thief | cleared in R1; when Mrs Norris is found (L12) he forgets to be horrible for a moment |
| **Nick** | his head, and his dignity | gallows humour he uses to hide how shaken he is | he goes into the Cabinet's inventory himself, for Mrs Norris, before his own head |
| **Draco** | to stop his family's shop being blamed | pride, and his father | he hands over the cipher notes in R3, ashamed and pretending not to be |
| **Ron** | to solve it first | jumping to conclusions (Filch, then Draco) | learns to say "check the data" before he accuses anyone |

### Scene-by-scene

| Lesson | Where | Story beat | The clue your code reveals |
|---|---|---|---|
| Prologue | Hogwarts Express, then the Great Hall | Ron and Hermione on the train. At the feast, a message appears on the wall in strange letters: `FKDPEHU RI FROOHFWLRQV LV RSHQ`. | The mystery begins (the message is decoded in Lesson 13) |
| 1 List Power (Pt1) | Filch's office | Filch's list of confiscated items is shrinking by itself. | Every vanished item was taken from the **end** of a list, as if someone kept calling `.pop()` |
| 1 List Power (Pt2) | Filch's office | Filch keeps a "safe copy" of his list, and it shrinks too! | Filch's "copy" is the **same list**. Whoever is taking things reads Filch's inventory directly |
| 2 Tuples and Unpacking | The Grand Staircase | Ginny maps each vanishing as a (floor, corridor) pair. | Every vanishing point is on the **second floor** |
| 3 Dictionaries (Pt1) | Trophy Room | Nick's head is gone, and the trophy cabinet is in chaos. | Only **Lockhart's** trophies came back, freshly polished |
| 3 Dictionaries (Pt2) | Trophy Room | Tally what's missing, by type. | Most of what vanished is **shiny**: mirrors, trophies, badges |
| 3 Dictionaries (Pt3) | Second-floor corridor | Myrtle's nested report of strange noises, by night and by hour. | Clanking from **Myrtle's bathroom** every night at midnight |
| R1 | Filch's office | Ron accuses Filch. Filch is outraged: "I *confiscate*. I don't *steal*." | Filch is cleared |
| 4 Sets | The Great Hall | Who was near every vanishing? | *Nobody* was at all of them, so the thief isn't a person. **It's an object** |
| 5 Nested Data | Owl Post office | Delivery records from Diagon Alley and Knockturn Alley. | A **Vanishing Cabinet** was delivered to Hogwarts, signed "G.L." |
| 6 Comprehensions (Pt1) | Lockhart's office | Sorting Lockhart's mountain of fan mail. | The Cabinet arrived the same week as Lockhart's biggest fan-mail delivery |
| 6 Comprehensions (Pt2) | Lockhart's office | A page from Lockhart's notes: a spell written as one line. | The Cabinet's spell *is* a comprehension: collect every item **if it shines** |
| 7 Functions (Pt1) | Defence Against the Dark Arts | Lockhart's "brilliant" spells print things but never *return* anything. | His spellbook contains `collect_admirers()`, which takes and takes and never gives back |
| R2 | The Library | Hermione lays the clues out. Ginny spots the pattern. | Recap: an object, on the second floor, that loves shiny things |
| 8 Functions (Pt2) | Defence classroom | Lockhart demonstrates default arguments, badly. | The Cabinet's spell targets `shiny=True` by default |
| 9 Scope and Mutability | Myrtle's bathroom | The famous `bag=[]` bug. | **Every call adds to the same bag.** The Cabinet's hoard can only ever grow |
| 10 Modules | Divination tower | The Cabinet strikes at "random" times, but random numbers can be *seeded*. | With the seed, the next vanishing can be predicted: **tonight, at midnight** |
| 11 Parsing Scrolls | Owl Post office | The Borgin and Burkes receipt, as a messy scroll. | "One cabinet, self-filling. Charm by G. Lockhart. Deliver to: second-floor girls' bathroom." |
| 12 ★ Seek and Count | Inside the Cabinet's inventory | A catalogue of 2,000 hoarded items. | Mrs Norris is in there, **alive**, at index 1337 |
| R3 | The Library | Draco, embarrassed about Borgin and Burkes, quietly hands over the shop's cipher notes. | Draco helps. The rivalry becomes respect |
| 13 ★ Cipher Craft | Myrtle's bathroom | The wall messages turn out to be Caesar ciphers. | The Cabinet itself writes them: "THE CABINET HUNGERS. FEED IT SHINY THINGS." |
| 14 Debugging Craft | Lockhart's office | Lockhart's "un-collection" counter-spell is full of bugs. | Fixed, it can empty the Cabinet, if you can open it |
| 🏁 Trial | Myrtle's bathroom, at midnight | The Cabinet is sealed with an enciphered password. Build a cipher toolkit, crack the unknown shift, and speak the password. | The Cabinet opens. Everything comes home |

**Outro.**
1. The Cabinet disgorges two hundred shiny objects, a very cross Mrs Norris, and Nick's head, which he reattaches with dignity.
2. Lockhart tries to claim he planned it all along.
3. Myrtle cries happily.
4. Dumbledore: "Collections are wonderful things - as long as we remember to give back what we borrow."

**Draco's thread:** from rival to reluctant ally, when he supplies the cipher notes in R3.

---

## Year 3: The Prisoner of the Loop

**The premise.** Third year begins with the Ministry posting **Dementors** around Hogwarts. The Ministry says "a prisoner" is loose, but won't say who. Then, on the first afternoon of term, a pale boy in old-fashioned robes walks down the third-floor corridor at **3:03 pm**. He mutters "one more turn, and I'll get it right" and fades away. He comes back at 3:03 the next day, and the day after, a little fainter each time. Wherever he walks, the castle's spells start **raising errors**, and the Dementors gather.

**Suspects (red herrings):**
- **The escaped prisoner** the Ministry won't name. Everyone assumes the boy is a disguise.
- **Professor Trelawney**, who insists she *predicted* the boy, and who seems to know too much.
- **A name on the Marauder's Map** that shouldn't be there: *Tobias Wren*, who walks the same twelve squares every day.

**The truth.**
- **Tobias Wren** was a Hufflepuff third-year in **1926**. He failed his Arithmancy exam and borrowed a *prototype* Time-Turner from a Ministry exhibit to sit it again.
- The prototype's charm is recursive: **turn back an hour, then turn again**, with **no base case**. It never stopped.
- He has been falling back through the same hour for a century. Every turn is another frame on the stack, and every frame makes him fainter.
- The Dementors aren't hunting a prisoner from Azkaban. They are drawn to the **overflow**: errors piling up wherever his loop touches the castle. The "prisoner" is Tobias, a prisoner of his own spell.

**How it ends.**
1. Tobias steps out of the loop, a thirteen-year-old a hundred years late. Lupin hands him chocolate.
2. With the errors gone, the Dementors drift away.
3. Tobias becomes **keeper of the Time-Turner** (the spaced-repetition room). He is the one person at Hogwarts who knows exactly how often a lesson has to come round again.

**New cast:**
| Character | Role |
|---|---|
| **Professor Lupin** | Defence teacher. Warm, patient, and good with fear. His Boggart lesson is the exceptions lesson: an error that changes shape |
| **Professor Trelawney** | A suspect. Misty, dramatic, and very occasionally right |
| **The Fading Boy** (Tobias Wren) | The prisoner of the loop. Speaks one line, the same line, until he is freed |
| **Dementors** | Atmosphere, never dialogue. They gather wherever errors go unhandled |
| **Crookshanks** | An easter egg. He keeps sitting exactly where the next clue is |

### Character arcs (Year 3)
| Character | Wants | In the way | The turn |
|---|---|---|---|
| **Lupin** | to teach fear away, and to keep his own secret | he is tired and ill around the full moon (hinted, never named) | he trusts the students with the rescue, and is absent one night, which nobody explains |
| **Hermione** | to do everything | the Time-Turner: she is overloaded, sharp-tempered and fraying | seeing Tobias trapped by his own spell, she recognises herself, and gives the Turner back at the end |
| **Tobias** | one more turn, to get it right | the spell has no base case | his one line changes, a word at a time, as the clues land; at the Trial he finally says something new |
| **Trelawney** | to be believed | she embellishes everything | cleared in L3, she gets one prophecy genuinely right (the 3:03 door) and is the only one who doesn't notice |
| **Neville** | to stop being afraid | his Boggart is Snape, and also the error messages | in L1 he faces a `KeyError` and handles it; later he is the one who suggests writing the tests first |
| **Ron** | for Scabbers to be left alone by Crookshanks | the cat, and his own temper | ends the year grudgingly sharing a sofa with Crookshanks |
| **Draco** | his father's approval *and* to do the right thing | the two pull opposite ways | he warns you about the Ministry's plan (R3) and keeps the Dementors busy in the Trial |

### Scene-by-scene

| Lesson | Where | Story beat | The clue your code reveals |
|---|---|---|---|
| Prologue | Hogwarts Express, then the third-floor corridor | The train stops in the rain and the lamps go out. A Dementor drifts past your compartment, and Professor Lupin shares chocolate. At the feast, Dumbledore announces the Ministry's guards. Next afternoon, at 3:03, a pale boy walks through you: "One more turn, and I'll get it right." | The mystery begins |
| 1 Exceptions (Pt1) | Defence classroom | Lupin's Boggart lesson. The Boggart turns into a different error for each student: `ValueError`, `KeyError`, `ZeroDivisionError`. The Patronus of Parseltongue is `try/except`. | The castle's error log, cleaned up: **every** error this week was raised at **3:03 pm** |
| 1 Exceptions (Pt2) | McGonagall's office | Hogsmeade permission slips, and a sack of forged and broken ones. Validate them all. | One slip is perfectly valid, but dated **1926** and signed **T. Wren**. Nobody has used it for a hundred years |
| 2 Files | Hall of Records | Madam Pince unlocks the 1926 enrolment ledger, a file full of smudged and missing fields. | Tobias Wren, Hufflepuff, third year, 1926. His record has a start date and **no leaving date** |
| 3 Spells as Values | Divination tower | Trelawney claims she foresaw the boy. Sort her prophecies by date, then by how certain she was. | Her "prophecy" was written the **day after** the first sighting. **Trelawney is cleared** (and a little embarrassed) |
| R1 | Library | Hermione has been in two classes at once again. She admits she has a Time-Turner, and quotes its one rule: *never turn twice without stopping*. | Recap: a boy from 1926, appearing at 3:03, with **no leaving date** |
| 4 Flexible Spells | Gryffindor common room | Fred & George hand over the Marauder's Map. Build a logging spell that takes any number of sightings. | The Map's log: **Tobias Wren** walks the same twelve squares, at the same minute, every day |
| 5 Recursion (Pt1) | McGonagall's cabinet of old Time-Turners | McGonagall shows a prototype like the one on Ministry display. Its charm is written out: *turn back an hour, then turn*. | The charm **calls itself** and has no rule for when to stop. **It never stops** |
| 5 Recursion (Pt2) | Same, after hours | Watch a spell call itself in the Pensieve, frame upon frame, until it overflows. | A century of hourly turns is about **876,000** frames deep. He is fading because **the stack is overflowing**, and the Dementors come to the overflow |
| 6 ★ Big-O | Owlery | Draco challenges you: whose search spell gets through a million owl records before supper? | Searching a century of records one by one would take until Christmas. **Halving** would take about **20 steps** |
| 7 ★ Binary Search (Pt1) | Hall of Records | The sorted log of every 3:03 sighting since 1926. | The first sighting ever: **3 June 1926**, exam week |
| 7 ★ Binary Search (Pt2) | Hufflepuff basement | Tobias's diary, found in an old trunk. Its ink fades from one page onward. Find the first faded page, fast. | The last clear entry: "Failed Arithmancy. Borrowed the prototype from the Ministry exhibit. **One more turn and I'll get it right.**" |
| R2 | Library | Ron asks what everyone is thinking: "So why doesn't he just *stop*?" Lupin brings news: the Ministry will **seal the corridor** on the last day of term. | A deadline: free him before term ends |
| 8 ★ Two Pointers and Sliding Window | Hufflepuff basement | The diary's loose pages are blotted with coloured ink. Find the longest stretch where no colour repeats: where his hour starts over. | In order, the pages draw a **maze**: the hours he keeps falling through |
| 9 ★ Sorting Smart | The Thestral carriages | Sort a century of sightings by several rules at once. | Every sighting begins at the same place, **behind Sir Cadogan's portrait** on the third floor |
| 10 ★ The Marauder's Grid | Third-floor corridor, on the Map | Flood-fill the Map's corridors from Sir Cadogan's portrait. | One pocket of the floor is reached by no corridor at all: **a sealed room**. The Turner is in there |
| 11 How Wizards Solve Problems | Lupin's office | Lupin and Ashwood plan the rescue properly: understand, plan, write the tests *first*, then the spell. | The missing base case: **stop when you're back at the hour you started from** |
| R3 | Library | Draco has overheard his father: the Ministry plans to "contain" the anomaly, not rescue it. He offers to keep the Dementors busy on the night. | Draco is now an ally |
| 12 ★ String Spells | Third-floor corridor | Tobias's sentence echoes, compressed and repeated. Decode it, and find the part that reads the same in both directions, like time. | Hidden in the echo: **"WREN WAS HERE"**, and the sealed room's password |
| 13 ★ The Enchanted Board | The sealed room's door | The door is an enchanted board that changes every hour by the rules of the Game of Life. Simulate it correctly, without the copying trap from Year 1. | At generation 3:03, a path opens through the board |
| 🏁 Trial | The sealed room, at 3:03 | Draco draws off the Dementors while Lupin's Patronus holds the door. Load the maze of hours from Tobias's pages, reject corrupt maps politely, find out whether the way out can be reached, and report it. | The loop gets its base case. **Tobias steps out** |

**Outro.**
1. Tobias blinks at the castle, asks what year it is, and sits down very suddenly. Lupin hands him chocolate.
2. The Dementors leave the grounds the same evening. The Ministry calls it "a successful containment".
3. Trelawney announces that she foresaw all of it.
4. Dumbledore: "Every spell that calls itself must know when to stop. So, I find, must most wizards."
5. Tobias takes up a post as keeper of the Time-Turner, where lessons come round again "exactly as often as they need to, and not one turn more".

**Draco's thread:** an open ally now. He races you through the Big-O lesson and keeps the Dementors busy during the Trial.

---

## Year 4: The Silent Relay

**The premise.** The Triwizard Tournament returns. Beauxbatons arrives by flying carriage, Durmstrang by ship, and the Ministry arrives by owl: **Corvin Sallow**, its smiling chief engineer, unveils the **Owl Post service**. Every score, every task feed and every judge's mark will travel through it as JSON, "the moment it happens". Students may use his client library, `owlpost`, to follow along.

The Goblet chooses **Cedric** for Hogwarts, **Fleur** for Beauxbatons and **Viktor Krum** for Durmstrang. Then the first strange thing: the Owl Post feed published the champions' names **forty seconds before** the Goblet spat them out.

From then on, something is wrong with the Tournament's data:
- Hogwarts' and Beauxbatons' scores arrive corrupted, and always a little lower;
- their requests fail with "too many requests" at the worst moments;
- one judge's records hide duplicate entries;
- and some owls take a longer route than the map says they should.

**Suspects (red herrings):**
- **Igor Karkaroff**, who openly wants Durmstrang to win and scores his own champion generously.
- **Rita Skeeter**, who somehow always prints the scores before anyone else has them.
- **The goblin bookmakers** in Hogsmeade, taking heavy bets on Krum.

**The truth.**
- Sallow's `owlpost` library hides a layer nobody asked for. Every message passes through an unlisted relay, **R9**, in a locked room under the Department of Magical Games.
- At R9 his code rewrites scores, throttles the champions he wants to lose, and sells an early copy of the feed (Rita buys it).
- It's not about money. Sallow serves someone who wants **one particular champion to reach the Triwizard Cup first**, because Sallow has rewired the Cup into a **Portkey** that leads somewhere far from Hogwarts. Rigging the scores decides who enters the maze first. That champion is **Cedric**.
- Every honest-looking error, every polite "429 Too Many Requests", was part of the plan. The sabotage hides inside the boring parts: retries, logs, and a client library everyone trusted.

**How it ends.**
1. The player's own clean client and honest scoreboard service expose the rewritten scores, R9, and the Cup's true destination. They do it *before* the third task ends.
2. Moody's Aurors take Sallow in the R9 room. The Portkey is broken, and the Cup is just a cup again.
3. Cedric and Fleur reach the centre together. They lift an ordinary trophy, a little confused by the cheering from the stands.
4. Nobody is hurt. But for the first time, the castle knows someone is reaching for it from outside.

**New cast:**
| Character | Role |
|---|---|
| **Corvin Sallow** | The villain. Ministry engineer, courteous and endlessly helpful. Never raises his voice; never answers a question directly |
| **Mad-Eye Moody** | Defence teacher. Paranoid, gruff, and right. "Constant vigilance" is input validation |
| **Fleur Delacour** | Beauxbatons champion and a friendly rival coder. Trades code reviews with the player |
| **Cedric Diggory** | Hogwarts champion. Decent to a fault, and the target |
| **Viktor Krum** | Durmstrang champion. Few words, all of them fair |
| **Igor Karkaroff** | A suspect. Biased, and honest about it |
| **Rita Skeeter** | A suspect. Prints everything first |
| **Winky** | A house-elf who works the Owl Post servers. The key witness |

### Character arcs (Year 4)
| Character | Wants | In the way | The turn |
|---|---|---|---|
| **Ron** | to matter as much as the champions | jealousy, piled up like a stack of grudges | at the Stacks lesson he pops them one by one, out loud; in R3 he's the one who stays up decoding the relay logs |
| **Hermione** | fair treatment for the house-elves who run the Owl Post servers | nobody listens, and the elves themselves are embarrassed by her | Winky trusts her, not the Ministry: the elves' rota is the first evidence of R9, and at the end the elves are paid for server work |
| **Draco** | his father's approval | Lucius sits on the Ministry panel that hired Sallow | he brings the panel's minutes in R2, knowing his father voted yes; he won't say whether he's proud or sick about it |
| **Fleur** | to be taken seriously as a champion, not as decoration | everyone underestimates her, and Sallow throttles her too | she and the player swap code reviews all year; in the Trial she covers Task 2 while the player finishes the client |
| **Cedric** | to win fairly | he's the one Sallow needs to win | he refuses an early look at the third task's data that Sallow offers; his honesty is what keeps the plan from working on its own |
| **Moody** | to catch the people who never get caught | nobody believes a paranoid old Auror | he is the first adult to believe the player (R3), and he lets the player's evidence speak at the end |
| **Neville** | to be useful | he thinks he's only good at plants | the Lake task needs gillyweed and a breadth-first search, and Neville has an instinct for both |

### Scene-by-scene

| Lesson | Where | Story beat | The clue your code reveals |
|---|---|---|---|
| Prologue | Great Hall | The carriages and the ship arrive. Dumbledore announces the Tournament. Sallow demonstrates the Owl Post service with a smile, and the Goblet chooses its champions. | The feed's timestamp says the names went out **40 seconds before** the Goblet chose them |
| 1 🛠 Objects for TypeScript Developers | Moody's classroom | Moody: "Never trust data you didn't check." Model a `Champion` from the Ministry spec, then repair a class where every champion shares one list of scores. | The feed's champion records carry a field the spec never mentions: `routed_via: "R9"` |
| 2 🛠 Dataclasses, Enums and Type Hints | The kitchens | Hermione launches S.P.E.W. Type the house-elves' Owl Post shift rota as dataclasses with an `Enum` of rooms. Winky won't meet your eyes. | The rota lists a room **R9** that no elf is ever allowed to enter, and only one key-holder: **C. Sallow** |
| 3 ★ Hashing Patterns **Pt1** | Judges' table | The judges' marks for the first task come in. Match judges' aliases, find duplicates, group the anagrammed seat labels. | Judge 5 (a Ministry seat) has every Hogwarts and Beauxbatons mark **entered twice within seconds**, and the second copy is always lower |
| 3 ★ Hashing Patterns **Pt2** | The Three Broomsticks | Rita Skeeter's articles. Count her most-used words, match her headline patterns. | Rita is **cleared** of tampering: she prints early because she buys an "early feed" from an account signed **C.S.** |
| R1 | Library | Ron is sulking about the champions. Hermione is sulking about the elves. Fleur stops by to compare notes on the first task's data. | Recap: an unlisted relay R9, held by C. Sallow; doubled marks, the second always lower; an early feed sold by C.S. |
| 4 🛠 JSON Payloads | The champions' tent | The first task's scoreboard payloads arrive with missing and mistyped fields. Validate them and turn them into dataclasses. | Every corrupted payload was signed by client library version **`2.3-cs`**. The official release is `2.3` |
| 5 ★ Stacks | Gryffindor common room | Ron pops his stack of grudges out loud. Then: a scoreboard that always knows its lowest score, the dragon-fire temperatures before the task, and Karkaroff's scoring formula written in reverse-Polish notation. | Karkaroff's formula is **biased, but published and applied honestly**. **Karkaroff is cleared** (and still smug) |
| 6 🛠 HTTP with Owl Post | The Owlery | Fetch each champion's record from the service, handling 404, 429 and 500 politely. | The 429 "too many requests" errors hit only **Cedric's and Fleur's** records, never Krum's, even at quiet hours |
| 7 ★ Queues and Breadth-First Search | The Owlery, on the route map | Find the shortest owl route from Hogwarts to the Ministry, then where the routes really go. Neville spots the pattern first. | The shortest official route is **3 hops**, but every message takes **4**. The extra hop is **R9** |
| R2 | Library | Winky tells Hermione, in a whisper, what R9 sounds like at night. Draco brings the panel's minutes: his father voted to hire Sallow, and Sallow "has friends who want the Cup to go somewhere". | A deadline: the **third task** |
| 8 ★ Heaps and Priority Queues | The Quidditch pitch, now the maze | Rank the fastest brooms, the k-th best score, then merge the three schools' timelines into one. | In the merged timeline, Sallow "inspected the Cup" **alone, at the maze centre, at midnight** |
| 9 🛠 Building an API Client | The Room of Requirement | Fleur and the player build their own client: pagination, polite retries with backoff, a cache. No more trusting `owlpost`. | Your client finds a page Sallow's library always skips. On it, the Cup's record says `type: "portkey"` |
| 10 ★ Linked Lists | Department of Magical Games (by Floo, briefly) | The relay's forwarding records form a chain. Find the middle, reverse it, and find where it loops. | The chain **loops back to R9**, and the loop is a Portkey's activation log, set to trigger on **first touch** |
| 11 🛠 Errors and Logging in Services | Moody's office | Moody shows how a service should fail loudly. Turn internal errors into clean error payloads, and restore the log lines the library swallowed. | One suppressed log line: `portkey destination set: an old churchyard, far north`. Sallow's library raised it, then threw it away |
| R3 | Moody's office, late | Moody believes the player. But Sallow's service is the Ministry's own evidence system: the proof must come from data the Ministry didn't produce. Ron stays up all night on the relay logs. | The plan: an **honest scoreboard service** for the third task |
| 12 ★ Matrix Patterns | The maze, from above | The maze map arrives rotated and scrambled. Turn it upright, read the hedge-wardens' patrol in spiral order. | Read correctly, the maze gives **Cedric's entrance** the shortest path to the centre. Sallow's scoring made sure he'd go in first |
| 13 ★ Mixed Practice I | Moody's vigilance drill | Three timed problems, each needing a different structure: dict, stack, queue or heap? | All the evidence fits together: doubled marks, the throttling, R9, the portkey page and the log line |
| 14 🛠 Designing a Small Service | The judges' tent | Build the honest scoreboard service: a typed data layer, your client, clean errors, logging. The judges agree to run it beside Sallow's. | The two scoreboards **disagree on every rigged mark**. Sallow sees the second screen and leaves the tent |
| 🏁 Trial | The three tasks | **Task 1, the Dragon:** replay the first task's event feed with a stack and a queue, and show the true scores. **Task 2, the Lake:** a BFS rescue against a time limit, with Neville's gillyweed and Fleur covering the far side. **Task 3, the Maze:** your client pages through the maze service and ranks the champions with a heap, in time to show where the Cup leads. | The Cup's Portkey is found and broken, and Sallow is taken at R9 |

**Outro.**
1. Moody's Aurors lead Sallow out of R9. He's still polite. "It was only ever a service," he says. Moody: "So was the Dark Mark."
2. Cedric and Fleur reach the centre of the maze together and lift an ordinary cup. The stands cheer, not quite sure why.
3. Winky and the elves are thanked by name in the Great Hall, and paid for the servers. Hermione cries, and denies it.
4. Draco doesn't say anything. He just nods once across the hall.
5. Dumbledore: "We trust the systems that serve us. That is exactly why we must be able to check them."
6. In the Time-Turner room, Tobias Wren has started keeping a log of every Owl Post message, "just in case".

**Draco's thread:** an uneasy ally, caught between his father and the truth. Next year, the family shadow grows.

---

## Years 5–7: arcs in outline
*Each year's full scene-by-scene script is written when that year is built.*

### Year 5: The Order of Algorithms
A Ministry inspector bans all "unapproved spells", and every spell must now pass her inspection decorators. In secret, in the Room of Requirement, you train with a revived Dumbledore's Army, whose members each master one pattern (two pointers, sliding window, prefix sums, intervals, trees...). The Ministry's own machinery (decorators, generators, async owl queues) becomes the thing you learn to read, and to turn against her.

**Finale:** the O.W.L. exams, taken under the inspector's watchful eye.

**Arcs to develop:** Neville growing into a DA leader; Luna teaching an unexpected pattern; Ashwood quietly risking her job to protect the DA; Fred & George's exit as the ultimate refactor.

### Year 6: The Half-Blood Pythonista
You find an old Parseltongue textbook covered in brilliant margin notes signed "the Half-Blood Pythonista". The notes are the craft of real services: project layout, clean APIs, tests, graphs of connected systems.

Apparition lessons are **Leaving Hogwarts**: working outside the castle, on your own machine, and building a real FastAPI service. Who wrote the notes? The reveal: **Professor Ashwood**, as a student.

**Trial:** the Prince's Puzzle, a tested API on your own machine.

**Arcs to develop:** Ashwood's younger self, glimpsed through the notes (gifted, lonely, a little arrogant); Draco's secret assignment and his choice; Snape's grudging respect for the notes' author.

### Year 7: The Deathly Algorithms
**The Unraveller**, a dark coder who wants all spells to become tangled, unreadable spaghetti, has corrupted the castle's new **enchanted assistants**. They are LLM-powered agents, and he has bent their tools. He has also hidden **seven Hollow Loops** (Horcrux-like) inside the castle's magic, each a hard algorithmic problem.

You learn dynamic programming to break the Hollow Loops. You learn to build trustworthy agents (clear tools, stopping rules, evaluations) to win the assistants back.

**Finale:** the Battle of Hogwarts, a multi-stage final boss mixing every skill from every year.

**Epilogue:** nineteen lines later... your capstone agent backend, presented at the Great Hall.

**Arcs to develop:** Ashwood finally gives you a straight answer, once; Grimwald and Tobias, the keepers from Years 1 and 3, return to help; Draco fights on your side.

---

## Recurring set pieces

| Set piece | When | What happens |
|---|---|---|
| **The Sorting** | Start of the game | The Hat quiz, and the chance to ask it to reconsider |
| **The feast** | Start of each year | A recap of last year, the new mystery hook, and the House Cup reset |
| **The Hogwarts Express** | Between years | A trivia gauntlet on last year's concepts, for review before moving on |
| **Snape's code review** | After passing any Core challenge | 1–3 dry remarks. Fixing them earns an O |
| **Draco's times** | On quests | Beat his time to earn the "Rivalry" badges |
| **The House Cup** | End of each year | The results ceremony. Your points plus simulated rival houses |
| **The Golden Snitch** | Hidden once per year | A secret bonus challenge, found by exploring |
