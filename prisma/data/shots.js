// Hand-written seed data: the 50 shots of the atlas, grouped by family and listed
// in atlas order (from far to near, from still to moving).
// `family` is the family name: the seeder turns it into the real familyId.
// Frame photo credits live in frameCredits.js, keyed by slug.

export const FAMILIES = [
  { name: 'Inquadratura', color: '#e8b04a' },
  { name: 'Angolo', color: '#8ab4f8' },
  { name: 'Movimento', color: '#6fc3a0' },
  { name: 'Montaggio', color: '#d4574a' },
  { name: 'Luce', color: '#c58af0' },
];

const INQUADRATURA = [
  {
    name: 'Campo lunghissimo',
    equipment: 'NONE',
    description: 'Il paesaggio occupa quasi tutto il quadro e la persona è un puntino. Racconta dove siamo prima di raccontare chi siamo.',
    emotion: 'Solitudine, vastità, il senso di essere piccoli nel mondo.',
    phoneTip: 'Allontanati il più possibile e tieni il soggetto in un terzo del quadro. Usa il grandangolo, non lo zoom digitale.',
  },
  {
    name: 'Campo lungo',
    equipment: 'NONE',
    description: 'La persona si riconosce, ma l’ambiente pesa ancora più di lei: una strada, una spiaggia, una piazza. Mostra dove si muove il personaggio.',
    emotion: 'Distanza e contesto: osserviamo il personaggio dentro il suo mondo.',
    phoneTip: 'Fai occupare al soggetto circa un quinto dell’altezza del quadro. Cerca linee (strade, muri) che portino lo sguardo verso di lui.',
  },
  {
    name: 'Campo medio',
    equipment: 'NONE',
    description: 'Persona e ambiente si dividono la scena: si vede tutto il corpo con un po’ di spazio intorno. È l’inquadratura dell’azione.',
    emotion: 'Equilibrio: capiamo cosa fa il personaggio e dove lo fa.',
    phoneTip: 'Obiettivo principale (1×), a tre o quattro metri dal soggetto. Lascia spazio nella direzione in cui si muove.',
  },
  {
    name: 'Totale',
    equipment: 'NONE',
    description: 'Mostra in un colpo solo tutto lo spazio in cui si svolge la scena: la stanza intera, il campo da gioco, il palco. Di solito apre la sequenza.',
    emotion: 'Orientamento: lo spettatore sa dove sono tutti prima che la scena cominci.',
    phoneTip: 'Mettiti in un angolo della stanza, il più in alto possibile, con il grandangolo. Giralo per primo: servirà come riferimento.',
  },
  {
    name: 'Figura intera',
    equipment: 'NONE',
    description: 'La persona è inquadrata dalla testa ai piedi, con poco margine. Il corpo intero, la postura e i vestiti raccontano chi è.',
    emotion: 'Presentazione: conosciamo il personaggio dal suo modo di stare in piedi.',
    phoneTip: 'Lascia un po’ d’aria sopra la testa e sotto i piedi: mai tagliare i piedi. Telefono all’altezza della vita, dritto.',
  },
  {
    name: 'Piano americano',
    equipment: 'NONE',
    description: 'La persona è inquadrata dalle ginocchia in su. Nasce nei western per mostrare insieme il volto e la pistola al fianco.',
    emotion: 'Attesa e tensione: si vede chi parla e cosa sta per fare con le mani.',
    phoneTip: 'Taglia appena sopra le ginocchia, mai sulle articolazioni. Tieni il telefono all’altezza del petto.',
  },
  {
    name: 'Mezza figura',
    equipment: 'NONE',
    description: 'La persona è inquadrata dalla vita in su. È l’inquadratura del dialogo: si vedono il volto e i gesti delle mani.',
    emotion: 'Ascolto e naturalezza: siamo alla distanza di una conversazione.',
    phoneTip: 'Telefono all’altezza del petto, a un metro e mezzo. Se il soggetto parla con qualcuno, lascia spazio dalla parte in cui guarda.',
  },
  {
    name: 'Mezzo primo piano',
    equipment: 'NONE',
    description: 'Dal petto in su. Il volto domina, ma restano le spalle e un accenno di ambiente. È la misura delle interviste.',
    emotion: 'Vicinanza misurata: attenzione alle parole e alle reazioni.',
    phoneTip: 'Usa il 2× o la modalità ritratto, con gli occhi sulla linea del terzo superiore del quadro.',
  },
  {
    name: 'Primo piano',
    equipment: 'NONE',
    description: 'Il volto riempie il quadro, dalle spalle in su. È l’inquadratura delle emozioni: non c’è altro da guardare.',
    emotion: 'Intimità: lo spettatore è vicinissimo a ciò che il personaggio prova.',
    phoneTip: 'Avvicinati invece di zoomare e metti a fuoco sugli occhi toccandoli sullo schermo. La luce di una finestra di lato basta.',
  },
  {
    name: 'Primissimo piano',
    equipment: 'NONE',
    description: 'Solo il volto, tagliato sulla fronte e sul mento. Ogni minimo movimento degli occhi o delle labbra diventa enorme.',
    emotion: 'Tensione massima: impossibile nascondere ciò che si prova.',
    phoneTip: 'Taglia la fronte, non il mento. Avvicinati molto e tieni il fuoco sugli occhi: anche un respiro si vede.',
  },
  {
    name: 'Dettaglio',
    equipment: 'NONE',
    description: 'Un oggetto o una parte del corpo a tutto schermo: una mano, una chiave, un orologio. Dice allo spettatore “questo conta”.',
    emotion: 'Curiosità e indizio: qualcosa sta per succedere.',
    phoneTip: 'Usa la modalità macro o avvicinati finché il fuoco tiene. Appoggia il telefono per non tremare.',
  },
  {
    name: 'Particolare',
    equipment: 'NONE',
    description: 'Ancora più vicino del dettaglio: un occhio, la punta di un dito, la lancetta di un orologio. Un frammento che diventa tutto il quadro.',
    emotion: 'Ossessione e suspense: il tempo sembra fermarsi su un punto.',
    phoneTip: 'Modalità macro, telefono appoggiato su una superficie e luce forte di lato per far risaltare la grana delle cose.',
  },
];

const ANGOLO = [
  {
    name: 'Altezza occhi',
    equipment: 'NONE',
    description: 'La macchina è all’altezza degli occhi del soggetto, dritta. È l’angolo neutro: nessun giudizio, solo uno sguardo alla pari.',
    emotion: 'Parità e realismo: il personaggio è uno di noi.',
    phoneTip: 'Alza o abbassa il telefono finché l’obiettivo è alla stessa altezza degli occhi del soggetto. Con i bambini, inginocchiati.',
  },
  {
    name: 'Dall’alto',
    equipment: 'NONE',
    description: 'La macchina guarda il soggetto dall’alto verso il basso (in francese plongée). Il personaggio sembra schiacciato dal quadro.',
    emotion: 'Debolezza, vulnerabilità, sconfitta.',
    phoneTip: 'Alza il braccio o sali su una sedia e inclina il telefono verso il basso. Più l’angolo è forte, più il soggetto sembra piccolo.',
  },
  {
    name: 'Dal basso',
    equipment: 'NONE',
    description: 'La macchina guarda il soggetto dal basso verso l’alto (contre-plongée). Il personaggio domina il quadro.',
    emotion: 'Potere, minaccia, eroismo.',
    phoneTip: 'Appoggia il telefono a terra o all’altezza della vita, inclinato verso l’alto. Il cielo come sfondo rende tutto più pulito.',
  },
  {
    name: 'Zenitale',
    equipment: 'NONE',
    description: 'La macchina guarda dritta verso il basso, perpendicolare al suolo: un tavolo, una piscina, una persona sdraiata. Lo spazio diventa una mappa.',
    emotion: 'Distacco e geometria: guardiamo la scena dall’alto, come un dio.',
    phoneTip: 'Tieni il telefono parallelo al pavimento, a braccio teso o in piedi su una sedia. La griglia della fotocamera aiuta a restare dritti.',
  },
  {
    name: 'Rasoterra',
    equipment: 'NONE',
    description: 'La macchina è appoggiata al suolo: piedi, ruote, gocce di pioggia passano a pochi centimetri dall’obiettivo.',
    emotion: 'Sorpresa e tensione: il mondo visto da un insetto.',
    phoneTip: 'Appoggia il telefono a terra, capovolto se serve, per avere l’obiettivo il più in basso possibile. Pulisci la lente prima.',
  },
  {
    name: 'Angolo olandese',
    equipment: 'NONE',
    description: 'L’orizzonte è inclinato: il mondo del film non è più dritto. Si usa con misura, per pochi secondi.',
    emotion: 'Disagio, squilibrio, qualcosa che non va.',
    phoneTip: 'Ruota il telefono di 15–30 gradi e tienilo fermo. Disattiva la stabilizzazione dell’orizzonte se l’app la ha.',
  },
  {
    name: 'Soggettiva',
    equipment: 'NONE',
    description: 'La macchina diventa gli occhi del personaggio: vediamo esattamente ciò che vede, spesso subito dopo un’inquadratura del suo sguardo.',
    emotion: 'Identificazione: lo spettatore è dentro il personaggio.',
    phoneTip: 'Tieni il telefono all’altezza degli occhi e muoviti come si muoverebbe il personaggio, con piccole esitazioni. Gira prima il suo sguardo, poi ciò che vede.',
  },
  {
    name: 'Sopra la spalla',
    equipment: 'NONE',
    description: 'In primo piano, sfocata, la spalla di un personaggio; sullo sfondo, a fuoco, il volto dell’altro. È il modo classico di girare un dialogo.',
    emotion: 'Relazione: sentiamo la presenza di chi ascolta mentre l’altro parla.',
    phoneTip: 'Mettiti dietro la spalla di chi ascolta, leggermente di lato, e tocca sullo schermo il volto di chi parla per metterlo a fuoco.',
  },
];

const MOVIMENTO = [
  {
    name: 'Panoramica',
    equipment: 'TRIPOD',
    description: 'La macchina resta ferma e ruota su sé stessa, in orizzontale o in verticale, per scoprire lo spazio.',
    emotion: 'Scoperta: lo spettatore guarda intorno insieme al personaggio.',
    phoneTip: 'Su un treppiede ruota lentamente e con velocità costante. Decidi prima dove inizi e dove finisci.',
  },
  {
    name: 'Tilt',
    equipment: 'TRIPOD',
    description: 'La macchina, ferma, si inclina verso l’alto o verso il basso: dai piedi al volto, dalla base alla cima di un grattacielo.',
    emotion: 'Rivelazione graduale: si scopre qualcosa un pezzo alla volta.',
    phoneTip: 'Fissa il telefono sul treppiede e inclina solo la testa del supporto, piano. A mano, ruota il polso tenendo i gomiti contro il corpo.',
  },
  {
    name: 'Panoramica a schiaffo',
    equipment: 'NONE',
    description: 'Una panoramica velocissima, tanto da diventare una scia mossa, che collega due soggetti o due momenti. Molto usata nelle commedie e nei film d’azione.',
    emotion: 'Energia, sorpresa, ritmo comico.',
    phoneTip: 'Gira due riprese: la prima finisce e la seconda comincia con uno scatto rapido nella stessa direzione. In montaggio unisci le due scie.',
  },
  {
    name: 'Carrellata avanti e indietro',
    equipment: 'GIMBAL',
    description: 'La macchina si avvicina al soggetto (o se ne allontana) muovendosi davvero nello spazio, non con lo zoom. La prospettiva cambia.',
    emotion: 'Avvicinandosi: concentrazione, rivelazione. Allontanandosi: abbandono, fine.',
    phoneTip: 'Cammina lentamente verso il soggetto con il telefono stabilizzato, a ginocchia piegate. Niente zoom: sono i passi a fare il movimento.',
  },
  {
    name: 'Carrellata laterale',
    equipment: 'SLIDER',
    description: 'La macchina scorre di lato, parallela al soggetto. Gli oggetti in primo piano passano veloci e danno profondità.',
    emotion: 'Accompagnamento: si cammina accanto al personaggio.',
    phoneTip: 'Senza slider, appoggia il telefono su un panno e fallo scivolare su un tavolo liscio.',
  },
  {
    name: 'Carrellata circolare',
    equipment: 'GIMBAL',
    description: 'La macchina gira intorno al soggetto, che resta al centro del quadro mentre lo sfondo ruota alle sue spalle.',
    emotion: 'Momento decisivo, vertigine romantica o eroica.',
    phoneTip: 'Fai qualche passo laterale intorno al soggetto tenendolo sempre al centro: muovi i piedi, non le braccia.',
  },
  {
    name: 'Gru',
    equipment: 'DRONE',
    description: 'La macchina sale o scende in verticale, spesso mentre avanza: dal volto del personaggio fino alla folla, o dal cielo fino a terra.',
    emotion: 'Apertura e grandezza quando sale; arrivo e intimità quando scende.',
    phoneTip: 'Senza gru né drone: parti accovacciato con il telefono basso e alzati lentamente fino a braccio teso, a velocità costante.',
  },
  {
    name: 'Zoom',
    equipment: 'NONE',
    description: 'La macchina resta ferma ma l’obiettivo cambia lunghezza focale: il soggetto si ingrandisce senza che la prospettiva cambi.',
    emotion: 'Sottolineatura, a volte ironia: l’occhio della macchina punta il dito.',
    phoneTip: 'Fai scorrere lentamente la ghiera dello zoom tra gli obiettivi (0,5×, 1×, 3×). Oltre l’ultimo obiettivo lo zoom è digitale e l’immagine si sgrana.',
  },
  {
    name: 'Dolly zoom',
    equipment: 'GIMBAL',
    description: 'La macchina si avvicina mentre lo zoom si allarga (o il contrario): il soggetto resta uguale, lo sfondo si deforma.',
    emotion: 'Vertigine, rivelazione improvvisa, il mondo che crolla.',
    phoneTip: 'Molti stabilizzatori hanno una modalità dedicata. A mano: zooma indietro piano mentre cammini verso il soggetto.',
  },
  {
    name: 'Inseguimento a mano',
    equipment: 'GIMBAL',
    description: 'La macchina segue il personaggio da dietro mentre cammina o corre. Il pubblico vede dove va, non la sua faccia.',
    emotion: 'Urgenza, immersione, pericolo alle spalle.',
    phoneTip: 'Con lo stabilizzatore cammina a ginocchia piegate, passo felpato. Tieni sempre la stessa distanza dal soggetto.',
  },
  {
    name: 'Steadicam',
    equipment: 'GIMBAL',
    description: 'La macchina fluttua nello spazio, morbida come se volasse, seguendo i personaggi tra stanze e corridoi senza scosse.',
    emotion: 'Fluidità e sogno: lo spettatore attraversa la scena come un fantasma.',
    phoneTip: 'Con un gimbal in modalità follow: braccia morbide e passo felpato, tallone e poi punta, ginocchia sempre piegate.',
  },
  {
    name: 'Ripresa aerea',
    equipment: 'DRONE',
    description: 'La macchina vola sopra la scena. Apre o chiude un film, mostra la geografia di un luogo.',
    emotion: 'Grandezza, distacco, inizio o fine di un viaggio.',
    phoneTip: 'Serve un drone. Senza, cerca un punto panoramico alto e fai una panoramica lenta.',
  },
];

const MONTAGGIO = [
  {
    name: 'Campo e controcampo',
    equipment: 'NONE',
    description: 'Due inquadrature alternate dei due personaggi che si parlano, ognuna dal punto di vista dell’altro.',
    emotion: 'Dialogo e confronto: lo spettatore sta in mezzo alla conversazione.',
    phoneTip: 'Gira tutta la scena da un lato e poi dall’altro. Resta sempre dalla stessa parte della linea immaginaria tra i due.',
  },
  {
    name: 'Raccordo sul movimento',
    equipment: 'NONE',
    description: 'Si taglia nel mezzo di un gesto (una porta che si apre) e lo si riprende da un’altra inquadratura. Il taglio sparisce.',
    emotion: 'Fluidità: l’azione continua senza interruzioni.',
    phoneTip: 'Fai ripetere il gesto due volte, da due punti diversi, e taglia nel mezzo del movimento.',
  },
  {
    name: 'Raccordo di sguardo',
    equipment: 'NONE',
    description: 'Un personaggio guarda fuori dal quadro; l’inquadratura successiva mostra ciò che guarda. Le due immagini, insieme, creano lo sguardo.',
    emotion: 'Curiosità condivisa: vogliamo vedere ciò che vede il personaggio.',
    phoneTip: 'Gira il volto che guarda in una direzione precisa, poi l’oggetto da quella stessa direzione. Monta prima lo sguardo, poi l’oggetto.',
  },
  {
    name: 'Inserto',
    equipment: 'NONE',
    description: 'Un dettaglio inserito nel mezzo di una scena più larga: un messaggio sul telefono, un biglietto, una mano che trema. Poi si torna alla scena.',
    emotion: 'Informazione e suspense: lo spettatore sa qualcosa in più.',
    phoneTip: 'Dopo aver girato la scena, rifai da vicino l’azione importante. In montaggio inseriscila per un secondo o due.',
  },
  {
    name: 'Jump cut',
    equipment: 'TRIPOD',
    description: 'Due inquadrature quasi identiche montate una dopo l’altra, con un salto di tempo: il personaggio “salta” nel quadro.',
    emotion: 'Nervosismo, tempo che passa a scatti, energia da vlog.',
    phoneTip: 'Telefono fisso sul treppiede, sempre la stessa inquadratura: gira a pezzi e in montaggio taglia le pause.',
  },
  {
    name: 'Match cut',
    equipment: 'NONE',
    description: 'Si passa a un’immagine che ha la stessa forma, lo stesso movimento o la stessa posizione nel quadro della precedente: un osso diventa un’astronave, un occhio una luna.',
    emotion: 'Meraviglia e collegamento di idee: due mondi diventano uno.',
    phoneTip: 'Cerca due soggetti con la stessa forma (un pallone e il sole) e inquadrali nello stesso punto del quadro, con la griglia attiva.',
  },
  {
    name: 'Dissolvenza incrociata',
    equipment: 'NONE',
    description: 'Un’inquadratura svanisce mentre la successiva appare sopra di lei: per un attimo si vedono tutte e due.',
    emotion: 'Tempo che passa, ricordo, sogno.',
    phoneTip: 'Gira qualche secondo in più all’inizio e alla fine di ogni ripresa: in montaggio servono per sovrapporle.',
  },
  {
    name: 'Montaggio alternato',
    equipment: 'NONE',
    description: 'Due azioni che avvengono nello stesso momento in luoghi diversi, mostrate a turno: chi scappa e chi insegue, la bomba e chi corre a disinnescarla.',
    emotion: 'Suspense e attesa: sappiamo che le due storie stanno per incontrarsi.',
    phoneTip: 'Gira le due azioni separatamente, poi alterna pezzi sempre più corti man mano che si avvicina il momento decisivo.',
  },
  {
    name: 'Piano sequenza',
    equipment: 'GIMBAL',
    description: 'Una scena intera girata in una sola ripresa, senza tagli: la macchina si muove con gli attori da un punto all’altro.',
    emotion: 'Immersione e tempo reale: nessuna via di fuga per lo spettatore.',
    phoneTip: 'Prova il percorso più volte prima di girare, con il gimbal. Se qualcosa va storto, ricomincia da capo: è il gioco.',
  },
  {
    name: 'J-cut e L-cut',
    equipment: 'NONE',
    description: 'L’audio e l’immagine non tagliano insieme: si sente la scena successiva prima di vederla (J-cut) o si continua a sentire quella precedente (L-cut).',
    emotion: 'Continuità e naturalezza: i dialoghi scorrono come nella vita.',
    phoneTip: 'In un’app di montaggio stacca l’audio dalla clip e allungalo di un secondo prima o dopo il taglio dell’immagine.',
  },
];

const LUCE = [
  {
    name: 'Controluce',
    equipment: 'NONE',
    description: 'La fonte di luce è dietro il soggetto: i contorni brillano e il volto resta scuro, a volte una sagoma nera.',
    emotion: 'Mistero, nostalgia, il momento prima del tramonto.',
    phoneTip: 'Metti il sole o una finestra dietro il soggetto e tocca il cielo sullo schermo per esporre sulla luce.',
  },
  {
    name: 'Luce di taglio',
    equipment: 'NONE',
    description: 'La luce arriva di lato, quasi parallela al soggetto: metà volto è illuminata, l’altra resta in ombra e le superfici mostrano la loro grana.',
    emotion: 'Dubbio, doppiezza, carattere.',
    phoneTip: 'Metti il soggetto di fianco a una finestra, a novanta gradi, e spegni le altre luci della stanza.',
  },
  {
    name: 'Chiaroscuro',
    equipment: 'NONE',
    description: 'Forti contrasti tra zone molto illuminate e ombre profonde, come nei quadri di Caravaggio o nel cinema noir.',
    emotion: 'Dramma, segreto, pericolo.',
    phoneTip: 'Una sola lampada in una stanza buia, puntata dall’alto o di lato. Abbassa l’esposizione sullo schermo finché le ombre diventano nere.',
  },
  {
    name: 'High key',
    equipment: 'NONE',
    description: 'Luce diffusa e abbondante, quasi senza ombre, con toni chiari ovunque. Tipica delle commedie e della pubblicità.',
    emotion: 'Leggerezza, ottimismo, pulizia.',
    phoneTip: 'Gira vicino a una grande finestra con le tende bianche tirate e pareti chiare intorno, poi alza un po’ l’esposizione.',
  },
  {
    name: 'Silhouette',
    equipment: 'NONE',
    description: 'Il soggetto è completamente nero contro uno sfondo luminoso: resta solo la forma del corpo.',
    emotion: 'Anonimato e poesia: il personaggio diventa un simbolo.',
    phoneTip: 'Soggetto davanti al cielo al tramonto o a una finestra: tieni premuto sul cielo per bloccare l’esposizione, poi abbassala ancora.',
  },
  {
    name: 'Ora d’oro',
    equipment: 'NONE',
    description: 'L’ora dopo l’alba e quella prima del tramonto: il sole è basso, la luce è calda e morbida e allunga le ombre.',
    emotion: 'Nostalgia, romanticismo, felicità che sta per finire.',
    phoneTip: 'Controlla l’orario del tramonto e inizia a girare un’ora prima. Metti il sole di lato o dietro il soggetto.',
  },
  {
    name: 'Ora blu',
    equipment: 'TRIPOD',
    description: 'I minuti subito dopo il tramonto (o prima dell’alba): il cielo diventa blu profondo e le luci della città si accendono.',
    emotion: 'Malinconia, sospensione, quiete prima della notte.',
    phoneTip: 'Gira nei 20–30 minuti dopo il tramonto, con il telefono appoggiato o sul treppiede: la luce è poca e il mosso è in agguato.',
  },
  {
    name: 'Luce pratica',
    equipment: 'NONE',
    description: 'Le fonti di luce sono dentro la scena e si vedono: una lampada, uno schermo, un neon, una candela. Illuminano e insieme arredano.',
    emotion: 'Realismo e atmosfera: la luce racconta il luogo.',
    phoneTip: 'Spegni la luce del soffitto e accendi lampade, lucine o lo schermo del computer vicino al soggetto. Esponi sul volto.',
  },
];

const withFamily = (family, shots) => shots.map((shot) => ({ ...shot, family }));

export const SHOTS = [
  ...withFamily('Inquadratura', INQUADRATURA),
  ...withFamily('Angolo', ANGOLO),
  ...withFamily('Movimento', MOVIMENTO),
  ...withFamily('Montaggio', MONTAGGIO),
  ...withFamily('Luce', LUCE),
];
