import { SCENES, SCENE_BY_ID } from "./scenes.js";

export { SCENES, SCENE_BY_ID };

// One entry per exam-style photograph: examiner questions (as in the official
// ΚΕΓ samples), clickable vocabulary hot-zones, and a B1 model description.
export const PICTURES = [
  {
    id: "gym",
    sceneId: "gym",
    title: { el: "Στο γυμναστήριο", en: "At the gym" },
    topics: ["sports", "health-advice"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Πού βρίσκονται οι άνθρωποι; Πώς νιώθουν;",
      "Εσείς πηγαίνετε σε γυμναστήριο; Ασχολείστε με κάποιο άθλημα;",
      "Τι μας προσφέρει ο αθλητισμός;",
      "Τι άλλο κάνετε για να είστε υγιής;"
    ],
    hotspots: [
      { x: 23, y: 72, el: "ο διάδρομος γυμναστικής", en: "treadmill" },
      { x: 81, y: 70, el: "τα βάρη", en: "weights" },
      { x: 76, y: 30, el: "ο καθρέφτης", en: "mirror" },
      { x: 48, y: 90, el: "το χαλάκι γυμναστικής", en: "exercise mat" },
      { x: 62, y: 88, el: "ο προπονητής", en: "the trainer" },
      { x: 82, y: 90, el: "ο ασκούμενος", en: "the person exercising" },
      { x: 19, y: 25, el: "το παράθυρο", en: "the window" },
      { x: 95, y: 90, el: "το μπουκάλι νερό", en: "water bottle" }
    ],
    vocab: [
      ["το γυμναστήριο", "gym"],
      ["η άσκηση", "exercise"],
      ["η γυμναστική", "physical exercise"],
      ["σηκώνω βάρη", "to lift weights"],
      ["τρέχω στον διάδρομο", "to run on the treadmill"],
      ["η φόρμα", "sportswear; form"],
      ["ο πάγκος", "bench"],
      ["ιδρώνω", "to sweat"],
      ["η αντοχή", "stamina"],
      ["είμαι σε καλή κατάσταση", "to be in good shape"]
    ],
    model: {
      el: "Η φωτογραφία δείχνει ένα σύγχρονο γυμναστήριο. Στο κέντρο υπάρχει ένας διάδρομος γυμναστικής, όπου μια γυναίκα τρέχει, και δίπλα της ένα χαλάκι με ακόμη μία γυναίκα που κάνει ασκήσεις. Στα δεξιά, ένας άντρας σηκώνει βάρη μπροστά στον μεγάλο καθρέφτη. Ο προπονητής στέκεται όρθιος και κρατάει ένα χαρτί με το πρόγραμμα. Το γυμναστήριο είναι φωτεινό, έχει μεγάλα παράθυρα, καθρέφτες και πολλά όργανα γυμναστικής. Όλοι φαίνονται συγκεντρωμένοι, αλλά και χαρούμενοι. Μου φαίνεται ότι είναι νωρίς το πρωί. Μου αρέσει αυτή η εικόνα, γιατί δείχνει ανθρώπους που προσέχουν την υγεία τους.",
      en: "The photo shows a modern gym. In the centre there is a treadmill, where a woman is running, and next to it a mat with another woman doing exercises. On the right, a man is lifting weights in front of the big mirror. The trainer is standing and holding a sheet with the programme. The gym is bright, with big windows, mirrors and lots of equipment. Everyone looks focused but happy. It seems to me that it is early in the morning. I like this picture because it shows people who look after their health."
    }
  },
  {
    id: "supermarket",
    sceneId: "supermarket",
    title: { el: "Στο σούπερ μάρκετ", en: "At the supermarket" },
    topics: ["shopping", "food"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Ποια προϊόντα βλέπετε στα ράφια;",
      "Εσείς πού κάνετε τα ψώνια σας; Γιατί;",
      "Προτιμάτε να ψωνίζετε σε μεγάλα ή σε μικρά καταστήματα;",
      "Πόσο συχνά κάνετε ψώνια;"
    ],
    hotspots: [
      { x: 20, y: 40, el: "τα ράφια", en: "the shelves" },
      { x: 52, y: 58, el: "τα φρούτα", en: "the fruit" },
      { x: 79, y: 68, el: "το καρότσι", en: "the trolley" },
      { x: 80, y: 36, el: "το ταμείο", en: "the checkout" },
      { x: 95, y: 85, el: "η πελάτισσα", en: "the customer" },
      { x: 87, y: 44, el: "ο ταμίας", en: "the cashier" },
      { x: 47, y: 61, el: "ο πάγκος με τα φρούτα", en: "the fruit counter" },
      { x: 30, y: 48, el: "τα προϊόντα", en: "the products" },
      { x: 74, y: 60, el: "τα ψώνια", en: "the shopping" }
    ],
    vocab: [
      ["το σούπερ μάρκετ", "supermarket"],
      ["το καλάθι", "basket"],
      ["το ράφι", "shelf"],
      ["το προϊόν", "product"],
      ["η τιμή", "price"],
      ["η προσφορά", "special offer"],
      ["το ζυγίζω", "to weigh"],
      ["πληρώνω στο ταμείο", "to pay at the till"],
      ["η τσάντα", "bag"],
      ["η λίστα για ψώνια", "shopping list"]
    ],
    model: {
      el: "Στην εικόνα βλέπω ένα μεγάλο σούπερ μάρκετ. Στα αριστερά υπάρχουν ράφια γεμάτα προϊόντα, όπως μπουκάλια, κουτιά και συσκευασίες. Στο κέντρο είναι ο πάγκος με τα φρούτα: μήλα, πορτοκάλια, αχλάδια και άλλα φρούτα σε έντονα χρώματα. Μια γυναίκα σπρώχνει το καρότσι της και κοιτάζει τα ράφια, γιατί ψάχνει κάτι να αγοράσει. Πιο πίσω, ο ταμίας στέκεται στο ταμείο και περιμένει τους πελάτες. Το κατάστημα είναι καθαρό και φωτεινό. Μου φαίνεται ότι η γυναίκα κάνει τα εβδομαδιαία ψώνια της. Εγώ προτιμώ τα μικρά μαγαζιά της γειτονιάς, γιατί είναι πιο γρήγορα.",
      en: "In the picture I see a big supermarket. On the left there are shelves full of products, such as bottles, boxes and packets. In the centre is the fruit counter: apples, oranges, pears and other fruit in bright colours. A woman is pushing her trolley and looking at the shelves because she is looking for something to buy. Further back, the cashier is standing at the till waiting for customers. The shop is clean and bright. It seems to me that the woman is doing her weekly shopping. I prefer the small shops in my neighbourhood because they are quicker."
    }
  },
  {
    id: "bus-stop",
    sceneId: "bus-stop",
    title: { el: "Στη στάση του λεωφορείου", en: "At the bus stop" },
    topics: ["transport", "city-village"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Πού περιμένουν οι άνθρωποι και τι κάνουν;",
      "Πώς πηγαίνετε στη δουλειά ή στο σχολείο;",
      "Ποια προβλήματα έχει η συγκοινωνία στην πόλη σας;",
      "Προτιμάτε λεωφορείο, μετρό ή ταξί; Γιατί;"
    ],
    hotspots: [
      { x: 80, y: 50, el: "το λεωφορείο", en: "the bus" },
      { x: 31, y: 42, el: "το πρόγραμμα δρομολογίων", en: "the timetable" },
      { x: 34, y: 62, el: "η στάση", en: "the bus stop / shelter" },
      { x: 34, y: 72, el: "το κάθισμα", en: "the seat" },
      { x: 29, y: 84, el: "η επιβάτιδα", en: "the passenger" },
      { x: 40, y: 84, el: "ο επιβάτης", en: "the passenger" },
      { x: 72, y: 80, el: "η τσάντα", en: "the bag" },
      { x: 11, y: 35, el: "οι πολυκατοικίες", en: "the apartment buildings" }
    ],
    vocab: [
      ["η στάση", "stop"],
      ["το δρομολόγιο", "route, service"],
      ["το εισιτήριο", "ticket"],
      ["περιμένω", "to wait"],
      ["η καθυστέρηση", "delay"],
      ["ανεβαίνω στο λεωφορείο", "to get on the bus"],
      ["κατεβαίνω", "to get off"],
      ["ο κόσμος", "people, crowd"],
      ["η ώρα αιχμής", "rush hour"],
      ["το μέσο μεταφοράς", "means of transport"]
    ],
    model: {
      el: "Η εικόνα δείχνει μια στάση λεωφορείου σε μια μεγάλη πόλη. Στο βάθος διακρίνονται πολυκατοικίες και ένα μεγάλο μπλε λεωφορείο που φτάνει. Στη στάση περιμένουν τέσσερα άτομα. Μια γυναίκα κοιτάζει το πρόγραμμα των δρομολογίων, δύο άνθρωποι μιλάνε μεταξύ τους και μια κοπέλα κρατάει μια κόκκινη τσάντα. Όλοι φαίνονται ήρεμοι, αλλά λίγο βιαστικοί. Μου φαίνεται ότι είναι πρωί, γιατί ο κόσμος πηγαίνει στη δουλειά. Στην πόλη μου παίρνω συνήθως το μετρό, επειδή είναι πιο γρήγορο από το λεωφορείο.",
      en: "The picture shows a bus stop in a big city. In the background you can see apartment buildings and a big blue bus arriving. Four people are waiting at the stop. A woman is looking at the timetable, two people are talking to each other and a young woman is holding a red bag. Everyone looks calm but a little hurried. It seems to me that it is morning, because people are going to work. In my city I usually take the metro, because it is faster than the bus."
    }
  },
  {
    id: "doctor",
    sceneId: "doctor",
    title: { el: "Στο ιατρείο", en: "At the doctor's" },
    topics: ["health", "body"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Ποιο είναι το επάγγελμα της γυναίκας με τη λευκή μπλούζα;",
      "Πότε πήγατε τελευταία φορά στον γιατρό;",
      "Τι κάνετε όταν έχετε πυρετό;",
      "Πιστεύετε ότι οι άνθρωποι πηγαίνουν συχνά στον γιατρό;"
    ],
    hotspots: [
      { x: 41, y: 79, el: "ο γιατρός", en: "the doctor" },
      { x: 62, y: 90, el: "ο ασθενής", en: "the patient" },
      { x: 40, y: 64, el: "το γραφείο", en: "the desk" },
      { x: 58, y: 59, el: "η συνταγή", en: "the prescription" },
      { x: 84, y: 44, el: "το ντουλάπι με τα φάρμακα", en: "the medicine cabinet" },
      { x: 18, y: 85, el: "η καρέκλα αναμονής", en: "the waiting chair" },
      { x: 16, y: 25, el: "το παράθυρο", en: "the window" },
      { x: 95, y: 82, el: "το φυτό", en: "the plant" }
    ],
    vocab: [
      ["το ιατρείο", "doctor's office"],
      ["η εξέταση", "examination"],
      ["ο ασθενής", "patient"],
      ["τα συμπτώματα", "symptoms"],
      ["η διάγνωση", "diagnosis"],
      ["το στηθοσκόπιο", "stethoscope"],
      ["η συνταγή", "prescription"],
      ["μετράω τη θερμοκρασία", "to take the temperature"],
      ["νιώθω πόνο", "to feel pain"],
      ["ξεκουράζομαι", "to rest"]
    ],
    model: {
      el: "Στην εικόνα βλέπω ένα ιατρείο. Στο κέντρο κάθεται ένας γιατρός με λευκή μπλούζα πίσω από το γραφείο του. Δίπλα του στέκεται ένας νέος άντρας, ο ασθενής, ο οποίος έχει έρθει για εξέταση. Πάνω στο γραφείο υπάρχει μια συνταγή και λίγα χαρτιά. Στα δεξιά είναι ένα ντουλάπι με φάρμακα, ενώ στα αριστερά περιμένει μια γυναίκα σε μια καρέκλα. Το δωμάτιο είναι φωτεινό και ήσυχο. Ο γιατρός φαίνεται ευγενικός και ήρεμος, ενώ ο ασθενής δείχνει λίγο αγχωμένος. Μου φαίνεται ότι ο άντρας έχει πυρετό και θα πάρει φάρμακα.",
      en: "In the picture I see a doctor's office. In the centre a doctor in a white coat is sitting behind the desk. Next to him stands a young man, the patient, who has come for an examination. On the desk there is a prescription and a few papers. On the right there is a medicine cabinet, while on the left a woman is waiting in a chair. The room is bright and quiet. The doctor looks kind and calm, while the patient seems a little anxious. It seems to me that the man has a fever and will get medicine."
    }
  },
  {
    id: "kitchen",
    sceneId: "kitchen",
    title: { el: "Στην κουζίνα", en: "In the kitchen" },
    topics: ["cooking", "family"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Τι κάνουν οι άνθρωποι;",
      "Σας αρέσει να μαγειρεύετε; Τι μαγειρεύετε συνήθως;",
      "Ποιο είναι το αγαπημένο σας φαγητό;",
      "Τρώτε συχνά όλη η οικογένεια μαζί;"
    ],
    hotspots: [
      { x: 48, y: 87, el: "η μαγείρισσα", en: "the cook" },
      { x: 73, y: 44, el: "η κατσαρόλα", en: "the pot" },
      { x: 92, y: 52, el: "το ψυγείο", en: "the fridge" },
      { x: 35, y: 62, el: "ο πάγκος", en: "the kitchen counter" },
      { x: 25, y: 84, el: "το παιδί", en: "the child" },
      { x: 36, y: 59, el: "τα λαχανικά", en: "the vegetables" },
      { x: 70, y: 25, el: "το παράθυρο", en: "the window" },
      { x: 69, y: 50, el: "η εστία", en: "the hob, stove" },
      { x: 24, y: 83, el: "το τραπέζι", en: "the table" }
    ],
    vocab: [
      ["η κουζίνα", "kitchen"],
      ["μαγειρεύω", "to cook"],
      ["κόβω λαχανικά", "to chop vegetables"],
      ["ανακατεύω", "to stir"],
      ["η κατσαρόλα", "pot"],
      ["το τηγάνι", "frying pan"],
      ["το πιάτο", "plate"],
      ["στρώνω το τραπέζι", "to set the table"],
      ["μυρίζει ωραία", "it smells nice"],
      ["η ποδιά", "apron"]
    ],
    model: {
      el: "Η φωτογραφία δείχνει μια ζεστή κουζίνα. Στο κέντρο μια γυναίκα μαγειρεύει: ανακατεύει το φαγητό σε μια μεγάλη κατσαρόλα πάνω στην εστία. Δίπλα της, ένα μικρό παιδί στέκεται στο τραπέζι και την κοιτάζει. Πάνω στον πάγκο υπάρχουν φρέσκα λαχανικά, ένα μαχαίρι και ένα πιάτο. Στα δεξιά διακρίνεται το ψυγείο και πιο πάνω ένα φωτεινό παράθυρο. Η κουζίνα είναι καθαρή και τακτοποιημένη. Και οι δύο φαίνονται χαρούμενοι και ήρεμοι. Μου φαίνεται ότι ετοιμάζουν το μεσημεριανό φαγητό της οικογένειας. Μου αρέσει πολύ αυτή η εικόνα, γιατί μου θυμίζει τα παιδικά μου χρόνια.",
      en: "The photo shows a warm kitchen. In the centre a woman is cooking: she is stirring the food in a big pot on the hob. Next to her, a small child stands at the table and watches her. On the counter there are fresh vegetables, a knife and a plate. On the right you can see the fridge and above it a bright window. The kitchen is clean and tidy. Both of them look happy and calm. It seems to me that they are preparing the family's lunch. I like this picture very much because it reminds me of my childhood."
    }
  },
  {
    id: "beach",
    sceneId: "beach",
    title: { el: "Στην παραλία", en: "At the beach" },
    topics: ["travel", "weather"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Πού βρίσκονται οι άνθρωποι; Τι κάνουν;",
      "Πηγαίνετε συχνά στην παραλία; Πού;",
      "Τι σας αρέσει να κάνετε στις διακοπές;",
      "Προτιμάτε θάλασσα ή βουνό; Γιατί;"
    ],
    hotspots: [
      { x: 50, y: 53, el: "η θάλασσα", en: "the sea" },
      { x: 86, y: 17, el: "ο ήλιος", en: "the sun" },
      { x: 29, y: 44, el: "η ομπρέλα", en: "the umbrella" },
      { x: 29, y: 80, el: "η πετσέτα", en: "the towel" },
      { x: 70, y: 63, el: "οι κολυμβητές", en: "the swimmers" },
      { x: 49, y: 87, el: "το παιδί", en: "the child" },
      { x: 93, y: 57, el: "το περίπτερο", en: "the kiosk" },
      { x: 10, y: 74, el: "το ψυγείο θαλασσίου", en: "the cool box" },
      { x: 56, y: 73, el: "η μπάλα", en: "the ball" }
    ],
    vocab: [
      ["η παραλία", "beach"],
      ["η άμμος", "sand"],
      ["κολυμπάω", "to swim"],
      ["κάνω ηλιοθεραπεία", "to sunbathe"],
      ["το αντηλιακό", "sunscreen"],
      ["τα γυαλιά ηλίου", "sunglasses"],
      ["το κύμα", "wave"],
      ["η ξαπλώστρα", "sun lounger"],
      ["ζεστός, -ή", "warm, hot"],
      ["δροσίζομαι", "to cool down"]
    ],
    model: {
      el: "Η εικόνα δείχνει μια όμορφη παραλία με άμμο και γαλάζια θάλασσα. Ο ήλιος λάμπει στον καθαρό ουρανό και ο καιρός είναι ζεστός. Στα αριστερά υπάρχει μια κόκκινη ομπρέλα με μια πετσέτα κάτω από αυτήν, όπου κάθεται μια γυναίκα. Στο νερό δύο άνθρωποι κολυμπούν και παίζουν με τα κύματα. Στην άμμο ένα παιδί παίζει με μια μπάλα και φαίνεται ενθουσιασμένο. Πιο πέρα υπάρχει ένα μικρό περίπτερο με νερά και παγωτά. Όλοι φαίνονται χαλαροί και χαρούμενοι. Μου φαίνεται ότι είναι καλοκαίρι και οι άνθρωποι κάνουν διακοπές. Θα ήθελα να ήμουν κι εγώ εκεί!",
      en: "The picture shows a beautiful beach with sand and blue sea. The sun is shining in the clear sky and the weather is hot. On the left there is a red umbrella with a towel under it, where a woman is sitting. In the water two people are swimming and playing with the waves. On the sand a child is playing with a ball and looks excited. Further away there is a small kiosk with water and ice creams. Everyone looks relaxed and happy. It seems to me that it is summer and people are on holiday. I would like to be there too!"
    }
  },
  {
    id: "office",
    sceneId: "office",
    title: { el: "Στο γραφείο", en: "At the office" },
    topics: ["work", "technology"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Πόσοι άνθρωποι εργάζονται εδώ και τι κάνουν;",
      "Εσείς εργάζεστε σε γραφείο; Σας αρέσει;",
      "Θα θέλατε να δουλεύετε από το σπίτι; Γιατί;",
      "Ποια είναι τα πλεονεκτήματα και τα μειονεκτήματα της δουλειάς σε γραφείο;"
    ],
    hotspots: [
      { x: 19, y: 62, el: "ο υπολογιστής", en: "the computer" },
      { x: 19, y: 80, el: "ο υπάλληλος", en: "the employee" },
      { x: 60, y: 62, el: "το γραφείο", en: "the desk" },
      { x: 65, y: 80, el: "ο συνάδελφος", en: "the colleague" },
      { x: 87, y: 90, el: "ο διευθυντής", en: "the manager" },
      { x: 75, y: 25, el: "ο πίνακας", en: "the whiteboard" },
      { x: 20, y: 25, el: "το παράθυρο", en: "the window" },
      { x: 48, y: 85, el: "το φυτό", en: "the plant" },
      { x: 33, y: 60, el: "το φλιτζάνι", en: "the cup" }
    ],
    vocab: [
      ["το γραφείο", "office; desk"],
      ["ο υπολογιστής", "computer"],
      ["η καρέκλα", "chair"],
      ["η συνάντηση", "meeting"],
      ["το έγγραφο", "document"],
      ["στέλνω email", "to send an email"],
      ["τηλεφωνώ", "to phone"],
      ["το ωράριο", "working hours"],
      ["ο συνάδελφος", "colleague"],
      ["η δουλειά από το σπίτι", "working from home"]
    ],
    model: {
      el: "Στην εικόνα βλέπω ένα σύγχρονο γραφείο με τρεις εργαζόμενους. Δύο από αυτούς κάθονται στα γραφεία τους μπροστά στους υπολογιστές και δουλεύουν. Ο ένας κρατάει ένα φλιτζάνι καφέ, ενώ ο άλλος κοιτάζει την οθόνη του. Στο βάθος στέκεται ο διευθυντής με έναν φάκελο στο χέρι. Το γραφείο είναι φωτεινό, έχει μεγάλα παράθυρα, έναν πίνακα στον τοίχο και ένα πράσινο φυτό. Όλοι φαίνονται συγκεντρωμένοι και ήσυχοι. Μου φαίνεται ότι είναι πρωί και όλοι έχουν πολλή δουλειά. Εμένα θα μου άρεσε να δουλεύω σε ένα τέτοιο γραφείο, γιατί μου αρέσει η ομαδική δουλειά.",
      en: "In the picture I see a modern office with three employees. Two of them are sitting at their desks in front of their computers and working. One is holding a cup of coffee, while the other is looking at his screen. In the background the manager is standing with a folder in his hand. The office is bright, with big windows, a board on the wall and a green plant. Everyone looks focused and quiet. It seems to me that it is morning and everyone has a lot of work. I would like to work in an office like this, because I like teamwork."
    }
  },
  {
    id: "park",
    sceneId: "park",
    title: { el: "Στο πάρκο", en: "In the park" },
    topics: ["free-time", "sports"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Τι κάνουν οι άνθρωποι στο πάρκο;",
      "Πηγαίνετε συχνά σε πάρκα; Τι κάνετε εκεί;",
      "Είναι σημαντικά τα πάρκα για τις πόλεις; Γιατί;",
      "Τι κάνετε στον ελεύθερο χρόνο σας;"
    ],
    hotspots: [
      { x: 12, y: 45, el: "τα δέντρα", en: "the trees" },
      { x: 22, y: 75, el: "το παγκάκι", en: "the bench" },
      { x: 49, y: 88, el: "οι δρομείς", en: "the runners" },
      { x: 72, y: 89, el: "τα παιδιά", en: "the children" },
      { x: 59, y: 68, el: "το σιντριβάνι", en: "the fountain" },
      { x: 90, y: 85, el: "ο σκύλος", en: "the dog" },
      { x: 60, y: 90, el: "το μονοπάτι", en: "the path" },
      { x: 81, y: 86, el: "η μπάλα", en: "the ball" }
    ],
    vocab: [
      ["το πάρκο", "park"],
      ["το δέντρο", "tree"],
      ["το γρασίδι", "grass"],
      ["το παγκάκι", "bench"],
      ["κάνω τζόκινγκ", "to go jogging"],
      ["παίζω μπάλα", "to play ball"],
      ["βγάζω βόλτα τον σκύλο", "to walk the dog"],
      ["το σιντριβάνι", "fountain"],
      ["ξεκουράζομαι", "to rest"],
      ["ο καθαρός αέρας", "fresh air"]
    ],
    model: {
      el: "Η φωτογραφία δείχνει ένα μεγάλο πάρκο μια ηλιόλουστη μέρα. Στα αριστερά βλέπω ψηλά δέντρα και ένα ξύλινο παγκάκι, όπου κάθεται μια γυναίκα και διαβάζει. Στο κέντρο δύο άνθρωποι κάνουν τζόκινγκ στο μονοπάτι, ενώ πιο πέρα υπάρχει ένα σιντριβάνι. Στα δεξιά δύο παιδιά παίζουν μπάλα στο γρασίδι και ένας σκύλος τρέχει δίπλα τους. Ο κόσμος φαίνεται χαλαρός και χαρούμενος. Μου φαίνεται ότι είναι Κυριακή απόγευμα και οι άνθρωποι απολαμβάνουν τον καθαρό αέρα. Πιστεύω ότι τα πάρκα είναι πολύ σημαντικά για τις πόλεις, γιατί μας βοηθούν να ξεκουραζόμαστε.",
      en: "The photo shows a big park on a sunny day. On the left I see tall trees and a wooden bench, where a woman is sitting and reading. In the centre two people are jogging on the path, while further along there is a fountain. On the right two children are playing ball on the grass and a dog is running beside them. People look relaxed and happy. It seems to me that it is Sunday afternoon and people are enjoying the fresh air. I believe parks are very important for cities, because they help us relax."
    }
  },
  {
    id: "restaurant",
    sceneId: "restaurant",
    title: { el: "Στο εστιατόριο", en: "At the restaurant" },
    topics: ["food", "entertainment"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Τι κάνουν ο σερβιτόρος και οι πελάτες;",
      "Σας αρέσει να τρώτε σε εστιατόρια; Πόσο συχνά;",
      "Προτιμάτε να τρώτε στο σπίτι ή έξω; Γιατί;",
      "Ποιο είναι το αγαπημένο σας ελληνικό φαγητό;"
    ],
    hotspots: [
      { x: 47, y: 66, el: "το τραπέζι", en: "the table" },
      { x: 80, y: 84, el: "ο σερβιτόρος", en: "the waiter" },
      { x: 39, y: 92, el: "οι πελάτες", en: "the customers" },
      { x: 18, y: 25, el: "το παράθυρο", en: "the window" },
      { x: 93, y: 40, el: "ο κατάλογος", en: "the menu" },
      { x: 39, y: 62, el: "το πιάτο", en: "the plate" },
      { x: 51, y: 62, el: "το ποτήρι", en: "the glass" },
      { x: 82, y: 72, el: "ο δίσκος", en: "the tray" }
    ],
    vocab: [
      ["το εστιατόριο", "restaurant"],
      ["ο σερβιτόρος", "waiter"],
      ["ο κατάλογος", "menu"],
      ["παραγγέλνω", "to order"],
      ["ο λογαριασμός", "the bill"],
      ["η μερίδα", "portion"],
      ["νόστιμος, -η", "tasty"],
      ["το φιλοδώρημα", "tip"],
      ["τραπέζι για δύο", "table for two"],
      ["η κράτηση", "reservation"]
    ],
    model: {
      el: "Στην εικόνα βλέπω ένα μικρό, ζεστό εστιατόριο. Στο κέντρο υπάρχει ένα στρωμένο τραπέζι με δύο πιάτα, ποτήρια και πετσέτες. Ένα ζευγάρι κάθεται και συζητάει, ενώ περιμένει το φαγητό του. Στα δεξιά ένας σερβιτόρος με άσπρη μπλούζα κρατάει έναν δίσκο και πηγαίνει προς το τραπέζι. Στον τοίχο κρέμεται ο κατάλογος με τα φαγητά. Το φως είναι απαλό και η ατμόσφαιρα φαίνεται ευχάριστη. Οι πελάτες χαμογελούν και δείχνουν χαλαροί. Μου φαίνεται ότι γιορτάζουν κάτι ξεχωριστό. Εγώ τρώω έξω μία ή δύο φορές τον μήνα, συνήθως σε ταβέρνα.",
      en: "In the picture I see a small, warm restaurant. In the centre there is a set table with two plates, glasses and napkins. A couple is sitting and chatting while waiting for their food. On the right a waiter in a white shirt is holding a tray and walking towards the table. On the wall hangs the menu. The light is soft and the atmosphere seems pleasant. The customers are smiling and look relaxed. It seems to me that they are celebrating something special. I eat out once or twice a month, usually at a taverna."
    }
  },
  {
    id: "classroom",
    sceneId: "classroom",
    title: { el: "Στην τάξη", en: "In the classroom" },
    topics: ["education", "daily-life"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Τι κάνουν ο δάσκαλος και οι μαθητές;",
      "Σας άρεσε το σχολείο; Γιατί;",
      "Ποιο μάθημα σας άρεσε περισσότερο;",
      "Πώς φαντάζεστε το ιδανικό σχολείο;"
    ],
    hotspots: [
      { x: 44, y: 25, el: "ο πίνακας", en: "the board" },
      { x: 45, y: 71, el: "η δασκάλα", en: "the teacher" },
      { x: 81, y: 19, el: "το ρολόι", en: "the clock" },
      { x: 15, y: 82, el: "ο μαθητής", en: "the pupil" },
      { x: 36, y: 82, el: "η μαθήτρια", en: "the pupil" },
      { x: 57, y: 82, el: "τα θρανία", en: "the desks" },
      { x: 79, y: 82, el: "οι μαθητές", en: "the pupils" },
      { x: 92, y: 55, el: "η βιβλιοθήκη", en: "the bookcase" }
    ],
    vocab: [
      ["η τάξη", "classroom; class"],
      ["ο πίνακας", "board"],
      ["το θρανίο", "school desk"],
      ["ο μαθητής", "pupil"],
      ["ο δάσκαλος", "teacher"],
      ["το βιβλίο", "book"],
      ["το τετράδιο", "notebook"],
      ["το διάλειμμα", "break"],
      ["σηκώνω το χέρι", "to raise my hand"],
      ["γράφω ασκήσεις", "to do exercises"]
    ],
    model: {
      el: "Η φωτογραφία δείχνει μια φωτεινή σχολική τάξη. Μπροστά στον πράσινο πίνακα στέκεται η δασκάλα και εξηγεί το μάθημα. Τέσσερις μαθητές κάθονται στα θρανία τους, ακούν και κρατούν βιβλία και τετράδια. Στον τοίχο υπάρχει ένα μεγάλο ρολόι και στα δεξιά μια βιβλιοθήκη με βιβλία. Η τάξη είναι καθαρή και τακτοποιημένη. Οι μαθητές φαίνονται ήσυχοι και συγκεντρωμένοι, ενώ η δασκάλα χαμογελάει. Μου φαίνεται ότι είναι η δεύτερη ώρα του μαθήματος. Θυμάμαι κι εγώ τα δικά μου σχολικά χρόνια με νοσταλγία.",
      en: "The photo shows a bright classroom. In front of the green board the teacher is standing and explaining the lesson. Four pupils are sitting at their desks, listening and holding books and notebooks. On the wall there is a big clock and on the right a bookcase with books. The classroom is clean and tidy. The pupils look quiet and focused, while the teacher is smiling. It seems to me that it is the second lesson of the day. I also remember my own school years with nostalgia."
    }
  },
  {
    id: "station",
    sceneId: "station",
    title: { el: "Στον σιδηροδρομικό σταθμό", en: "At the railway station" },
    topics: ["transport", "travel"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Πού βρίσκονται οι άνθρωποι και τι περιμένουν;",
      "Ταξιδεύετε συχνά με τρένο; Γιατί;",
      "Προτιμάτε το τρένο ή το αεροπλάνο;",
      "Τι κάνετε όταν περιμένετε σε έναν σταθμό;"
    ],
    hotspots: [
      { x: 72, y: 50, el: "το τρένο", en: "the train" },
      { x: 25, y: 25, el: "ο πίνακας αναχωρήσεων", en: "the departure board" },
      { x: 20, y: 78, el: "οι βαλίτσες", en: "the suitcases" },
      { x: 45, y: 82, el: "οι επιβάτες", en: "the passengers" },
      { x: 87, y: 19, el: "το ρολόι", en: "the clock" },
      { x: 50, y: 72, el: "η αποβάθρα", en: "the platform" },
      { x: 45, y: 72, el: "το εισιτήριο", en: "the ticket" },
      { x: 58, y: 38, el: "τα παράθυρα του τρένου", en: "the train windows" }
    ],
    vocab: [
      ["ο σταθμός", "station"],
      ["η αποβάθρα", "platform"],
      ["η αναχώρηση", "departure"],
      ["η άφιξη", "arrival"],
      ["το δρομολόγιο", "schedule"],
      ["η βαλίτσα", "suitcase"],
      ["το εισιτήριο", "ticket"],
      ["περιμένω", "to wait"],
      ["αργώ", "to be late"],
      ["η θέση", "seat"]
    ],
    model: {
      el: "Η εικόνα δείχνει μια αποβάθρα ενός σιδηροδρομικού σταθμού. Στα δεξιά βρίσκεται ένα μεγάλο ασημί τρένο, έτοιμο να αναχωρήσει. Πάνω από την αποβάθρα υπάρχει ο πίνακας με τις αναχωρήσεις και ένα μεγάλο ρολόι. Στο κέντρο δύο επιβάτες με βαλίτσες περιμένουν το τρένο τους. Ο ένας κρατάει το εισιτήριό του στο χέρι. Ο σταθμός είναι μεγάλος και καθαρός, αλλά έχει αρκετό κόσμο. Οι άνθρωποι φαίνονται ήρεμοι, αν και λίγο βιαστικοί. Μου φαίνεται ότι πηγαίνουν σε ένα ταξίδι. Εγώ προτιμώ το τρένο, γιατί βλέπω το τοπίο από το παράθυρο.",
      en: "The picture shows the platform of a railway station. On the right there is a big silver train, ready to depart. Above the platform there is the departure board and a big clock. In the centre two passengers with suitcases are waiting for their train. One of them is holding his ticket in his hand. The station is big and clean, but there are quite a lot of people. The people look calm, although a little hurried. It seems to me that they are going on a trip. I prefer the train, because I can see the landscape from the window."
    }
  },
  {
    id: "recycling",
    sceneId: "recycling",
    title: { el: "Ανακύκλωση στη γειτονιά", en: "Recycling in the neighbourhood" },
    topics: ["environment", "pollution"],
    questions: [
      "Τι βλέπετε στην εικόνα;",
      "Τι κάνει ο άνθρωπος με το μπουκάλι;",
      "Ανακυκλώνετε στο σπίτι σας; Τι υλικά;",
      "Πώς μπορούμε να μειώσουμε τα σκουπίδια;",
      "Πιστεύετε ότι οι πολίτες προσέχουν το περιβάλλον;"
    ],
    hotspots: [
      { x: 43, y: 60, el: "ο κάδος ανακύκλωσης", en: "the recycling bin" },
      { x: 55, y: 60, el: "ο πράσινος κάδος", en: "the green bin" },
      { x: 67, y: 60, el: "ο κίτρινος κάδος", en: "the yellow bin" },
      { x: 81, y: 80, el: "ο άνθρωπος", en: "the man" },
      { x: 70, y: 66, el: "το πλαστικό μπουκάλι", en: "the plastic bottle" },
      { x: 32, y: 78, el: "η τσάντα με τα σκουπίδια", en: "the rubbish bag" },
      { x: 89, y: 55, el: "το δέντρο", en: "the tree" },
      { x: 11, y: 40, el: "η πολυκατοικία", en: "the apartment building" },
      { x: 31, y: 88, el: "τα σκουπίδια", en: "the litter" }
    ],
    vocab: [
      ["η ανακύκλωση", "recycling"],
      ["ο κάδος", "bin"],
      ["πετάω", "to throw away"],
      ["το πλαστικό μπουκάλι", "plastic bottle"],
      ["το γυαλί", "glass"],
      ["το χαρτί", "paper"],
      ["το αλουμίνιο", "aluminium"],
      ["καθαρή γειτονιά", "clean neighbourhood"],
      ["η ρύπανση", "pollution"],
      ["προστατεύω το περιβάλλον", "to protect the environment"]
    ],
    model: {
      el: "Στην εικόνα βλέπω μια γειτονιά με τρεις μεγάλους κάδους: έναν μπλε για το χαρτί, έναν πράσινο και έναν κίτρινο για τα πλαστικά. Ένας άντρας στέκεται μπροστά στον μπλε κάδο και πετάει ένα πλαστικό μπουκάλι. Δίπλα του υπάρχει μια τσάντα με σκουπίδια. Στο βάθος φαίνονται μια πολυκατοικία, ένα δέντρο και λίγα σκουπίδια στον δρόμο. Ο άνθρωπος φαίνεται ήρεμος και υπεύθυνος. Μου φαίνεται ότι είναι πρωί και κάνει τη βόλτα του. Πιστεύω ότι η ανακύκλωση είναι πολύ σημαντική, γιατί βοηθάει να προστατεύουμε το περιβάλλον.",
      en: "In the picture I see a neighbourhood with three big bins: a blue one for paper, a green one and a yellow one for plastics. A man is standing in front of the blue bin and throwing away a plastic bottle. Next to him there is a bag of rubbish. In the background you can see an apartment building, a tree and a little litter in the street. The man looks calm and responsible. It seems to me that it is morning and he is on his way. I believe recycling is very important, because it helps us protect the environment."
    }
  }
];

export const PICTURE_BY_ID = Object.fromEntries(PICTURES.map((p) => [p.id, p]));

// Sentence frames that work for any photograph.
export const PICTURE_FRAMES = [
  ["Στην εικόνα βλέπω …", "In the picture I see …"],
  ["Στο κέντρο / Στα αριστερά / Στα δεξιά / Στο βάθος υπάρχει …", "In the centre / on the left / on the right / in the background there is …"],
  ["Ο άνθρωπος με τα μαύρα ρούχα …", "The person in the black clothes …"],
  ["Φοράει / Κρατάει / Κοιτάζει …", "He/she is wearing / holding / looking at …"],
  ["Φαίνεται χαρούμενος / κουρασμένος / αγχωμένος.", "He/she looks happy / tired / anxious."],
  ["Μου φαίνεται ότι …", "It seems to me that …"],
  ["Μάλλον είναι πρωί / καλοκαίρι.", "It is probably morning / summer."],
  ["Μου αρέσει αυτή η εικόνα, γιατί …", "I like this picture because …"],
  ["Εγώ προσωπικά …", "Personally, I …"]
];

// Answer structure the examiners expect in the 2nd speaking part.
export const PICTURE_STRUCTURE = [
  { el: "Τι βλέπω γενικά (χώρος, θέμα)", en: "What I see overall (place, topic)" },
  { el: "Πρόσωπα: πόσα, πού, τι φοράνε", en: "People: how many, where, what they wear" },
  { el: "Ενέργειες: τι κάνουν", en: "Actions: what they are doing" },
  { el: "Λεπτομέρειες: αντικείμενα, καιρός, ώρα", en: "Details: objects, weather, time" },
  { el: "Συναισθήματα: πώς νιώθουν", en: "Feelings: how they feel" },
  { el: "Η γνώμη μου + προσωπική εμπειρία", en: "My opinion + personal experience" }
];

export const PICTURE_HELPERS = {
  place: [
    ["στο γυμναστήριο", "at the gym"],
    ["στο σούπερ μάρκετ", "at the supermarket"],
    ["στον δρόμο", "in the street"],
    ["στο πάρκο", "in the park"],
    ["στο σπίτι / στην κουζίνα", "at home / in the kitchen"],
    ["στο εστιατόριο", "at the restaurant"],
    ["στο σχολείο", "at school"],
    ["στον σταθμό", "at the station"]
  ],
  feelings: [
    ["χαρούμενος, -η", "happy"],
    ["κουρασμένος, -η", "tired"],
    ["αγχωμένος, -η", "anxious"],
    ["ήρεμος, -η", "calm"],
    ["ενθουσιασμένος, -η", "excited"],
    ["λυπημένος, -η", "sad"],
    ["βιαστικός, -ή", "hurried"],
    ["συγκεντρωμένος, -η", "focused"]
  ]
};
