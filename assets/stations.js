/* Inhoud van de 8 stations. Antwoorden staan hier NIET in (zie data.js, versleuteld). */
window.STATIONS = {
  1: {
    title: "Wachtwoordkraker", icon: "🔐",
    story: "Het ECD vraagt om een beheerderswachtwoord. Een collega heeft het wachtwoord als rebus op een geeltje achtergelaten. Kraak de rebus!",
    blocks: [
      { type: "html", html: '<p>Vervang in elk plaatje de letters zoals eronder staat. Lees de woorden achter elkaar.</p><img class="rebus" src="assets/rebus.png" alt="Rebus met plaatjes: helm, nachtstad en doos, os, spek, kever, varken">' },
      { type: "text", label: "Wat is het wachtwoord? (alleen het laatste woord van de zin)" },
      { type: "mc", label: "Dit wachtwoord is véél te zwak. Welke variant is het sterkst?",
        options: ["tekstverwerken123", "Tekstverwerken", "Tekst!Verwerk3n-Zorg#26", "nekrewtskst"] }
    ],
    hints: [
      "Plaatje 1 is een helm. 'lm' wordt 't'. Dan staat er: 'het'.",
      "De zin is: 'Het wachtwoord is ...'. Het laatste woord is iets wat je in Word doet."
    ],
    uitleg: "Een sterk wachtwoord is lang (minimaal 12 tekens) en bevat hoofdletters, kleine letters, cijfers én tekens. Een los woord uit het woordenboek, ook met '123' erachter, kraakt een hacker binnen seconden. Gebruik in de zorg nooit hetzelfde wachtwoord voor werk en privé."
  },
  2: {
    title: "Phishing check", icon: "📧",
    story: "De storing begon nadat iemand op een link in een mail klikte. In de mailbox van de afdeling staan nog 4 mails. Welke zijn te vertrouwen?",
    blocks: [
      { type: "html", html: '<div class="mail"><div class="mh"><b>Van:</b> beveiliging@zorgportaal365.com<br><b>Onderwerp:</b> Bevestig direct je wachtwoord!</div><p>Beste medewerker,<br>Vanwege een beveiligingsprobleem moet je je wachtwoord opnieuw instellen. Klik op onderstaande link om dit direct te doen: <u>Klik hier om je wachtwoord te resetten</u><br>Met vriendelijke groet, IT-afdeling Zorgportaal</p></div>' },
      { type: "select", label: "Mail 1 is…", options: ["Veilig", "Phishing"] },
      { type: "html", html: '<div class="mail"><div class="mh"><b>Van:</b> teamleider@zorginstelling.nl<br><b>Onderwerp:</b> Werkrooster week 24</div><p>Hoi allemaal,<br>In de bijlage vinden jullie het werkrooster voor volgende week. Laat me weten als er iets niet klopt.<br>Groet, Je teamleider</p></div>' },
      { type: "select", label: "Mail 2 is…", options: ["Veilig", "Phishing"] },
      { type: "html", html: '<div class="mail"><div class="mh"><b>Van:</b> korting@zorgwinkel-superdeal.com<br><b>Onderwerp:</b> 100% korting op jouw favoriete zorgproducten!</div><p>Alleen vandaag: ontvang gratis medische hulpmiddelen! Klik snel op de link en claim je cadeau. <u>Klik hier voor je gratis producten</u></p></div>' },
      { type: "select", label: "Mail 3 is…", options: ["Veilig", "Phishing"] },
      { type: "html", html: '<div class="mail"><div class="mh"><b>Van:</b> ict@zorginstelling.nl<br><b>Onderwerp:</b> Bevestig je inloggegevens</div><p>Beste collega,<br>We voeren een update uit van het systeem. Stuur je gebruikersnaam en wachtwoord naar ict@zorginstelling.nl om je account actief te houden.<br>Dank je wel, ICT-team</p></div>' },
      { type: "select", label: "Mail 4 is…", options: ["Veilig", "Phishing"] },
      { type: "mc", label: "Mail 4 komt van het échte domein van je werk. Waarom is hij tóch verdacht?",
        options: ["De afzender is onbekend", "Je deelt nooit je wachtwoord via e-mail; ICT vraagt dat nooit zo", "Er zit een bijlage bij", "De mail is te kort"] }
    ],
    hints: [
      "Kijk goed naar het e-mailadres van de afzender. Is dat echt het domein van je werk?",
      "Er is maar één veilige mail. Van wie krijg je normaal je rooster?"
    ],
    uitleg: "Phishing herken je aan: een onbekende of nagemaakte afzender, haast ('direct!'), aanbiedingen die te mooi zijn om waar te zijn en verzoeken om je inloggegevens. Twijfel je? Klik niet, maar bel de ICT-afdeling of meld de mail."
  },
  3: {
    title: "Dossierzoeker", icon: "🗂️",
    story: "Tijdens de storing heeft een collega het dossier van Jan Jansen 'even snel' online gezet. Wat gaat hier mis volgens de AVG?",
    blocks: [
      { type: "html", html: '<div class="dossier"><h3>Cliëntdossier (fictief)</h3><table><tr><td>Naam</td><td>Jan Jansen</td></tr><tr><td>Geboortedatum</td><td>01-01-1950</td></tr><tr><td>BSN</td><td>123456789</td></tr><tr><td>Adres</td><td>Kerkstraat 12, 7941 AA Meppel</td></tr><tr><td>Diagnose</td><td>Diabetes type 2</td></tr><tr><td>Medicatie</td><td>Insuline, Metformine</td></tr><tr><td>Opmerkingen</td><td>Jan vergeet vaak zijn medicatie in te nemen. Zijn dochter komt elke ochtend langs om te helpen.</td></tr><tr><td>Foto</td><td>📷 zichtbare pasfoto van cliënt (geen toestemming gevraagd)</td></tr><tr><td>Toegang</td><td class="warn">Gedeeld via een onbeveiligde Google Drive-link</td></tr></table></div><p><b>Vink ALLE uitspraken aan die een AVG-probleem zijn.</b></p>' },
      { type: "check", label: "Het dossier is gedeeld via een onbeveiligde Google Drive-link." },
      { type: "check", label: "Een verzorgende die Jan vandaag helpt, leest zijn medicatiegegevens." },
      { type: "check", label: "Er staat een pasfoto van Jan in, zonder dat er toestemming is gevraagd." },
      { type: "check", label: "Iedereen met de link kan BSN, adres én geboortedatum samen zien." },
      { type: "check", label: "Een zorgverlener controleert naam en geboortedatum om zeker te weten dat het de juiste cliënt is." },
      { type: "check", label: "Iedereen met de link kan de diagnose en medicatie van Jan lezen." },
      { type: "mc", label: "Hoe deel je dit dossier wél veilig met een collega?",
        options: ["Via WhatsApp, dat is versleuteld", "Via het beveiligde ECD/zorgportaal, alleen voor zorgverleners die bij Jan betrokken zijn", "Via dezelfde Google Drive-link, maar met een wachtwoord dat je in de mail zet", "Uitprinten en op de balie leggen"] }
    ],
    hints: [
      "Vraag je bij elke uitspraak af: heeft déze persoon deze informatie nodig voor de zorg aan Jan?",
      "Er zijn 4 AVG-problemen. Zorgverleners die Jan zelf helpen, mogen zijn gegevens wél zien."
    ],
    uitleg: "De AVG zegt: deel alleen wat nodig is, alleen met wie direct bij de zorg betrokken is, en beveilig gegevens goed. Gezondheidsgegevens zijn extra beschermd. Foto's en het delen van gegevens buiten het ECD vragen toestemming en een beveiligde omgeving."
  },
  4: {
    title: "E-health match", icon: "📱",
    story: "Zolang het systeem plat ligt, moeten cliënten thuis geholpen worden met digitale hulpmiddelen. Welk hulpmiddel past bij wie?",
    blocks: [
      { type: "html", html: '<p>Hulpmiddelen: <b>a)</b> Medicatieherinnerings-app &nbsp;<b>b)</b> Bewegingssensor met alarmfunctie &nbsp;<b>c)</b> Beeldbel-app voor contact met familie &nbsp;<b>d)</b> Dagstructuur-app met spraakherinneringen</p>' },
      { type: "select", label: "👵 Mevrouw De Vries (80) vergeet regelmatig haar medicatie, woont zelfstandig en haar zoon wil haar op afstand ondersteunen.", options: ["a) Medicatieherinnerings-app", "b) Bewegingssensor met alarmfunctie", "c) Beeldbel-app", "d) Dagstructuur-app"] },
      { type: "select", label: "👴 Meneer Bakker (65) is slecht ter been na een heupoperatie, wil zelfstandig blijven wonen en heeft moeite met opstaan.", options: ["a) Medicatieherinnerings-app", "b) Bewegingssensor met alarmfunctie", "c) Beeldbel-app", "d) Dagstructuur-app"] },
      { type: "select", label: "👵 Mevrouw Jansen (70) voelt zich vaak eenzaam, haar kinderen wonen ver weg en ze is digitaal redelijk vaardig.", options: ["a) Medicatieherinnerings-app", "b) Bewegingssensor met alarmfunctie", "c) Beeldbel-app", "d) Dagstructuur-app"] },
      { type: "select", label: "👴 Meneer Chen (75) heeft beginnende geheugenproblemen, gebruikt al een smartphone en wil graag structuur in zijn dag.", options: ["a) Medicatieherinnerings-app", "b) Bewegingssensor met alarmfunctie", "c) Beeldbel-app", "d) Dagstructuur-app"] }
    ],
    hints: [
      "Zoek per cliënt het grootste probleem: vergeten, vallen, eenzaamheid of structuur.",
      "Elk hulpmiddel gebruik je precies één keer."
    ],
    uitleg: "E-health werkt alleen als het past bij de behoefte én de mogelijkheden van de cliënt. Vraag je altijd af: kan deze cliënt het hulpmiddel gebruiken, wil hij het, en wie helpt bij de uitleg?"
  },
  5: {
    title: "Mini-quiz", icon: "❓",
    story: "De beveiligingsmodule van het ECD start alleen opnieuw op als jullie 5 kennisvragen foutloos beantwoorden.",
    blocks: [
      { type: "mc", label: "1. Wat betekent AVG?", options: ["Algemene Verordening Gegevensbescherming", "Algemene Veiligheidsrichtlijnen Gezondheidszorg", "Algemene Verordening Gezondheidszorg", "Algemene Veiligheidsrichtlijnen Gegevensbescherming"] },
      { type: "mc", label: "2. Hoe herken je een phishingmail?", options: ["De mail komt altijd van een onbekende afzender", "De mail bevat vaak een dringende oproep tot actie", "De mail bevat altijd bijlagen", "De mail heeft altijd een onprofessionele opmaak"] },
      { type: "mc", label: "3. Wat is een voorbeeld van een e-healthhulpmiddel?", options: ["Een stethoscoop", "Een bloeddrukmeter", "Een medicatieherinnerings-app", "Een rolstoel"] },
      { type: "mc", label: "4. Welk wachtwoord is het sterkst?", options: ["123456", "wachtwoord", "Zorg2025!", "abcdef"] },
      { type: "mc", label: "5. Wat is een veilige manier om digitale cliëntgegevens te delen?", options: ["Via een onbeveiligde USB-stick", "Via een beveiligd zorgportaal", "Via WhatsApp", "Via een openbare cloudopslag"] }
    ],
    hints: [
      "De AVG gaat over het beschermen van gegevens.",
      "Phishing wil dat je snel iets doet zonder na te denken."
    ],
    uitleg: "AVG = Algemene Verordening Gegevensbescherming. Phishing speelt in op haast. E-health is digitale zorg, zoals een app. Een sterk wachtwoord combineert letters, cijfers en tekens. Cliëntgegevens deel je alleen via een beveiligd zorgportaal."
  },
  6: {
    title: "Nepnieuws-detector", icon: "📰",
    story: "Terwijl het systeem plat ligt, gaan er allerlei berichten rond onder cliënten en collega's. Wat is echt, wat is nep en wat is een deepfake?",
    blocks: [
      { type: "html", html: '<div class="news">💬 <b>WhatsApp-kettingbericht:</b> "Let op! Er is een nieuwe dodelijke griepvariant in omloop. Ziekenhuizen houden dit stil. Deel dit bericht met zoveel mogelijk mensen!"</div>' },
      { type: "select", label: "Bericht 1 is…", options: ["Echt", "Nepnieuws", "Deepfake"] },
      { type: "html", html: '<div class="news">🏛️ <b>RIVM:</b> "Het RIVM adviseert mensen van 60 jaar en ouder om in het najaar een herhaalprik tegen corona te halen. Dit is vooral belangrijk voor mensen met een kwetsbare gezondheid."</div>' },
      { type: "select", label: "Bericht 2 is…", options: ["Echt", "Nepnieuws", "Deepfake"] },
      { type: "html", html: '<div class="news">🎥 <b>TikTok-video:</b> een bekende arts zegt in beeld: "Ziekenhuizen verdienen geld aan het ziek houden van mensen. Daarom geven ze expres verkeerde medicijnen."</div>' },
      { type: "select", label: "Bericht 3 is…", options: ["Echt", "Nepnieuws", "Deepfake"] },
      { type: "html", html: '<div class="news">🌿 <b>Facebook-post:</b> "Artsen liegen over diabetes! Deze natuurlijke drank geneest je bloedsuiker in 3 dagen. Geen insuline meer nodig!"</div>' },
      { type: "select", label: "Bericht 4 is…", options: ["Echt", "Nepnieuws", "Deepfake"] },
      { type: "html", html: '<div class="news">🩺 <b>Thuisarts.nl:</b> "Bij koorts is het belangrijk om voldoende te drinken en rust te nemen. Paracetamol kan helpen tegen de pijn en koorts. Raadpleeg een arts als de koorts langer dan 3 dagen aanhoudt."</div>' },
      { type: "select", label: "Bericht 5 is…", options: ["Echt", "Nepnieuws", "Deepfake"] },
      { type: "html", html: '<div class="news">🎥 <b>Video op X:</b> de minister van Volksgezondheid zegt: "We gaan ouderen geen zorg meer geven, ze kosten te veel geld."</div>' },
      { type: "select", label: "Bericht 6 is…", options: ["Echt", "Nepnieuws", "Deepfake"] }
    ],
    hints: [
      "Een deepfake is een nep-video waarin een echt bestaand persoon iets 'zegt' wat hij nooit gezegd heeft.",
      "Er zijn 2 echte berichten, 2 nepberichten en 2 deepfakes. Echte berichten komen van betrouwbare organisaties."
    ],
    uitleg: "Check altijd de bron (RIVM, Thuisarts.nl, GGD zijn betrouwbaar), let op schreeuwerige taal, 'ze houden het stil' en 'deel dit!'. Bij video's: klopt de mond met het geluid, past de uitspraak bij die persoon en staat het ook op een officiële site?"
  },
  7: {
    title: "Profielcheck", icon: "🤳",
    story: "De stagecoördinator checkt de social media van drie nieuwe stagiaires. Welke posts kunnen écht niet als zorgprofessional?",
    blocks: [
      { type: "html", html: '<div class="profile"><b>Lisa (19), Verpleegkunde</b> · Instagram · <i>openbaar</i><br>💉 Student verpleegkunde | 📍 Zwolle | 🧘‍♀️ Selfcare is key</div>' },
      { type: "check", label: "Lisa: story met een boze rant over een 'lastige patiënt' (zonder naam of foto)" },
      { type: "check", label: "Lisa: TikTok-dansje in uniform op de gang van het ziekenhuis" },
      { type: "html", html: '<div class="profile"><b>Kevin (21), Verzorgende IG</b> · Facebook · <i>gedeeltelijk openbaar</i><br>"Zorg met een hart, maar vrijdag is voor bier 🍻"</div>' },
      { type: "check", label: "Kevin: foto van een avondje stappen met veel drank" },
      { type: "check", label: "Kevin: deelactie over 'zorghelden' met een persoonlijke tekst over zijn passie voor het vak" },
      { type: "check", label: "Kevin: reactie op nieuws over zorgsalarissen: 'Ze naaien ons waar we bij staan'" },
      { type: "html", html: '<div class="profile"><b>Samira (18), eerstejaars</b> · TikTok · <i>privé</i><br>"Creatief brein 🎨 | Zorgstudent | Grenzen zijn belangrijk"</div>' },
      { type: "check", label: "Samira: video over hoe ze omgaat met stress tijdens stage" },
      { type: "check", label: "Samira: informatieve reel over hygiëne in de zorg (met bronvermelding)" },
      { type: "check", label: "Samira: story met de quote 'Wat je online zet, blijft voor altijd'" },
      { type: "mc", label: "Welk profiel is het beste voorbeeld van een professionele digitale identiteit?", options: ["Lisa", "Kevin", "Samira"] }
    ],
    hints: [
      "Vraag je af: zou ik dit oké vinden als mijn stagebegeleider of een cliënt het ziet?",
      "Vink precies 4 posts aan. Alle posts van één student zijn in orde."
    ],
    uitleg: "Wat je online zet, blijft. Werkgevers en cliënten kunnen je profiel zien. Praat nooit (ook niet anoniem) over cliënten, maak geen filmpjes in uniform op het werk en let op je taal en privacy-instellingen."
  },
  8: {
    title: "Promptbouwer", icon: "🤖",
    story: "Het team wil AI gebruiken om snel een rapportage te maken, maar de prompt is in stukken gevallen. Zet hem weer in elkaar met de RCOF-bouwstenen en voorkom een datalek!",
    blocks: [
      { type: "html", html: '<p><b>R</b> = Rol · <b>C</b> = Context · <b>O</b> = Opdracht · <b>F</b> = Format. Welke bouwsteen is elk stukje?</p>' },
      { type: "select", label: "🧩 'Schrijf een korte, objectieve rapportage over deze avond.'", options: ["Rol", "Context", "Opdracht", "Format"] },
      { type: "select", label: "🧩 'Maximaal 5 zinnen, zakelijke toon, zonder eigen mening.'", options: ["Rol", "Context", "Opdracht", "Format"] },
      { type: "select", label: "🧩 'Je bent een ervaren verzorgende in de ouderenzorg.'", options: ["Rol", "Context", "Opdracht", "Format"] },
      { type: "select", label: "🧩 'Een cliënt van 84 is vanavond onrustig geweest en wilde steeds naar huis.'", options: ["Rol", "Context", "Opdracht", "Format"] },
      { type: "mc", label: "Collega's stellen andere context-zinnen voor. Welke zin mag je NIET in een AI-tool zetten?",
        options: ["Een cliënt met beginnende dementie is 's avonds vaak onrustig.", "Mevrouw De Boer (84), kamer 12, geboren 03-04-1942, was vanavond onrustig.", "Een oudere cliënt wilde vanavond steeds naar huis."] }
    ],
    hints: [
      "Rol = wie AI moet zijn. Format = hoe het antwoord eruit moet zien (lengte, toon).",
      "Beschrijf de situatie, niet de persoon: geen namen, kamernummers of geboortedata."
    ],
    uitleg: "Een goede prompt heeft een Rol, Context, Opdracht en Format (RCOF). Zet nooit herleidbare cliëntgegevens in een AI-tool: geen namen, kamernummers of geboortedata. Controleer de uitkomst van AI altijd zelf."
  }
};
