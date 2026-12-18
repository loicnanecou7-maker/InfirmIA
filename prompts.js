const INFIRMIA_PROMPTS = [
  {
    "category": "Transmissions et dossier de soins",
    "title": "Transmission ciblée",
    "text": "Tu es un assistant pour infirmier libéral. À partir de mes notes brutes ci-dessous (anonymisées), rédige une transmission ciblée claire au format Données – Actions – Résultats. Reste factuel, n'invente rien, signale ce qui manque. Notes : [colle tes notes]"
  },
  {
    "category": "Transmissions et dossier de soins",
    "title": "Synthèse de fin de tournée",
    "text": "Voici mes notes de la tournée (patients anonymisés A, B, C…) : [notes]. Fais une synthèse par patient en 3 lignes maximum : état, soins réalisés, points de vigilance pour la prochaine visite."
  },
  {
    "category": "Transmissions et dossier de soins",
    "title": "Courrier d’alerte au médecin traitant",
    "text": "Rédige un courrier court et professionnel destiné au médecin traitant pour signaler : [situation observée, sans donnée identifiante]. Contexte : [éléments cliniques utiles]. Ton neutre, faits observés, question précise à la fin. Laisse des champs [à compléter] pour l'identité."
  },
  {
    "category": "Transmissions et dossier de soins",
    "title": "Reformuler une observation",
    "text": "Reformule cette observation en langage clinique neutre, sans jugement ni interprétation : [texte]. Garde uniquement les faits observés et les propos rapportés entre guillemets."
  },
  {
    "category": "Transmissions et dossier de soins",
    "title": "Transmission pour un remplaçant",
    "text": "Je pars en congés. Crée une fiche de passation pour mon remplaçant à partir de ces informations anonymisées : [liste des patients et soins]. Organise par jour, ordre de tournée, points d'attention, contacts utiles à compléter."
  },
  {
    "category": "Éducation et communication avec les patients",
    "title": "Fiche explicative en langage simple",
    "text": "Crée une fiche d'information pour un patient sur : [sujet, ex. surveillance de la glycémie]. Phrases courtes, niveau lecture facile, 5 points maximum, une liste « Quand prévenir mon infirmier ou mon médecin ». Termine par : « Ces conseils ne remplacent pas l'avis de votre équipe soignante. »"
  },
  {
    "category": "Éducation et communication avec les patients",
    "title": "Consignes après un soin",
    "text": "Rédige des consignes simples pour un patient après : [type de soin, ex. pansement]. Utilise les consignes que je te donne : [mes consignes validées]. Mets en forme avec des puces et un encadré « À surveiller »."
  },
  {
    "category": "Éducation et communication avec les patients",
    "title": "Questions-réponses pour proche aidant",
    "text": "Je dois rassurer le proche aidant d'un patient en situation de [situation générale]. Écris 8 questions fréquentes avec des réponses bienveillantes et simples, sans diagnostic ni promesse. Précise quand contacter l'équipe soignante."
  },
  {
    "category": "Éducation et communication avec les patients",
    "title": "Prévention des chutes à domicile",
    "text": "Crée une check-list illustrée en texte pour prévenir les chutes à domicile d'une personne âgée : pièces à vérifier, aménagements simples, bons réflexes. Langage chaleureux, 12 points maximum."
  },
  {
    "category": "Éducation et communication avec les patients",
    "title": "Reformuler un message difficile",
    "text": "Je dois annoncer à un patient que [ex. mes horaires de passage changent / un soin sera décalé]. Écris une version courte, claire, empathique, sans jargon, à lire à l'oral ou à envoyer par SMS."
  },
  {
    "category": "Éducation et communication avec les patients",
    "title": "Rappel de rendez-vous par SMS",
    "text": "Écris 5 modèles de SMS de rappel de soin, de 160 caractères maximum, polis et neutres, sans aucune information de santé dans le texte. Variables : [prénom], [jour], [heure]."
  },
  {
    "category": "Gestion du cabinet et administratif",
    "title": "Relance de facturation",
    "text": "Rédige un email de relance poli et ferme pour un paiement en attente de : [ex. participation du patient, mutuelle]. Étapes : rappel cordial, montant [X €], date [date], échéance de réponse [date]. Trois niveaux : 1er rappel, 2e rappel, dernier avis."
  },
  {
    "category": "Gestion du cabinet et administratif",
    "title": "Réponse à une réclamation",
    "text": "Un patient ou un proche a fait cette réclamation : [texte anonymisé]. Rédige une réponse calme et professionnelle : reconnaissance du ressenti, rappel des faits, proposition concrète, aucune justification excessive. Ne reconnais pas de faute sans que je valide."
  },
  {
    "category": "Gestion du cabinet et administratif",
    "title": "Organisation de tournée",
    "text": "Organise ma tournée du [jour] avec ces contraintes : [liste anonymisée des soins avec horaires imposés, durées, zones]. Propose l'ordre le plus logique, signale les conflits d'horaire et les temps de trajet à vérifier."
  },
  {
    "category": "Gestion du cabinet et administratif",
    "title": "Check-lists de tournée",
    "text": "Crée une check-list de début de journée (matériel, véhicule, documents) et une check-list de fin de journée (transmissions, facturation, réapprovisionnement). Format cases à cocher, 10 points maximum chacune."
  },
  {
    "category": "Gestion du cabinet et administratif",
    "title": "Procédure interne de cabinet",
    "text": "À partir des règles que je te donne : [mes règles validées], rédige une procédure interne claire pour [ex. gestion des déchets de soins, remplacement]. Format : objectif, responsable, étapes, points de contrôle. Ne rajoute aucune règle réglementaire de ton côté."
  },
  {
    "category": "Gestion du cabinet et administratif",
    "title": "Questions de vérification de cotation",
    "text": "Je veux vérifier ma cotation pour : [description anonymisée des soins]. Ne donne pas de cotation définitive. Liste les questions à vérifier dans la NGAP en vigueur et les éléments à contrôler dans l'ordonnance."
  },
  {
    "category": "Gestion du cabinet et administratif",
    "title": "Points à vérifier sur une ordonnance",
    "text": "Voici le texte d'une ordonnance anonymisée : [texte]. Liste les éléments à vérifier avant de commencer les soins (mentions, durée, renouvellement, précisions manquantes). Ne propose aucune modification de traitement."
  },
  {
    "category": "Communication professionnelle et carrière",
    "title": "Annonce de recherche de remplaçant",
    "text": "Rédige une annonce attractive pour trouver un remplaçant infirmier libéral. Infos : [secteur, période, rétrocession, type de tournée]. Ton chaleureux, 150 mots maximum, appel à l'action clair."
  },
  {
    "category": "Communication professionnelle et carrière",
    "title": "Présentation à un nouveau médecin",
    "text": "Écris un message de présentation à un médecin du secteur pour proposer une collaboration. Infos : [mon cabinet, horaires, zones, spécificités]. 120 mots, ton respectueux et direct."
  },
  {
    "category": "Communication professionnelle et carrière",
    "title": "Fiche Google Business",
    "text": "Rédige la description de mon cabinet infirmier pour ma fiche Google : [ville, soins proposés, horaires]. 750 caractères maximum, mots-clés locaux naturels, sans promesse médicale."
  },
  {
    "category": "Communication professionnelle et carrière",
    "title": "Post réseaux sociaux",
    "text": "Crée 5 idées de posts LinkedIn ou Facebook pour un cabinet infirmier : prévention, vie du cabinet, conseils généraux. Aucun cas patient. Pour chaque idée : accroche, texte de 80 mots, appel à l'action."
  },
  {
    "category": "Communication professionnelle et carrière",
    "title": "CV et lettre pour un poste",
    "text": "Aide-moi à rédiger un CV et une lettre de motivation pour : [poste, ex. infirmier coordinateur, IPA]. Mon parcours : [résumé]. Met en valeur les compétences transférables. Une page chacun."
  },
  {
    "category": "Communication professionnelle et carrière",
    "title": "Demande de financement de formation",
    "text": "Rédige une lettre de demande de financement pour la formation : [intitulé]. Objectifs : [mes objectifs]. Arguments : bénéfice pour mes patients, compétences ciblées, calendrier. Ton formel, une page."
  },
  {
    "category": "Formation et montée en compétences",
    "title": "Fiche de révision",
    "text": "Crée une fiche de révision sur : [sujet]. Format : définition, points clés, erreurs fréquentes, mini-schéma en texte. Précise que je dois vérifier les recommandations officielles à jour avant toute application."
  },
  {
    "category": "Formation et montée en compétences",
    "title": "Quiz d’entraînement",
    "text": "Crée un quiz de 10 questions à choix multiples sur : [sujet]. Donne les réponses et une explication courte à la fin. Ajoute en fin de quiz : « À vérifier avec les recommandations en vigueur »."
  },
  {
    "category": "Formation et montée en compétences",
    "title": "Analyse de pratique",
    "text": "Aide-moi à analyser une situation de soins vécue (anonymisée) : [récit]. Pose-moi 8 questions de réflexion sur le contexte, mes décisions, les alternatives et ce que je retiens, sans porter de jugement."
  },
  {
    "category": "Formation et montée en compétences",
    "title": "Plan de mémoire ou de projet",
    "text": "Aide-moi à structurer un mémoire ou un projet sur : [thème]. Propose une problématique, un plan en 3 parties, des questions de recherche et des pistes de sources à vérifier moi-même."
  },
  {
    "category": "Organisation et équilibre personnel",
    "title": "Planning de semaine",
    "text": "À partir de mes contraintes : [tournées, astreintes, vie perso], propose une semaine équilibrée avec des plages de repos protégées, du temps administratif et des marges de sécurité. Présente en tableau."
  },
  {
    "category": "Organisation et équilibre personnel",
    "title": "Débrief après une journée difficile",
    "text": "Je viens de vivre une journée éprouvante. Aide-moi à poser les choses : pose-moi 5 questions simples pour mettre des mots sur ce qui s'est passé, puis propose 3 actions concrètes pour récupérer ce soir. Rappelle-moi que parler à un collègue ou un professionnel est utile si cela dure."
  }
];
