// Données INS/MV v3 (source : https://insmv.altay.fr). Format des tables de pouvoirs :
// catégories séparées par « ; », « ~ » = chaque entrée couvre 2 résultats de d666,
// « Libellé| » = préfixe ajouté aux entrées. L'ordre suit les résultats 111 à 666.
const DATA = {
  reg: { // règles de création grade 0 ; pv = facteur PV (règle maison : Force x facteur)
    ange:  { c: 20, t: 8,  pv: 3, sch: [[[3,3],"w0"], [[3,2,2],"w1"]] },
    demon: { c: 18, t: 12, pv: 2, sch: [[[3,3,3],"w0"], [[3,3,2,2],"w1"]] }
  },
  // Pouvoirs des anges (d666)
  pa: "Prise,Coup de poing,Attaques multiples,Membre blindé,Esquive acrobatique,Assommer;" +
    "~Éclair,Trait de lumière,Attaque sonique,Jet d’eau bénite,Jet d’eau du robinet,Attaque télékinétique;" +
    "~Charme,Sommeil,Faiblesse,Peur,Paralysie,Calme;" +
    "Absorption de volonté,Absorption de force,Absorption d’amour,Absorption de gentillesse,Absorption de colère,Absorption du Mal;" +
    "Bénédiction|guérison de maladies,fertilité,rajeunissement,guérison de folies,guérison de phobies,beauté;" +
    "~Armure corporelle,Immunité aux maladies et aux poisons,Immunité au feu,Immunité au froid,Régénération,Anaérobiose;" +
    "~Volonté supranormale,Non-détection,Multiplication,Boomerang,Immunité,Conversion mentale;" +
    "Couverture|président d’organisation humanitaire,médecin,prêtre,vedette de cinéma,scientifique,sportif professionnel;" +
    "Augmentation temporaire|de force,de volonté,de perception,d’agilité,de précision,d’apparence;" +
    "~Champ de force,Couche de glace,Champ électrique,Champ magnétique,Rebond,Conversion physique;" +
    "~Invisibilité,Caméléon,Forme gazeuse,Électricité,Réduction,Polymorphie;" +
    "~Détection du Mal,Psychométrie,Détection des créatures invisibles,Détection du futur proche,Détection du danger,Détection du mensonge;" +
    "~Télépathie,Dialogue mental,Lire les pensées,Lire les sentiments,Rêve,Contrôle des animaux;" +
    "~Téléportation,Vol,Bond,Vitesse,Passe-muraille,Déplacement temporel;" +
    "Talent|physique,artistique,scientifique,de communication,de ruse,de combat;" +
    "Augmentation permanente|de force,de volonté,de perception,d’agilité,de précision,d’apparence;" +
    "Arme de contact bénite,Arme à distance bénite,Arme de contact mobile,Arme à distance mobile,Armure bénite,Relique sacrée;" +
    "Objet magique|croix,bracelet,rameau d’olivier,perle,diadème,anneau;" +
    "Planque|château,école,immeuble,armée du salut,laboratoire,église;" +
    "Lieu de réunion|monument historique,ambassade,parc,musée,petite maison,salle de concert;" +
    "Organisme international|Greenpeace,O.M.S.,O.N.U.,U.N.I.C.E.F.,INTERPOL,Scouts d’Europe;" +
    "Signe de richesse|restaurant,hôtel,université,casino,station balnéaire,boutique de luxe;" +
    "Serviteur de Dieu|détective privé,hacker,avocat,comptable,lieutenant de police,paparazzi;" +
    "~Soldats de Dieu|enquêteur,section légère,section multirôle,section lourde,équipe de soutien,véhicule blindé;" +
    "Groupe affilié|miliciens,service d’ordre,skinheads,commando anti-IVG,police municipale,royalistes;" +
    "Contact|commissaire de police,procureur,politicien,journaliste,militaire,présentateur T.V.",
  // Pouvoirs des démons (d666)
  pd: "~Dents,Langue,Griffes,Pattes,Queues,Cornes;" +
    "~Jet de flammes,Jet de glace,Jet d’énergie,Onde de choc,Attaque télékinétique,Jet d’acide;" +
    "Charme,Sommeil,Faiblesse,Peur,Paralysie,Cauchemar;" +
    "Absorption de volonté,Absorption de force,Absorption d’énergie sexuelle,Absorption de douleur,Absorption de violence,Absorption d’apparence;" +
    "~Malédiction|maladie,stérilité,vieillissement,folie,phobie,laideur;" +
    "~Attaque au contact|poison,maladie,choc électrique,éventration,étouffement,douleur;" +
    "Armure corporelle,Immunité aux maladies et aux poisons,Immunité au feu,Immunité au froid,Régénération,Anaérobiose;" +
    "Volonté supranormale,Non-détection,Multiplication,Boomerang,Immunité,Conversion mentale;" +
    "Couverture|chef d’entreprise,rock-star,présentateur T.V.,vedette de cinéma,politicien,sportif professionnel;" +
    "Augmentation temporaire|de force,de volonté,de perception,d’agilité,de précision,d’apparence;" +
    "~Champ de force,Couche de glace,Tourbillon de feu,Champ magnétique,Rebond,Conversion physique;" +
    "~Invisibilité,Caméléon,Forme gazeuse,Liquéfaction,Réduction,Polymorphie;" +
    "~Détection du Bien,Détection des ennemis,Détection des créatures invisibles,Détection du futur proche,Détection du danger,Détection de la vérité;" +
    "~Télépathie,Dialogue mental,Lire les pensées,Lire les sentiments,Dialogue multiple,Contrôle des animaux;" +
    "Téléportation,Vol,Bond,Vitesse,Déphasage,Déplacement temporel;" +
    "Talent|physique,artistique,scientifique,de communication,de ruse,de combat;" +
    "Augmentation permanente|de force,de volonté,de perception,d’agilité,de précision,d’apparence;" +
    "Arme de contact maudite,Arme à distance maudite,Arme de contact mobile,Arme à distance mobile,Armure maudite,Relique impie;" +
    "Objet magique|croix,sceptre,crâne,chevalière,dague de sacrifice,médaille en forme de pentacle;" +
    "Planque|morgue,cimetière,immeuble,hôpital,laboratoire,église;" +
    "Lieu de réunion|caverne,catacombes,égouts,métro,squat,hangar;" +
    "Signe de richesse|yacht,chevaux de course,voiture de course,jet privé,île déserte,résidence secondaire;" +
    "Propriété|restaurant,hôtel,industrie,boîte de nuit,casino,boutique de luxe;" +
    "Morts vivants|zombies,vampire,squelettes,momie,goules,fantômes;" +
    "Familier animalier|rat,chat,serpent,araignée,corbeau,gecko;" +
    "Familier humanoïde|majordome,trasher,grosse brute,punk,tueur psychopathe,call-girl;" +
    "Familier objet|peluche,poupon,diablotin,voiture,maison,pot de Slime;" +
    "Contact|Démon,Prince-Démon,politicien,mafioso,avocat,hacker",
  // Limitations (d66 : 11 à 66)
  la: "Sens éliminé,Membre coupé,Cicatrice,Gras,Restriction vestimentaire,Tic,Aura,Couleur de la peau,Couleur des cheveux,Couleur des yeux,Ailes,Asexué," +
    "Paranoïa,Mythomane,Mégalomanie,Monomaniaque,Schizophrénie,Kleptomanie,Peur des cadavres,Peur des monstres,Peur des armes blanches,Peur de la nuit,Peur des espaces fermés,Peur de la technologie," +
    "Interdit (acte sexuel),Interdit (nourriture),Interdit (sommeil),Interdit (musique),Interdit (armes à distance),Intégrisme,Paresse,Lâcheté,Luxure,Gourmandise,Accès de colère,Besoin de tuer",
  ld: "État cadavérique,Membre coupé,Cicatrice,Dandy,Ancienne mode,Tic,Odeur suspecte,Couleur de la peau,Cornes,Couleur des yeux,Ailes,Queue," +
    "Paranoïa,Pyromane,Mégalomanie,Monomaniaque,Tueur psychopathe,Kleptomanie,Peur des croix,Peur des enfants,Peur des armes à feu,Peur de la lumière,Peur des grands espaces,Peur de la technologie," +
    "Besoin de sang,Besoin d’acte sexuel,Besoin de douleur,Besoin de violence,Besoin de jeunesse,Besoin de perversion,Loyauté,Gentillesse,Pitié,Timidité,Naïveté,Sous le regard d’Andromalius",
  // Talents : catégorie|nom:caractéristique associée
  tal: "ph|Acrobatie:AG,Grimper:AG,Nage:FO,Course:FO,Moto:PE,Voiture:PE,Camion:PE,Hélicoptère:PR,Survie:PE;" +
    "ar|Danse:AG,Peinture:PE,Sculpture:PR,Chant:PE,Comédie:VO,Instrument:PR;" +
    "sc|Médecine:VO,Chimie:VO,Mécanique:VO,Électronique:VO,Informatique:VO;" +
    "co|Baratin:AP,Discussion:VO,Tactique:AP,Stratégie:VO,Séduction:AP,Langue étrangère:VO,Savoir-faire:AP;" +
    "ru|Discrétion:PE,Crochetage:PR,Manipulation:AG;" +
    "cb|Arme de poing:PE,Arme d’épaule:PR,Arme lourde:FO,Esquive:AG,Lancer:PR,Arme de contact:AG,Arme de contact lourde:FO,Corps à corps:AG",
  // Supérieurs : t = table 1d6 des pouvoirs privilégiés (le 6e est le pouvoir propre), r = récupération des PP,
  // x = description du pouvoir propre (résumé et caractéristiques ; texte complet sur le wiki)
  sup: [
    { n: "Alain", c: "ange", t: "Bénédiction (fertilité),Calme,Couverture (président d’organisation humanitaire),Organisme international (O.M.S.),Organisme international (U.N.I.C.E.F.),Abondance", r: "+1 par heure passée en pleine campagne ; +1 par heure en présence d’au moins dix animaux de ferme", x: { n: "Abondance", i: "mental · 1 PP · force (automatique) · 2 m", d: "Nourrit (niveau × 5) personnes pendant 72 heures avec une nourriture spirituelle qui contient pourtant toutes les protéines nécessaires." } },
    { n: "Ange", c: "ange", t: "Coup de poing,Volonté supranormale,Non-détection,Régénération,Déplacement temporel,Attaque mentale", r: "+1 par point de pouvoir qu’un ange vous offre (simple contact du donneur)", x: { n: "Attaque mentale", i: "mental · 5 PP par attaque · volonté (défense : volonté) · 20 m", d: "Attaque mentale à distance : si le conflit psychique réussit, la victime perd (RU × 2) PP, transformés en dommages sans armure ; inutile contre qui n’a plus de PP ; (niveau) attaques par tour." } },
    { n: "Blandine", c: "ange", t: "Sommeil,Lire les sentiments,Non-détection,Lire les pensées,Rêve,Rêve divin", r: "+1 par 4 h de sommeil", x: { n: "Rêve divin", i: "mental · 10 PP · volonté (défense : volonté, malus de 2 colonnes) · 1 km", d: "Lit puis modifie à loisir la mémoire d’un dormeur (une heure, après conflit psychique) ; sont exclus les convictions, les souvenirs antérieurs à (niveau × 2) ans, phobies, folies et traumatismes ; changements définitifs ; un échec réveille le patient." } },
    { n: "Christophe", c: "ange", t: "Sommeil,Réduction,Polymorphie,Dialogue mental,Bond,Chance", r: "+1 par 4 h de repos dans un magasin de jouets ; +1 par 2 h de jeu (dans le jeu)", x: { n: "Chance", i: "mental, unique · 0 PP · volonté (automatique) · personnel", d: "Une fois par heure de jeu réelle, permet de refaire un jet de dé de son choix, de n’importe quel type." } },
    { n: "Daniel", c: "ange", t: "Peur,Paralysie,Armure corporelle,Passe-muraille,Groupe affilié (skinheads),Chair en pierre", r: "+1 par 2 h de repos dans une mine ou une carrière ; +1 par heure de prière dans une église de construction antique", x: { n: "Chair en pierre", i: "mental · 6 PP · volonté (défense : force) · vue", d: "Pétrifie un adversaire (conflit psychique réussi) pendant (niveau × 10) minutes ; il doit ensuite réussir un jet de force moyen par seconde pour se libérer ; il garde ses pouvoirs mentaux." } },
    { n: "Didier", c: "ange", t: "Télépathie,Dialogue mental,Rêve,Talent (de communication),Serviteur de Dieu (paparazzi),Message officiel", r: "+3 par message officiel délivré ; +1 par 3 h d’antenne (télévision ou radio)", x: { n: "Message officiel", i: "mental, unique · 0 PP · volonté (automatique) · portée illimitée", d: "Délivre n’importe quel message par le canal de son choix ; un destinataire angélique est sûr qu’il vient d’un ange et n’a pas été modifié, sans garantie contre l’interception." } },
    { n: "Dominique", c: "ange", t: "Peur,Invisibilité,Psychométrie,Détection du mensonge,Lire les pensées,Jugement", r: "+1 par créature maléfique tuée ; +1 par heure de plaidoirie dans un tribunal", x: { n: "Jugement", i: "mental · 5 PP · volonté (automatique) · portée illimitée", d: "Invoque le jugement de Dieu : si la victime est coupable, une épée lumineuse apparaît et agit comme une arme de contact mobile de puissance +(niveau + 2), sans bonus de précision, jusqu’à la mort du coupable ou de l’utilisateur." } },
    { n: "Emmanuel", c: "ange", t: "Immunité,Polymorphie,Détection du danger,Lire les pensées,Talent (de ruse),Apparence démoniaque", r: "+2 par démon détruit ; +1 par familier détruit", x: { n: "Apparence démoniaque", i: "mental · 1 PP toutes les 10 min · apparence (automatique) · personnel", d: "Diffuse l’aura d’une créature maléfique de même PP que lui ; le niveau fixe qui est dupé : mort-vivant (1), + familier (2), + démon (3-4), + avatar de Prince-Démon (5), + Prince-Démon (6)." } },
    { n: "Francis", c: "ange", t: "Calme,Détection du mensonge,Lire les pensées,Talent (de communication),Contact (politicien),Alliance", r: "+1 par conflit stoppé ou évité (dispute), +2 (pugilat), +3 (combat), +10 (guerre)", x: { n: "Alliance", i: "mental · 2 PP · volonté (défense : volonté) · vue", d: "Réconcilie deux personnes (une seule en vue) ; les deux résistent et le meilleur jet compte ; modificateurs en colonnes (chef d’armée en guerre −3, conflit récent +1, ancien +2, victime de Discorde −2)." } },
    { n: "Guy", c: "ange", t: "Bénédiction (guérison de maladies),Bénédiction (guérison de folies),Bénédiction (guérison de phobies),Immunité aux maladies et aux poisons,Régénération,Guérison", r: "+1 par personne soignée d’une blessure, +2 d’une maladie, +3 d’un poison", x: { n: "Guérison", i: "mental · 1 PP · volonté (automatique) · contact", d: "Rend (niveau) points de force perdus par PP à un patient touché ; guérit aussi un empoisonnement pour 2 PP (3 PP si le poison est artificiel) ; ne fonctionne pas sur l’utilisateur." } },
    { n: "Janus", c: "ange", t: "Charme,Non-détection,Rebond,Forme gazeuse,Passe-muraille,Ouverture", r: "+1 par heure de prière entouré de richesses (au moins 15 000 €)", x: { n: "Ouverture", i: "physique · 0 PP · précision (automatique) · contact", d: "Ouvre toute serrure mécanique ou électronique ; le niveau fixe la complexité, de la mécanique simple (1-2) à la reconnaissance vocale ou digitale (6)." } },
    { n: "Jean", c: "ange", t: "Éclair,Rebond,Champ magnétique,Électricité,Signe de richesse (université),Générateur", r: "+2 par heure de repos branché sur une centrale électrique ; +1 par 2 h branché sur une prise ; +1 par heure sous l’orage sur un relief", x: { n: "Générateur", i: "physique · 2 PP · force (défense : corps à corps, esquive) · contact", d: "Se transforme une seconde en générateur de haute puissance (puissance = niveau, qui sert aussi à toucher) ; la victime est sonnée (RU − sa force) secondes ; 1 PP par minute fournit l’équivalent de 9 V." } },
    { n: "Jean-Luc", c: "ange", t: "Armure corporelle,Champ de force,Rebond,Champ magnétique,Conversion physique,Sacrifice ultime", r: "+1 par personne sauvée d’une mort certaine ; +2 par membre du groupe sauvé", x: { n: "Sacrifice ultime", i: "mental · 1 PP par seconde · force (automatique) · vue", d: "Accorde à la personne de son choix une protection de (niveau × 2) points ; tout dommage qui la dépasse est infligé à l’utilisateur, qui peut résister avec ses propres protections." } },
    { n: "Jordi", c: "ange", t: "Augmentation temporaire (de force),Augmentation temporaire (d’agilité),Caméléon,Détection du danger,Contrôle des animaux,Appel des animaux", r: "+1 par heure de repos près d’au moins trois animaux (taille d’une souris) ; +1 par heure près d’au moins douze gros animaux (taille d’un lapin)", x: { n: "Appel des animaux", i: "mental, unique · 2 PP · apparence (automatique) · personnel", d: "Attire (niveau + 10 + 1d6) animaux d’un type au choix présents dans un rayon de 200 m, qui arrivent en 2 minutes ; ils ne sont pas contrôlés mais restent bienveillants envers l’utilisateur." } },
    { n: "Joseph", c: "ange", t: "Peur,Détection du Mal,Psychométrie,Détection du mensonge,Lire les pensées,Torture", r: "+1 par 2 h d’interrogatoire ; +1 par hérétique démasqué (humain qui feint de suivre les préceptes de Dieu)", x: { n: "Torture", i: "mental · 3 PP · volonté (défense : volonté) · contact", d: "Fait parler une victime touchée (attachée ou volontaire) : si le conflit psychique réussit, elle répond à RU questions sans rien cacher ; sinon elle perd 1 point de force et ne dit rien." } },
    { n: "Laurent", c: "ange", t: "Absorption de colère,Armure corporelle,Volonté supranormale,Arme de contact bénite,Soldats de Dieu (section lourde),Juste-lame de Laurent", r: "+1 par créature du Mal tuée ; +1 par 2 h de repos dans une armurerie", x: { n: "Juste-lame de Laurent", i: "mental · 3 PP · volonté (automatique) · contact", d: "Donne à une épée (magique ou non) un tranchant divin : sa puissance augmente de 5 pendant (niveau) minutes." } },
    { n: "Marc", c: "ange", t: "Calme,Détection du mensonge,Lire les pensées,Lire les sentiments,Talent (de communication),Contrat divin" },
    { n: "Michel", c: "ange", t: "Attaques multiples,Trait de lumière,Armure corporelle,Champ de force,Talent (de combat),Maîtrise" },
    { n: "Novalis", c: "ange", t: "Bénédiction (rajeunissement),Bénédiction (beauté),Calme,Lire les sentiments,Rêve,Pollen" },
    { n: "Walther", c: "ange", t: "Jet d’eau bénite,Paralysie,Volonté supranormale,Augmentation temporaire (de volonté),Charme,Exorcisme" },
    { n: "Yves", c: "ange", t: "Bénédiction (guérison de folies),Bénédiction (guérison de phobies),Calme,Volonté supranormale,Télépathie,Philosophie" },
    { n: "Abalam", c: "demon", t: "Peur,Absorption de volonté,Malédiction (folie),Volonté supranormale,Lire les sentiments,Camisole", r: "+1 par 2 h entouré d’au moins deux malades mentaux ; +1 par 6 h de sommeil en camisole de force", x: { n: "Camisole", i: "mental · 5 PP · volonté (défense : volonté) · vue", d: "Rend la victime totalement folle pendant RU minutes, avec une maladie mentale grave au choix du démon (folie meurtrière ou suicidaire, paranoïa, pyromanie…)." } },
    { n: "Andrealphus", c: "demon", t: "Charme,Absorption d’énergie sexuelle,Malédiction (stérilité),Polymorphie,Lire les sentiments,Orgasme mortel", r: "+1 par demi-heure d’acte sexuel", x: { n: "Orgasme mortel", i: "mental · 3 PP · apparence (défense : force) · contact", d: "Tue une personne avec qui il a un rapport sexuel : conflit psychique, un jet réussi inflige RU × 2 points de dommage ; la mort passe pour une crise cardiaque." } },
    { n: "Andromalius", c: "demon", t: "Invisibilité,Détection du futur proche,Détection de la vérité,Lire les pensées,Lire les sentiments,Humanité", r: "+1 toutes les 24 h (en plus de la récupération normale) ; +1 par démon renégat démasqué et éliminé", x: { n: "Humanité", i: "mental, permanent · 0 PP · volonté (automatique) · personnel", d: "Le démon passe pour un humain, physiquement et mentalement ; aucun pouvoir de niveau inférieur ou égal à son score d’Humanité ne détecte la supercherie." } },
    { n: "Asmodée", c: "demon", t: "Volonté supranormale,Couverture (présentateur T.V.),Détection de la vérité,Talent (scientifique),Propriété (casino),Pari stupide", r: "+1 par 3 h de jeu en temps fictif ; +1 par heure de jeu en temps réel", x: { n: "Pari stupide", i: "mental · 3 PP · volonté (défense : volonté) · vue", d: "Lance un pari magique (« pas chiche ! ») qui agit comme un charme : la victime tente de le gagner jusqu’à (niveau) fois ; si elle y parvient, elle est immunisée 10 ans." } },
    { n: "Baal", c: "demon", t: "Griffes,Queues,Cornes,Jet de flammes,Armure corporelle,Art de combat", r: "+1 par adversaire tué (créature contre laquelle le démon combat ; le massacre d’innocents ne compte pas)", x: { n: "Art de combat", i: "physique · 1 PP par attaque au-delà de 2 · agilité (automatique) · personnel", d: "Permet d’attaquer (niveau + 1) fois par seconde, chaque attaque devant employer une arme ou un pouvoir différent, mental ou physique." } },
    { n: "Baalberith", c: "demon", t: "Couverture (présentateur T.V.),Télépathie,Dialogue mental,Téléportation,Talent (de communication),Message officiel", r: "+3 par message officiel délivré ; +1 par 6 h de sommeil", x: { n: "Message officiel", i: "mental, unique · 0 PP · volonté (automatique) · portée illimitée", d: "Délivre n’importe quel message par le canal de son choix ; un destinataire démoniaque est sûr qu’il vient d’un démon et n’a pas été modifié, sans garantie contre l’interception." } },
    { n: "Beleth", c: "demon", t: "Sommeil,Absorption de volonté,Malédiction (phobie),Dialogue mental,Cauchemar,Cauchemar mortel", r: "+1 par 6 h de sommeil", x: { n: "Cauchemar mortel", i: "mental · 3 PP · volonté (défense : volonté) · portée variable", d: "Hante le sommeil d’une personne déjà vue, à moins de (niveau × 100) m ; si le jet réussit, elle se réveille avec RU points de dommage ; la victime peut résister." } },
    { n: "Belial", c: "demon", t: "Cornes,Jet de flammes,Attaque au contact (douleur),Immunité au feu,Tourbillon de feu,Incendie", r: "+1 par heure à plus de 120 °C ; +1 par heure de repos au-dessus de 50 °C (+2 au-dessus de 120 °C) ; +1 par cinq humains carbonisés (immunité au feu requise pour la chaleur)", x: { n: "Incendie", i: "physique · 2 PP · force (automatique) · personnel", d: "Enflamme tout ce qui peut brûler dans un rayon de (niveau + 2) m ; aucun dommage la première seconde, puis selon la chaleur et les fumées toxiques." } },
    { n: "Bifrons", c: "demon", t: "Attaque au contact (poison),Peur,Morts vivants (zombies),Morts vivants (squelettes),Morts vivants (goules),Résurrection", r: "+1 par dizaine d’humains tués ; +1 par humain transformé en mort-vivant", x: { n: "Résurrection", i: "mental · 4 PP · volonté (défense : volonté) · portée 10 m", d: "Transforme en zombie un humain qu’il vient de tuer (moins d’une minute) ; le zombie « vit » RU jours, avec volonté, apparence et agilité réduites à 1." } },
    { n: "Caym", c: "demon", t: "Griffes,Attaque au contact (poison),Vol,Contrôle des animaux,Arme à distance maudite,Transformation", r: "+1 par animal tué (au moins de la taille d’une souris), +2 s’il est de la taille d’un cheval", x: { n: "Transformation", i: "physique · 1 PP · volonté (automatique) · personnel", d: "Se change en l’animal de son choix pendant (niveau) heures par PP, sans gagner les pouvoirs de la bête." } },
    { n: "Crocell", c: "demon", t: "Jet de glace,Paralysie,Attaque au contact (douleur),Immunité au froid,Couche de glace,Froid", r: "+1 par heure sous −20 °C ; +1 par heure de repos sous 0 °C (+2 sous −20 °C) ; +1 par humain congelé", x: { n: "Froid", i: "physique · 1 PP par heure · force · rayon de 10 m", d: "Abaisse la température alentour de RU × 10 °C ; la sphère de froid suit le démon." } },
    { n: "Furfur", c: "demon", t: "Griffes,Absorption de violence,Armure corporelle,Couverture (rock-star),Bond,Suicide", r: "+3 par humain tué lors d’un concert ; +1 par 4 h de repos en écoutant du métal", x: { n: "Suicide", i: "mental · 8 PP · volonté (défense : volonté) · vue", d: "Hypnotise un humain pour lui implanter l’ordre de se suicider, exécuté au plus tard RU jours plus tard ; la victime peut résister." } },
    { n: "Gaziel", c: "demon", t: "Onde de choc,Anaérobiose,Forme gazeuse,Contrôle des animaux,Morts vivants (zombies),Séisme", r: "+3 par 3 h de sommeil sous terre ; +1 par 2 h entièrement entouré de terre (anaérobiose conseillée)", x: { n: "Séisme", i: "physique · 3 PP · force · portée variable", d: "Endommage les bâtiments dans un rayon de niveau × 10 m ; ne vise pas les êtres vivants ; échec fréquent." } },
    { n: "Haagenti", c: "demon", t: "Dents,Rebond,Lire les pensées,Bond,Talent (de ruse),Goinfrerie", r: "+1 par 10 kg de nourriture avalée ; +1 par 100 kg de matière (goinfrerie conseillée)", x: { n: "Goinfrerie", i: "physique · 1 PP · force · personnel (défense : corps à corps, armes de contact, esquive)", d: "Avale (niveau) kg de matière par minute ; utilisable en attaque (+5) ; le pouvoir Dents sert à broyer les matériaux durs." } },
    { n: "Kobal", c: "demon", t: "Invisibilité,Polymorphie,Cauchemar,Vol,Bond,Gag absurde", r: "+1 par blague qui fait rire le MJ ; +1 par gag débile aux dépens d’un PJ", x: { n: "Gag absurde", i: "mental · 1 PP par personne · volonté (défense : volonté) · vue", d: "Crée une illusion de dessin animé pendant RU secondes sur autant de victimes que voulu ; effet humoristique, évanouissement ou peur au maximum." } },
    { n: "Kronos", c: "demon", t: "Malédiction (vieillissement),Régénération,Anaérobiose,Détection du futur proche,Déplacement temporel,Projection temporelle", r: "+1 par 6 h passées à écouter passer le temps (horloge parlante, réveil)", x: { n: "Projection temporelle", i: "mental · 10 PP · volonté (défense : volonté) · 2 m", d: "Envoie l’adversaire ailleurs dans le temps et l’espace : il est perdu et rejoint le monde des morts 1d66 jours plus tard ; jet de volonté pour résister." } },
    { n: "Malphas", c: "demon", t: "Polymorphie,Détection de la vérité,Télépathie,Lire les pensées,Lire les sentiments,Discorde", r: "+1 par conflit (verbal ou non) déclenché", x: { n: "Discorde", i: "mental · 2 PP · volonté (défense : volonté) · vue", d: "Sème la discorde entre deux personnes (une seule en vue) ; selon le niveau : séparation, dispute, pugilat ou combat ; durée donnée par le RU." } },
    { n: "Malthus", c: "demon", t: "Malédiction (maladie),Attaque au contact (maladie),Immunité aux maladies et aux poisons,Liquéfaction,Planque (hôpital),Infection", r: "+2 par victime tuée par maladie ; +1 par heure de repos dans un foyer d’infection (immunité conseillée)", x: { n: "Infection", i: "physique · coût variable · force (défense : force) · contact", d: "Infecte de la nourriture (100 kg par PP) ou de l’eau (10 000 l par PP) avec les effets d’une maladie de même niveau, jusqu’à décontamination." } },
    { n: "Mammon", c: "demon", t: "Absorption de volonté,Couverture (chef d’entreprise),Détection de la vérité,Talent (de communication),Propriété (industrie),Corruption", r: "+1 par X heures de sommeil, X dépendant du salaire mensuel (de 12 h sous 10 000 F à 2 h au-delà de 10 millions)", x: { n: "Corruption", i: "mental · 1 PP · volonté (défense : volonté) · vue", d: "Rend vénal n’importe quel humain ; somme minimale = (10 − RU) × 1 000 F, modulée par la gravité de la demande." } },
    { n: "Morax", c: "demon", t: "Volonté supranormale,Augmentation temporaire (de précision),Télépathie,Dialogue mental,Talent (artistique),Oeuvre d’art", r: "+1 par 3 h passées à créer", x: { n: "Oeuvre d’art", i: "physique, unique · coût double du pouvoir lié · précision (automatique) · contact", d: "Relie un pouvoir du démon à une œuvre d’art ; le premier humain qui la comprend (jet de volonté difficile) en subit l’effet." } },
    { n: "Nog", c: "demon", t: "Sommeil,Absorption de volonté,Lire les pensées,Cauchemar,Talent (de ruse),Glandage", r: "+3 par nuit de sommeil (8 h)", x: { n: "Glandage", i: "mental · 5 PP · volonté (défense : volonté) · personnel", d: "Fait cesser toute activité fatigante dans un rayon de 50 m pendant (niveau) heures (combattre compte) ; le démon y est sujet aussi." } },
    { n: "Nybbas", c: "demon", t: "Sommeil,Couverture (présentateur T.V.),Polymorphie,Détection de la vérité,Talent (de communication),Message subliminal", r: "+1 par 3 h de télévision ; +1 par 6 h de radio", x: { n: "Message subliminal", i: "mental, unique · coût double du pouvoir lié · volonté (automatique) · contact", d: "Lie un pouvoir à une œuvre audiovisuelle ; le premier humain qui la comprend (jet de volonté moyen) est affecté ; plusieurs victimes possibles en payant plus de PP." } },
    { n: "Ouikka", c: "demon", t: "Onde de choc,Invisibilité,Détection du danger,Téléportation,Vol,Disparition", r: "+2 par dizaine de personnes tuées dans un attentat organisé ; +1 par personne prise en otage au moins une journée", x: { n: "Disparition", i: "mental, unique · 1 PP par objet · volonté (automatique) · contact", d: "Fait disparaître une arme ou un objet de moins de 100 kg dans un univers parallèle (1 h maximum, 5 objets) et le fait réapparaître gratuitement." } },
    { n: "Samigina", c: "demon", t: "Dents,Charme,Forme gazeuse,Vol,Morts vivants (vampire),Baiser vampirique", r: "+1 par 6 h de sommeil dans un cercueil", x: { n: "Baiser vampirique", i: "physique · 0 PP · force · contact", d: "Puise l’énergie vitale d’une victime volontaire ou charmée : +RU PP pour le démon, −1 point de force définitif pour la victime (mort à 0)." } },
    { n: "Scox", c: "demon", t: "Charme,Télépathie,Dialogue mental,Familier humanoïde (majordome),Absorption de volonté,Possession", r: "+1 par heure de prière avec 20 humains", x: { n: "Possession", i: "mental · 1 PP (perdu définitivement) · volonté · vue", d: "Fait entrer l’âme d’un démon mineur (12 points de caractéristiques, 4 de talents, 1 pouvoir) dans un humain volontaire." } },
    { n: "Shaytan", c: "demon", t: "Absorption d’apparence,Malédiction (vieillissement),Malédiction (laideur),Attaque au contact (douleur),Armure corporelle,Décrépitude", r: "+1 par personne enlaidie ou défigurée (hors décrépitude)", x: { n: "Décrépitude", i: "mental · 5 PP · volonté (défense : volonté) · vue", d: "Rend la victime laide et vieille (laideur + vieillissement) pendant RU jours ; effet visuel seulement ; jet de résistance possible." } },
    { n: "Uphir", c: "demon", t: "Jet d’acide,Attaque au contact (douleur),Immunité aux maladies et aux poisons,Liquéfaction,Propriété (industrie),Vengeance toxique", r: "+1 par 4 h de sommeil dans une poubelle pleine ; +1 par heure dans un bain de produit toxique (immunité aux poisons conseillée)", x: { n: "Vengeance toxique", i: "physique · 1 PP · force (défense : esquive) · 3 m", d: "Le sang devient acide : à chaque point de force perdu (et 1 PP), jet d’acide (+6) sur une cible à moins de 3 m ; ne se soigne qu’à 1 point de force par 24 h." } },
    { n: "Valefor", c: "demon", t: "Invisibilité,Caméléon,Détection du danger,Bond,Talent (de ruse),Ouverture", r: "+1 par 1 000 F d’objets volés", x: { n: "Ouverture", i: "physique · 0 PP · précision (automatique) · contact", d: "Ouvre toute serrure mécanique ou électronique ; le niveau fixe la complexité, de la serrure simple à la reconnaissance vocale ou digitale." } },
    { n: "Vapula", c: "demon", t: "Jet d’énergie,Attaque au contact (douleur),Champ de force,Arme à distance mobile,Familier objet (voiture),Invention", r: "+1 par 6 h dans un laboratoire ou une usine ; +1 par 3 h de sommeil sur place", x: { n: "Invention", i: "physique, permanent, unique · 0 PP · précision (automatique) · contact", d: "Procure un objet technologique doté de 2 pouvoirs tirés au 2d6 et de 6 PP, qui se rechargent à raison de 1 par 24 h." } },
    { n: "Vephar", c: "demon", t: "Queues,Attaque au contact (poison),Armure corporelle,Liquéfaction,Détection des ennemis,Vie subaquatique", r: "+1 par 2 h dans une étendue d’eau ; +1 par heure en eau courante ; +2 par heure en eau de mer", x: { n: "Vie subaquatique", i: "physique, permanent, unique · 0 PP · force (automatique) · personnel", d: "Permet d’agir, respirer et vivre sous l’eau, même dans les grandes profondeurs (poumons et branchies)." } }
  ],
  // Profils d'après tes archétypes. b = caractéristiques types dans l'ordre FO VO PE AG PR AP
  // (« charisme » = Apparence) ; poids de tirage = 1 + (b-1)/2, soit de 1 à 3.
  // a = camps autorisés (a = anges, d = démons), p / s = talents principaux / secondaires,
  // w = poids des schémas de niveaux (w0 = concentré, w1 = réparti), pw = pouvoirs favorisés (table du supérieur).
  prof: {
    baroudeur: { n: "Baroudeur", b: [2,2,3,2,2,1], a: "a", w: [.5,.5],
      p: "Corps à corps,Esquive,Course,Survie", s: "Nage,Grimper,Lancer,Langue étrangère,Moto,Voiture,Camion",
      pw: /Détection|Régénération|Immunité|Vol|Bond|Vitesse|Armure/, m: ["guide de montagne", "routier", "marin", "reporter de guerre", "vagabond"] },
    sauvage: { n: "Sauvage", b: [3,1,3,2,2,1], a: "d", w: [.6,.4],
      p: "Corps à corps,Arme de contact lourde,Esquive,Survie", s: "Course,Grimper,Nage,Discrétion,Lancer",
      pw: /Dents|Griffes|Cornes|Pattes|Queues|Attaque|Régénération|Armure/, m: ["chasseur", "boucher", "ouvrier forestier", "sans-abri", "gardien de chenil"] },
    filou: { n: "Filou", b: [1,1,2,4,3,1], a: "ad", w: [.5,.5],
      p: "Discrétion,Crochetage,Esquive,Manipulation", s: "Acrobatie,Grimper,Lancer,Baratin,Voiture",
      pw: /Invisib|Caméléon|Non-détection|Passe-muraille|Téléportation|Réduction/, m: ["cambrioleur", "pickpocket", "escroc", "coursier", "serveur"] },
    charmeur: { n: "Charmeur", b: [1,2,1,2,1,5], a: "ad", w: [.5,.5],
      p: "Baratin,Discussion,Séduction", s: "Savoir-faire,Comédie,Danse,Langue étrangère",
      pw: /Charme|Couverture|Lire|Télépathie|Humanité/, m: ["danseur", "serveur de bar", "vendeur", "comédien", "organisateur de soirées"] },
    corrupteur: { n: "Corrupteur", b: [1,4,1,2,1,3], a: "d", w: [.5,.5],
      p: "Baratin,Discussion,Stratégie", s: "Séduction,Savoir-faire,Langue étrangère,Discrétion",
      pw: /Charme|Lire|Rêve|Cauchemar|Malédiction|Télépathie|Contrôle|Humanité/, m: ["avocat d’affaires", "lobbyiste", "conseiller en communication", "banquier", "recruteur"] },
    erudit: { n: "Érudit", b: [1,5,2,1,1,2], a: "ad", w: [.3,.7],
      p: "Discussion,Médecine,Langue étrangère", s: "Informatique,Électronique,Chimie,Mécanique,Peinture,Sculpture",
      pw: /Détection|Psychométrie|Télépathie|Lire|Dialogue|Talent|Rêve/, m: ["bibliothécaire", "chercheur", "professeur", "archiviste", "médecin"] },
    martial: { n: "Martial", b: [3,1,2,3,2,1], a: "ad", w: [.5,.5],
      p: "Arme de contact,Arme de poing,Arme d’épaule,Corps à corps,Esquive", s: "Lancer,Course,Tactique,Stratégie",
      pw: /Attaque|Armure|Champ|Trait|Maîtrise|combat|Coup|Éclair|Jet/, m: ["militaire", "videur", "boxeur", "garde du corps", "policier"] },
    violent: { n: "Violent", b: [4,1,2,3,1,1], a: "ad", w: [.6,.4],
      p: "Corps à corps,Arme de contact lourde,Arme lourde,Esquive", s: "Lancer,Course,Grimper,Discrétion",
      pw: /Attaque|Dents|Griffes|Cornes|Jet|Armure|Coup|Assommer|Éclair/, m: ["docker", "ouvrier du bâtiment", "hooligan", "videur", "boucher"] },
    missionnaire: { n: "Missionnaire", b: [1,3,1,1,1,5], a: "ad", w: [.4,.6],
      p: "Baratin,Discussion,Langue étrangère", s: "Séduction,Stratégie,Savoir-faire",
      pw: /Charme|Calme|Bénédiction|Rêve|Télépathie|Contrôle|Couverture|Humanité/, m: ["prêtre", "militant associatif", "enseignant", "bénévole", "journaliste"] },
    inquisiteur: { n: "Inquisiteur", b: [1,5,1,1,1,3], a: "ad", w: [.5,.5],
      p: "Discussion,Baratin,Séduction", s: "Discrétion,Stratégie,Tactique,Langue étrangère,Informatique",
      pw: /Détection|Lire|Peur|Paralysie|Absorption|Champ|Trait|Faiblesse/, m: ["juge", "commissaire", "inspecteur du travail", "auditeur", "directeur des ressources humaines"] }
  },
  id: {
    pre: ["Camille", "Julien", "Sophie", "Karim", "Élodie", "Marc", "Nadia", "Antoine", "Inès", "Thomas", "Léa", "Yann"],
    nom: ["Martin", "Bernard", "Dubois", "Moreau", "Laurent", "Girard", "Roux", "Benali", "Fontaine", "Lambert", "Mercier", "Nguyen"],
    rue: ["rue Voltaire", "avenue Jean Jaurès", "rue des Lilas", "boulevard Gambetta", "impasse du Moulin", "rue Victor Hugo", "place de la République"],
    ville: ["Lyon", "Lille", "Orléans", "Rennes", "Toulouse", "Nantes", "Strasbourg", "Marseille"],
    taille: ["petit", "de taille moyenne", "grand"], corps: ["mince", "bien bâti", "massif", "voûté"],
    cheveux: ["bruns", "noirs", "blonds", "roux", "grisonnants", "rasés"], yeux: ["marron", "bleus", "verts", "gris", "noisette"],
    signe: ["une cicatrice au sourcil", "un tatouage sur l’avant-bras", "des lunettes rondes", "une montre ancienne", "un regard fuyant", "une voix grave", "aucun signe particulier"]
  }
};
