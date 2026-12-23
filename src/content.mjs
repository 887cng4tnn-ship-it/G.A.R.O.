export const EMAIL = "mates.sefcik@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/mates.sefcik/";
export const BASE = "https://garo-eight.vercel.app";
export const LANGS = ["cs", "en"];
export const services = [
  {
    key:"ice", cs:{slug:"treninky-na-lede",title:"Tréninky na ledě",intro:"Technika, čtení hry a rozhodování v situacích, které rozhodují zápasy.",lead:"Individuální práce na ledě, postavená na tom, co konkrétní brankář potřebuje. Nejde o počet střel, ale o kvalitu pohybu, rozhodnutí a opakování.",items:[
      ["Technika a pohyb","Práce s postojem, bruslením, přesuny, kontrolou odrazů a efektivitou zákroků."],
      ["Čtení hry","Vnímání situace, načasování, práce s úhly a reakce pod tlakem."],
      ["Individuální zpětná vazba","Jasné priority pro další trénink a dlouhodobý rozvoj."]
    ],outcome:"Cílem je přenést dobře zažité návyky do skutečných zápasových situací."},
    en:{slug:"on-ice-training",title:"On-ice training",intro:"Technique, game reading and decisions when it matters most.",lead:"Individual ice sessions built around each goaltender's specific needs. The focus is not the number of shots, but the quality of movement, decisions and repetition.",items:[
      ["Technique & movement","Stance, skating, transitions, rebound control and efficient saves."],["Game reading","Situational awareness, timing, angles and decisions under pressure."],["Individual feedback","Clear priorities for the next session and long-term development."]
    ],outcome:"The goal is to transfer well-practised habits into real game situations."}
  },
  {
    key:"off",cs:{slug:"treninky-na-suchu",title:"Tréninky na suchu",intro:"Pohybové návyky a fyzická příprava, které podporují výkon v brankovišti.",lead:"Příprava mimo led reaguje na specifické nároky brankářského postu. Každý plán přizpůsobujeme věku, zkušenostem a tréninkovému zatížení hráče.",items:[
      ["Pohyblivost a koordinace","Pohybové dovednosti a stabilita potřebná pro brankářský post."],["Reakce a práce nohou","Cvičení zaměřená na koordinaci, rychlost rozhodování a kontrolovaný pohyb."],["Dlouhodobá rutina","Návyky a samostatná práce mezi společnými tréninky."]
    ],outcome:"Příprava mimo led doplňuje hokejový trénink, nenahrazuje individuální zdravotní péči."},
    en:{slug:"off-ice-training",title:"Off-ice training",intro:"Movement habits and athletic preparation to support performance in the crease.",lead:"Off-ice preparation responds to the specific demands of the goaltending position. Each plan is adapted to the athlete's age, experience and training workload.",items:[
      ["Mobility & coordination","Movement skills and stability relevant to the position."],["Reactions & footwork","Drills focused on coordination, decision speed and controlled movement."],["Long-term routine","Habits and independent work between sessions."]
    ],outcome:"Off-ice preparation complements hockey training; it does not replace individual medical care."}
  },
  {
    key:"mental",cs:{slug:"mentalni-priprava",title:"Mentální příprava",intro:"Sebedůvěra, koncentrace, zvládání tlaku a návrat do hry po chybě.",lead:"Brankářský post je náročný i mimo technickou stránku hry. Společně pracujeme na sportovních návycích, které pomáhají lépe zvládat tlak a zůstat soustředěný.",items:[
      ["Předzápasová rutina","Individuální postup, jak se připravit a nastavit pozornost před výkonem."],["Reakce po chybě","Praktická práce s koncentrací a návratem k další herní situaci."],["Sebehodnocení","Věcná reflexe výkonu, dlouhodobé cíle a komunikace."]
    ],outcome:"Jde o sportovní mentální přípravu, nikoli psychoterapii nebo zdravotní službu."},
    en:{slug:"mental-preparation",title:"Mental preparation",intro:"Confidence, concentration, handling pressure and resetting after mistakes.",lead:"Goaltending is demanding beyond the technical side of the game. Together, we work on sporting habits that support focus and help athletes respond to pressure.",items:[
      ["Pre-game routine","An individual approach to preparing and directing attention before performance."],["Resetting after mistakes","Practical focus habits and returning to the next game situation."],["Self-reflection","Constructive performance review, long-term goals and communication."]
    ],outcome:"This is sport-focused mental preparation, not psychotherapy or a medical service."}
  },
  {
    key:"video",cs:{slug:"video-rozbory",title:"Video rozbory",intro:"Zápasové situace přetváříme na konkrétní podněty do tréninku.",lead:"Video umožňuje vidět hru z jiného úhlu. Společná analýza se soustředí na situace, rozhodnutí a opakující se vzorce, které dávají směr další práci.",items:[
      ["Analýza situací","Rozbor zákroků, postavení, pohybu a předcházejícího čtení hry."],["Konkrétní cíle","Výběr klíčových detailů, na kterých má smysl pracovat."],["Přenos do tréninku","Propojení video rozboru s individuální přípravou na ledě i mimo něj."]
    ],outcome:"Každý rozbor má jasný účel: porozumět situaci a vědět, co změnit."},
    en:{slug:"video-analysis",title:"Video analysis",intro:"Turn game situations into actionable training priorities.",lead:"Video provides a different perspective on the game. Analysis focuses on situations, decisions and recurring patterns that inform the next steps in development.",items:[
      ["Situation analysis","Review saves, positioning, movement and the game reads leading to each play."],["Specific priorities","Identify the key details worth working on."],["Transfer to training","Connect video feedback with on-ice and off-ice preparation."]
    ],outcome:"Each review has a purpose: understanding the situation and knowing what to change."}
  },
  {
    key:"career",cs:{slug:"zastupovani",title:"Zastupování a kariéra",intro:"Osobní vedení, orientace v hokejovém prostředí a hledání vhodných příležitostí.",lead:"Vývoj brankáře není vidět pouze na ledě. Pomáháme zorientovat se v dalších možnostech, vyhodnotit vhodnost prostředí a připravit se na rozhodnutí, která formují kariéru.",items:[
      ["Kariérní plán","Společná diskuze o cílech, úrovni a vhodném dalším kroku."],["Hledání příležitostí","Podpora při průzkumu týmů a možností odpovídajících hráčově situaci."],["Dlouhodobé vedení","Průběžná komunikace a pomoc při rozhodování v úzké spolupráci s rodinou."]
    ],outcome:"Neslibujeme angažmá ani konkrétní výsledky. Rozhodnutí o spolupráci a jejím rozsahu řešíme individuálně."},
    en:{slug:"representation",title:"Representation & career",intro:"Personal guidance, navigating hockey and identifying suitable opportunities.",lead:"A goaltender's development extends beyond the ice. We help players understand their options, assess the suitability of different environments and prepare for decisions that shape a career.",items:[
      ["Career planning","Discuss goals, current level and suitable next steps."],["Opportunity research","Support in exploring teams and options appropriate to the athlete's situation."],["Long-term guidance","Ongoing communication and decision support in close cooperation with the family."]
    ],outcome:"We do not guarantee placements or specific outcomes. The scope of cooperation is agreed individually."}
  }
];
export const copy = {
cs:{
  nav:["Služby","Jak spolupracujeme","O GARO"],cta:"Požádat o konzultaci",menu:"Otevřít navigaci",close:"Zavřít navigaci",home:"Úvod",contact:"Kontakt",privacy:"Soukromí",
  tagline:"Personal development. Professional guidance.",
  heroKicker:"INDIVIDUÁLNÍ ROZVOJ BRANKÁŘŮ · PRAHA",
  heroLines:["Víc než","trénink."],heroLead:"Komplexní rozvoj hokejových brankářů. Od výkonu na ledě až po další krok v kariéře.",
  explore:"Prozkoumat služby",limited:"Individuální výběr · Omezená kapacita",servicesKicker:"CO DĚLÁME",
  servicesTitle:"Každý detail rozhoduje.",servicesLead:"Pět oblastí. Jeden individuální přístup. Rozsah spolupráce nastavujeme podle cílů a potřeb každého brankáře.",detail:"Detail služby",
  approachKicker:"SPOLUPRÁCE",approachTitle:"Dlouhodobě. Osobně.",approachLead:"GARO není masová brankářská škola. Chceme pracovat s omezeným počtem brankářů, kterým můžeme věnovat skutečnou pozornost a být jim nablízku. Zaměřujeme se na mladší žáky až starší dorost, orientačně ročníky 2009–2013; vždy záleží na individuální domluvě.",approachPoints:[["Úvodní konzultace","Poznáme tvé cíle, zkušenosti a aktuální situaci."],["Individuální výběr","Vyhodnotíme, zda spolupráce dává smysl oběma stranám."],["Dlouhodobý rozvoj","Domluvíme rozsah a plán práce, pravidelně vyhodnocujeme pokrok."]],
  founderKicker:"ZAKLADATEL GARO",founderTitle:"Matěj Šefčík",founderRole:"Brankář · Trenér brankářů · Skaut · Zakladatel",
  founderLead:"GARO jsem založil, protože věřím, že hokejoví brankáři si zaslouží více kvalitní, individuální podpory, než jim často může nabídnout běžné týmové prostředí. Z vlastní hráčské i trenérské zkušenosti vím, jak důležité je věnovat se nejen výkonu na ledě, ale také mentální přípravě, analýze hry a dalším krokům v kariéře. Chci pro každého brankáře udělat maximum a být mu skutečnou oporou na jeho hokejové cestě.",
  founderDetails:[["Hráčská kariéra",[["Česká republika","Nejvyšší mládežnické soutěže (U16 a U17)"],["Kanada","Notre Dame Hounds · U17 Prep (CSSHL)"],["Dánsko","Herlev · U18"]]],["Trenérská kariéra",[["Černošice","Trenér brankářů před odchodem do Dánska"],["Dánsko","Trenér brankářů"]]],["Skauting",[["Kanada","Evropský skaut pro Pilot Mound Hockey Academy (CSSHL)"]]]],
  closingTitle:"Začni svou další kapitolu.",closingLead:"Hledáme motivované brankáře v Praze a okolí, kteří chtějí na svém rozvoji dlouhodobě pracovat. Pokud to zní jako ty, pojďme se poznat.",
  serviceBack:"Všechny služby",serviceScope:"CO JE SOUČÁSTÍ",serviceOther:"Další oblasti rozvoje",serviceCta:"Zjistit, zda je tato spolupráce pro tebe",serviceCtaText:"Nejdřív se poznáme a domluvíme, jaký rozsah má pro tebe smysl.",
  consultTitle:"Začínáme rozhovorem.",consultLead:"Napiš nám něco o sobě a svých cílech. Přihlášky posuzujeme individuálně; termín konzultace ti potvrdíme po domluvě.",
  formTitle:"Žádost o konzultaci",formName:"Jméno kontaktní osoby",formEmail:"Kontaktní e-mail",formYear:"Ročník narození brankáře (nepovinné)",formClub:"Současný klub (nepovinné)",formInterest:"Oblast zájmu",formInterestAll:"Komplexní dlouhodobá spolupráce",formMessage:"Co bys chtěl zlepšit nebo řešit?",formHint:"U nezletilých brankářů prosíme o kontakt rodiče nebo zákonného zástupce. Nepiš citlivé zdravotní informace.",formButton:"Připravit e-mail",formNote:"Formulář připraví zprávu v e-mailové aplikaci. Odešli ji až po kontrole. Nic se neukládá na server webu.",formPrepared:"E-mail je připravený. Nezapomeň ho ručně odeslat.",copy:"Zkopírovat zprávu",copied:"Zpráva zkopírována.",copyFailed:"Zprávu můžeš zkopírovat ručně z pole níže.",formSubject:"GARO – žádost o konzultaci",formDirect:"Nebo napiš přímo",contactInfo:"Praha a okolí",contactNote:"Termíny a podmínky spolupráce řešíme individuálně.",
  privacyTitle:"Soukromí a kontakt",privacyBody:["Tento web nemá klientský účet, databázi přihlášek ani rezervační systém. Údaje z formuláře se zpracují v prohlížeči a zůstanou v něm, dokud je sám nezkopíruješ nebo nepředáš své e-mailové aplikaci.","Pokud e-mail odešleš, příjemcem je Matěj Šefčík na adrese mates.sefcik@gmail.com. Údaje slouží k odpovědi na tvůj zájem a domluvě případné spolupráce. U nezletilého brankáře prosíme o kontakt rodiče či zákonného zástupce.","S dotazy ohledně zaslaných údajů se můžeš obrátit na stejnou e-mailovou adresu. Web neobsahuje analytické nebo reklamní sledování."],
  notFound:"Tahle stránka není k dispozici.",backHome:"Zpět na úvod",footerDescription:"Individuální rozvoj a vedení hokejových brankářů v Praze a okolí."
},
en:{
  nav:["Services","How we work","About GARO"],cta:"Request a consultation",menu:"Open navigation",close:"Close navigation",home:"Home",contact:"Contact",privacy:"Privacy",
  tagline:"Personal development. Professional guidance.",
  heroKicker:"INDIVIDUAL GOALTENDER DEVELOPMENT · PRAGUE",
  heroLines:["Beyond","the session."],heroLead:"Complete development for ice hockey goaltenders. From performance on the ice to the next step in your career.",
  explore:"Explore our services",limited:"Individual selection · Limited capacity",servicesKicker:"WHAT WE DO",
  servicesTitle:"Every detail matters.",servicesLead:"Five areas. One individual approach. We shape the support around each goaltender's goals and needs.",detail:"Explore service",
  approachKicker:"HOW WE WORK",approachTitle:"Long-term. Personal.",approachLead:"GARO is not a mass goaltending school. We aim to work with a limited number of athletes so that every goaltender receives real attention and ongoing support. Our primary focus is youth goaltenders born approximately 2009–2013, depending on each individual situation.",approachPoints:[["Initial consultation","Understand your goals, experience and current situation."],["Individual selection","Assess whether working together makes sense for both sides."],["Long-term development","Agree on a scope and plan, then review progress regularly."]],
  founderKicker:"GARO FOUNDER",founderTitle:"Matěj Šefčík",founderRole:"Goaltender · Goaltending coach · Scout · Founder",
  founderLead:"I founded GARO because I believe goaltenders deserve more high-quality, individual support than the team environment can often provide. My experience as both a goaltender and a coach has shown me the importance of developing not only on-ice performance, but also mental preparation, game analysis and the next steps in a career. I want to do everything I can for each goaltender and offer genuine support throughout their hockey journey.",
  founderDetails:[["Playing career",[["Czechia","Top-level youth competitions (U16 and U17)"],["Canada","Notre Dame Hounds · U17 Prep (CSSHL)"],["Denmark","Herlev · U18"]]],["Coaching career",[["Černošice","Goaltending coach before moving to Denmark"],["Denmark","Goaltending coach"]]],["Scouting",[["Canada","European scout for Pilot Mound Hockey Academy (CSSHL)"]]]],
  closingTitle:"Start your next chapter.",closingLead:"We are looking for motivated goaltenders in Prague and the surrounding area who want to work on their development over the long term. If that sounds like you, let's get to know each other.",
  serviceBack:"All services",serviceScope:"WHAT WE WORK ON",serviceOther:"Other development areas",serviceCta:"Find out whether this is right for you",serviceCtaText:"We start by getting to know each other and agreeing on the right scope of support.",
  consultTitle:"It starts with a conversation.",consultLead:"Tell us a little about yourself and your goals. We consider each application individually and confirm consultation times by arrangement.",
  formTitle:"Consultation request",formName:"Contact person's name",formEmail:"Contact email",formYear:"Goaltender's birth year (optional)",formClub:"Current club (optional)",formInterest:"Area of interest",formInterestAll:"Comprehensive long-term development",formMessage:"What would you like to improve or discuss?",formHint:"For underage goaltenders, please provide a parent or legal guardian's contact details. Do not include sensitive health information.",formButton:"Prepare email",formNote:"The form prepares a message in your email app. Review and send it yourself. Nothing is stored on the website's server.",formPrepared:"Your email is ready. Remember to send it manually.",copy:"Copy message",copied:"Message copied.",copyFailed:"You can copy the message manually from the field below.",formSubject:"GARO – consultation request",formDirect:"Or get in touch directly",contactInfo:"Prague and surrounding area",contactNote:"Consultation times and terms of cooperation are arranged individually.",
  privacyTitle:"Privacy and contact",privacyBody:["This website has no client account, application database or booking system. Form inputs are processed in your browser and remain there until you copy them or pass them to your email application.","If you send an email, the recipient is Matěj Šefčík at mates.sefcik@gmail.com. The details are used to reply to your enquiry and discuss possible cooperation. For underage goaltenders, please provide a parent or legal guardian's contact.","For questions about information you have sent, use the same email address. This site contains no analytics or advertising tracking."],
  notFound:"This page is unavailable.",backHome:"Back to home",footerDescription:"Individual development and guidance for ice hockey goaltenders in Prague and the surrounding area."
}};
