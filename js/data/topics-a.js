// Vocabulary for the B1 thematic units (part A: units 1-14).
// Entry format: [greek, english, partOfSpeech, note?]
export const TOPICS_A = [
  {
    id: "personal-info",
    el: "Προσωπικά στοιχεία – Παρουσίαση του εαυτού μου",
    en: "Personal details – Introducing yourself",
    icon: "🙋",
    words: [
      ["το επώνυμο", "surname", "n"],
      ["το όνομα", "first name", "n"],
      ["η ημερομηνία γέννησης", "date of birth", "n"],
      ["η διεύθυνση", "address", "n"],
      ["η καταγωγή", "origin, descent", "n"],
      ["η υπηκοότητα", "citizenship, nationality", "n"],
      ["ο τόπος κατοικίας", "place of residence", "n"],
      ["η οικογενειακή κατάσταση", "marital status", "n"],
      ["ανύπαντρος, -η", "unmarried, single", "adj"],
      ["παντρεμένος, -η", "married", "adj"],
      ["χωρισμένος, -η", "divorced, separated", "adj"],
      ["κατάγομαι από", "to come from (origin)", "v"],
      ["συμπληρώνω ένα έντυπο", "to fill in a form", "phr"],
      ["εγγράφομαι", "to register, to enrol", "v"]
    ],
    phrases: [
      ["Πώς σας λένε;", "What is your name?"],
      ["Από πού κατάγεστε;", "Where are you from?"],
      ["Πόσο χρονών είστε;", "How old are you?"],
      ["Μένω στην Αθήνα εδώ και πέντε χρόνια.", "I have been living in Athens for five years."],
      ["Είμαι παντρεμένος και έχω δύο παιδιά.", "I am married and I have two children."],
      ["Γεννήθηκα στη Θεσσαλονίκη το 1995.", "I was born in Thessaloniki in 1995."]
    ],
    speaking: [
      "Παρουσιάστε τον εαυτό σας: όνομα, ηλικία, καταγωγή, δουλειά ή σχολείο.",
      "Μιλήστε για την οικογένειά σας και για τον τόπο που μένετε.",
      "Γιατί μαθαίνετε ελληνικά; Τι θέλετε να κάνετε με τα ελληνικά;"
    ]
  },
  {
    id: "appearance-character",
    el: "Περιγραφή προσώπου – Εμφάνιση – Χαρακτήρας",
    en: "Describing a person – Appearance – Character",
    icon: "🧑",
    words: [
      ["η εμφάνιση", "appearance", "n"],
      ["το ύψος", "height", "n"],
      ["ψηλός, -ή", "tall", "adj"],
      ["κοντός, -ή", "short (person)", "adj"],
      ["αδύνατος, -η", "thin, slim", "adj"],
      ["παχουλός, -ή", "plump, chubby", "adj"],
      ["τα ίσια μαλλιά", "straight hair", "n"],
      ["τα σγουρά μαλλιά", "curly hair", "n"],
      ["τα καστανά μάτια", "brown eyes", "n"],
      ["το μούσι", "beard", "n"],
      ["ο χαρακτήρας", "character, personality", "n"],
      ["ευγενικός, -ή", "polite, kind", "adj"],
      ["ντροπαλός, -ή", "shy", "adj"],
      ["κοινωνικός, -ή", "sociable, outgoing", "adj"],
      ["αστείος, -α", "funny", "adj"],
      ["σοβαρός, -ή", "serious", "adj"],
      ["εργατικός, -ή", "hard-working", "adj"],
      ["τεμπέλης, -α", "lazy", "adj"],
      ["ειλικρινής", "honest, sincere", "adj"],
      ["υπομονετικός, -ή", "patient", "adj"],
      ["γενναιόδωρος, -η", "generous", "adj"],
      ["οξύθυμος, -η", "quick-tempered", "adj"]
    ],
    phrases: [
      ["Είναι ψηλός και αδύνατος με κοντά μαλλιά.", "He is tall and slim with short hair."],
      ["Μοιάζει πολύ με τη μητέρα του.", "He looks a lot like his mother."],
      ["Έχει μεγάλη καρδιά.", "He has a big heart."],
      ["Είναι πολύ ευγενικός, αλλά λίγο ντροπαλός.", "He is very polite but a bit shy."],
      ["Από χαρακτήρα είναι ήρεμος και υπομονετικός.", "By character he is calm and patient."]
    ],
    speaking: [
      "Περιγράψτε ένα πρόσωπο από την οικογένειά σας: εμφάνιση και χαρακτήρα.",
      "Ποια χαρακτηριστικά εκτιμάτε περισσότερο σε έναν φίλο ή μια φίλη; Γιατί;",
      "Πιστεύετε ότι η εξωτερική εμφάνιση παίζει σημαντικό ρόλο στις σχέσεις;"
    ]
  },
  {
    id: "family",
    el: "Οικογένεια – Οικογενειακές σχέσεις",
    en: "Family – Family relations",
    icon: "👨‍👩‍👧",
    words: [
      ["η οικογένεια", "family", "n"],
      ["οι γονείς", "parents", "n"],
      ["ο πατέρας", "father", "n"],
      ["η μητέρα", "mother", "n"],
      ["ο γιος", "son", "n"],
      ["η κόρη", "daughter", "n"],
      ["ο αδελφός / αδερφός", "brother", "n"],
      ["η αδελφή / αδερφή", "sister", "n"],
      ["ο παππούς", "grandfather", "n"],
      ["η γιαγιά", "grandmother", "n"],
      ["ο θείος", "uncle", "n"],
      ["η θεία", "aunt", "n"],
      ["ο ξάδερφος / η ξαδέρφη", "cousin", "n"],
      ["τα εγγόνια", "grandchildren", "n"],
      ["ο σύζυγος / η σύζυγος", "husband / wife", "n"],
      ["τα πεθερικά", "parents-in-law", "n"],
      ["η μονογονεϊκή οικογένεια", "single-parent family", "n"],
      ["παντρεύομαι", "to get married", "v"],
      ["χωρίζω", "to divorce, to separate", "v"],
      ["μεγαλώνω παιδιά", "to raise children", "phr"]
    ],
    phrases: [
      ["Έχω δύο μεγαλύτερα αδέρφια.", "I have two older siblings."],
      ["Μεγαλώνω τα παιδιά μου μόνη μου.", "I am raising my children on my own."],
      ["Περνάμε πολύ χρόνο με τα πεθερικά μου.", "We spend a lot of time with my in-laws."],
      ["Οι γονείς μου μένουν στο χωριό.", "My parents live in the village."],
      ["Είμαστε μια πολύ δεμένη οικογένεια.", "We are a very close family."]
    ],
    speaking: [
      "Μιλήστε για την οικογένειά σας. Πόσα άτομα είναι;",
      "Πόσο σημαντική είναι η οικογένεια για τους νέους σήμερα;",
      "Πιστεύετε ότι τα παιδιά πρέπει να μένουν με τους γονείς τους μέχρι να παντρευτούν;"
    ]
  },
  {
    id: "friendship",
    el: "Ανθρώπινες σχέσεις – Φιλία",
    en: "Human relations – Friendship",
    icon: "🤝",
    words: [
      ["η σχέση", "relationship", "n"],
      ["η φιλία", "friendship", "n"],
      ["ο κολλητός φίλος / η κολλητή φίλη", "best friend", "n"],
      ["η παρέα", "group of friends, company", "n"],
      ["ο γείτονας / η γειτόνισσα", "neighbour", "n"],
      ["γνωρίζομαι με", "to get to know, to meet", "v"],
      ["τα πάω καλά με", "to get on well with", "phr"],
      ["εμπιστεύομαι", "to trust", "v"],
      ["στηρίζω", "to support", "v"],
      ["συμπαθώ", "to like", "v"],
      ["αντιπαθώ", "to dislike", "v"],
      ["ζηλεύω", "to be jealous", "v"],
      ["μαλώνω", "to quarrel, to argue", "v"],
      ["τα ξαναβρίσκω", "to make up (after a quarrel)", "phr"],
      ["η εμπιστοσύνη", "trust", "n"],
      ["ο καβγάς", "quarrel, fight", "n"],
      ["χωρίζω", "to break up", "v"],
      ["η αγάπη", "love", "n"]
    ],
    phrases: [
      ["Τα πάω πολύ καλά με τους συναδέλφους μου.", "I get on very well with my colleagues."],
      ["Είναι ο κολλητός μου από το σχολείο.", "He has been my best friend since school."],
      ["Μαλώσαμε για ένα μικρό πράγμα, αλλά τα ξαναβρήκαμε.", "We quarrelled over something small, but we made up."],
      ["Μπορώ να τον εμπιστευτώ απόλυτα.", "I can trust him completely."],
      ["Οι αληθινοί φίλοι είναι σπάνιοι.", "True friends are rare."]
    ],
    speaking: [
      "Ποια είναι η γνώμη σας για τη φιλία; Τι σημαίνει καλός φίλος;",
      "Είναι εύκολο να κάνει κανείς φίλους σε μια νέα χώρα; Γιατί;",
      "Τι μπορούμε να κάνουμε για να έχουμε καλές σχέσεις με τους άλλους;"
    ]
  },
  {
    id: "countries",
    el: "Χώρες – Εθνικότητες – Γλώσσες",
    en: "Countries – Nationalities – Languages",
    icon: "🌍",
    words: [
      ["η χώρα", "country", "n"],
      ["η πατρίδα", "homeland", "n"],
      ["η εθνικότητα", "nationality", "n"],
      ["η γλώσσα", "language", "n"],
      ["η μητρική γλώσσα", "mother tongue", "n"],
      ["ξένος, -η", "foreign, foreigner", "adj"],
      ["ο μετανάστης / η μετανάστρια", "immigrant", "n"],
      ["το εξωτερικό", "abroad", "n"],
      ["η πρεσβεία", "embassy", "n"],
      ["το διαβατήριο", "passport", "n"],
      ["η βίζα", "visa", "n"],
      ["η προφορά", "pronunciation, accent", "n"],
      ["μεταφράζω", "to translate", "v"],
      ["μιλάω άπταιστα", "to speak fluently", "phr"],
      ["μετακομίζω στο εξωτερικό", "to move abroad", "phr"],
      ["η διπλή υπηκοότητα", "dual citizenship", "n"]
    ],
    phrases: [
      ["Είμαι από τη Ρωσία, αλλά ζω στην Ελλάδα.", "I am from Russia, but I live in Greece."],
      ["Μιλάω άπταιστα αγγλικά και λίγο γαλλικά.", "I speak fluent English and a little French."],
      ["Η μητρική μου γλώσσα είναι τα γεωργιανά.", "My mother tongue is Georgian."],
      ["Θέλω να βελτιώσω την προφορά μου.", "I want to improve my pronunciation."],
      ["Έχω διπλή υπηκοότητα.", "I have dual citizenship."]
    ],
    speaking: [
      "Πόσες γλώσσες μιλάτε; Πώς τις μάθατε;",
      "Γιατί είναι σημαντικό να μαθαίνουμε ξένες γλώσσες;",
      "Ποια γλώσσα θα θέλατε να μάθετε και γιατί;"
    ]
  },
  {
    id: "city-village",
    el: "Πόλη – Χωριό – Τόπος κατοικίας",
    en: "City – Village – Where you live",
    icon: "🏙️",
    words: [
      ["η πόλη", "city, town", "n"],
      ["το χωριό", "village", "n"],
      ["η γειτονιά", "neighbourhood", "n"],
      ["το κέντρο", "city centre", "n"],
      ["το προάστιο", "suburb", "n"],
      ["η πλατεία", "square", "n"],
      ["το πεζοδρόμιο", "pavement, sidewalk", "n"],
      ["το πάρκο", "park", "n"],
      ["ο κάτοικος", "resident, inhabitant", "n"],
      ["ήσυχος, -η", "quiet", "adj"],
      ["θορυβώδης", "noisy", "adj"],
      ["πολυσύχναστος, -η", "crowded, busy", "adj"],
      ["απομακρυσμένος, -η", "remote", "adj"],
      ["οι υποδομές", "infrastructure", "n"],
      ["τα μέσα μεταφοράς", "public transport", "n"],
      ["η συγκοινωνία", "public transport system", "n"]
    ],
    phrases: [
      ["Μένω σε ένα ήσυχο προάστιο.", "I live in a quiet suburb."],
      ["Το χωριό μου είναι μικρό, αλλά όμορφο.", "My village is small but beautiful."],
      ["Στην πόλη υπάρχουν πολλά καταστήματα και μέσα μεταφοράς.", "In the city there are many shops and means of transport."],
      ["Η γειτονιά μου είναι πολυσύχναστη.", "My neighbourhood is busy."],
      ["Μου λείπει η ησυχία του χωριού.", "I miss the quiet of the village."]
    ],
    speaking: [
      "Προτιμάτε να ζείτε στην πόλη ή στο χωριό; Γιατί;",
      "Ποια είναι τα πλεονεκτήματα και τα μειονεκτήματα της ζωής στην πόλη;",
      "Περιγράψτε τη γειτονιά σας. Τι υπάρχει εκεί;"
    ]
  },
  {
    id: "daily-life",
    el: "Καθημερινή ζωή – Καθημερινές συνήθειες",
    en: "Daily life – Everyday habits",
    icon: "⏰",
    words: [
      ["η καθημερινότητα", "everyday life, routine", "n"],
      ["η συνήθεια", "habit", "n"],
      ["ξυπνάω", "to wake up", "v"],
      ["σηκώνομαι", "to get up", "v"],
      ["πλένομαι", "to wash myself", "v"],
      ["ντύνομαι", "to get dressed", "v"],
      ["ετοιμάζομαι", "to get ready", "v"],
      ["κάνω πρωινό", "to have breakfast", "phr"],
      ["φεύγω για τη δουλειά", "to leave for work", "phr"],
      ["γυρίζω σπίτι", "to come back home", "phr"],
      ["κάνω δουλειές του σπιτιού", "to do housework", "phr"],
      ["ξεκουράζομαι", "to rest", "v"],
      ["πέφτω για ύπνο", "to go to bed", "phr"],
      ["βιάζομαι", "to be in a hurry", "v"],
      ["αργώ", "to be late", "v"],
      ["τακτοποιώ", "to tidy up", "v"]
    ],
    phrases: [
      ["Ξυπνάω κάθε μέρα στις επτά.", "I wake up every day at seven."],
      ["Συνήθως τρώω πρωινό στο σπίτι.", "I usually have breakfast at home."],
      ["Τις καθημερινές δουλεύω μέχρι τις πέντε.", "On weekdays I work until five."],
      ["Το βράδυ βλέπω λίγη τηλεόραση και πέφτω νωρίς για ύπνο.", "In the evening I watch a little TV and go to bed early."],
      ["Τα Σαββατοκύριακα κοιμάμαι λίγο παραπάνω.", "At weekends I sleep a little longer."]
    ],
    speaking: [
      "Περιγράψτε μια τυπική σας μέρα από το πρωί ως το βράδυ.",
      "Πόσο διαφέρει η καθημερινή σας ζωή τα Σαββατοκύριακα;",
      "Πιστεύετε ότι η ρουτίνα είναι καλή ή βαρετή; Γιατί;"
    ]
  },
  {
    id: "free-time",
    el: "Ελεύθερος χρόνος – Χόμπι – Ασχολίες",
    en: "Free time – Hobbies – Activities",
    icon: "🎨",
    words: [
      ["ο ελεύθερος χρόνος", "free time", "n"],
      ["η ασχολία", "activity, occupation", "n"],
      ["το χόμπι", "hobby", "n"],
      ["ασχολούμαι με", "to be involved in", "v"],
      ["ζωγραφίζω", "to paint, to draw", "v"],
      ["παίζω μουσική", "to play music", "phr"],
      ["παίζω κιθάρα", "to play the guitar", "phr"],
      ["μαζεύω γραμματόσημα", "to collect stamps", "phr"],
      ["διαβάζω λογοτεχνία", "to read literature", "phr"],
      ["κάνω περπάτημα", "to go walking", "phr"],
      ["βγαίνω βόλτα", "to go out for a walk", "phr"],
      ["συναντάω φίλους", "to meet friends", "phr"],
      ["χαλαρώνω", "to relax", "v"],
      ["βαριέμαι", "to be bored", "v"],
      ["είμαι λάτρης του/της", "to be a fan of", "phr"]
    ],
    phrases: [
      ["Στον ελεύθερο χρόνο μου μου αρέσει να διαβάζω.", "In my free time I like reading."],
      ["Ασχολούμαι με τη φωτογραφία εδώ και τρία χρόνια.", "I have been into photography for three years."],
      ["Παίζω κιθάρα από παιδί.", "I have played the guitar since childhood."],
      ["Προτιμώ δραστηριότητες έξω από το σπίτι.", "I prefer activities outside the house."],
      ["Δεν έχω πολύ ελεύθερο χρόνο τις καθημερινές.", "I don't have much free time on weekdays."]
    ],
    speaking: [
      "Πώς περνάτε τον ελεύθερο χρόνο σας;",
      "Πιστεύετε ότι οι άνθρωποι σήμερα έχουν λιγότερο ελεύθερο χρόνο από παλιά; Γιατί;",
      "Ποιο χόμπι θα θέλατε να ξεκινήσετε και γιατί;"
    ]
  },
  {
    id: "entertainment",
    el: "Διασκέδαση – Ψυχαγωγία – Έξοδοι",
    en: "Entertainment – Going out",
    icon: "🎭",
    words: [
      ["η διασκέδαση", "having fun, entertainment", "n"],
      ["η ψυχαγωγία", "entertainment, recreation", "n"],
      ["η έξοδος", "outing, night out", "n"],
      ["το σινεμά", "cinema", "n"],
      ["το θέατρο", "theatre", "n"],
      ["η συναυλία", "concert", "n"],
      ["το κλαμπ", "club", "n"],
      ["η ταβέρνα", "taverna", "n"],
      ["το εισιτήριο", "ticket", "n"],
      ["η ταινία", "film", "n"],
      ["η παράσταση", "performance, show", "n"],
      ["ο ηθοποιός / η ηθοποιός", "actor", "n"],
      ["διασκεδάζω", "to have fun", "v"],
      ["περνάω καλά", "to have a good time", "phr"],
      ["βγαίνω έξω", "to go out", "phr"],
      ["κάνω κράτηση", "to make a reservation", "phr"]
    ],
    phrases: [
      ["Το Σάββατο βγήκαμε για φαγητό.", "On Saturday we went out for dinner."],
      ["Μου αρέσουν οι κωμωδίες γιατί με κάνουν να γελάω.", "I like comedies because they make me laugh."],
      ["Κλείσαμε εισιτήρια για τη συναυλία.", "We booked tickets for the concert."],
      ["Προτιμώ να πηγαίνω σινεμά παρά να βλέπω ταινίες στο σπίτι.", "I prefer going to the cinema to watching films at home."],
      ["Περάσαμε υπέροχα χθες το βράδυ.", "We had a wonderful time last night."]
    ],
    speaking: [
      "Πού σας αρέσει να βγαίνετε; Γιατί;",
      "Προτιμάτε να βλέπετε ταινίες στο σινεμά ή στο σπίτι;",
      "Ποια είναι η γνώμη σας για την τηλεόραση; Είναι καλό ή κακό να βλέπουν τα παιδιά τηλεόραση; Γιατί;"
    ]
  },
  {
    id: "sports",
    el: "Αθλητισμός – Ατομικά και ομαδικά αθλήματα",
    en: "Sport – Individual and team sports",
    icon: "⚽",
    words: [
      ["ο αθλητισμός", "sport (in general)", "n"],
      ["το άθλημα", "sport (a specific one)", "n"],
      ["το ατομικό άθλημα", "individual sport", "n"],
      ["το ομαδικό άθλημα", "team sport", "n"],
      ["το γυμναστήριο", "gym", "n"],
      ["το γήπεδο", "stadium, pitch", "n"],
      ["το κολυμβητήριο", "swimming pool (building)", "n"],
      ["το ποδόσφαιρο", "football", "n"],
      ["το μπάσκετ", "basketball", "n"],
      ["το βόλεϊ", "volleyball", "n"],
      ["το κολύμπι", "swimming", "n"],
      ["το τρέξιμο", "running", "n"],
      ["η προπόνηση", "training", "n"],
      ["ο προπονητής", "coach", "n"],
      ["ο αγώνας", "match, game", "n"],
      ["κερδίζω", "to win", "v"],
      ["χάνω", "to lose", "v"],
      ["η ισοπαλία", "draw, tie", "n"],
      ["ο παίκτης", "player", "n"],
      ["τραυματίζομαι", "to get injured", "v"]
    ],
    phrases: [
      ["Παίζω ποδόσφαιρο με τους φίλους μου κάθε Κυριακή.", "I play football with my friends every Sunday."],
      ["Πηγαίνω στο γυμναστήριο τρεις φορές την εβδομάδα.", "I go to the gym three times a week."],
      ["Η ομάδα μου κέρδισε τον αγώνα 2-1.", "My team won the match 2-1."],
      ["Το κολύμπι είναι καλό για την υγεία.", "Swimming is good for your health."],
      ["Έχω τραυματιστεί στο γόνατο.", "I have injured my knee."]
    ],
    speaking: [
      "Ασχολείστε με κάποιο άθλημα; Τι σας προσφέρει;",
      "Γιατί ο αθλητισμός είναι σημαντικός για τους νέους;",
      "Προτιμάτε ατομικά ή ομαδικά αθλήματα; Γιατί;"
    ]
  },
  {
    id: "weather",
    el: "Εποχές – Καιρός",
    en: "Seasons – Weather",
    icon: "🌦️",
    words: [
      ["η εποχή", "season", "n"],
      ["η άνοιξη", "spring", "n"],
      ["το καλοκαίρι", "summer", "n"],
      ["το φθινόπωρο", "autumn", "n"],
      ["ο χειμώνας", "winter", "n"],
      ["ο καιρός", "weather", "n"],
      ["η θερμοκρασία", "temperature", "n"],
      ["ο ήλιος", "sun", "n"],
      ["η βροχή", "rain", "n"],
      ["το χιόνι", "snow", "n"],
      ["ο άνεμος", "wind", "n"],
      ["η καταιγίδα", "storm", "n"],
      ["ο ουρανός", "sky", "n"],
      ["συννεφιασμένος, -η", "cloudy", "adj"],
      ["ηλιόλουστος, -η", "sunny", "adj"],
      ["υγρός, -ή", "humid, damp", "adj"],
      ["η πρόγνωση του καιρού", "weather forecast", "n"],
      ["βρέχει", "it is raining", "v"],
      ["χιονίζει", "it is snowing", "v"],
      ["φυσάει", "it is windy", "v"]
    ],
    phrases: [
      ["Σήμερα έχει πολλή ζέστη.", "It is very hot today."],
      ["Αύριο θα βρέξει και θα κάνει κρύο.", "Tomorrow it will rain and it will be cold."],
      ["Η πρόγνωση του καιρού λέει ότι θα χιονίσει.", "The forecast says it will snow."],
      ["Το καλοκαίρι στην Ελλάδα κάνει πολλή ζέστη.", "In summer it is very hot in Greece."],
      ["Μου αρέσει το φθινόπωρο γιατί δεν κάνει ούτε κρύο ούτε ζέστη.", "I like autumn because it is neither cold nor hot."]
    ],
    speaking: [
      "Ποια εποχή του χρόνου σας αρέσει περισσότερο και γιατί;",
      "Πώς επηρεάζει ο καιρός τη διάθεση και τις συνήθειές σας;",
      "Νομίζετε ότι το κλίμα επηρεάζει τον χαρακτήρα των ανθρώπων; Γιατί;"
    ]
  },
  {
    id: "travel",
    el: "Διακοπές – Ταξίδια – Εκδρομές",
    en: "Holidays – Travel – Trips",
    icon: "✈️",
    words: [
      ["οι διακοπές", "holidays, vacation", "n"],
      ["το ταξίδι", "trip, journey", "n"],
      ["η εκδρομή", "excursion, outing", "n"],
      ["ο προορισμός", "destination", "n"],
      ["το ταξιδιωτικό γραφείο", "travel agency", "n"],
      ["η κράτηση", "booking, reservation", "n"],
      ["το εισιτήριο", "ticket", "n"],
      ["η βαλίτσα", "suitcase", "n"],
      ["το κατάλυμα", "accommodation", "n"],
      ["το νησί", "island", "n"],
      ["η παραλία", "beach", "n"],
      ["η θάλασσα", "sea", "n"],
      ["το βουνό", "mountain", "n"],
      ["ο τουρίστας / η τουρίστρια", "tourist", "n"],
      ["ο ξεναγός", "tour guide", "n"],
      ["αναχωρώ", "to depart", "v"],
      ["επιστρέφω", "to return", "v"],
      ["κάνω κράτηση", "to book", "phr"]
    ],
    phrases: [
      ["Φέτος το καλοκαίρι θα πάμε διακοπές στην Κρήτη.", "This summer we are going on holiday to Crete."],
      ["Κλείσαμε τα εισιτήρια και το ξενοδοχείο μέσω διαδικτύου.", "We booked the tickets and the hotel online."],
      ["Το ταξίδι κράτησε πέντε ώρες.", "The journey took five hours."],
      ["Μείναμε σε ένα μικρό ξενοδοχείο δίπλα στη θάλασσα.", "We stayed in a small hotel by the sea."],
      ["Έχω επισκεφθεί πολλά ελληνικά νησιά.", "I have visited many Greek islands."]
    ],
    speaking: [
      "Πού πήγατε διακοπές την τελευταία φορά; Πώς περάσατε;",
      "Προτιμάτε οργανωμένες εκδρομές με τουριστικό γραφείο ή ταξίδια μόνοι σας; Γιατί;",
      "Τι είναι πιο σημαντικό για εσάς στις διακοπές: η θάλασσα, το φαγητό ή η ξεκούραση;"
    ]
  },
  {
    id: "transport",
    el: "Μέσα μαζικής μεταφοράς – Μετακινήσεις",
    en: "Public transport – Getting around",
    icon: "🚌",
    words: [
      ["το λεωφορείο", "bus", "n"],
      ["το τρόλεϊ", "trolleybus", "n"],
      ["το τραμ", "tram", "n"],
      ["το μετρό", "metro, underground", "n"],
      ["ο ηλεκτρικός σιδηρόδρομος", "suburban railway", "n"],
      ["το τρένο", "train", "n"],
      ["το ταξί", "taxi", "n"],
      ["το πλοίο", "ship, ferry", "n"],
      ["το αεροπλάνο", "plane", "n"],
      ["η στάση", "stop (bus/tram)", "n"],
      ["η κάρτα απεριορίστων διαδρομών", "travel pass", "n"],
      ["η διαδρομή", "route, journey", "n"],
      ["η καθυστέρηση", "delay", "n"],
      ["η απεργία", "strike", "n"],
      ["το δρομολόγιο", "schedule, service", "n"],
      ["ανεβαίνω", "to get on", "v"],
      ["κατεβαίνω", "to get off", "v"],
      ["αλλάζω γραμμή", "to change line", "phr"],
      ["πιάνω ταξί", "to hail a taxi", "phr"]
    ],
    phrases: [
      ["Παίρνω το μετρό για να πάω στη δουλειά.", "I take the metro to go to work."],
      ["Το λεωφορείο άργησε είκοσι λεπτά.", "The bus was twenty minutes late."],
      ["Πού είναι η στάση του λεωφορείου;", "Where is the bus stop?"],
      ["Χρειάζομαι δύο εισιτήρια για το τρένο.", "I need two tickets for the train."],
      ["Λόγω απεργίας δεν έχουν δρομολόγια σήμερα.", "Because of the strike there are no services today."]
    ],
    speaking: [
      "Πώς μετακινείστε στην πόλη σας συνήθως; Γιατί;",
      "Ποια είναι τα προβλήματα των μέσων μεταφοράς στην πόλη σας;",
      "Πιστεύετε ότι πρέπει να χρησιμοποιούμε περισσότερο τα μέσα μαζικής μεταφοράς; Γιατί;"
    ]
  },
  {
    id: "hotels",
    el: "Ξενοδοχεία – Διαμονή",
    en: "Hotels – Accommodation",
    icon: "🏨",
    words: [
      ["το ξενοδοχείο", "hotel", "n"],
      ["το δωμάτιο", "room", "n"],
      ["η ρεσεψιόν", "reception", "n"],
      ["το κλειδί", "key", "n"],
      ["το μονόκλινο δωμάτιο", "single room", "n"],
      ["το δίκλινο δωμάτιο", "double room", "n"],
      ["το πρωινό", "breakfast", "n"],
      ["η πετσέτα", "towel", "n"],
      ["το κλιματιστικό", "air conditioning", "n"],
      ["η θέα", "view", "n"],
      ["η πισίνα", "swimming pool", "n"],
      ["η διαμονή", "stay", "n"],
      ["η αναχώρηση", "departure, check-out", "n"],
      ["η άφιξη", "arrival", "n"],
      ["το παράπονο", "complaint", "n"],
      ["το δωμάτιο με θέα", "room with a view", "n"]
    ],
    phrases: [
      ["Έχω κάνει κράτηση για δύο βράδια.", "I have booked for two nights."],
      ["Το δωμάτιο είναι καθαρό και άνετο.", "The room is clean and comfortable."],
      ["Το πρωινό σερβίρεται από τις επτά ως τις δέκα.", "Breakfast is served from seven to ten."],
      ["Θα ήθελα ένα δωμάτιο με θέα στη θάλασσα.", "I would like a room with a sea view."],
      ["Υπάρχει πρόβλημα με το κλιματιστικό στο δωμάτιό μου.", "There is a problem with the air conditioning in my room."]
    ],
    speaking: [
      "Τι είναι σημαντικό για εσάς όταν μένετε σε ένα ξενοδοχείο;",
      "Περιγράψτε ένα ξενοδοχείο όπου μείνατε και σας άρεσε.",
      "Προτιμάτε ξενοδοχείο ή διαμέρισμα όταν ταξιδεύετε; Γιατί;"
    ]
  }
];
