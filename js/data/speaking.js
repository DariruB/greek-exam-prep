// Speaking section (Παραγωγή προφορικού λόγου): 25 marks, 12 minutes per pair.
// Part 1 warm-up interview, Part 2 short monologue / picture, Part 3 role-play.

export const SPEAKING_SPEC = {
  marks: 25,
  minutesPerPair: 12,
  pass: 15,
  parts: [
    {
      id: 1,
      el: "Πρώτο μέρος – Σύντομες ερωτήσεις",
      en: "Part 1 – Short questions",
      minutes: 2,
      text: {
        el: "Ο εξεταστής κάνει απλές ερωτήσεις για να σας «ζεστάνει»: όνομα, κατοικία, σχολείο ή δουλειά, οικογένεια, ελεύθερος χρόνος. Απαντήστε με 2-3 προτάσεις, όχι μόνο «ναι» ή «όχι».",
        en: "The examiner asks simple warm-up questions: name, where you live, school or work, family, free time. Answer with 2-3 sentences, not just yes or no."
      }
    },
    {
      id: 2,
      el: "Δεύτερο μέρος – Σύντομος μονόλογος",
      en: "Part 2 – Short monologue",
      minutes: 4,
      text: {
        el: "Μιλάτε συνεχόμενα για ένα θέμα ή περιγράφετε μια φωτογραφία. Αν σας δοθεί φωτογραφία, περιγράψτε τι βλέπετε, τα συναισθήματα των ανθρώπων και τη γνώμη σας. Δεν δίνεται χρόνος προετοιμασίας.",
        en: "You speak continuously about a topic or describe a photograph. If you are given a photo, describe what you see, the people's feelings and your opinion. There is no preparation time."
      }
    },
    {
      id: 3,
      el: "Τρίτο μέρος – Παιχνίδι ρόλων",
      en: "Part 3 – Role-play",
      minutes: 5,
      text: {
        el: "Συζητάτε με τον άλλο υποψήφιο. Ο καθένας διαβάζει τον ρόλο του (περίπου 2 λεπτά) και προσπαθεί να πείσει, να ζητήσει πληροφορίες ή να διαφωνήσει. Πρέπει να μιλάτε και οι δύο και να επιχειρηματολογείτε.",
        en: "You discuss with the other candidate. Each of you reads their role (about 2 minutes) and tries to persuade, ask for information or disagree. Both of you must speak and give reasons."
      }
    }
  ]
};

export const WARMUP = [
  { el: "Πώς σας λένε;", en: "What is your name?" },
  { el: "Πού κατοικείτε;", en: "Where do you live?" },
  { el: "Πηγαίνετε σχολείο; Σε ποια τάξη;", en: "Do you go to school? Which year?" },
  { el: "Εργάζεστε; Τι δουλειά κάνετε;", en: "Do you work? What do you do?" },
  { el: "Έχετε ελεύθερο χρόνο; Πώς περνάτε τον ελεύθερο χρόνο σας;", en: "Do you have free time? How do you spend it?" },
  { el: "Έχετε επισκεφθεί την Ελλάδα; Έχετε φίλους ή συγγενείς εκεί;", en: "Have you visited Greece? Do you have friends or relatives there?" },
  { el: "Μιλάτε άλλες ξένες γλώσσες εκτός από τα ελληνικά;", en: "Do you speak other foreign languages besides Greek?" },
  { el: "Ποιο είναι το αγαπημένο σας φαγητό;", en: "What is your favourite food?" },
  { el: "Πόσο καιρό μαθαίνετε ελληνικά; Γιατί διαλέξατε τα ελληνικά;", en: "How long have you been learning Greek? Why did you choose Greek?" },
  { el: "Τι σας αρέσει περισσότερο στην Ελλάδα;", en: "What do you like most about Greece?" },
  { el: "Περιγράψτε την πόλη ή το χωριό σας.", en: "Describe your town or village." },
  { el: "Μιλήστε για την οικογένειά σας.", en: "Tell me about your family." },
  { el: "Τι κάνετε συνήθως τα Σαββατοκύριακα;", en: "What do you usually do at weekends?" },
  { el: "Ποιο είναι το όνειρό σας για το μέλλον;", en: "What is your dream for the future?" }
];

// Part 2: opinion monologues. Each has guiding points, target phrases and a model answer.
export const MONOLOGUES = [
  {
    id: "tv-children",
    topicId: "entertainment",
    prompt: { el: "Ποια είναι η γνώμη σας για την τηλεόραση; Είναι καλό ή κακό να βλέπουν τα παιδιά τηλεόραση; Γιατί;", en: "What is your opinion of television? Is it good or bad for children to watch TV? Why?" },
    points: [
      { el: "Η δική σας σχέση με την τηλεόραση", en: "Your own relationship with TV" },
      { el: "Θετικά για τα παιδιά (εκπαιδευτικά προγράμματα)", en: "Positives for children (educational programmes)" },
      { el: "Αρνητικά (βία, διαφημίσεις, πολλές ώρες)", en: "Negatives (violence, ads, too many hours)" },
      { el: "Τι πρέπει να κάνουν οι γονείς", en: "What parents should do" },
      { el: "Η γνώμη σας στο τέλος", en: "Your opinion at the end" }
    ],
    phrases: [
      ["Από τη μια πλευρά …", "On the one hand …"],
      ["Από την άλλη πλευρά …", "On the other hand …"],
      ["Κατά τη γνώμη μου …", "In my opinion …"],
      ["Θα πρέπει να …", "They should …"]
    ],
    model: {
      el: "Εγώ βλέπω τηλεόραση κυρίως το βράδυ, για να χαλαρώσω λίγο μετά τη δουλειά. Πιστεύω ότι η τηλεόραση δεν είναι ούτε καλή ούτε κακή από μόνη της· εξαρτάται από το τι βλέπουμε. Από τη μια πλευρά, υπάρχουν πολλά εκπαιδευτικά προγράμματα για παιδιά, με ζώα, φύση και ιστορίες, που τα βοηθούν να μάθουν πράγματα. Από την άλλη πλευρά, πολλά προγράμματα έχουν βία και πολλές διαφημίσεις. Επίσης, τα παιδιά κάθονται πολλές ώρες μπροστά στην οθόνη και δεν παίζουν έξω. Κατά τη γνώμη μου, οι γονείς πρέπει να διαλέγουν τα προγράμματα και να βάζουν όρια, για παράδειγμα μία ώρα την ημέρα. Έτσι, η τηλεόραση μπορεί να είναι χρήσιμη και διασκεδαστική.",
      en: "I watch TV mainly in the evening, to relax a little after work. I believe television is neither good nor bad in itself; it depends on what we watch. On the one hand, there are many educational programmes for children, with animals, nature and stories, which help them learn things. On the other hand, many programmes contain violence and lots of advertising. Also, children sit for many hours in front of the screen and don't play outside. In my opinion, parents should choose the programmes and set limits, for example one hour a day. That way, television can be useful and entertaining."
    }
  },
  {
    id: "shopping-where",
    topicId: "shopping",
    prompt: { el: "Πού προτιμάτε να ψωνίζετε; Σε εμπορικά κέντρα ή σε μικρά μαγαζιά; Γιατί; Ποια είναι τα υπέρ και τα κατά του ενός και ποια του άλλου;", en: "Where do you prefer to shop? In shopping centres or small shops? Why? What are the pros and cons of each?" },
    points: [
      { el: "Πού ψωνίζετε συνήθως", en: "Where you usually shop" },
      { el: "Πλεονεκτήματα εμπορικού κέντρου", en: "Advantages of a shopping centre" },
      { el: "Πλεονεκτήματα μικρών μαγαζιών", en: "Advantages of small shops" },
      { el: "Τι είναι σημαντικό για εσάς (τιμή, ποιότητα, εξυπηρέτηση)", en: "What matters to you (price, quality, service)" },
      { el: "Συμπέρασμα", en: "Conclusion" }
    ],
    phrases: [
      ["Προτιμώ … γιατί …", "I prefer … because …"],
      ["Έχει περισσότερες επιλογές.", "It has more choices."],
      ["Είναι πιο φθηνό / πιο ακριβό.", "It is cheaper / more expensive."],
      ["Η εξυπηρέτηση είναι καλύτερη.", "The service is better."]
    ],
    model: {
      el: "Εγώ προτιμώ να ψωνίζω σε μικρά μαγαζιά της γειτονιάς μου. Πηγαίνω με τα πόδια, ξέρω τους ανθρώπους και με εξυπηρετούν γρήγορα. Από την άλλη πλευρά, τα εμπορικά κέντρα έχουν περισσότερες επιλογές: μπορείς να βρεις ρούχα, παπούτσια, ηλεκτρονικά και να φας όλα σε ένα μέρος. Επίσης, τον χειμώνα είναι ζεστά και τον καλοκαίρι δροσερά. Όμως, εκεί χαλάς περισσότερα χρήματα, γιατί βλέπεις πολλά πράγματα και αγοράζεις πράγματα που δεν χρειάζεσαι. Για μένα, το πιο σημαντικό είναι η τιμή και η ποιότητα. Γι' αυτό ψωνίζω τα τρόφιμα στο μικρό μαγαζί και τα ρούχα μου από το εμπορικό κέντρο, όταν έχει εκπτώσεις.",
      en: "I prefer to shop in the small shops in my neighbourhood. I go on foot, I know the people and they serve me quickly. On the other hand, shopping centres have more choices: you can find clothes, shoes, electronics and eat, all in one place. Also, in winter they are warm and in summer cool. However, there you spend more money, because you see many things and buy things you don't need. For me, the most important thing is price and quality. That's why I buy food at the small shop and my clothes from the shopping centre, when there are sales."
    }
  },
  {
    id: "environment-what",
    topicId: "environment",
    prompt: { el: "Τι μπορούμε να κάνουμε για να προστατεύουμε το περιβάλλον;", en: "What can we do to protect the environment?" },
    points: [
      { el: "Τι κάνετε εσείς στο σπίτι", en: "What you do at home" },
      { el: "Μετακινήσεις και μέσα μεταφοράς", en: "Getting around and transport" },
      { el: "Αγορές και σκουπίδια", en: "Shopping and rubbish" },
      { el: "Τι πρέπει να κάνει το κράτος", en: "What the state should do" },
      { el: "Κάλεσμα στους άλλους", en: "A call to others" }
    ],
    phrases: [
      ["Μπορούμε να …", "We can …"],
      ["Αντί για … χρησιμοποιώ …", "Instead of … I use …"],
      ["Είναι σημαντικό να …", "It is important to …"],
      ["Όλοι μαζί μπορούμε …", "Together we can …"]
    ],
    model: {
      el: "Πιστεύω ότι όλοι μπορούμε να κάνουμε μικρά πράγματα για το περιβάλλον. Στο σπίτι μου κάνουμε ανακύκλωση: χωρίζουμε το χαρτί, το γυαλί, το πλαστικό και τις μπαταρίες. Κλείνω το φως όταν βγαίνω από το δωμάτιο και δεν αφήνω τη βρύση ανοιχτή. Για τις μετακινήσεις μου παίρνω το λεωφορείο ή περπατάω, αντί να πάρω το αυτοκίνητο. Όταν ψωνίζω, παίρνω πάνινη τσάντα και αποφεύγω τα πλαστικά μπουκάλια. Βέβαια, δεν αρκεί μόνο η προσπάθεια των πολιτών. Το κράτος πρέπει να βάλει περισσότερους κάδους και να βελτιώσει τα μέσα μεταφοράς. Αν όλοι κάνουμε λίγα, το αποτέλεσμα θα είναι μεγάλο.",
      en: "I believe we can all do small things for the environment. At home we recycle: we separate paper, glass, plastic and batteries. I turn off the light when I leave the room and I don't leave the tap running. To get around I take the bus or walk, instead of taking the car. When I shop, I take a cloth bag and avoid plastic bottles. Of course, citizens' efforts alone are not enough. The state must put out more bins and improve public transport. If we all do a little, the result will be big."
    }
  },
  {
    id: "fires",
    topicId: "environment",
    prompt: { el: "Στην Ελλάδα, αλλά και σε άλλες χώρες, το καλοκαίρι υπάρχουν συχνά πυρκαγιές στα δάση. Υπάρχουν τρόποι να τις εμποδίσουμε;", en: "In Greece and other countries there are often forest fires in summer. Are there ways to prevent them?" },
    points: [
      { el: "Γιατί γίνονται πυρκαγιές", en: "Why fires happen" },
      { el: "Τι πρέπει να προσέχουμε εμείς", en: "What we must be careful about" },
      { el: "Ο ρόλος του κράτους", en: "The role of the state" },
      { el: "Τι γίνεται μετά (αναδάσωση)", en: "What happens afterwards (reforestation)" },
      { el: "Η γνώμη σας", en: "Your opinion" }
    ],
    phrases: [
      ["Το καλοκαίρι έχει πολλή ζέστη και δυνατό άνεμο.", "In summer it is very hot and windy."],
      ["Δεν πρέπει να ανάβουμε φωτιά στο δάσος.", "We must not light fires in the forest."],
      ["Πρέπει να καθαρίζονται τα δάση.", "The forests must be cleaned."],
      ["Αν δούμε καπνό, τηλεφωνάμε αμέσως.", "If we see smoke, we call immediately."]
    ],
    model: {
      el: "Οι πυρκαγιές είναι μεγάλο πρόβλημα για την Ελλάδα, ειδικά το καλοκαίρι, γιατί έχει πολλή ζέστη, δυνατό άνεμο και δεν βρέχει για πολλές εβδομάδες. Μερικές φορές φταίει ο άνθρωπος: ένα τσιγάρο ή ένα μπάρμπεκιου μπορεί να κάψει ένα ολόκληρο δάσος. Νομίζω ότι πρώτα απ' όλα πρέπει να προσέχουμε εμείς. Δεν ανάβουμε φωτιά έξω, δεν πετάμε σκουπίδια και, αν δούμε καπνό, τηλεφωνάμε αμέσως στο 199. Το κράτος πρέπει να καθαρίζει τα δάση από ξερά χόρτα και να έχει περισσότερα αεροπλάνα και πυροσβέστες. Επίσης, μετά τη φωτιά χρειάζεται αναδάσωση. Αν όλοι προσέχουμε, πολλές πυρκαγιές μπορούν να αποφευχθούν.",
      en: "Fires are a big problem for Greece, especially in summer, because it is very hot, windy and it doesn't rain for weeks. Sometimes people are to blame: a cigarette or a barbecue can burn down a whole forest. I think first of all we must be careful ourselves. We don't light fires outdoors, we don't throw away rubbish and, if we see smoke, we call 199 immediately. The state must clear the forests of dry grass and have more planes and firefighters. Also, after a fire reforestation is needed. If we are all careful, many fires can be prevented."
    }
  },
  {
    id: "recycling",
    topicId: "pollution",
    prompt: { el: "Ανακυκλώνετε υλικά; Δικαιολογήστε την απάντησή σας.", en: "Do you recycle? Justify your answer." },
    points: [
      { el: "Αν ανακυκλώνετε και τι", en: "Whether you recycle and what" },
      { el: "Πώς το κάνετε στην πράξη", en: "How you do it in practice" },
      { el: "Δυσκολίες (χώρος, κάδοι, συνήθεια)", en: "Difficulties (space, bins, habit)" },
      { el: "Γιατί είναι σημαντικό", en: "Why it matters" },
      { el: "Τι θα θέλατε να αλλάξει", en: "What you would like to change" }
    ],
    phrases: [
      ["Ναι, ανακυκλώνω …", "Yes, I recycle …"],
      ["Χωρίζω τα σκουπίδια σε …", "I separate the rubbish into …"],
      ["Στην αρχή ήταν δύσκολο, αλλά τώρα …", "At first it was difficult, but now …"],
      ["Ο δήμος θα έπρεπε να …", "The municipality should …"]
    ],
    model: {
      el: "Ναι, ανακυκλώνω, γιατί πιστεύω ότι είναι το ελάχιστο που μπορούμε να κάνουμε για το περιβάλλον. Στο σπίτι έχουμε δύο κάδους: έναν για τα σκουπίδια και έναν για την ανακύκλωση. Χωρίζω το χαρτί, το γυαλί, το πλαστικό και το αλουμίνιο, και τις μπαταρίες τις πηγαίνω σε ειδικό κάδο στο σούπερ μάρκετ. Στην αρχή ήταν λίγο δύσκολο, γιατί έπρεπε να πλένω τις συσκευασίες και να θυμάμαι ποιος κάδος είναι για τι. Τώρα όμως το κάνω αυτόματα. Το δύσκολο είναι ότι ο κάδος ανακύκλωσης είναι λίγο μακριά από το σπίτι μου και γεμίζει γρήγορα. Θα ήθελα ο δήμος να έχει περισσότερους κάδους και να ενημερώνει καλύτερα τους πολίτες.",
      en: "Yes, I recycle, because I believe it is the least we can do for the environment. At home we have two bins: one for rubbish and one for recycling. I separate paper, glass, plastic and aluminium, and I take batteries to a special bin at the supermarket. At first it was a little difficult, because I had to rinse the packaging and remember which bin is for what. Now, though, I do it automatically. The difficult thing is that the recycling bin is a little far from my home and fills up quickly. I would like the municipality to have more bins and to inform citizens better."
    }
  },
  {
    id: "climate-character",
    topicId: "weather",
    prompt: { el: "Νομίζετε ότι το κλίμα επηρεάζει τον χαρακτήρα των ανθρώπων; Γιατί;", en: "Do you think climate affects people's character? Why?" },
    points: [
      { el: "Παραδείγματα από χώρες/πόλεις", en: "Examples from countries/cities" },
      { el: "Πώς επηρεάζει τη διάθεση", en: "How it affects mood" },
      { el: "Συνήθειες και τρόπος ζωής", en: "Habits and lifestyle" },
      { el: "Άλλοι παράγοντες (οικονομία, κουλτούρα)", en: "Other factors (economy, culture)" },
      { el: "Συμπέρασμα", en: "Conclusion" }
    ],
    phrases: [
      ["Στις ζεστές χώρες …", "In hot countries …"],
      ["Έχω την εντύπωση ότι …", "I have the impression that …"],
      ["Δεν εξαρτάται μόνο από το κλίμα.", "It doesn't depend only on the climate."],
      ["Για παράδειγμα …", "For example …"]
    ],
    model: {
      el: "Έχω την εντύπωση ότι το κλίμα επηρεάζει λίγο τον χαρακτήρα των ανθρώπων, αλλά δεν είναι ο μόνος παράγοντας. Στις ζεστές χώρες, όπως η Ελλάδα, ο κόσμος περνάει πολύ χρόνο έξω, στις πλατείες και στις ταβέρνες, γι' αυτό είναι συνήθως πιο κοινωνικός και ανοιχτός. Αντίθετα, στις χώρες με πολύ κρύο και σκοτάδι τον χειμώνα, οι άνθρωποι μένουν πιο πολύ στο σπίτι και μπορεί να είναι πιο κλειστοί. Όμως, πιστεύω ότι η οικονομία, η ιστορία και η κουλτούρα παίζουν εξίσου μεγάλο ρόλο. Για παράδειγμα, δύο χώρες με ίδιο κλίμα μπορεί να έχουν τελείως διαφορετικούς ανθρώπους. Γι' αυτό δεν μπορούμε να κρίνουμε κάποιον μόνο από τον τόπο που γεννήθηκε.",
      en: "I have the impression that climate affects people's character a little, but it is not the only factor. In hot countries like Greece, people spend a lot of time outside, in squares and tavernas, so they are usually more sociable and open. By contrast, in countries with very cold and dark winters, people stay at home more and may be more reserved. However, I believe that the economy, history and culture play an equally big role. For example, two countries with the same climate can have completely different people. That's why we cannot judge someone only by the place they were born."
    }
  },
  {
    id: "school-enough",
    topicId: "education",
    prompt: { el: "Θεωρείτε ότι οι νέοι μαθαίνουν αρκετά πράγματα στα σχολεία ή πρέπει κάτι να αλλάξει και τι;", en: "Do you think young people learn enough at school, or should something change, and what?" },
    points: [
      { el: "Τι μαθαίνουν σήμερα", en: "What they learn today" },
      { el: "Τι λείπει (πρακτικές γνώσεις, οικονομικά, υγεία)", en: "What is missing (practical skills, finance, health)" },
      { el: "Ο ρόλος των καθηγητών", en: "The role of teachers" },
      { el: "Η δική σας εμπειρία", en: "Your own experience" },
      { el: "Πρόταση", en: "A suggestion" }
    ],
    phrases: [
      ["Στο σχολείο μαθαίνουμε …", "At school we learn …"],
      ["Μου λείπει όμως …", "But I miss …"],
      ["Θα ήταν χρήσιμο να …", "It would be useful to …"],
      ["Δεν πρέπει να ξεχνάμε …", "We must not forget …"]
    ],
    model: {
      el: "Πιστεύω ότι στο σχολείο οι νέοι μαθαίνουν πολλά και σημαντικά πράγματα, όπως γλώσσες, μαθηματικά και ιστορία. Όμως, υπάρχουν και θέματα που λείπουν. Για παράδειγμα, κανείς δεν μας έμαθε πώς να διαχειριζόμαστε τα χρήματά μας, πώς να συμπληρώνουμε ένα έντυπο ή τι πρέπει να κάνουμε σε ένα ατύχημα. Επίσης, θα ήταν χρήσιμο να μιλάμε περισσότερο για την υγεία, τη διατροφή και τις σχέσεις. Οι καθηγητές παίζουν μεγάλο ρόλο: όταν αγαπούν το μάθημά τους, οι μαθητές το αγαπούν κι αυτοί. Κατά τη γνώμη μου, το σχολείο πρέπει να έχει λιγότερη αποστήθιση και περισσότερες πρακτικές δραστηριότητες, όπως ομαδικές εργασίες και επισκέψεις.",
      en: "I believe that at school young people learn many important things, such as languages, maths and history. However, there are also subjects that are missing. For example, nobody taught us how to manage our money, how to fill in a form or what to do in an accident. It would also be useful to talk more about health, nutrition and relationships. Teachers play a big role: when they love their subject, students love it too. In my opinion, school should have less memorisation and more practical activities, such as group projects and visits."
    }
  },
  {
    id: "good-relations",
    topicId: "friendship",
    prompt: { el: "Τι μπορούμε να κάνουμε για να έχουμε καλές σχέσεις με τους άλλους;", en: "What can we do to have good relationships with others?" },
    points: [
      { el: "Ακούμε και σεβόμαστε", en: "Listening and respecting" },
      { el: "Μιλάμε με ειλικρίνεια", en: "Speaking honestly" },
      { el: "Βοηθάμε και μοιραζόμαστε", en: "Helping and sharing" },
      { el: "Λύνουμε τις διαφωνίες", en: "Resolving disagreements" },
      { el: "Παράδειγμα από τη ζωή σας", en: "An example from your life" }
    ],
    phrases: [
      ["Πρέπει να ακούμε τον άλλον.", "We must listen to the other person."],
      ["Η ειλικρίνεια είναι σημαντική.", "Honesty is important."],
      ["Όταν μαλώνουμε, καλύτερα να …", "When we argue, it is better to …"],
      ["Με τον καιρό μαθαίνουμε …", "With time we learn …"]
    ],
    model: {
      el: "Για να έχουμε καλές σχέσεις με τους άλλους, πιστεύω ότι το πιο σημαντικό είναι να ακούμε. Πολλές φορές μιλάμε συνέχεια και δεν ακούμε τι θέλει να πει ο άλλος. Επίσης, πρέπει να είμαστε ειλικρινείς, αλλά με τρόπο ευγενικό, για να μην πληγώσουμε κάποιον. Είναι σημαντικό να βοηθάμε και να μοιραζόμαστε, για παράδειγμα να δανείζουμε τα βιβλία μας ή να βοηθάμε έναν φίλο με τα μαθήματα. Όταν υπάρχει διαφωνία, καλύτερα να μιλάμε ήρεμα και να βρίσκουμε μια λύση, όχι να θυμώνουμε. Με τους φίλους μου, όταν μαλώνουμε, συνήθως τα ξαναβρίσκουμε γρήγορα, γιατί μας ενδιαφέρει η φιλία μας.",
      en: "To have good relationships with others, I believe the most important thing is to listen. Often we talk all the time and don't listen to what the other person wants to say. Also, we must be honest, but in a polite way, so as not to hurt someone. It is important to help and share, for example to lend our books or help a friend with homework. When there is a disagreement, it is better to talk calmly and find a solution, not to get angry. With my friends, when we argue, we usually make up quickly, because our friendship matters to us."
    }
  },
  {
    id: "music-mood",
    topicId: "free-time",
    prompt: { el: "Σας αρέσει να ακούτε μουσική; Νομίζετε ότι η μουσική επηρεάζει τη διάθεση των ανθρώπων; Αν ναι, με ποιον τρόπο; Γιατί;", en: "Do you like listening to music? Do you think music affects people's mood? If so, how? Why?" },
    points: [
      { el: "Τι μουσική ακούτε και πότε", en: "What music you listen to and when" },
      { el: "Πώς αλλάζει τη διάθεση", en: "How it changes mood" },
      { el: "Παραδείγματα (γυμναστική, δουλειά, λύπη)", en: "Examples (exercise, work, sadness)" },
      { el: "Μουσική και αναμνήσεις", en: "Music and memories" },
      { el: "Συμπέρασμα", en: "Conclusion" }
    ],
    phrases: [
      ["Ακούω κυρίως …", "I mainly listen to …"],
      ["Όταν είμαι λυπημένος/η, …", "When I am sad, …"],
      ["Μου φτιάχνει τη διάθεση.", "It lifts my mood."],
      ["Μου θυμίζει …", "It reminds me of …"]
    ],
    model: {
      el: "Μου αρέσει πολύ να ακούω μουσική, ειδικά όταν ταξιδεύω ή όταν κάνω δουλειές στο σπίτι. Ακούω κυρίως ελληνικά τραγούδια, αλλά και ξένη ποπ. Πιστεύω ότι η μουσική επηρεάζει πολύ τη διάθεσή μας. Όταν είμαι κουρασμένη, βάζω δυνατή μουσική και νιώθω γεμάτη ενέργεια· όταν είμαι λυπημένη, ακούω πιο ήσυχα τραγούδια και νιώθω ότι κάποιος με καταλαβαίνει. Επίσης, η μουσική μάς θυμίζει στιγμές: ένα τραγούδι μπορεί να μου θυμίσει τις διακοπές ή έναν φίλο. Γι' αυτό πιστεύω ότι η μουσική δεν είναι μόνο διασκέδαση, αλλά ένα είδος «φαρμάκου» για την ψυχή.",
      en: "I really like listening to music, especially when I travel or do housework. I mainly listen to Greek songs, but also foreign pop. I believe music strongly affects our mood. When I am tired, I put on loud music and feel full of energy; when I am sad, I listen to quieter songs and feel that someone understands me. Music also reminds us of moments: a song can remind me of a holiday or a friend. That's why I believe music is not only entertainment, but a kind of 'medicine' for the soul."
    }
  },
  {
    id: "internet-pros-cons",
    topicId: "internet",
    prompt: { el: "Ποια θεωρείτε ότι είναι τα θετικά και ποια τα αρνητικά στοιχεία του διαδικτύου;", en: "What do you consider the positive and negative aspects of the internet?" },
    points: [
      { el: "Θετικά: ενημέρωση, επικοινωνία, εργασία", en: "Positives: information, communication, work" },
      { el: "Αρνητικά: ψεύτικα νέα, χρόνος, ασφάλεια", en: "Negatives: fake news, time, safety" },
      { el: "Προσωπικά δεδομένα", en: "Personal data" },
      { el: "Πώς το χρησιμοποιείτε εσείς", en: "How you use it" },
      { el: "Συμπέρασμα / συμβουλή", en: "Conclusion / advice" }
    ],
    phrases: [
      ["Από τη μια πλευρά …", "On the one hand …"],
      ["Από την άλλη πλευρά …", "On the other hand …"],
      ["Πρέπει να προσέχουμε …", "We must be careful …"],
      ["Εξαρτάται από τη χρήση.", "It depends on the use."]
    ],
    model: {
      el: "Το διαδίκτυο έχει και θετικά και αρνητικά στοιχεία. Από τη μια πλευρά, μάς βοηθάει να ενημερωνόμαστε γρήγορα, να μιλάμε με φίλους που μένουν μακριά και να κάνουμε τη δουλειά μας πιο εύκολα. Μπορούμε να βρούμε πληροφορίες για οποιοδήποτε θέμα και να παρακολουθήσουμε μαθήματα δωρεάν. Από την άλλη πλευρά, υπάρχουν πολλά ψεύτικα νέα και δεν ξέρουμε πάντα αν αυτό που διαβάζουμε είναι αλήθεια. Επίσης, πολλοί άνθρωποι περνούν πολλές ώρες στο διαδίκτυο και ξεχνούν να βγουν έξω. Τέλος, αν μοιραζόμαστε προσωπικά δεδομένα, κινδυνεύουμε. Κατά τη γνώμη μου, το διαδίκτυο είναι χρήσιμο, αρκεί να το χρησιμοποιούμε με μέτρο και προσοχή.",
      en: "The internet has both positive and negative aspects. On the one hand, it helps us get information quickly, talk to friends who live far away and do our work more easily. We can find information on any topic and take courses for free. On the other hand, there is a lot of fake news and we don't always know whether what we read is true. Also, many people spend many hours online and forget to go outside. Finally, if we share personal data, we are at risk. In my opinion, the internet is useful, as long as we use it in moderation and carefully."
    }
  },
  {
    id: "healthy-life",
    topicId: "healthy-eating",
    prompt: { el: "Τι κάνετε για να έχετε έναν υγιεινό τρόπο ζωής; Τι θα θέλατε να αλλάξετε;", en: "What do you do to have a healthy lifestyle? What would you like to change?" },
    points: [
      { el: "Διατροφή", en: "Diet" },
      { el: "Άσκηση", en: "Exercise" },
      { el: "Ύπνος και άγχος", en: "Sleep and stress" },
      { el: "Τι δυσκολεύει εσάς", en: "What makes it hard for you" },
      { el: "Στόχος για το μέλλον", en: "A goal for the future" }
    ],
    phrases: [
      ["Προσπαθώ να …", "I try to …"],
      ["Αποφεύγω …", "I avoid …"],
      ["Δυσκολεύομαι να …", "I find it hard to …"],
      ["Θα ήθελα να αρχίσω …", "I would like to start …"]
    ],
    model: {
      el: "Προσπαθώ να ζω υγιεινά, αλλά δεν είναι πάντα εύκολο. Το πρωί τρώω γιαούρτι με φρούτα ή ένα τοστ, και το μεσημέρι μαγειρεύω λαχανικά ή ψάρι. Αποφεύγω τα αναψυκτικά και πίνω πολύ νερό. Για άσκηση, πηγαίνω με τα πόδια στη δουλειά και δύο φορές την εβδομάδα κάνω γυμναστική στο πάρκο. Προσπαθώ να κοιμάμαι επτά ώρες, αλλά μερικές φορές δουλεύω αργά και κοιμάμαι λιγότερο. Το πιο δύσκολο για μένα είναι τα γλυκά το βράδυ. Θα ήθελα να κόψω τα γλυκά και να αρχίσω κολύμπι το καλοκαίρι, γιατί είναι καλό για την πλάτη μου.",
      en: "I try to live healthily, but it is not always easy. In the morning I eat yoghurt with fruit or a toast, and at midday I cook vegetables or fish. I avoid soft drinks and drink a lot of water. For exercise, I walk to work and twice a week I work out in the park. I try to sleep seven hours, but sometimes I work late and sleep less. The hardest thing for me is sweets in the evening. I would like to cut out sweets and start swimming in the summer, because it is good for my back."
    }
  },
  {
    id: "work-from-home",
    topicId: "work",
    prompt: { el: "Θα θέλατε να δουλεύετε από το σπίτι; Ποια είναι τα πλεονεκτήματα και τα μειονεκτήματα;", en: "Would you like to work from home? What are the advantages and disadvantages?" },
    points: [
      { el: "Η δική σας εμπειρία ή επιθυμία", en: "Your own experience or wish" },
      { el: "Πλεονεκτήματα (χρόνος, κόστος, ησυχία)", en: "Advantages (time, cost, quiet)" },
      { el: "Μειονεκτήματα (απομόνωση, τηλέφωνο, όρια)", en: "Disadvantages (isolation, phone, boundaries)" },
      { el: "Τι χρειάζεται για να δουλέψει", en: "What is needed for it to work" },
      { el: "Η προτίμησή σας", en: "Your preference" }
    ],
    phrases: [
      ["Θα προτιμούσα …", "I would prefer …"],
      ["Είναι πιο εύκολο να …", "It is easier to …"],
      ["Μου λείπει η επαφή με τους συναδέλφους.", "I miss contact with colleagues."],
      ["Χρειάζεται πειθαρχία.", "It requires discipline."]
    ],
    model: {
      el: "Την περίοδο της πανδημίας δούλεψα από το σπίτι για έξι μήνες και έχω άποψη. Από τη μια πλευρά, είναι πολύ βολικό: δεν χάνω χρόνο στις μετακινήσεις, μπορώ να δουλέψω με την ησυχία μου και να φάω σωστά το μεσημέρι. Επίσης, εξοικονομώ χρήματα από τα εισιτήρια. Από την άλλη πλευρά, ένιωθα μόνος, γιατί μου έλειπε η επαφή με τους συναδέλφους. Επίσης, ήταν δύσκολο να σταματήσω τη δουλειά το βράδυ, γιατί ο υπολογιστής ήταν πάντα εκεί. Για να δουλέψει η δουλειά από το σπίτι, χρειάζεται ένας ήσυχος χώρος και πειθαρχία. Εγώ θα προτιμούσα ένα σύστημα μεικτό: δύο μέρες στο γραφείο και τρεις στο σπίτι.",
      en: "During the pandemic I worked from home for six months and I have an opinion. On the one hand, it is very convenient: I don't waste time commuting, I can work in peace and eat properly at midday. I also save money on tickets. On the other hand, I felt lonely, because I missed contact with colleagues. It was also hard to stop working in the evening, because the computer was always there. For working from home to work, you need a quiet space and discipline. I would prefer a hybrid system: two days in the office and three at home."
    }
  },
  {
    id: "transport-city",
    topicId: "transport",
    prompt: { el: "Πώς μετακινείστε στην πόλη σας; Ποια είναι τα προβλήματα των μέσων μεταφοράς και τι θα αλλάζατε;", en: "How do you get around your city? What are the problems with public transport and what would you change?" },
    points: [
      { el: "Πώς μετακινείστε και γιατί", en: "How you get around and why" },
      { el: "Προβλήματα (καθυστερήσεις, συνωστισμός, απεργίες)", en: "Problems (delays, crowding, strikes)" },
      { el: "Κόστος και εισιτήρια", en: "Cost and tickets" },
      { el: "Τι θα αλλάζατε", en: "What you would change" },
      { el: "Η γνώμη σας για το μέλλον", en: "Your view of the future" }
    ],
    phrases: [
      ["Παίρνω το … γιατί …", "I take the … because …"],
      ["Το μεγαλύτερο πρόβλημα είναι …", "The biggest problem is …"],
      ["Θα ήθελα περισσότερα …", "I would like more …"],
      ["Αν βελτιωθούν τα μέσα, …", "If public transport improves, …"]
    ],
    model: {
      el: "Στην πόλη μου μετακινούμαι κυρίως με το λεωφορείο και με τα πόδια. Το λεωφορείο περνάει κάθε δέκα λεπτά, αλλά τις ώρες αιχμής είναι γεμάτο και μερικές φορές αργεί πολύ. Το μεγαλύτερο πρόβλημα είναι ότι δεν υπάρχει μετρό στο κέντρο, γι' αυτό όλοι χρησιμοποιούν το αυτοκίνητο και υπάρχει πολλή κίνηση. Επίσης, τα εισιτήρια έχουν γίνει πιο ακριβά, ενώ οι συχνές απεργίες δυσκολεύουν τη ζωή μας. Θα ήθελα περισσότερες γραμμές, πιο καθαρά οχήματα και ένα ενιαίο εισιτήριο για όλα τα μέσα. Αν βελτιωθούν τα μέσα μεταφοράς, πιστεύω ότι πολλοί θα αφήσουν το αυτοκίνητο στο σπίτι.",
      en: "In my city I get around mainly by bus and on foot. The bus comes every ten minutes, but at rush hour it is full and sometimes very late. The biggest problem is that there is no metro in the centre, so everyone uses the car and there is a lot of traffic. Also, tickets have become more expensive, while frequent strikes make our lives difficult. I would like more lines, cleaner vehicles and a single ticket for all means of transport. If public transport improves, I believe many people will leave the car at home."
    }
  },
  {
    id: "travel-style",
    topicId: "travel",
    prompt: { el: "Προτιμάτε οργανωμένες εκδρομές με τουριστικό γραφείο ή ταξίδια μόνοι σας; Γιατί;", en: "Do you prefer organised trips with a travel agency or travelling on your own? Why?" },
    points: [
      { el: "Τι προτιμάτε και γιατί", en: "What you prefer and why" },
      { el: "Πλεονεκτήματα οργανωμένου ταξιδιού", en: "Advantages of an organised trip" },
      { el: "Πλεονεκτήματα ελεύθερου ταξιδιού", en: "Advantages of independent travel" },
      { el: "Παράδειγμα από εμπειρία σας", en: "An example from your experience" },
      { el: "Συμπέρασμα", en: "Conclusion" }
    ],
    phrases: [
      ["Εξαρτάται από τον προορισμό.", "It depends on the destination."],
      ["Μου αρέσει να οργανώνω …", "I like to organise …"],
      ["Είναι πιο ασφαλές / πιο ελεύθερο.", "It is safer / more free."],
      ["Μια φορά …", "Once …"]
    ],
    model: {
      el: "Εγώ προτιμώ να ταξιδεύω μόνη μου, χωρίς τουριστικό γραφείο. Μου αρέσει να ψάχνω στο διαδίκτυο, να διαλέγω το ξενοδοχείο και να αποφασίζω κάθε μέρα τι θα δω. Έτσι, μπορώ να μείνω περισσότερο σε ένα μέρος που μου αρέσει και να φάω σε μικρές ταβέρνες, όχι μόνο σε εστιατόρια για τουρίστες. Βέβαια, αναγνωρίζω ότι οι οργανωμένες εκδρομές έχουν πλεονεκτήματα: είναι πιο εύκολες, πιο ασφαλείς και δεν χρειάζεται να σκεφτείς τίποτα. Μια φορά πήγα με γραφείο σε ένα νησί και ήταν πολύ ξεκούραστο, αλλά δεν είχαμε ελεύθερο χρόνο. Γι' αυτό, αν ταξιδεύω σε άγνωστη χώρα, διαλέγω γραφείο· αν πηγαίνω στην Ελλάδα, οργανώνω μόνη μου.",
      en: "I prefer to travel on my own, without a travel agency. I like searching online, choosing the hotel and deciding every day what to see. That way, I can stay longer in a place I like and eat in small tavernas, not only in restaurants for tourists. Of course, I recognise that organised trips have advantages: they are easier, safer and you don't have to think about anything. Once I went with an agency to an island and it was very relaxing, but we had no free time. That's why, if I travel to an unknown country, I choose an agency; if I go to Greece, I organise it myself."
    }
  }
];

// Part 3: role-play cards. A and B are the two candidates.
export const ROLEPLAYS = [
  {
    id: "cinema",
    topicId: "entertainment",
    title: { el: "Σινεμά: κωμωδία ή ιστορική ταινία;", en: "Cinema: comedy or historical film?" },
    situation: { el: "Δύο φίλοι θέλουν να πάνε σινεμά, αλλά διαφωνούν για την ταινία.", en: "Two friends want to go to the cinema but disagree about the film." },
    A: {
      el: "Θέλετε να πάτε σινεμά με τη φίλη/τον φίλο σας. Προτείνετε να δείτε μια κωμωδία, επειδή οι κωμωδίες είναι πιο ευχάριστες και θέλετε να γελάσετε. Η φίλη/Ο φίλος σας διαφωνεί και θέλει ιστορική ταινία. Προσπαθείτε να την/τον πείσετε, αλλά εκείνη/εκείνος επιμένει.",
      en: "You want to go to the cinema with your friend. Suggest a comedy, because comedies are more enjoyable and you want to laugh. Your friend disagrees and wants a historical film. Try to persuade them, but they insist."
    },
    B: {
      el: "Κανονίζετε με τη φίλη/τον φίλο σας να πάτε σινεμά. Σας προτείνει κωμωδία. Βρίσκετε τις κωμωδίες ανόητες, χωρίς νόημα. Εσείς θέλετε έργα σοβαρά, για να μαθαίνετε πράγματα. Προσπαθείτε να την/τον κάνετε να αλλάξει γνώμη και προτείνετε ιστορική ταινία. Εκείνη/Εκείνος επιμένει.",
      en: "You are arranging to go to the cinema with your friend. They suggest a comedy. You find comedies silly and pointless. You want serious films so you can learn things. Try to change their mind and suggest a historical film. They insist."
    },
    phrases: [
      ["Γιατί δεν πάμε να δούμε …;", "Why don't we go and see …?"],
      ["Δεν συμφωνώ καθόλου.", "I don't agree at all."],
      ["Ναι, αλλά σκέψου ότι …", "Yes, but think that …"],
      ["Εντάξει, ας το κάνουμε αλλιώς.", "OK, let's do it differently."]
    ]
  },
  {
    id: "excursion",
    topicId: "travel",
    title: { el: "Ομαδική ή ατομική εκδρομή;", en: "Group or independent trip?" },
    situation: { el: "Δύο φίλοι θέλουν να οργανώσουν ένα ταξίδι για το Σαββατοκύριακο.", en: "Two friends want to organise a weekend trip." },
    A: {
      el: "Θέλετε να πάτε εκδρομή με τη φίλη/τον φίλο σας. Εσείς προτιμάτε ομαδική εκδρομή που οργανώνει τουριστικό γραφείο. Εξηγείτε τους λόγους και προσπαθείτε να την/τον πείσετε: είναι πιο φθηνή, δεν χρειάζεται να ψάχνετε τίποτα, έχει ξεναγό.",
      en: "You want to go on a trip with your friend. You prefer a group trip organised by an agency. Explain your reasons and try to persuade them: cheaper, no planning needed, includes a guide."
    },
    B: {
      el: "Θέλετε να πάτε εκδρομή με τη φίλη/τον φίλο σας. Δεν σας αρέσουν οι εκδρομές των τουριστικών γραφείων. Προτιμάτε να ταξιδεύετε ατομικά ή με την παρέα σας: ελευθερία, λιγότερος κόσμος, δικές σας επιλογές.",
      en: "You want to go on a trip with your friend. You don't like agency trips. You prefer travelling independently or with your group: freedom, fewer people, your own choices."
    },
    phrases: [
      ["Προτιμώ να …", "I prefer to …"],
      ["Έχεις σκεφτεί ότι …;", "Have you thought that …?"],
      ["Ας συμβιβαστούμε.", "Let's compromise."],
      ["Δεν είναι τόσο ακριβό όσο νομίζεις.", "It's not as expensive as you think."]
    ]
  },
  {
    id: "uniform",
    topicId: "workplace-problems",
    title: { el: "Στολή στη δουλειά ή στο σχολείο;", en: "Uniform at work or school?" },
    situation: { el: "Ο διευθυντής ανακοίνωσε ότι από την επόμενη εβδομάδα όλοι θα φοράνε στολή.", en: "The director announced that from next week everyone will wear a uniform." },
    A: {
      el: "Είστε μαθητής/εργαζόμενος και ο διευθυντής ανακοίνωσε ότι από την επόμενη εβδομάδα θα φοράτε στολή, ίδια για όλους. Η ιδέα δεν σας φαίνεται καλή: χάνετε την ελευθερία σας, τα ρούχα δείχνουν την προσωπικότητα, η στολή μπορεί να μην είναι άνετη.",
      en: "You are a pupil/employee and the director announced a uniform for everyone from next week. You dislike the idea: loss of freedom, clothes show personality, the uniform may be uncomfortable."
    },
    B: {
      el: "Είστε μαθητής/εργαζόμενος και ο διευθυντής ανακοίνωσε στολή. Εσάς σας φαίνεται καλή ιδέα: όλοι ίσοι, λιγότερο άγχος για το τι θα φορέσουμε, λιγότερα έξοδα για ρούχα, πιο σοβαρή εικόνα.",
      en: "You are a pupil/employee and the director announced a uniform. You think it is a good idea: everyone equal, less stress about what to wear, less spending on clothes, a more serious image."
    },
    phrases: [
      ["Από τη μια πλευρά …", "On the one hand …"],
      ["Δεν το βλέπω έτσι.", "I don't see it that way."],
      ["Σκέψου όμως ότι …", "But think that …"],
      ["Μπορούμε να βρούμε μια μέση λύση.", "We can find a middle ground."]
    ]
  },
  {
    id: "newspaper",
    topicId: "internet",
    title: { el: "Έντυπη ή ηλεκτρονική εφημερίδα;", en: "Paper or online newspaper?" },
    situation: { el: "Συζητάτε πώς ενημερώνεστε για τα νέα.", en: "You discuss how you keep up with the news." },
    A: {
      el: "Σας αρέσει να διαβάζετε εφημερίδες στο διαδίκτυο. Ο φίλος/Η φίλη σας προτιμάει την έντυπη μορφή. Συζητήστε και πείτε τα πλεονεκτήματα της ηλεκτρονικής εφημερίδας: γρήγορη ενημέρωση, δωρεάν, βίντεο, ψάχνετε παλιά άρθρα.",
      en: "You like reading newspapers online. Your friend prefers print. Discuss and give the advantages of online news: fast updates, free, video, searchable archive."
    },
    B: {
      el: "Σας αρέσει να διαβάζετε την έντυπη εφημερίδα. Ο φίλος/Η φίλη σας διαβάζει μόνο στο διαδίκτυο. Πείτε τα πλεονεκτήματα της έντυπης: συγκέντρωση, δεν κουράζει τα μάτια, πιο αξιόπιστη, μπορείς να τη διαβάσεις παντού.",
      en: "You like reading the printed newspaper. Your friend reads only online. Give the advantages of print: concentration, easier on the eyes, more reliable, can be read anywhere."
    },
    phrases: [
      ["Εγώ πάντως …", "Personally, I …"],
      ["Έχεις δίκιο, αλλά …", "You're right, but …"],
      ["Δεν μπορώ χωρίς …", "I can't do without …"],
      ["Τελικά, μάλλον …", "In the end, probably …"]
    ]
  },
  {
    id: "pool",
    topicId: "sports",
    title: { el: "Πληροφορίες στο κολυμβητήριο", en: "Information at the swimming pool" },
    situation: { el: "Ένας πελάτης ζητά πληροφορίες και ένας υπάλληλος απαντά.", en: "A customer asks for information and an employee answers." },
    A: {
      el: "Πηγαίνετε στο κολυμβητήριο του δήμου και ρωτάτε για τα μαθήματα κολύμβησης: ώρες, προγράμματα προπονήσεων, κόστος, τι πρέπει να αγοράσετε (μαγιό, σκουφάκι, γυαλιά).",
      en: "You go to the municipal pool and ask about swimming lessons: hours, training programmes, cost, what you need to buy (swimsuit, cap, goggles)."
    },
    B: {
      el: "Εργάζεστε στη γραμματεία του δημοτικού κολυμβητηρίου. Απαντάτε στις ερωτήσεις: πρωινά και απογευματινά τμήματα, 40 ευρώ τον μήνα, χρειάζεται μαγιό, σκουφάκι και γυαλιά. Επιπλέον, λέτε ότι χρειάζονται ιατρικές εξετάσεις.",
      en: "You work at the municipal pool reception. Answer the questions: morning and evening groups, 40 euros a month, you need a swimsuit, cap and goggles. Also say that a medical certificate is required."
    },
    phrases: [
      ["Θα ήθελα να ρωτήσω …", "I would like to ask …"],
      ["Πόσο κοστίζει;", "How much does it cost?"],
      ["Χρειάζομαι κάτι άλλο;", "Do I need anything else?"],
      ["Πρέπει να κάνετε …", "You need to …"]
    ]
  },
  {
    id: "school-party",
    topicId: "invitations",
    title: { el: "Οργάνωση σχολικής γιορτής", en: "Organising a school celebration" },
    situation: { el: "Δύο συνάδελφοι δάσκαλοι οργανώνουν τη γιορτή του τέλους της χρονιάς.", en: "Two teachers organise the end-of-year celebration." },
    A: {
      el: "Είστε δάσκαλος/δασκάλα σε δημοτικό σχολείο και συζητάτε με συνάδελφο για τη γιορτή τέλους χρονιάς: ποιοι μαθητές θα χορέψουν, ποιοι θα τραγουδήσουν, πώς θα στολίσετε την αίθουσα. Έχετε διαφορετική ιδέα από εκείνον/η.",
      en: "You are a primary-school teacher discussing the end-of-year celebration with a colleague: which pupils will dance, which will sing, how to decorate the hall. You have a different idea from them."
    },
    B: {
      el: "Είστε δάσκαλος/δασκάλα στο ίδιο σχολείο. Έχετε άλλη πρόταση για το πρόγραμμα: λιγότερα τραγούδια, περισσότερα παιχνίδια, και ζητάτε βοήθεια από τους γονείς για τον στολισμό.",
      en: "You are a teacher at the same school. You have another proposal for the programme: fewer songs, more games, and you ask parents to help with decorations."
    },
    phrases: [
      ["Τι θα έλεγες να …;", "What would you say to …?"],
      ["Νομίζω ότι είναι καλύτερα να …", "I think it's better to …"],
      ["Μπορούμε να μοιράσουμε τις δουλειές.", "We can split the tasks."],
      ["Συμφωνώ, ας το κάνουμε έτσι.", "Agreed, let's do it that way."]
    ]
  },
  {
    id: "car",
    topicId: "shopping",
    title: { el: "Οικογενειακό ή σπορ αυτοκίνητο;", en: "Family or sports car?" },
    situation: { el: "Ένας φίλος θέλει να αγοράσει αυτοκίνητο και ζητά τη γνώμη σας.", en: "A friend wants to buy a car and asks your opinion." },
    A: {
      el: "Χρειάζεστε αυτοκίνητο και συζητάτε με φίλο/φίλη. Θέλετε μεγάλο οικογενειακό αυτοκίνητο: χωράνε πολλοί, μεταφέρετε πράγματα, είναι ασφαλές. Ο φίλος/Η φίλη προτείνει σπορ αυτοκίνητο.",
      en: "You need a car and discuss it with a friend. You want a big family car: room for many people, space for luggage, safe. Your friend suggests a sports car."
    },
    B: {
      el: "Ο φίλος/Η φίλη σας χρειάζεται αυτοκίνητο. Εσείς προτείνετε σπορ αυτοκίνητο: δεν έχει οικογένεια ακόμη, κινείται γρήγορα, καταναλώνει λιγότερο, είναι πιο ωραίο. Προσπαθείτε να τον/την πείσετε.",
      en: "Your friend needs a car. You suggest a sports car: no family yet, gets around fast, uses less fuel, looks nicer. Try to persuade them."
    },
    phrases: [
      ["Στη θέση σου θα …", "In your place I would …"],
      ["Ναι, αλλά θυμήσου ότι …", "Yes, but remember that …"],
      ["Σκέψου τα έξοδα.", "Think about the cost."],
      ["Επιμένω στην άποψή μου.", "I insist on my view."]
    ]
  },
  {
    id: "phone",
    topicId: "technology",
    title: { el: "Αγορά κινητού τηλεφώνου", en: "Buying a mobile phone" },
    situation: { el: "Δύο αδέρφια διαφωνούν για το κινητό που θα αγοράσουν.", en: "Two siblings disagree about which phone to buy." },
    A: {
      el: "Χρειάζεστε καινούριο κινητό. Θέλετε φθηνό τηλέφωνο, αλλά να μπορείτε να παίζετε παιχνίδια. Στο κατάστημα υπάρχει ένα φθηνό χωρίς παιχνίδια και ένα ακριβό με πολλά παιχνίδια. Θέλετε το ακριβό, αλλά ο αδερφός/η αδερφή σας λέει όχι.",
      en: "You need a new phone. You want a cheap one but with games. The shop has a cheap one without games and an expensive one with many games. You want the expensive one, but your sibling says no."
    },
    B: {
      el: "Ο μικρός αδερφός/Η μικρή αδερφή σας χρειάζεται κινητό. Εσείς προτείνετε το φθηνό: καλύτερη σύνδεση στο διαδίκτυο, αρκετές επαφές, λιγότερα χρήματα, τα παιχνίδια δεν είναι σημαντικά.",
      en: "Your younger sibling needs a phone. You suggest the cheap one: better internet, enough contacts, less money, games are not important."
    },
    phrases: [
      ["Δεν χρειάζεσαι …", "You don't need …"],
      ["Μα όλοι έχουν …", "But everyone has …"],
      ["Αν το σκεφτείς σοβαρά …", "If you think about it seriously …"],
      ["Ας ρωτήσουμε και τους γονείς.", "Let's ask our parents too."]
    ]
  },
  {
    id: "computer",
    topicId: "technology",
    title: { el: "Καινούριος υπολογιστής ή επισκευή;", en: "New computer or repair?" },
    situation: { el: "Ένας πελάτης συζητά με υπάλληλο καταστήματος υπολογιστών.", en: "A customer discusses with a computer-shop assistant." },
    A: {
      el: "Συζητάτε με υπάλληλο αν χρειάζεστε καινούριο υπολογιστή ή αν αρκεί να προσθέσετε μνήμη στον παλιό. Πιστεύετε ότι με μεγαλύτερη μνήμη θα δουλεύει καλά και θα γλιτώσετε χρήματα.",
      en: "You discuss with an assistant whether you need a new computer or just more memory in the old one. You believe more memory will make it work well and save money."
    },
    B: {
      el: "Είστε υπάλληλος σε κατάστημα υπολογιστών. Προσπαθείτε να πείσετε τον πελάτη ότι τον συμφέρει καινούριος υπολογιστής: πιο σύγχρονα προγράμματα, εγγύηση, μεγαλύτερη ταχύτητα.",
      en: "You work in a computer shop. Try to persuade the customer that a new computer is better value: modern software, warranty, greater speed."
    },
    phrases: [
      ["Πόσο θα κοστίσει;", "How much will it cost?"],
      ["Σας συμφέρει να …", "It is better value for you to …"],
      ["Με εγγύηση δύο χρόνων.", "With a two-year warranty."],
      ["Θα το σκεφτώ.", "I'll think about it."]
    ]
  },
  {
    id: "online-language",
    topicId: "education",
    title: { el: "Εκμάθηση γλώσσας στο διαδίκτυο", en: "Learning a language online" },
    situation: { el: "Ένας φίλος θέλει να μάθει γλώσσα με διαδικτυακό πρόγραμμα· ο άλλος δεν συμφωνεί.", en: "One friend wants to learn a language with an online programme; the other disagrees." },
    A: {
      el: "Έχετε βρει στο διαδίκτυο ένα πρόγραμμα για εκμάθηση ξένης γλώσσας και θέλετε να το δοκιμάσετε. Παρουσιάζετε τα πλεονεκτήματα: φθηνό, ευέλικτο ωράριο, μαθαίνεις από το σπίτι, πολλές επιλογές.",
      en: "You found an online language programme and want to try it. Present the advantages: cheap, flexible schedule, learn from home, many options."
    },
    B: {
      el: "Ο φίλος/Η φίλη σας θέλει να μάθει γλώσσα μέσω διαδικτύου. Εσείς πιστεύετε ότι είναι δύσκολο και θέλει πολύ χρόνο. Θεωρείτε σημαντική την προσωπική επαφή με τον δάσκαλο. Παρουσιάζετε τα προβλήματα και προσπαθείτε να αλλάξετε τη γνώμη του/της.",
      en: "Your friend wants to learn a language online. You think it is difficult and time-consuming. You consider personal contact with a teacher important. Present the problems and try to change their mind."
    },
    phrases: [
      ["Έχει πολλά πλεονεκτήματα.", "It has many advantages."],
      ["Δεν είμαι σίγουρος/η ότι …", "I'm not sure that …"],
      ["Χρειάζεσαι κάποιον να σου εξηγεί.", "You need someone to explain things to you."],
      ["Γιατί δεν δοκιμάζεις πρώτα …;", "Why don't you try … first?"]
    ]
  },
  {
    id: "rent-flat",
    topicId: "renting",
    title: { el: "Νοικιάζω διαμέρισμα", en: "Renting a flat" },
    situation: { el: "Ένας υποψήφιος ενοικιαστής μιλά με τον ιδιοκτήτη.", en: "A prospective tenant talks to the landlord." },
    A: {
      el: "Ψάχνετε διαμέρισμα και ρωτάτε τον ιδιοκτήτη: ενοίκιο, κοινόχρηστα, λογαριασμοί, επιπλωμένο ή όχι, όροφος, θέση στάθμευσης, διάρκεια συμβολαίου. Ζητάτε να δείτε το σπίτι.",
      en: "You are looking for a flat and ask the landlord: rent, service charges, bills, furnished or not, floor, parking, contract length. Ask to see the flat."
    },
    B: {
      el: "Νοικιάζετε ένα διαμέρισμα 60 τετραγωνικών, επιπλωμένο, δεύτερο όροφο, με ασανσέρ. Ενοίκιο 480 ευρώ, κοινόχρηστα 40 ευρώ. Δεν επιτρέπονται κατοικίδια. Ζητάτε δύο ενοίκια εγγύηση.",
      en: "You rent out a 60 m² furnished flat on the second floor with a lift. Rent 480 euros, service charges 40. No pets. You ask for a two-month deposit."
    },
    phrases: [
      ["Πόσο είναι το ενοίκιο;", "How much is the rent?"],
      ["Περιλαμβάνονται τα κοινόχρηστα;", "Are service charges included?"],
      ["Το συμβόλαιο είναι για δύο χρόνια.", "The contract is for two years."],
      ["Μπορώ να το δω αύριο;", "Can I see it tomorrow?"]
    ]
  },
  {
    id: "hotel-problem",
    topicId: "hotels",
    title: { el: "Πρόβλημα στο ξενοδοχείο", en: "A problem at the hotel" },
    situation: { el: "Ένας πελάτης παραπονιέται στη ρεσεψιόν.", en: "A guest complains at reception." },
    A: {
      el: "Μείνατε σε ξενοδοχείο και το δωμάτιο δεν είναι όπως το κλείσατε: δεν έχει θέα, το κλιματιστικό δεν δουλεύει, το πρωινό είναι φτωχό. Παραπονιέστε ευγενικά αλλά σταθερά και ζητάτε λύση ή μείωση τιμής.",
      en: "You are staying at a hotel and the room is not as booked: no view, air conditioning broken, poor breakfast. Complain politely but firmly and ask for a solution or a discount."
    },
    B: {
      el: "Είστε υπάλληλος στη ρεσεψιόν. Το ξενοδοχείο είναι γεμάτο. Ζητάτε συγγνώμη, εξηγείτε την κατάσταση και προσφέρετε: δωρεάν πρωινό, αλλαγή δωματίου αύριο, έκπτωση 15%.",
      en: "You are at reception. The hotel is full. Apologise, explain the situation and offer: free breakfast, a room change tomorrow, a 15% discount."
    },
    phrases: [
      ["Θα ήθελα να παραπονεθώ για …", "I would like to complain about …"],
      ["Λυπάμαι πολύ για την αναστάτωση.", "I am very sorry for the inconvenience."],
      ["Τι μπορείτε να κάνετε;", "What can you do?"],
      ["Θα σας προσφέρουμε …", "We will offer you …"]
    ]
  },
  {
    id: "birthday-party",
    topicId: "celebrations",
    title: { el: "Πάρτι γενεθλίων: σπίτι ή έξω;", en: "Birthday party: at home or out?" },
    situation: { el: "Ένα ζευγάρι αποφασίζει πώς θα γιορτάσει τα γενέθλια του παιδιού του.", en: "A couple decides how to celebrate their child's birthday." },
    A: {
      el: "Θέλετε να γιορτάσετε τα γενέθλια του παιδιού στο σπίτι: λιγότερα έξοδα, πιο προσωπικά, οι φίλοι και η οικογένεια μαζί, μπορείτε να στολίσετε όπως θέλετε.",
      en: "You want to celebrate the child's birthday at home: less expense, more personal, friends and family together, decorate as you like."
    },
    B: {
      el: "Προτιμάτε να γιορτάσετε σε παιδότοπο: τα παιδιά παίζουν με ασφάλεια, δεν υπάρχει δουλειά για μας, έρχονται όλοι οι συμμαθητές, καθαρίζουν εκείνοι.",
      en: "You prefer a children's play centre: children play safely, no work for us, all classmates can come, they clean up."
    },
    phrases: [
      ["Ας υπολογίσουμε τα έξοδα.", "Let's calculate the cost."],
      ["Μου φαίνεται πιο πρακτικό.", "It seems more practical to me."],
      ["Το παιδί τι θέλει;", "What does the child want?"],
      ["Ας το ψηφίσουμε.", "Let's vote on it."]
    ]
  }
];
