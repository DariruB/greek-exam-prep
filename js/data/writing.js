// Writing section (Παραγωγή γραπτού λόγου, 55 min, 25 marks, two tasks of ~150 words).
// Task prompts follow the official ΚΕΓ samples: part A = informal, part B = formal.

export const WRITING_SPEC = {
  time: 55,
  marks: 25,
  partA: { marks: 12, words: 150, style: "informal" },
  partB: { marks: 13, words: 150, style: "formal" },
  pass: 15
};

export const WRITING_TASKS = [
  {
    id: "wa-job-advice",
    part: "A",
    genre: { el: "φιλικό γράμμα", en: "informal letter" },
    title: { el: "Συμβουλές για δουλειά", en: "Advice about finding a job" },
    topics: ["job-seeking", "work"],
    prompt: {
      el: "Εδώ και αρκετό καιρό ο φίλος/η φίλη σας ψάχνει για δουλειά, αλλά δυσκολεύεται να βρει. Σας έστειλε ένα γράμμα και σας ζητά να του/της πείτε τη γνώμη σας και να του/της δώσετε κάποιες συμβουλές. Του/Της γράφετε και του/της λέτε τι νομίζετε πως πρέπει να κάνει. (150 λέξεις)",
      en: "For some time now your friend has been looking for a job but is finding it difficult. They wrote to you asking for your opinion and advice. Write a letter telling them what you think they should do. (150 words)"
    },
    points: [
      { el: "Δείξτε ότι καταλαβαίνετε το πρόβλημα και ενδιαφέρεστε.", en: "Show that you understand the problem and care." },
      { el: "Προτείνετε πού να ψάξει (διαδίκτυο, αγγελίες, γνωστούς).", en: "Suggest where to look (internet, ads, acquaintances)." },
      { el: "Δώστε μια συμβουλή για το βιογραφικό ή τη συνέντευξη.", en: "Give advice about the CV or the interview." },
      { el: "Προτείνετε κάτι άλλο (σεμινάριο, εθελοντισμός, πρακτική).", en: "Suggest something else (course, volunteering, internship)." },
      { el: "Τελειώστε με ενθάρρυνση και ευχές.", en: "Finish with encouragement and wishes." }
    ],
    opener: { el: "Αγαπημένη/ε μου …, / Σου γράφω για να σου πω …", en: "My dear …, / I'm writing to tell you …" },
    model: {
      el: "Αγαπημένη μου Μαρία,\n\nΧάρηκα πολύ που πήρα το γράμμα σου, αλλά στεναχωρήθηκα με τα νέα σου. Ξέρω πόσο δύσκολο είναι να ψάχνεις δουλειά, ειδικά όταν έχεις ανάγκη από χρήματα. Ξέρω όμως και πόσα προσόντα έχεις, γι' αυτό είμαι σίγουρη ότι θα τα καταφέρεις.\n\nΚατά τη γνώμη μου, πρέπει να ψάξεις στο διαδίκτυο, γιατί εκεί βρίσκονται οι περισσότερες αγγελίες. Κοίταξε επίσης τις σελίδες των μεγάλων εταιρειών και ρώτησε τους φίλους σου, γιατί πολλές δουλειές βρίσκονται από γνωστούς. Θα σου πρότεινα να αλλάξεις λίγο το βιογραφικό σου: γράψε καθαρά τι ξέρεις να κάνεις και βάλε μια φωτογραφία. Πριν από τη συνέντευξη, να σκεφτείς τις πιθανές ερωτήσεις και να είσαι ο εαυτός σου. Μην ξεχάσεις επίσης να ρωτήσεις για το ωράριο και τον μισθό, γιατί είναι πολύ σημαντικά.\n\nΜην απογοητεύεσαι! Μπορείς επίσης να κάνεις ένα σεμινάριο ή λίγη εθελοντική δουλειά, για να αποκτήσεις εμπειρία. Σου εύχομαι καλή επιτυχία!\n\nΜε αγάπη,\nΕλένη",
      en: "My dear Maria,\n\nI was very happy to get your letter, but I was saddened by your news. I know how hard it is to look for a job, especially when you need money.\n\nIn my opinion, you should search on the internet, because most advertisements are there. Also look at the websites of big companies and ask your friends, because many jobs are found through acquaintances. I would suggest you change your CV a little: write clearly what you know how to do and add a photo. Before the interview, think about the possible questions and be yourself.\n\nDon't get discouraged! You could also do a short course or some volunteer work to gain experience. I wish you good luck!\n\nWith love,\nEleni"
    }
  },
  {
    id: "wa-invite-trip",
    part: "A",
    genre: { el: "φιλικό γράμμα / πρόσκληση", en: "informal letter / invitation" },
    title: { el: "Πρόσκληση για εκδρομή", en: "Inviting a friend on a trip" },
    topics: ["travel", "invitations"],
    prompt: {
      el: "Οργανώνετε ένα τριήμερο σε ένα ελληνικό νησί και θέλετε να πάτε με τον φίλο/τη φίλη σας. Του/Της γράφετε ένα γράμμα, του/της περιγράφετε το πρόγραμμα και τον/την προσκαλείτε. (150 λέξεις)",
      en: "You are organising a three-day trip to a Greek island and want your friend to come. Write a letter describing the plan and inviting them. (150 words)"
    },
    points: [
      { el: "Χαιρετισμός και λόγος που γράφετε.", en: "Greeting and reason for writing." },
      { el: "Πού και πότε θα πάτε, πόσο θα κοστίσει.", en: "Where and when you will go, how much it will cost." },
      { el: "Τι θα κάνετε εκεί (δραστηριότητες).", en: "What you will do there (activities)." },
      { el: "Πού θα μείνετε και με τι θα ταξιδέψετε.", en: "Where you will stay and how you will travel." },
      { el: "Κλείσιμο με πρόσκληση και ερώτηση.", en: "Close with the invitation and a question." }
    ],
    opener: { el: "Γεια σου …, / Τι κάνεις; Σου γράφω γιατί …", en: "Hi …, / How are you? I'm writing because …" },
    model: {
      el: "Γεια σου Νίκο,\n\nΤι κάνεις; Σου γράφω γιατί έχω μια υπέροχη ιδέα! Σκέφτομαι να πάμε ένα τριήμερο στη Σαντορίνη τον επόμενο μήνα, από την Παρασκευή ως την Κυριακή.\n\nΘα ταξιδέψουμε με πλοίο, γιατί είναι πιο φθηνά από το αεροπλάνο, και θα μείνουμε σε ένα μικρό ξενοδοχείο κοντά στη θάλασσα. Το δωμάτιο κοστίζει 60 ευρώ τη βραδιά, οπότε θα πληρώσουμε 30 ευρώ ο καθένας. Το πρωί θα κολυμπήσουμε και θα κάνουμε ηλιοθεραπεία, το απόγευμα θα επισκεφθούμε το χωριό Οία και το βράδυ θα φάμε σε μια ταβέρνα. Αν θέλεις, μπορούμε να νοικιάσουμε ένα μηχανάκι, για να γυρίσουμε όλο το νησί. Θα φέρω μαζί μου και το αντηλιακό, γιατί ο ήλιος το καλοκαίρι είναι πολύ δυνατός.\n\nΘα ήθελα πολύ να έρθεις μαζί μου, γιατί περνάμε πάντα ωραία. Το βράδυ θα βλέπουμε το ηλιοβασίλεμα από το μπαλκόνι του ξενοδοχείου. Πες μου σύντομα αν μπορείς, για να κλείσω τα εισιτήρια.\n\nΦιλιά,\nΆννα",
      en: "Hi Nikos,\n\nHow are you? I'm writing because I have a wonderful idea! I'm thinking we could go for a three-day trip to Santorini next month, from Friday to Sunday.\n\nWe'll travel by boat, because it's cheaper than the plane, and we'll stay in a small hotel near the sea. The room costs 60 euros a night, so we'll pay 30 euros each. In the morning we'll swim and sunbathe, in the afternoon we'll visit the village of Oia and in the evening we'll eat at a taverna.\n\nI would really like you to come with me, because we always have a good time. Let me know soon if you can, so that I can book the tickets.\n\nLove,\nAnna"
    }
  },
  {
    id: "wa-new-flat",
    part: "A",
    genre: { el: "φιλικό γράμμα", en: "informal letter" },
    title: { el: "Το καινούριο μου σπίτι", en: "My new home" },
    topics: ["renting", "house"],
    prompt: {
      el: "Μετακομίσατε πρόσφατα σε ένα καινούριο διαμέρισμα. Γράφετε στον φίλο/στη φίλη σας και του/της περιγράφετε το σπίτι, τη γειτονιά και τα συναισθήματά σας. (150 λέξεις)",
      en: "You have recently moved into a new flat. Write to your friend describing the flat, the neighbourhood and how you feel. (150 words)"
    },
    points: [
      { el: "Πείτε ότι μετακομίσατε και πότε.", en: "Say that you moved and when." },
      { el: "Περιγράψτε το διαμέρισμα (δωμάτια, έπιπλα).", en: "Describe the flat (rooms, furniture)." },
      { el: "Περιγράψτε τη γειτονιά.", en: "Describe the neighbourhood." },
      { el: "Πείτε τι σας αρέσει και τι όχι.", en: "Say what you like and what you don't." },
      { el: "Προσκαλέστε τον/την να έρθει.", en: "Invite them to visit." }
    ],
    opener: { el: "Αγαπητέ/ή μου …, / Έχω μεγάλα νέα!", en: "My dear …, / I have big news!" },
    model: {
      el: "Αγαπητή μου Σοφία,\n\nΈχω μεγάλα νέα! Την περασμένη εβδομάδα μετακομίσαμε σε ένα καινούριο διαμέρισμα στο κέντρο της πόλης.\n\nΤο διαμέρισμα είναι στον τέταρτο όροφο και έχει δύο κρεβατοκάμαρες, ένα μεγάλο σαλόνι και μια μικρή κουζίνα. Το σαλόνι είναι πολύ φωτεινό, γιατί έχει μεγάλα παράθυρα και ωραία θέα. Αγοράσαμε έναν καινούριο καναπέ και ένα τραπέζι, αλλά τα υπόλοιπα έπιπλα είναι ακόμη στα κουτιά!\n\nΗ γειτονιά μου αρέσει πολύ: έχει σούπερ μάρκετ, φαρμακείο, στάση λεωφορείου και ένα όμορφο πάρκο. Το μόνο πρόβλημα είναι ο θόρυβος από τον δρόμο, ειδικά τα πρωινά. Η κουζίνα είναι μικρή, αλλά έχει όλα όσα χρειαζόμαστε, και το μπάνιο είναι καινούριο. Η μετακόμιση ήταν πολύ κουραστική, αλλά τώρα είμαστε πολύ χαρούμενοι.\n\nΘα χαρώ πολύ να έρθεις να δεις το νέο μας σπίτι. Μπορείς το επόμενο Σάββατο; Θα σου στείλω και μερικές φωτογραφίες στο κινητό. Ελπίζω να σου αρέσει όσο αρέσει και σε μένα.\n\nΦιλιά,\nΔήμητρα",
      en: "My dear Sofia,\n\nI have big news! Last week we moved into a new flat in the city centre.\n\nThe flat is on the fourth floor and has two bedrooms, a big living room and a small kitchen. The living room is very bright because it has big windows and a nice view. We bought a new sofa and a table, but the rest of the furniture is still in boxes!\n\nI like the neighbourhood very much: it has a supermarket, a pharmacy, a bus stop and a beautiful park. The only problem is the noise from the street.\n\nI would be very happy if you came to see our new home. Can you come next Saturday?\n\nLove,\nDimitra"
    }
  },
  {
    id: "wa-holiday-story",
    part: "A",
    genre: { el: "φιλικό γράμμα / αφήγηση", en: "informal letter / narrative" },
    title: { el: "Οι διακοπές μου", en: "My holiday" },
    topics: ["travel", "experience"],
    prompt: {
      el: "Γυρίσατε από τις διακοπές σας. Γράφετε στον φίλο/στη φίλη σας και του/της διηγείστε τι κάνατε, τι σας άρεσε και τι συνέβη. (150 λέξεις)",
      en: "You have just come back from your holiday. Write to your friend telling them what you did, what you liked and what happened. (150 words)"
    },
    points: [
      { el: "Πού πήγατε, με ποιον και πόσο καιρό.", en: "Where you went, with whom and for how long." },
      { el: "Τι κάνατε τις μέρες (αφήγηση στον αόριστο).", en: "What you did (narrative in the past tense)." },
      { el: "Ένα αστείο ή δυσάρεστο περιστατικό.", en: "One funny or unpleasant incident." },
      { el: "Τι σας άρεσε περισσότερο.", en: "What you liked most." },
      { el: "Ερώτηση για τον/την φίλο/η και κλείσιμο.", en: "Ask about your friend and close." }
    ],
    opener: { el: "Γεια σου …, / Γύρισα από τις διακοπές και …", en: "Hi …, / I'm back from holiday and …" },
    model: {
      el: "Γεια σου Κώστα,\n\nΓύρισα από τις διακοπές και θέλω να σου τα πω όλα!\n\nΠήγαμε με την οικογένειά μου στην Κρήτη για δέκα μέρες. Μείναμε σε ένα μικρό ξενοδοχείο δίπλα στη θάλασσα. Κάθε πρωί κολυμπούσαμε και το απόγευμα κάναμε εκδρομές σε χωριά και αρχαία μέρη. Μια μέρα νοικιάσαμε αυτοκίνητο και ανεβήκαμε στα βουνά.\n\nΤην τρίτη μέρα έγινε κάτι αστείο: ξεχάσαμε τις πετσέτες μας στην παραλία και τις βρήκαμε το βράδυ, γιατί ο φύλακας τις είχε φυλάξει!\n\nΜου άρεσε περισσότερο το φαγητό: φάγαμε υπέροχα ντόπια πιάτα σε μικρές ταβέρνες. Ο κόσμος ήταν πολύ φιλικός. Ο καιρός ήταν υπέροχος όλες τις μέρες, μόνο την τελευταία έβρεξε λίγο. Πριν φύγουμε, αγοράσαμε δώρα για τους φίλους μας. Το πιο ωραίο ήταν ότι κάναμε καινούριους φίλους από την Αθήνα.\n\nΕσύ πού πήγες; Πέρασες καλά; Την επόμενη φορά θέλω να πάμε μαζί! Γράψε μου σύντομα!\n\nΦιλιά,\nΠέτρος",
      en: "Hi Kosta,\n\nI'm back from holiday and I want to tell you everything!\n\nWe went with my family to Crete for ten days. We stayed in a small hotel by the sea. Every morning we swam and in the afternoon we went on trips to villages and ancient sites. One day we rented a car and drove up into the mountains.\n\nOn the third day something funny happened: we forgot our towels on the beach and found them in the evening, because the guard had kept them safe!\n\nWhat I liked most was the food: we ate wonderful local dishes in small tavernas. The people were very friendly.\n\nWhere did you go? Did you have a good time? Write to me soon!\n\nLove,\nPetros"
    }
  },
  {
    id: "wa-announcement",
    part: "A",
    genre: { el: "ανακοίνωση", en: "announcement" },
    title: { el: "Ανακοίνωση για γιορτή της γειτονιάς", en: "Announcing a neighbourhood party" },
    topics: ["invitations", "celebrations"],
    prompt: {
      el: "Η γειτονιά σας διοργανώνει μια γιορτή στο πάρκο. Γράφετε μια ανακοίνωση για τον πίνακα της πολυκατοικίας: πότε, πού, τι θα γίνει και τι πρέπει να φέρουν οι κάτοικοι. (150 λέξεις)",
      en: "Your neighbourhood is organising a party in the park. Write an announcement for the building notice board: when, where, what will happen and what residents should bring. (150 words)"
    },
    points: [
      { el: "Τίτλος και λόγος της ανακοίνωσης.", en: "Title and reason for the announcement." },
      { el: "Ημερομηνία, ώρα και χώρος.", en: "Date, time and place." },
      { el: "Πρόγραμμα (μουσική, φαγητό, παιχνίδια).", en: "Programme (music, food, games)." },
      { el: "Τι πρέπει να φέρει ο καθένας.", en: "What each person should bring." },
      { el: "Πού/πότε δηλώνουν συμμετοχή, στοιχείο επικοινωνίας.", en: "Where/when to sign up, contact details." }
    ],
    opener: { el: "ΑΝΑΚΟΙΝΩΣΗ / Αγαπητοί κάτοικοι,", en: "ANNOUNCEMENT / Dear residents," },
    model: {
      el: "ΑΝΑΚΟΙΝΩΣΗ\n\nΑγαπητοί κάτοικοι,\n\nΜε χαρά σας προσκαλούμε στη γιορτή της γειτονιάς μας, το Σάββατο 12 Ιουνίου, στις 7 το απόγευμα, στο πάρκο δίπλα στην πλατεία.\n\nΤο πρόγραμμα περιλαμβάνει μουσική, χορό, παιχνίδια για τα παιδιά και παραδοσιακό φαγητό. Όσοι θέλουν, μπορούν να φέρουν ένα πιάτο ή ένα γλυκό για το κοινό τραπέζι, καθώς και νερό και αναψυκτικά. Σας παρακαλούμε να φέρετε επίσης μια κάρτα με το όνομά σας, για να γνωριστούμε καλύτερα.\n\nΗ είσοδος είναι δωρεάν. Σε περίπτωση βροχής, η γιορτή θα γίνει στην αίθουσα της πολυκατοικίας. Θα υπάρχει επίσης μια μικρή λαχειοφόρος αγορά με δώρα από τα καταστήματα της γειτονιάς, και τα παιδιά μπορούν να φέρουν τα ποδήλατά τους. Η γιορτή θα τελειώσει γύρω στις 11 το βράδυ. Θα χαρούμε πολύ να σας δούμε όλους!\n\nΓια συμμετοχή και περισσότερες πληροφορίες, τηλεφωνήστε στην κ. Μαρία Παπαδοπούλου, στο 697 123 4567, μέχρι την Πέμπτη 10 Ιουνίου.\n\nΜε εκτίμηση,\nΗ επιτροπή κατοίκων",
      en: "ANNOUNCEMENT\n\nDear residents,\n\nWe are happy to invite you to our neighbourhood party on Saturday 12 June at 7 pm in the park next to the square.\n\nThe programme includes music, dancing, games for the children and traditional food. Anyone who wishes can bring a dish or a dessert for the shared table, as well as water and soft drinks. Please also bring a card with your name so that we can get to know each other better.\n\nEntry is free. In case of rain, the party will be held in the building's hall.\n\nTo take part and for more information, call Mrs Maria Papadopoulou on 697 123 4567 by Thursday 10 June.\n\nKind regards,\nThe residents' committee"
    }
  },
  {
    id: "wa-ad",
    part: "A",
    genre: { el: "αγγελία / διαφήμιση", en: "classified ad" },
    title: { el: "Πουλάω το ποδήλατό μου", en: "Selling my bicycle" },
    topics: ["adverts", "shopping"],
    prompt: {
      el: "Θέλετε να πουλήσετε το ποδήλατό σας. Γράφετε μια αγγελία (150 λέξεις) με περιγραφή, τιμή, κατάσταση και τρόπο επικοινωνίας.",
      en: "You want to sell your bicycle. Write a classified ad (150 words) with a description, price, condition and contact details."
    },
    points: [
      { el: "Τι πουλάτε και γιατί.", en: "What you are selling and why." },
      { el: "Χαρακτηριστικά (χρώμα, μέγεθος, χρόνια χρήσης).", en: "Features (colour, size, years of use)." },
      { el: "Κατάσταση και έξτρα (φώτα, κλειδαριά).", en: "Condition and extras (lights, lock)." },
      { el: "Τιμή και δυνατότητα διαπραγμάτευσης.", en: "Price and possibility of negotiation." },
      { el: "Τρόπος επικοινωνίας και περιοχή.", en: "Contact method and area." }
    ],
    opener: { el: "ΠΩΛΕΙΤΑΙ / Πωλείται ποδήλατο …", en: "FOR SALE / Bicycle for sale …" },
    model: {
      el: "ΠΩΛΕΙΤΑΙ ΠΟΔΗΛΑΤΟ\n\nΠωλείται ποδήλατο βουνού σε πολύ καλή κατάσταση, μόλις δύο χρονών. Το πουλάω, γιατί μετακομίζω σε μικρότερο διαμέρισμα και δεν έχω πού να το βάλω.\n\nΕίναι μπλε, με 21 ταχύτητες, μεγάλες ρόδες και άνετο σέλα. Έχει επίσης φώτα μπρος και πίσω, καλάθι και καινούρια κλειδαριά. Το χρησιμοποιούσα κυρίως τα Σαββατοκύριακα, γι' αυτό είναι σχεδόν σαν καινούριο. Πριν από ένα μήνα άλλαξα τα λάστιχα και έκανα σέρβις.\n\nΗ αρχική τιμή ήταν 450 ευρώ, αλλά το δίνω 280 ευρώ. Η τιμή είναι λίγο συζητήσιμη για σοβαρή προσφορά. Δέχομαι μετρητά ή τραπεζική μεταφορά.\n\nΜπορείτε να το δείτε στην περιοχή του Παγκρατίου, μετά τις 6 το απόγευμα. Είναι κατάλληλο για άτομο ύψους 1,70-1,85 και θα χαρώ να το δοκιμάσετε. Το ποδήλατο βρίσκεται σε κλειστό γκαράζ και είναι πάντα προστατευμένο. Για πληροφορίες και φωτογραφίες, στείλτε μήνυμα στο 698 555 1234 ή γράψτε μου στο giorgos.bike@example.com.\n\nΓιώργος",
      en: "BICYCLE FOR SALE\n\nMountain bike for sale in very good condition, only two years old. I'm selling it because I'm moving to a smaller flat and have nowhere to keep it.\n\nIt is blue, with 21 gears, big wheels and a comfortable saddle. It also has front and rear lights, a basket and a new lock. I used it mainly at weekends, so it is almost like new. A month ago I changed the tyres and had it serviced.\n\nThe original price was 450 euros, but I'm selling it for 280. The price is slightly negotiable for a serious offer.\n\nYou can see it in the Pagrati area after 6 pm. For information and photos, message 698 555 1234 or write to giorgos.bike@example.com.\n\nGiorgos"
    }
  },
  {
    id: "wa-health-advice",
    part: "A",
    genre: { el: "φιλικό γράμμα", en: "informal letter" },
    title: { el: "Συμβουλές για πιο υγιεινή ζωή", en: "Advice for a healthier life" },
    topics: ["healthy-eating", "health-advice"],
    prompt: {
      el: "Ο φίλος/η φίλη σας νιώθει συνέχεια κουρασμένος/η και θέλει να αλλάξει τρόπο ζωής. Σας ζητά συμβουλές. Του/Της γράφετε ένα γράμμα με προτάσεις για διατροφή, άσκηση και ξεκούραση. (150 λέξεις)",
      en: "Your friend feels tired all the time and wants to change their lifestyle. They ask you for advice. Write a letter with suggestions about food, exercise and rest. (150 words)"
    },
    points: [
      { el: "Δείξτε ενδιαφέρον για το πρόβλημα.", en: "Show interest in the problem." },
      { el: "Συμβουλές για διατροφή.", en: "Advice about diet." },
      { el: "Συμβουλές για άσκηση.", en: "Advice about exercise." },
      { el: "Συμβουλές για ύπνο και άγχος.", en: "Advice about sleep and stress." },
      { el: "Ενθάρρυνση και πρόταση να κάνετε κάτι μαζί.", en: "Encouragement and a suggestion to do something together." }
    ],
    opener: { el: "Αγαπητέ/ή μου …, / Χάρηκα που μου έγραψες …", en: "My dear …, / I was glad you wrote …" },
    model: {
      el: "Αγαπητή μου Ελένη,\n\nΧάρηκα που μου έγραψες, αλλά λυπήθηκα που νιώθεις συνέχεια κουρασμένη. Καταλαβαίνω πόσο δύσκολο είναι αυτό, ειδικά όταν δουλεύεις πολλές ώρες.\n\nΠρώτα απ' όλα, πρόσεξε τη διατροφή σου. Να τρως περισσότερα φρούτα, λαχανικά και ψάρι, και να αποφεύγεις το γρήγορο φαγητό και τα πολλά γλυκά. Επίσης, πίνε νερό και μην πίνεις πολλούς καφέδες το βράδυ.\n\nΔεύτερον, προσπάθησε να κάνεις λίγη γυμναστική, έστω ένα περπάτημα μισής ώρας κάθε μέρα. Θα δεις ότι θα έχεις περισσότερη ενέργεια. Και μην ξεχνάς να κοιμάσαι τουλάχιστον επτά ώρες.\n\nΑν θέλεις, μπορούμε να πηγαίνουμε μαζί στο πάρκο για τρέξιμο το Σαββατοκύριακο. Θα είναι πιο εύκολο και πιο διασκεδαστικό! Να τρως επίσης πρωινό κάθε μέρα, ακόμη και όταν βιάζεσαι, και να κάνεις μικρά διαλείμματα από τον υπολογιστή. Αν συνεχίσεις να νιώθεις κουρασμένη, καλό θα ήταν να πας στον γιατρό για εξετάσεις. Ξέρω ότι η αλλαγή δεν είναι εύκολη, αλλά αξίζει τον κόπο.\n\nΦιλιά,\nΚατερίνα",
      en: "My dear Eleni,\n\nI was glad you wrote, but sorry to hear that you feel tired all the time. I understand how hard that is, especially when you work long hours.\n\nFirst of all, look after your diet. Eat more fruit, vegetables and fish, and avoid fast food and too many sweets. Also drink water and don't drink too much coffee in the evening.\n\nSecond, try to get some exercise, even a half-hour walk every day. You'll see that you will have more energy. And don't forget to sleep at least seven hours.\n\nIf you like, we can go running together in the park at the weekend. It will be easier and more fun!\n\nLove,\nKaterina"
    }
  },
  {
    id: "wa-describe-person",
    part: "A",
    genre: { el: "φιλικό γράμμα / περιγραφή", en: "informal letter / description" },
    title: { el: "Ένα άτομο που γνώρισα", en: "Someone I met" },
    topics: ["appearance-character", "friendship"],
    prompt: {
      el: "Γνωρίσατε έναν καινούριο φίλο/μια καινούρια φίλη. Γράφετε στον φίλο/στη φίλη σας και του/της τον/την περιγράφετε: εμφάνιση, χαρακτήρας και πώς γνωριστήκατε. (150 λέξεις)",
      en: "You have made a new friend. Write to your friend describing them: appearance, character and how you met. (150 words)"
    },
    points: [
      { el: "Πώς και πού γνωριστήκατε.", en: "How and where you met." },
      { el: "Εξωτερική εμφάνιση (ύψος, μαλλιά, μάτια).", en: "Appearance (height, hair, eyes)." },
      { el: "Χαρακτήρας με παραδείγματα.", en: "Character with examples." },
      { el: "Τι κάνετε μαζί / τι σας αρέσει σε αυτόν/ήν.", en: "What you do together / what you like about them." },
      { el: "Πρόταση να τον/την γνωρίσει και ο/η φίλος/η.", en: "Suggest your friend meet them too." }
    ],
    opener: { el: "Γεια σου …, / Έχω να σου πω κάτι καινούριο!", en: "Hi …, / I have something new to tell you!" },
    model: {
      el: "Γεια σου Μαρίνα,\n\nΈχω να σου πω κάτι καινούριο! Γνώρισα έναν πολύ συμπαθητικό άνθρωπο, τον Αλέξανδρο.\n\nΤον γνώρισα στο μάθημα ελληνικών, πριν από δύο μήνες. Κάθεται δίπλα μου και από την πρώτη μέρα μιλήσαμε. Είναι ψηλός και αδύνατος, έχει κοντά καστανά μαλλιά και γαλανά μάτια. Συνήθως φοράει απλά ρούχα και ένα κόκκινο μπουφάν.\n\nΑπό χαρακτήρα είναι πολύ ευγενικός και κοινωνικός, αλλά και λίγο ντροπαλός. Είναι πάντα πρόθυμος να βοηθήσει, ενώ εγώ δυσκολεύομαι με τη γραμματική. Μου αρέσει που έχει χιούμορ και δεν παραπονιέται ποτέ.\n\nΤην Κυριακή πήγαμε για καφέ και μιλήσαμε για τα ταξίδια, γιατί θέλει να επισκεφθεί την Ελλάδα το καλοκαίρι. Έχει επίσης έναν μικρό σκύλο, τον οποίο παίρνει μαζί του στο πάρκο, και μιλάει τρεις γλώσσες. Είναι από τη Θεσσαλονίκη και μένει εδώ μόνο έναν χρόνο. Την επόμενη εβδομάδα θα πάμε μαζί σε μια συναυλία.\n\nΠρέπει να τον γνωρίσεις! Θα ταιριάξετε σίγουρα.\n\nΦιλιά,\nΙωάννα",
      en: "Hi Marina,\n\nI have something new to tell you! I met a very likeable person, Alexandros.\n\nI met him in Greek class two months ago. He sits next to me and we spoke from the first day. He is tall and slim, with short brown hair and blue eyes. He usually wears simple clothes and a red jacket.\n\nBy character he is very polite and sociable, but also a little shy. He is always willing to help, while I find grammar difficult. I like the fact that he has a sense of humour and never complains.\n\nOn Sunday we went for coffee and talked about travel, because he wants to visit Greece in the summer.\n\nYou must meet him! You will definitely get on well.\n\nLove,\nIoanna"
    }
  },
  {
    id: "wb-bank-complaint",
    part: "B",
    genre: { el: "επίσημη επιστολή / παράπονο", en: "formal letter / complaint" },
    title: { el: "Παράπονο στην τράπεζα", en: "Complaining to the bank" },
    topics: ["bank", "workplace-problems"],
    prompt: {
      el: "Αγοράσατε ένα αυτοκίνητο με δάνειο πριν από πέντε μήνες. Αυτόν τον μήνα αρρωστήσατε και αργήσατε να πληρώσετε τη δόση. Σας τηλεφωνούν από την τράπεζα και σας ζητούν εξηγήσεις με άσχημο τρόπο. Θυμώνετε και στέλνετε επιστολή στον διευθυντή της τράπεζας για να εκφράσετε τα παράπονά σας. (150 λέξεις)",
      en: "You bought a car with a loan five months ago. This month you were ill and paid the instalment late. The bank phoned you and demanded explanations rudely. You are angry and write to the bank manager to complain. (150 words)"
    },
    points: [
      { el: "Τυπικός χαιρετισμός και λόγος επιστολής.", en: "Formal greeting and reason for writing." },
      { el: "Εξηγήστε την κατάσταση (αρρώστια, καθυστέρηση).", en: "Explain the situation (illness, delay)." },
      { el: "Περιγράψτε το πρόβλημα με τον υπάλληλο.", en: "Describe the problem with the employee." },
      { el: "Ζητήστε κάτι συγκεκριμένο (συγγνώμη, διόρθωση χρέωσης).", en: "Request something specific (apology, correction of charge)." },
      { el: "Τυπικό κλείσιμο με όνομα και στοιχεία.", en: "Formal closing with name and details." }
    ],
    opener: { el: "Αξιότιμε κύριε Διευθυντά, / Σας γράφω αυτή την επιστολή …", en: "Dear Sir, / I am writing this letter …" },
    model: {
      el: "Αξιότιμε κύριε Διευθυντά,\n\nΣας γράφω αυτή την επιστολή για να εκφράσω το παράπονό μου σχετικά με τη συμπεριφορά υπαλλήλου του υποκαταστήματός σας.\n\nΠριν από πέντε μήνες πήρα δάνειο για την αγορά ενός αυτοκινήτου και πληρώνω κανονικά τη δόση στην αρχή κάθε μήνα. Αυτόν τον μήνα, όμως, ήμουν άρρωστος για δέκα μέρες και άργησα να πληρώσω δύο μέρες. Είμαι πελάτης σας εδώ και οκτώ χρόνια και πάντα πλήρωνα τις υποχρεώσεις μου στην ώρα μου. Χθες με πήραν τηλέφωνο από την τράπεζα και μου μίλησαν με πολύ άσχημο τρόπο, σαν να μην ήμουν πελάτης σας εδώ και χρόνια.\n\nΚαταλαβαίνω ότι έπρεπε να πληρώσω εγκαίρως, αλλά θα περίμενα λίγη κατανόηση, ειδικά επειδή δεν είχα ποτέ άλλο πρόβλημα. Ζητώ να μου ζητήσει συγγνώμη ο συγκεκριμένος υπάλληλος και να μη χρεωθεί τόκος υπερημερίας για δύο μέρες καθυστέρησης.\n\nΕλπίζω ότι θα εξετάσετε το θέμα και θα μου απαντήσετε σύντομα.\n\nΜε εκτίμηση,\nΝίκος Παπαδόπουλος\nΑ.Φ.Μ. 123456789\nΤηλ. 690 123 4567",
      en: "Dear Sir,\n\nI am writing this letter to express my complaint about the behaviour of an employee at your branch.\n\nFive months ago I took out a loan to buy a car and I pay the instalment regularly at the beginning of each month. This month, however, I was ill for ten days and was two days late with the payment. Yesterday the bank phoned me and spoke to me very rudely, as if I had not been a customer of yours for years.\n\nI understand that I should have paid on time, but I would have expected some understanding, especially since I have never had any other problem. I ask that the employee concerned apologise to me and that no late-payment interest be charged for a two-day delay.\n\nI hope you will look into the matter and reply to me soon.\n\nYours faithfully,\nNikos Papadopoulos\nTax no. 123456789\nTel. 690 123 4567"
    }
  },
  {
    id: "wb-hotel-complaint",
    part: "B",
    genre: { el: "επίσημη επιστολή / παράπονο", en: "formal letter / complaint" },
    title: { el: "Παράπονο σε ξενοδοχείο", en: "Complaining to a hotel" },
    topics: ["hotels", "travel"],
    prompt: {
      el: "Μείνατε σε ένα ξενοδοχείο για τρεις μέρες, αλλά το δωμάτιο δεν ήταν όπως το είχατε κλείσει: δεν είχε θέα, το κλιματιστικό δεν δούλευε και το πρωινό ήταν φτωχό. Γράφετε επιστολή στον διευθυντή και ζητάτε μερική επιστροφή χρημάτων. (150 λέξεις)",
      en: "You stayed at a hotel for three days, but the room was not as booked: no view, the air conditioning did not work and breakfast was poor. Write to the manager asking for a partial refund. (150 words)"
    },
    points: [
      { el: "Τυπικός χαιρετισμός, ημερομηνίες διαμονής, αριθμός δωματίου.", en: "Formal greeting, dates of stay, room number." },
      { el: "Περιγράψτε τα τρία προβλήματα.", en: "Describe the three problems." },
      { el: "Πείτε τι ζητήσατε επί τόπου και τι απάντησαν.", en: "Say what you asked for on the spot and what they replied." },
      { el: "Ζητήστε συγκεκριμένη αποζημίωση.", en: "Ask for specific compensation." },
      { el: "Προθεσμία απάντησης και τυπικό κλείσιμο.", en: "Deadline for reply and formal closing." }
    ],
    opener: { el: "Αξιότιμε κύριε Διευθυντά, / Σας γράφω σχετικά με τη διαμονή μου …", en: "Dear Sir, / I am writing regarding my stay …" },
    model: {
      el: "Αξιότιμε κύριε Διευθυντά,\n\nΣας γράφω σχετικά με τη διαμονή μου στο ξενοδοχείο σας από τις 3 ως τις 6 Αυγούστου, στο δωμάτιο 214.\n\nΌταν έκανα την κράτηση, είχα ζητήσει ένα δωμάτιο με θέα στη θάλασσα. Όταν έφτασα, όμως, το δωμάτιο έβλεπε σε έναν τοίχο. Επίσης, το κλιματιστικό δεν δούλευε και τις δύο πρώτες νύχτες είχε πολλή ζέστη. Το πρωί το πρωινό ήταν πολύ φτωχό: μόνο ψωμί, μαρμελάδα και καφές, ενώ στην ιστοσελίδα σας αναφέρεται πλήρες πρωινό.\n\nΜίλησα δύο φορές με τη ρεσεψιόν, αλλά μου είπαν ότι δεν υπήρχε άλλο δωμάτιο. Καταλαβαίνω ότι το ξενοδοχείο ήταν γεμάτο, αλλά περίμενα τουλάχιστον μια μείωση της τιμής.\n\nΓι' αυτό σας ζητώ να μου επιστρέψετε το 30% των χρημάτων που πλήρωσα. Επισυνάπτω την απόδειξη πληρωμής και μια φωτογραφία του δωματίου. Περιμένω την απάντησή σας μέσα σε δέκα μέρες.\n\nΜε εκτίμηση,\nΆννα Ιωάννου\nΤηλ. 694 555 8899",
      en: "Dear Sir,\n\nI am writing regarding my stay at your hotel from 3 to 6 August, in room 214.\n\nWhen I made the booking, I had asked for a room with a sea view. When I arrived, however, the room looked onto a wall. Also, the air conditioning did not work and for the first two nights it was very hot. In the morning the breakfast was very poor: only bread, jam and coffee, although your website mentions a full breakfast.\n\nI spoke to reception twice, but they told me there was no other room available. I understand the hotel was full, but I expected at least a reduction in the price.\n\nI therefore ask you to refund 30% of the money I paid. I look forward to your reply within ten days.\n\nYours faithfully,\nAnna Ioannou\nTel. 694 555 8899"
    }
  },
  {
    id: "wb-job-application",
    part: "B",
    genre: { el: "επίσημη επιστολή / αίτηση εργασίας", en: "formal letter / job application" },
    title: { el: "Αίτηση για θέση εργασίας", en: "Applying for a job" },
    topics: ["job-seeking", "work"],
    prompt: {
      el: "Είδατε μια αγγελία για θέση υπαλλήλου σε ένα ξενοδοχείο. Γράφετε επιστολή στον υπεύθυνο προσωπικού: ποιος είστε, τι εμπειρία και προσόντα έχετε, γιατί θέλετε τη θέση και πότε μπορείτε να αρχίσετε. (150 λέξεις)",
      en: "You saw an advertisement for a hotel receptionist position. Write to the HR manager: who you are, your experience and qualifications, why you want the job and when you can start. (150 words)"
    },
    points: [
      { el: "Τυπικός χαιρετισμός και ποια θέση ζητάτε.", en: "Formal greeting and which position you want." },
      { el: "Ηλικία/κατάσταση, σπουδές, γλώσσες.", en: "Age/status, studies, languages." },
      { el: "Προϋπηρεσία με παράδειγμα.", en: "Previous experience with an example." },
      { el: "Γιατί σας ενδιαφέρει η συγκεκριμένη θέση.", en: "Why this particular job interests you." },
      { el: "Διαθεσιμότητα, βιογραφικό, ευχαριστίες.", en: "Availability, CV, thanks." }
    ],
    opener: { el: "Αξιότιμε κύριε/Αξιότιμη κυρία, / Με μεγάλο ενδιαφέρον διάβασα την αγγελία σας …", en: "Dear Sir/Madam, / I read your advertisement with great interest …" },
    model: {
      el: "Αξιότιμη κυρία Παπαδοπούλου,\n\nΜε μεγάλο ενδιαφέρον διάβασα την αγγελία σας για τη θέση υπαλλήλου στη ρεσεψιόν του ξενοδοχείου σας και θα ήθελα να δηλώσω συμμετοχή.\n\nΟνομάζομαι Στέφανος Δήμου, είμαι 27 χρονών και μένω στη Θεσσαλονίκη. Σπούδασα τουριστικά και μιλάω άπταιστα αγγλικά και καλά γερμανικά. Τα τελευταία δύο χρόνια εργάστηκα σε ένα μικρό ξενοδοχείο στο κέντρο της πόλης, όπου ασχολήθηκα με κρατήσεις, υποδοχή πελατών και επίλυση προβλημάτων.\n\nΘα ήθελα να δουλέψω στη δική σας επιχείρηση, γιατί είναι γνωστή για την ποιότητα και την εξυπηρέτησή της, και πιστεύω ότι μπορώ να προσφέρω τις γνώσεις και την εμπειρία μου.\n\nΕίμαι διαθέσιμος να αρχίσω από την 1η Μαΐου και μπορώ να εργαστώ και τα Σαββατοκύριακα, αν χρειαστεί. Έχω επίσης δίπλωμα πρώτων βοηθειών. Επισυνάπτω το βιογραφικό μου σημείωμα και είμαι στη διάθεσή σας για μια συνέντευξη.\n\nΕυχαριστώ για τον χρόνο σας.\n\nΜε εκτίμηση,\nΣτέφανος Δήμου\nΤηλ. 697 444 2211",
      en: "Dear Mrs Papadopoulou,\n\nI read your advertisement for the receptionist position at your hotel with great interest and would like to apply.\n\nMy name is Stefanos Dimou, I am 27 years old and I live in Thessaloniki. I studied tourism and I speak fluent English and good German. For the last two years I worked at a small hotel in the city centre, where I dealt with bookings, welcoming guests and solving problems.\n\nI would like to work for your business because it is known for its quality and service, and I believe I can offer my knowledge and experience.\n\nI am available to start on 1 May. I enclose my CV and am at your disposal for an interview.\n\nThank you for your time.\n\nYours faithfully,\nStefanos Dimou\nTel. 697 444 2211"
    }
  },
  {
    id: "wb-landlord-repair",
    part: "B",
    genre: { el: "επίσημη επιστολή / παράπονο", en: "formal letter / complaint" },
    title: { el: "Πρόβλημα με βλάβη στο σπίτι", en: "A repair problem in the flat" },
    topics: ["home-repairs", "renting"],
    prompt: {
      el: "Νοικιάζετε ένα διαμέρισμα. Εδώ και δύο εβδομάδες υπάρχει διαρροή νερού στο μπάνιο και το καλοριφέρ δεν δουλεύει. Έχετε ειδοποιήσει τον ιδιοκτήτη, αλλά δεν έχει κάνει τίποτα. Του γράφετε επίσημη επιστολή. (150 λέξεις)",
      en: "You rent a flat. For two weeks there has been a water leak in the bathroom and the heating does not work. You have informed the landlord but nothing has been done. Write him a formal letter. (150 words)"
    },
    points: [
      { el: "Χαιρετισμός, διεύθυνση και ημερομηνία έναρξης του προβλήματος.", en: "Greeting, address and when the problem started." },
      { el: "Περιγράψτε τις δύο βλάβες και τις συνέπειες.", en: "Describe both faults and their consequences." },
      { el: "Αναφέρετε τις προηγούμενες ειδοποιήσεις.", en: "Mention the previous notifications." },
      { el: "Ζητήστε επισκευή μέσα σε προθεσμία.", en: "Request a repair within a deadline." },
      { el: "Τι θα κάνετε αν δεν απαντήσει (νόμιμα/συμβόλαιο).", en: "What you will do if there is no reply (legally/contract)." }
    ],
    opener: { el: "Αξιότιμε κύριε …, / Σας γράφω ως ενοικιαστής του διαμερίσματος …", en: "Dear Mr …, / I am writing as the tenant of the flat …" },
    model: {
      el: "Αξιότιμε κύριε Αντωνίου,\n\nΣας γράφω ως ενοικιαστής του διαμερίσματος στην οδό Αριστοτέλους 15, το οποίο νοικιάζω από τον περασμένο Σεπτέμβριο.\n\nΕδώ και δύο εβδομάδες υπάρχει διαρροή νερού στο μπάνιο, με αποτέλεσμα η οροφή να έχει υγρασία και να πέφτει σοβάς. Επιπλέον, το καλοριφέρ δεν δουλεύει από την αρχή του μήνα και το διαμέρισμα είναι πολύ κρύο, ειδικά το βράδυ.\n\nΣας τηλεφώνησα δύο φορές και σας έστειλα μήνυμα, αλλά δεν έλαβα καμία απάντηση. Η υγρασία έχει αρχίσει να καταστρέφει τα πλακάκια και φοβάμαι μη χειροτερέψει. Σύμφωνα με το συμβόλαιό μας, οι επισκευές αυτές είναι ευθύνη του ιδιοκτήτη.\n\nΣας παρακαλώ να κανονίσετε την επισκευή μέσα σε πέντε μέρες. Διαφορετικά, θα αναγκαστώ να φωνάξω τεχνικό και να αφαιρέσω το κόστος από το επόμενο ενοίκιο, όπως επιτρέπει ο νόμος.\n\nΣας ευχαριστώ για την κατανόηση και παραμένω στη διάθεσή σας για κάθε διευκρίνιση.\n\nΜε εκτίμηση,\nΜαρία Κωνσταντίνου\nΤηλ. 698 777 3344",
      en: "Dear Mr Antoniou,\n\nI am writing as the tenant of the flat at 15 Aristotelous Street, which I have rented since last September.\n\nFor two weeks there has been a water leak in the bathroom, as a result of which the ceiling is damp and plaster is falling. In addition, the heating has not worked since the beginning of the month and the flat is very cold, especially at night.\n\nI phoned you twice and sent you a message, but I received no reply. According to our contract, these repairs are the owner's responsibility.\n\nPlease arrange for the repair within five days. Otherwise, I will be forced to call a technician and deduct the cost from the next rent, as the law allows.\n\nI hope to hear from you promptly.\n\nYours sincerely,\nMaria Konstantinou\nTel. 698 777 3344"
    }
  },
  {
    id: "wb-municipality",
    part: "B",
    genre: { el: "επίσημο email / αίτημα πληροφοριών", en: "formal email / request for information" },
    title: { el: "Ερώτηση στον δήμο για ανακύκλωση", en: "Asking the municipality about recycling" },
    topics: ["environment", "pollution", "public-services"],
    prompt: {
      el: "Θέλετε να αρχίσετε ανακύκλωση στην πολυκατοικία σας, αλλά δεν ξέρετε πώς. Στέλνετε email στον δήμο: ποιοι κάδοι υπάρχουν, πώς γίνεται η συλλογή, τι πρέπει να προσέξετε και αν υπάρχει κάποιο πρόγραμμα ενημέρωσης. (150 λέξεις)",
      en: "You want to start recycling in your building but don't know how. Email the municipality: which bins exist, how collection works, what to be careful about and whether there is an information programme. (150 words)"
    },
    points: [
      { el: "Τυπικός χαιρετισμός, ποιος είστε και πού μένετε.", en: "Formal greeting, who you are and where you live." },
      { el: "Το αίτημά σας με σαφήνεια.", en: "Your request, clearly." },
      { el: "Τρεις συγκεκριμένες ερωτήσεις.", en: "Three specific questions." },
      { el: "Γιατί είναι σημαντικό (περιβάλλον).", en: "Why it matters (environment)." },
      { el: "Ευχαριστίες και στοιχεία επικοινωνίας.", en: "Thanks and contact details." }
    ],
    opener: { el: "Αξιότιμοι κύριοι, / Σας γράφω εκ μέρους των κατοίκων …", en: "Dear Sirs, / I am writing on behalf of the residents …" },
    model: {
      el: "Αξιότιμοι κύριοι,\n\nΣας γράφω εκ μέρους των κατοίκων της πολυκατοικίας στην οδό Σολωμού 8, στην περιοχή της Κυψέλης.\n\nΘα θέλαμε να αρχίσουμε ανακύκλωση στο κτίριό μας, αλλά δεν γνωρίζουμε τις σωστές διαδικασίες. Συγκεκριμένα, θα θέλαμε να μάθουμε: πρώτον, ποιοι κάδοι υπάρχουν στη γειτονιά μας και τι πετάμε στον καθένα· δεύτερον, ποιες μέρες γίνεται η συλλογή· και τρίτον, αν υπάρχει κάποιο πρόγραμμα ή φυλλάδιο ενημέρωσης για τους κατοίκους.\n\nΗ ανακύκλωση είναι πολύ σημαντική για το περιβάλλον και πιστεύουμε ότι πολλοί γείτονες θα συμμετείχαν, αν ήξεραν τι πρέπει να κάνουν. Στο κτίριό μας μένουν δώδεκα οικογένειες και όλοι ενδιαφέρονται για το θέμα. Θα μπορούσαμε επίσης να οργανώσουμε μια μικρή συνάντηση ενημέρωσης στην αίθουσα της πολυκατοικίας.\n\nΘα ήταν χρήσιμο να μας στείλετε και έναν κατάλογο με τα υλικά που ανακυκλώνονται.\n\nΣας ευχαριστούμε εκ των προτέρων για τη βοήθειά σας και περιμένουμε την απάντησή σας.\n\nΜε εκτίμηση,\nΑλέξης Ρήγας\nΕκ μέρους των κατοίκων\nΤηλ. 693 222 1188",
      en: "Dear Sirs,\n\nI am writing on behalf of the residents of the building at 8 Solomou Street, in the Kypseli area.\n\nWe would like to start recycling in our building but we do not know the correct procedures. Specifically, we would like to know: first, which bins exist in our neighbourhood and what goes into each one; second, on which days collection takes place; and third, whether there is a programme or information leaflet for residents.\n\nRecycling is very important for the environment and we believe that many neighbours would take part if they knew what to do.\n\nThank you in advance for your help and we look forward to your reply.\n\nYours faithfully,\nAlexis Rigas\nOn behalf of the residents\nTel. 693 222 1188"
    }
  },
  {
    id: "wb-shop-complaint",
    part: "B",
    genre: { el: "επίσημο email / παράπονο", en: "formal email / complaint" },
    title: { el: "Ελαττωματικό προϊόν", en: "A faulty product" },
    topics: ["shopping", "technology"],
    prompt: {
      el: "Αγοράσατε έναν φορητό υπολογιστή από ένα ηλεκτρονικό κατάστημα. Μετά από δέκα μέρες σταμάτησε να λειτουργεί. Το κατάστημα αρνείται να τον αλλάξει. Γράφετε email στον υπεύθυνο και ζητάτε αντικατάσταση ή επιστροφή χρημάτων, αναφέροντας την εγγύηση. (150 λέξεις)",
      en: "You bought a laptop from an electronics shop. After ten days it stopped working. The shop refuses to replace it. Write an email to the manager asking for a replacement or refund, mentioning the warranty. (150 words)"
    },
    points: [
      { el: "Πότε και τι αγοράσατε, με απόδειξη.", en: "When and what you bought, with receipt." },
      { el: "Το πρόβλημα και πότε εμφανίστηκε.", en: "The problem and when it appeared." },
      { el: "Τι σας είπαν στο κατάστημα.", en: "What they told you in the shop." },
      { el: "Τα δικαιώματά σας / η εγγύηση.", en: "Your rights / the warranty." },
      { el: "Σαφές αίτημα και προθεσμία.", en: "Clear request and deadline." }
    ],
    opener: { el: "Αξιότιμε κύριε/κυρία, / Στις 12 Μαρτίου αγόρασα …", en: "Dear Sir/Madam, / On 12 March I bought …" },
    model: {
      el: "Αξιότιμε κύριε,\n\nΣτις 12 Μαρτίου αγόρασα από το κατάστημά σας έναν φορητό υπολογιστή, μοντέλο VX-15, με απόδειξη και διετή εγγύηση.\n\nΜετά από δέκα μέρες ο υπολογιστής σταμάτησε ξαφνικά να λειτουργεί: δεν ανοίγει καθόλου, αν και δεν έπεσε ποτέ κάτω και τον χρησιμοποιούσα μόνο για δουλειά γραφείου. Τον πήγα στο κατάστημα, αλλά ο υπάλληλος μου είπε ότι πρέπει να τον στείλω στην εταιρεία και ότι η επισκευή μπορεί να διαρκέσει δύο μήνες.\n\nΘεωρώ ότι, αφού το προϊόν είναι καινούριο και ελαττωματικό, έχω δικαίωμα σε αντικατάσταση ή σε επιστροφή των χρημάτων μου, σύμφωνα με την εγγύηση και την ισχύουσα νομοθεσία. Έχω ακόμη τη συσκευασία και όλα τα χαρτιά της αγοράς.\n\nΣας παρακαλώ να μου απαντήσετε μέσα σε πέντε εργάσιμες μέρες και να μου προτείνετε μια λύση, χωρίς να χρειαστεί να απευθυνθώ στον συνήγορο του καταναλωτή.\n\nΜε εκτίμηση,\nΔήμητρα Λάμπρου\nΤηλ. 695 111 6677",
      en: "Dear Sir,\n\nOn 12 March I bought a laptop, model VX-15, from your shop, with a receipt and a two-year warranty.\n\nAfter ten days the laptop suddenly stopped working: it does not turn on at all, although it was never dropped and I used it only for office work. I took it to the shop, but the employee told me that I have to send it to the company and that the repair may take two months.\n\nI consider that, since the product is new and faulty, I am entitled to a replacement or a refund, in accordance with the warranty and current legislation.\n\nPlease reply to me within five working days and propose a solution.\n\nYours faithfully,\nDimitra Lamprou\nTel. 695 111 6677"
    }
  },
  {
    id: "wb-language-school",
    part: "B",
    genre: { el: "επίσημο email / αίτημα πληροφοριών", en: "formal email / request for information" },
    title: { el: "Πληροφορίες για μαθήματα ελληνικών", en: "Information about Greek courses" },
    topics: ["education", "countries"],
    prompt: {
      el: "Θέλετε να παρακολουθήσετε ένα εντατικό πρόγραμμα ελληνικών το καλοκαίρι. Γράφετε email σε μια σχολή: ποια επίπεδα έχει, πόσο κοστίζει, πόσες ώρες την ημέρα, αν υπάρχει διαμονή και πώς γίνεται η εγγραφή. (150 λέξεις)",
      en: "You want to take an intensive Greek course in the summer. Email a language school: which levels, cost, hours per day, accommodation and how to enrol. (150 words)"
    },
    points: [
      { el: "Ποιος είστε και τι ψάχνετε.", en: "Who you are and what you are looking for." },
      { el: "Ερωτήσεις για πρόγραμμα και ώρες.", en: "Questions about programme and hours." },
      { el: "Ερωτήσεις για κόστος και διαμονή.", en: "Questions about cost and accommodation." },
      { el: "Το επίπεδό σας στα ελληνικά.", en: "Your level of Greek." },
      { el: "Πώς και πότε μπορείτε να εγγραφείτε.", en: "How and when you can enrol." }
    ],
    opener: { el: "Αξιότιμοι κύριοι, / Ενδιαφέρομαι για τα μαθήματά σας …", en: "Dear Sirs, / I am interested in your courses …" },
    model: {
      el: "Αξιότιμοι κύριοι,\n\nΟνομάζομαι Λούκα Πέτροβιτς και μένω στη Σερβία. Ενδιαφέρομαι για ένα εντατικό πρόγραμμα ελληνικών τον Ιούλιο και θα ήθελα περισσότερες πληροφορίες.\n\nΈχω τελειώσει το επίπεδο Α2 και θα ήθελα να παρακολουθήσω μαθήματα επιπέδου Β1. Θα ήθελα να μάθω πόσες ώρες την ημέρα γίνονται τα μαθήματα, πόσο διαρκεί το πρόγραμμα και πόσοι μαθητές υπάρχουν σε κάθε τάξη. Ενδιαφέρομαι επίσης για μαθήματα πολιτισμού και για εκδρομές το απόγευμα.\n\nΕπίσης, θα ήθελα να ξέρω πόσο κοστίζουν τα δίδακτρα και αν η τιμή περιλαμβάνει βιβλία. Υπάρχει δυνατότητα διαμονής σε διαμέρισμα ή σε οικογένεια; Πόσο κοστίζει περίπου η διαμονή για τρεις εβδομάδες;\n\nΘα ήθελα να μείνω σε οικογένεια, για να εξασκώ τα ελληνικά μου κάθε μέρα. Τέλος, θα σας παρακαλούσα να μου πείτε πώς μπορώ να εγγραφώ και μέχρι πότε πρέπει να στείλω την αίτηση. Ελπίζω να μου στείλετε το πρόγραμμα και τη φόρμα εγγραφής.\n\nΣας ευχαριστώ εκ των προτέρων.\n\nΜε εκτίμηση,\nΛούκα Πέτροβιτς\nluka.petrovic@example.com",
      en: "Dear Sirs,\n\nMy name is Luka Petrovic and I live in Serbia. I am interested in an intensive Greek programme in July and would like more information.\n\nI have completed level A2 and would like to take B1 classes. I would like to know how many hours a day the lessons are, how long the programme lasts and how many students there are in each class.\n\nI would also like to know how much the tuition costs and whether the price includes books. Is accommodation available in a flat or with a family? Roughly how much does accommodation cost for three weeks?\n\nFinally, I would be grateful if you could tell me how I can enrol and by when I must send the application.\n\nThank you in advance.\n\nYours faithfully,\nLuka Petrovic\nluka.petrovic@example.com"
    }
  }
];

// Multi-purpose phrase bank shown next to the editor.
export const PHRASE_BANK = {
  informalOpen: [
    ["Αγαπημένη/ε μου …", "My dear …"],
    ["Γεια σου …,", "Hi …,"],
    ["Τι κάνεις; Σου γράφω γιατί …", "How are you? I'm writing because …"],
    ["Χάρηκα πολύ που πήρα το γράμμα σου.", "I was very happy to get your letter."],
    ["Έχω μεγάλα νέα!", "I have big news!"]
  ],
  informalClose: [
    ["Γράψε μου σύντομα!", "Write to me soon!"],
    ["Θα χαρώ πολύ να σε δω.", "I'll be very happy to see you."],
    ["Σου εύχομαι καλή επιτυχία!", "I wish you good luck!"],
    ["Φιλιά, / Με αγάπη,", "Love,"],
    ["Τα λέμε σύντομα,", "See you soon,"]
  ],
  formalOpen: [
    ["Αξιότιμε κύριε / Αξιότιμη κυρία,", "Dear Sir / Madam,"],
    ["Αξιότιμοι κύριοι,", "Dear Sirs,"],
    ["Σας γράφω σχετικά με …", "I am writing regarding …"],
    ["Σας γράφω εκ μέρους …", "I am writing on behalf of …"],
    ["Με μεγάλο ενδιαφέρον διάβασα την αγγελία σας.", "I read your advertisement with great interest."]
  ],
  formalClose: [
    ["Με εκτίμηση,", "Yours faithfully / Kind regards,"],
    ["Σας ευχαριστώ εκ των προτέρων.", "Thank you in advance."],
    ["Περιμένω την απάντησή σας.", "I look forward to your reply."],
    ["Είμαι στη διάθεσή σας για κάθε πληροφορία.", "I am at your disposal for any information."],
    ["Ελπίζω σε άμεση απάντηση.", "I hope for a prompt reply."]
  ],
  request: [
    ["Θα ήθελα να μάθω αν …", "I would like to know whether …"],
    ["Θα σας παρακαλούσα να μου πείτε …", "I would ask you to tell me …"],
    ["Μπορείτε να μου στείλετε περισσότερες πληροφορίες;", "Could you send me more information?"],
    ["Θα ήθελα να κάνω κράτηση για …", "I would like to book …"],
    ["Επισυνάπτω το βιογραφικό μου.", "I enclose my CV."]
  ],
  complaint: [
    ["Θα ήθελα να εκφράσω το παράπονό μου για …", "I would like to express my complaint about …"],
    ["Δυστυχώς, το πρόβλημα δεν λύθηκε.", "Unfortunately, the problem was not solved."],
    ["Θεωρώ ότι αυτό δεν είναι σωστό.", "I consider that this is not right."],
    ["Ζητώ να μου επιστραφούν τα χρήματά μου.", "I ask for a refund."],
    ["Ελπίζω ότι θα εξετάσετε το θέμα.", "I hope you will look into the matter."]
  ],
  opinion: [
    ["Κατά τη γνώμη μου, …", "In my opinion, …"],
    ["Από τη μια πλευρά … από την άλλη πλευρά …", "On the one hand … on the other hand …"],
    ["Πιστεύω ότι …", "I believe that …"],
    ["Μου φαίνεται ότι …", "It seems to me that …"],
    ["Είμαι υπέρ / κατά …", "I am in favour of / against …"]
  ],
  connectors: [
    ["πρώτον / δεύτερον / τέλος", "firstly / secondly / finally"],
    ["επειδή / γιατί / καθώς", "because / since"],
    ["όμως / ωστόσο / ενώ", "however / while"],
    ["επομένως / γι' αυτό", "therefore / that's why"],
    ["αν και / παρόλο που", "although"],
    ["δηλαδή / για παράδειγμα", "that is / for example"],
    ["είτε … είτε / ούτε … ούτε", "either … or / neither … nor"],
    ["πριν / μετά / μόλις", "before / after / as soon as"]
  ]
};

// The official holistic scale (ΚΕΓ, 25 marks). Condensed for self-assessment.
export const RUBRIC_BANDS = [
  {
    min: 21, max: 25,
    label: { el: "Άριστη", en: "Excellent" },
    text: {
      el: "Το θέμα αναπτύσσεται πλήρως, το κείμενο είναι άρτια οργανωμένο με σωστούς συνδέσμους, το λεξιλόγιο ακριβές και κατάλληλο, οι δομές σωστές, σχεδόν χωρίς ορθογραφικά λάθη.",
      en: "The topic is fully developed, the text is excellently organised with good linking, vocabulary is precise and appropriate, structures are correct, with almost no spelling errors."
    }
  },
  {
    min: 16, max: 20,
    label: { el: "Πολύ καλή", en: "Very good" },
    text: {
      el: "Η κύρια ιδέα είναι σαφής, το κείμενο καλά οργανωμένο με σωστή παραγραφοποίηση, καλό λεξιλόγιο, λίγα λάθη, κατάλληλο ύφος στα περισσότερα σημεία.",
      en: "The main idea is clear, the text well organised with correct paragraphs, good vocabulary, few errors, appropriate style in most places."
    }
  },
  {
    min: 11, max: 15,
    label: { el: "Μέτρια (οριακά επιτυχής)", en: "Adequate (borderline pass)" },
    text: {
      el: "Το θέμα είναι μερικώς σαφές, η οργάνωση εμφανής αλλά με κενά, λεξιλόγιο περιορισμένο, αρκετά μορφοσυντακτικά λάθη, το ύφος συχνά ακατάλληλο.",
      en: "The topic is partly clear, organisation visible but with gaps, limited vocabulary, several grammar errors, style often inappropriate."
    }
  },
  {
    min: 6, max: 10,
    label: { el: "Ανεπαρκής", en: "Insufficient" },
    text: {
      el: "Σχέση με το θέμα δυσδιάκριτη, κακή οργάνωση, πολύ φτωχό λεξιλόγιο, πάρα πολλά λάθη που δυσκολεύουν την κατανόηση.",
      en: "Link to the topic barely discernible, poor organisation, very poor vocabulary, far too many errors that hinder understanding."
    }
  },
  {
    min: 1, max: 5,
    label: { el: "Ελάχιστη", en: "Minimal" },
    text: {
      el: "Καμία σχέση περιεχομένου με το θέμα, άναρχες προτάσεις, απουσία στίξης, αδύνατη μετάδοση μηνύματος.",
      en: "No connection between content and topic, chaotic sentences, no punctuation, message cannot be conveyed."
    }
  }
];

// Five criteria used by the in-app self-assessment (1-5 each = 25).
export const RUBRIC_CRITERIA = [
  {
    id: "content",
    label: { el: "Περιεχόμενο & εκπλήρωση θέματος", en: "Content & task fulfilment" },
    hints: {
      el: "Απάντησα σε όλα τα σημεία της εκφώνησης; Ανέπτυξα κάθε σημείο με 2-3 προτάσεις;",
      en: "Did I cover every content point? Did I develop each one with 2-3 sentences?"
    }
  },
  {
    id: "organisation",
    label: { el: "Οργάνωση & συνοχή", en: "Organisation & coherence" },
    hints: {
      el: "Έχω παραγράφους (αρχή - μέσο - τέλος); Χρησιμοποίησα συνδέσμους;",
      en: "Do I have paragraphs (opening - body - closing)? Did I use linking words?"
    }
  },
  {
    id: "vocabulary",
    label: { el: "Λεξιλόγιο", en: "Vocabulary" },
    hints: {
      el: "Χρησιμοποίησα λέξεις από τη θεματική ενότητα; Απέφυγα τις επαναλήψεις;",
      en: "Did I use topic vocabulary? Did I avoid repetition?"
    }
  },
  {
    id: "grammar",
    label: { el: "Γραμματική & σύνταξη", en: "Grammar & syntax" },
    hints: {
      el: "Έλεγξα ρήματα (χρόνους, πρόσωπα), άρθρα, πτώσεις, πληθυντικό;",
      en: "Did I check verbs (tenses, persons), articles, cases, plurals?"
    }
  },
  {
    id: "mechanics",
    label: { el: "Ορθογραφία, τονισμός, στίξη", en: "Spelling, accents, punctuation" },
    hints: {
      el: "Έβαλα τόνους και τελείες; Πρόσεξα το τελικό -ν;",
      en: "Did I add accents and full stops? Did I watch final -ν?"
    }
  }
];
