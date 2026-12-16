// Built-in French version of the default entries of brand.ts, by list and id.
// A French text typed in the admin area replaces them; a field whose English
// text was changed in the admin area is shown in English until it is translated.

type Translations = Record<string, Record<string, Record<string, string | string[]>>>;

export const BRAND_FR: Translations = {
  styles: {
    'knotless-box-braids': { name: "Box braids sans nœud", description: "Des box braids légères commencées sans nœud à la racine, douces pour le cuir chevelu.", imageAlt: "Box braids sans nœud : photo à venir" },
    'bohemian-braids': { name: "Tresses bohèmes", description: "Des box braids avec des mèches bouclées laissées libres pour un look bohème et doux.", imageAlt: "Tresses bohèmes : photo à venir" },
    'goddess-braids': { name: "Goddess braids", description: "Des tresses épaisses et en relief aux pointes bouclées, coiffées hautes ou lâchées.", imageAlt: "Goddess braids : photo à venir" },
    'cornrows-stitch-braids': { name: "Cornrows & stitch braids", description: "Des tresses nettes plaquées sur le cuir chevelu, en lignes droites ou en motifs sur mesure.", imageAlt: "Cornrows & stitch braids : photo à venir" },
    'feed-in-braids': { name: "Feed-in braids", description: "Des tresses qui commencent fines et s’épaississent, pour un rendu naturel.", imageAlt: "Feed-in braids : photo à venir" },
    'locs-retwist': { name: "Locks & retwist", description: "Création de locks, retwist et coiffage pour des locks saines et nettes.", imageAlt: "Locks & retwist : photo à venir" },
    'twists': { name: "Twists", description: "Twists sénégalaises, passion ou Marley, dans toutes les longueurs.", imageAlt: "Twists : photo à venir" },
    'weave-extensions': { name: "Tissage & extensions", description: "Tissages cousus et extensions pour plus de longueur et de volume.", imageAlt: "Tissage & extensions : photo à venir" },
    'hair-rebond': { name: "Rebond (lissage)", description: "Un lissage qui rend les cheveux lisses et soyeux pendant des mois.", imageAlt: "Rebond (lissage) : photo à venir" },
    'keratin-treatment': { name: "Soin à la kératine", description: "Discipline les frisottis et apporte de la brillance tout en gardant le mouvement naturel.", imageAlt: "Soin à la kératine : photo à venir" },
    'brazilian-blowout': { name: "Brushing brésilien", description: "Un soin lissant pour des cheveux plus doux et plus faciles à coiffer.", imageAlt: "Brushing brésilien : photo à venir" },
    'digital-perm': { name: "Permanente digitale", description: "Des boucles et ondulations souples et rebondies, au rendu naturel.", imageAlt: "Permanente digitale : photo à venir" },
    'volume-perm': { name: "Permanente volume", description: "Redonne du volume aux cheveux plats dès la racine, pour longtemps.", imageAlt: "Permanente volume : photo à venir" },
    'korean-layered-cut': { name: "Coupe dégradée coréenne", description: "Des dégradés doux qui encadrent le visage, à la coréenne.", imageAlt: "Coupe dégradée coréenne : photo à venir" },
    'curtain-bangs': { name: "Frange rideau", description: "Une frange séparée au milieu qui encadre le visage.", imageAlt: "Frange rideau : photo à venir" },
    'mens-two-block-cut': { name: "Coupe two-block homme", description: "Côtés courts et dessus plus long, la coupe K-style classique.", imageAlt: "Coupe two-block homme : photo à venir" },
  },
  videos: {
    'gel-extensions': { title: 'Extensions en gel' },
    'chrome-finish': { title: 'Finition chrome amande' },
    'makeup-kit': { title: 'Notre kit maquillage' },
    'nail-artistry': { title: 'L’art des ongles' },
  },
  trust: {
    products: { topLabel: 'PRODUITS', bottomLabel: 'DE QUALITÉ' },
    stylists: { topLabel: 'EXPERTS', bottomLabel: 'PROFESSIONNELS' },
    hygiene: { topLabel: 'HYGIÈNE', bottomLabel: '& SÉCURITÉ' },
    craft: { topLabel: 'SAVOIR-FAIRE', bottomLabel: 'AFRICAIN & PHILIPPIN' },
    clients: { bottomLabel: 'CLIENTS RAVIS' },
  },
  showcase: {
    'hair-styling': {
      shortTitleTop: 'SOINS',
      shortTitleBottom: '& COIFFURE',
      imageAlt: 'Coloration, gloss et soins réparateurs au salon AFROPINAS',
    },
    'african-braids': {
      shortTitleTop: 'COIFFURES',
      shortTitleBottom: 'AFRICAINES',
      imageAlt: 'Tresses sans nœuds soignées réalisées chez AFROPINAS',
    },
    'filipino-asian': {
      shortTitleTop: 'COIFFURES',
      shortTitleBottom: 'PHILIPPINES & ASIE',
      imageAlt: 'Cheveux longs lisses et brillants coiffés chez AFROPINAS',
    },
    'makeup-beauty': {
      shortTitleTop: 'MAQUILLAGE',
      shortTitleBottom: '& BEAUTÉ',
      imageAlt: 'Maquillage éditorial de luxe chez AFROPINAS',
    },
    'nail-art': {
      shortTitleTop: 'NAIL ART',
      shortTitleBottom: '& EXTENSIONS',
      imageAlt: 'Ongles sculptés bordeaux et chrome doré champagne',
    },
    'body-spa': {
      shortTitleTop: 'SPA CORPS',
      shortTitleBottom: '& VISAGE',
      imageAlt: 'Massage spa à la bougie et gommage botanique du corps',
    },
    'barber-studio': {
      shortTitleTop: 'BARBIER &',
      shortTitleBottom: 'STUDIO PHOTO',
      imageAlt: 'Dégradés précis et soins de barbe au barbier AFROPINAS',
    },
  },
  branches: {
    pasig: {
      name: 'AFROPINAS, salon phare',
      address: 'ACM Building, rez-de-chaussée, De Castro, Pasig',
      specialty: 'Salon complet, coiffures africaines, ongles, maquillage, spa et studio photo',
      availabilityNote: 'Sur rendez-vous ou sans rendez-vous',
    },
    taguig: {
      specialty: 'Dégradés précis, soins de barbe, tresses et coiffure homme',
      availabilityNote: 'Sur rendez-vous ou sans rendez-vous',
    },
  },
  metrics: {
    clients: { label: 'Clients ravis' },
    disciplines: { label: 'Disciplines' },
    pillars: { label: 'Univers' },
    branches: { label: 'Studios à Manille' },
    satisfaction: { label: 'Soins sur mesure' },
  },
  testimonials: {
    'review-1': {
      quote:
        'Les meilleures tresses sans nœuds que j’ai eues à Manille. Raies nettes, aucune tension, et le salon de Pasig est calme et raffiné du début à la fin.',
      service: 'Coiffures africaines · Pasig',
    },
    'review-2': {
      quote:
        'Le dégradé et la taille de barbe les plus nets de Taguig. Les barbiers prennent leur temps et maîtrisent les cheveux afro sans effort.',
      service: 'Barbier · Taguig',
    },
    'review-3': {
      quote:
        'Maquillage d’anniversaire, ongles en gel sculptés et portrait en studio en un seul après-midi. Passer directement de la coiffure au studio photo, c’était parfait.',
      service: 'Maquillage, ongles et studio · Pasig',
    },
    'review-4': {
      quote:
        'Leur gommage et leur soin du visage ont complètement transformé ma peau. Lumière des bougies, praticiennes attentives et accueil vraiment apaisant.',
      service: 'Spa et soin du visage · Pasig',
    },
    'review-5': {
      quote:
        'Une qualité constante à chaque visite, que j’amène ma compagne pour ses ongles ou que je prenne une coupe rapide avant un shooting.',
      service: 'Coupe et ongles · Taguig',
    },
    'review-6': {
      quote:
        'Enfin une maison de beauté aux Philippines qui célèbre à la fois l’héritage capillaire africain et les finitions des salons de luxe modernes.',
      service: 'Coloration et coiffure · Pasig',
    },
  },
  services: {
    'full-body-massage': {
      title: 'Massage du corps entier',
      category: 'Massage',
      eyebrow: 'Détend tout le corps',
      description: 'Un massage complet, de la tête aux pieds, qui libère les tensions et détend tout le corps.',
      craftFocus: ['1 heure · ₱600', '1 h 30 · ₱900', '2 heures · ₱1,100 (remise)'],
      branchNote: 'Salon phare de Pasig',
      duration: '1 à 2 h',
      imageAlt: 'Massage du corps entier au spa AFROPINAS',
    },
    'swedish-massage': {
      title: 'Massage suédois',
      category: 'Massage',
      eyebrow: 'Doux et relaxant',
      description: 'De longs mouvements fluides et une pression douce pour une détente profonde et une meilleure circulation.',
      craftFocus: ['1 heure · ₱700', '1 h 30 · ₱1,000', '2 heures · ₱1,300 (remise)'],
      branchNote: 'Salon phare de Pasig',
      duration: '1 à 2 h',
      imageAlt: 'Massage suédois au spa AFROPINAS',
    },
    'deep-tissue-massage': {
      title: 'Massage profond',
      category: 'Massage',
      eyebrow: 'Soulage les tensions musculaires profondes',
      description: 'Une pression lente et ferme sur les muscles profonds pour dénouer les nœuds et les tensions qui durent.',
      craftFocus: ['1 heure · ₱700', '1 h 30 · ₱1,000', '2 heures · ₱1,300 (remise)'],
      branchNote: 'Salon phare de Pasig',
      duration: '1 à 2 h',
      imageAlt: 'Massage profond au spa AFROPINAS',
    },
    'sports-massage': {
      title: 'Massage sportif',
      category: 'Massage',
      eyebrow: 'Pour les corps actifs et les sportifs',
      description: 'Un travail ciblé sur les muscles sollicités, pour récupérer plus vite et bouger plus librement.',
      craftFocus: ['1 heure · ₱1,000', '1 h 30 · ₱1,500', '2 heures · ₱2,000'],
      branchNote: 'Salon phare de Pasig',
      duration: '1 à 2 h',
      imageAlt: 'Massage sportif au spa AFROPINAS',
    },
    'hot-stone-massage': {
      title: 'Massage aux pierres chaudes',
      category: 'Massage',
      eyebrow: 'Chaleur apaisante, détente profonde',
      description: 'Des pierres lisses et chaudes posées et glissées sur le corps pour faire fondre les tensions.',
      craftFocus: ['1 heure · ₱700', '1 h 30 · ₱1,000', '2 heures · ₱1,300'],
      branchNote: 'Salon phare de Pasig',
      duration: '1 à 2 h',
      imageAlt: 'Massage aux pierres chaudes au spa AFROPINAS',
    },
    'aromatherapy-massage': {
      title: 'Massage aromathérapie',
      category: 'Massage',
      eyebrow: 'Le toucher qui apaise, aux huiles naturelles',
      description: 'Un massage relaxant aux huiles essentielles naturelles pour calmer l’esprit et apaiser le corps.',
      craftFocus: ['1 heure · ₱700', '1 h 30 · ₱1,000', '2 heures · ₱1,300'],
      branchNote: 'Salon phare de Pasig',
      duration: '1 à 2 h',
      imageAlt: 'Massage aromathérapie au spa AFROPINAS',
    },
    'thai-massage': {
      title: 'Massage thaï',
      category: 'Massage',
      eyebrow: 'Étirements, équilibre et énergie',
      description: 'Des étirements accompagnés et des pressions rythmées pour retrouver souplesse, équilibre et énergie.',
      craftFocus: ['1 heure · ₱700', '1 h 30 · ₱1,000', '2 heures · ₱1,300'],
      branchNote: 'Salon phare de Pasig',
      duration: '1 à 2 h',
      imageAlt: 'Massage thaï au spa AFROPINAS',
    },
    'foot-massage': {
      title: 'Massage des pieds',
      category: 'Massage',
      eyebrow: 'Soulage les pieds fatigués',
      description: 'Un massage apaisant des pieds et du bas des jambes pour soulager les pieds fatigués et lourds.',
      craftFocus: ['1 heure · ₱500', '1 h 30 · ₱750', '2 heures · ₱1,000'],
      branchNote: 'Salon phare de Pasig',
      duration: '1 à 2 h',
      imageAlt: 'Massage des pieds au spa AFROPINAS',
    },
    'haircuts-hairstyling': {
      title: 'Barbier et soin de la barbe',
      category: 'Cheveux & barbier',
      eyebrow: 'Dégradés, tapers et barbe',
      description:
        'Dégradés nets, tapers propres et barbe sculptée, adaptés à la texture de vos cheveux et à la forme de votre tête, au barbier de Taguig et au salon de Pasig.',
      craftFocus: [
        'Dégradés, tapers et contours au rasoir',
        'Taille, finitions de barbe et serviette chaude',
        'Coupes homme classiques, coupes enfant et finitions aux ciseaux',
      ],
      branchNote: 'Salon de Pasig et barbier de Taguig',
      imageAlt: 'Dégradé sur mesure et soin de barbe au barbier AFROPINAS',
    },
    'african-hairstyles': {
      title: 'Coiffures africaines',
      category: 'Cheveux & barbier',
      eyebrow: 'Tresses protectrices et art des cheveux texturés',
      description:
        'Tresses authentiques et coiffures protectrices aux raies géométriques nettes, à la tension maîtrisée et aux finitions raffinées, sur cheveux naturels ou avec rajouts.',
      craftFocus: [
        'Box braids sans nœuds, tresses bohèmes et goddess braids',
        'Nattes collées précises, stitch braids et feed-in',
        'Entretien des locks, twists, tissages et extensions invisibles',
        'Coupes, lissages soyeux et brushings pour cheveux naturels et texturés',
      ],
      branchNote: 'Salon de Pasig et barbier de Taguig',
      imageAlt: 'Coiffeuse réalisant des tresses sans nœuds chez AFROPINAS',
      group: 'Coiffures',
      variantLabel: 'Africaines',
    },
    'filipino-asian-hairstyles': {
      title: 'Coiffures philippines et asiatiques',
      category: 'Cheveux & barbier',
      eyebrow: 'Lissage, kératine, permanente et coupes asiatiques',
      description:
        'Des techniques de lissage, de permanente et de coupe pensées pour les cheveux philippins et asiatiques : finitions lisses et brillantes, ondulations naturelles et coupes modernes qui gardent leur forme.',
      craftFocus: [
        'Rebonding, lissage à la kératine et Brazilian blowout',
        'Permanente digitale, ondulations douces et permanente volume',
        'Coupes coréennes et asiatiques, dégradés, franges et two-block homme',
        'Brushings, hair spa et coiffage du quotidien',
      ],
      branchNote: 'Salon de Pasig et barbier de Taguig',
      imageAlt: 'Cheveux longs lisses et brillants coiffés chez AFROPINAS',
      group: 'Coiffures',
      variantLabel: 'Philippines et asiatiques',
    },
    'hair-color-treatments': {
      title: 'Coloration et soins',
      category: 'Cheveux & barbier',
      eyebrow: 'Couleurs nuancées et soins réparateurs',
      description:
        'Couleur formulée sur mesure, associée à des soins profonds et des rituels pour le cuir chevelu, qui préservent l’éclat, l’élasticité et la force des cheveux texturés comme lisses.',
      craftFocus: [
        'Colorations riches, gloss et reflets nuancés',
        'Reconstruction protéinée et masques hydratants',
        'Détox apaisante du cuir chevelu et soin définition des boucles',
      ],
      branchNote: 'Salon phare de Pasig',
      imageAlt: 'Coiffeuse appliquant un gloss couleur miel et bronze chez AFROPINAS',
    },
    nails: {
      title: 'Ongles',
      category: 'Beauté & ongles',
      eyebrow: 'Extensions sculptées et gel',
      description:
        'Soin minutieux des cuticules, renforcement des ongles et finitions brillantes, des nudes intemporels aux tons velours profonds et aux touches de chrome doré.',
      craftFocus: [
        'Extensions en gel souple, acrylique sculpté et gainage naturel',
        'Nail art sur mesure, effet œil-de-chat et touches chromées',
        'Manucure et pédicure spa réparatrices',
      ],
      branchNote: 'Salon phare de Pasig',
      imageAlt: 'Ongles amande sculptés bordeaux et doré champagne chez AFROPINAS',
    },
    'makeup-beauty': {
      title: 'Maquillage et beauté',
      category: 'Beauté & ongles',
      eyebrow: 'Teint parfait et maquillage d’événement',
      description:
        'Maquillage éditorial, de mariée ou de soirée, pensé pour sublimer chaque carnation et chaque sous-ton avec un éclat lumineux, parfait devant l’objectif.',
      craftFocus: [
        'Teint mat ou lumineux assorti à toutes les carnations',
        'Mise en beauté de mariée, tapis rouge et éditoriale',
        'Restructuration des sourcils et pose de cils sur mesure',
      ],
      branchNote: 'Salon phare de Pasig',
      imageAlt: 'Maquillage éditorial de luxe aux reflets dorés',
    },
    'body-scrub-massage': {
      title: 'Gommage et massage',
      category: 'Bien-être & studio',
      eyebrow: 'Exfoliation botanique et soins du corps',
      description:
        'Des rituels spa sans précipitation, qui associent exfoliation botanique parfumée et massage apaisant du corps entier pour dénouer les tensions et adoucir la peau.',
      craftFocus: [
        'Massage relaxant du corps entier et massage profond ciblé',
        'Gommages botaniques pour une peau éclatante',
        'Rituels à l’huile chaude parfumée dans des cabines paisibles',
      ],
      branchNote: 'Salon phare de Pasig',
      imageAlt: 'Massage du dos aux huiles à la bougie et gommage botanique',
    },
    'facial-treatment': {
      title: 'Soin du visage',
      category: 'Bien-être & studio',
      eyebrow: 'Rituels éclat et hydratation',
      description:
        'Des soins du visage personnalisés : purification douce, nutrition de la barrière cutanée et drainage apaisant, pour une peau équilibrée et reposée.',
      craftFocus: [
        'Nettoyage profond des pores et exfoliation douce',
        'Masques hydratants apaisants et sérums réparateurs',
        'Massage relaxant du visage pour un éclat naturel',
      ],
      branchNote: 'Salon phare de Pasig',
      imageAlt: 'Soin du visage à la bougie dans l’espace bien-être AFROPINAS',
    },
    'photography-studio': {
      title: 'Photo et studio',
      category: 'Bien-être & studio',
      eyebrow: 'Séances portrait éditoriales sur place',
      description:
        'Passez directement du fauteuil de coiffure à notre studio éclairé pour des portraits beauté contrastés, des séances d’image personnelle et des lookbooks de mode.',
      craftFocus: [
        'Séances portrait beauté, mode et lifestyle',
        'Pose guidée et éclairage studio doré champagne',
        'Shootings juste après la mise en beauté, pour vos événements',
      ],
      branchNote: 'Salon phare de Pasig',
      imageAlt: 'Studio photo AFROPINAS à la lumière chaude',
    },
  },
  products: {
    'revitalize-hair-serum': {
      name: 'Élixir soin cheveux et cuir chevelu',
      category: 'Cheveux & cuir chevelu',
      subtitle: 'Sérum de salon et masque hydratant intense',
      description:
        'Élixir capillaire et masque hydratant sélectionnés par le salon pour garder les cheveux texturés et coiffés doux, faciles à coiffer et nourris entre deux rendez-vous.',
      keyNotes: ['Cuir chevelu', 'Hydratation quotidienne', 'Cheveux naturels et coiffés'],
      branchAvailability: 'Sur demande à Pasig et Taguig',
      imageAlt: 'Flacon de sérum noir mat et doré et pot de masque hydratant',
    },
    'braid-sheen-edge-kit': {
      name: 'Brume brillance tresses et gel contours',
      category: 'Tresses & coiffage',
      subtitle: 'Soin des coiffures protectrices et foulard en satin',
      description:
        'Pommade légère pour les contours, associée à une brume de finition pour tresses et à un foulard en satin, pour garder des coiffures protectrices nettes à la maison.',
      keyNotes: ['Contours', 'Soin protecteur', 'Foulard en satin'],
      branchAvailability: 'Sur demande à Pasig et Taguig',
      imageAlt: 'Spray brillance pour tresses, pot de gel contours et foulard en satin noir sur marbre sombre',
    },
    'gentleman-beard-ritual': {
      name: 'Huile à barbe et baume sculptant signature',
      category: 'Barbe & rasage',
      subtitle: 'Huile soin, baume et brosse à barbe',
      description:
        'Trio du barbier : huile soin pour la barbe, baume sculptant et brosse à poils fermes, pour une barbe nette au quotidien.',
      keyNotes: ['Soin de la barbe', 'Contours nets', 'Entretien quotidien'],
      branchAvailability: 'Sur demande à Taguig et Pasig',
      imageAlt: 'Flacon d’huile à barbe noir et or, boîte de baume et brosse en bois',
    },
    'botanical-body-scrub-serum': {
      name: 'Rituel gommage corps et éclat du visage',
      category: 'Peau & corps',
      subtitle: 'Gommage corps, sérum visage et beurre corporel',
      description:
        'Coffret spa à la maison inspiré des gommages et soins du visage AFROPINAS, qui associe exfoliation douce et hydratation riche.',
      keyNotes: ['Exfoliation du corps', 'Soin du visage', 'Hydratation riche'],
      branchAvailability: 'Sur demande au salon de Pasig',
      imageAlt: 'Pot de gommage corps noir et or, sérum visage et beurre corporel fouetté',
    },
    'color-lock-gloss-care': {
      name: 'Gloss soin couleur et brume soyeuse',
      category: 'Cheveux & cuir chevelu',
      subtitle: 'Soin après coloration et coiffage',
      description:
        'Pensé pour prolonger les colorations et brushings du salon, il aide à garder une texture lisse et une brillance soignée au quotidien.',
      keyNotes: ['Soin couleur', 'Fini lisse', 'Coiffage de salon'],
      branchAvailability: 'Sur demande au salon de Pasig',
      imageAlt: 'Gloss couleur de salon et rituel de soin protecteur',
    },
    'cuticle-velvet-nail-care': {
      name: 'Élixir soin cuticules et mains',
      category: 'Peau & corps',
      subtitle: 'Nutrition des cuticules et routine ongles',
      description:
        'Huile soin légère et soin des mains pour des cuticules nettes et une manucure ou des extensions qui durent.',
      keyNotes: ['Cuticules', 'Entretien de la manucure', 'Fini lisse'],
      branchAvailability: 'Sur demande au salon de Pasig',
      imageAlt: 'Ongles amande brillants soignés avec l’élixir pour cuticules',
    },
    'makeup-foundations': {
      name: 'Fonds de teint professionnels',
      category: 'Maquillage',
      subtitle: 'Fonds de teint Estée Lauder Double Wear et NARS',
      description: 'Les fonds de teint liquides longue tenue de notre studio maquillage, dans un large choix de teintes pour toutes les carnations. Nos artistes vous aident à trouver la vôtre.',
      keyNotes: ['Longue tenue', 'Large choix de teintes', 'Teinte sur mesure'],
      imageAlt: 'Flacons de fond de teint Estée Lauder Double Wear et NARS sur la table maquillage AFROPINAS',
    },
    'makeup-eyeshadow-palettes': {
      name: 'Palettes de fards à paupières',
      category: 'Maquillage',
      subtitle: 'Too Faced Born This Way The Natural Nudes et palette e.l.f.',
      description: 'Des nudes chauds pour le quotidien et des couleurs vives pour le maquillage éditorial et les événements.',
      keyNotes: ['Tons nude', 'Couleurs vives', 'Maquillage d’événement'],
      imageAlt: 'Palettes de fards Too Faced Born This Way The Natural Nudes et e.l.f.',
    },
    'makeup-dior-backstage': {
      name: 'Collection Dior Backstage',
      category: 'Maquillage',
      subtitle: 'Palette yeux, palette Face Glow et blush Rosy Glow',
      description: 'Les palettes yeux et teint Dior Backstage avec le blush Rosy Glow, pour un fini lumineux.',
      keyNotes: ['Yeux', 'Enlumineur', 'Blush'],
      imageAlt: 'Palette yeux Dior Backstage, palette Face Glow et blush Rosy Glow',
    },
    'makeup-setting-powders': {
      name: 'Poudres fixatrices',
      category: 'Maquillage',
      subtitle: 'Anastasia Beverly Hills et poudres libres',
      description: 'Poudres libres et compactes pour fixer le maquillage et le faire tenir toute la journée.',
      keyNotes: ['Fixation', 'Fini mat', 'Tenue toute la journée'],
      imageAlt: 'Poudres Anastasia Beverly Hills et poudres libres sur la table maquillage AFROPINAS',
    },
    'makeup-mascara-lips': {
      name: 'Mascaras et gloss',
      category: 'Maquillage',
      subtitle: 'Maybelline Hyper Curl, Teviant et Dior Lip Maximizer',
      description: 'Mascaras courbe et volume, avec des soins brillants pour les lèvres, pour finir le maquillage.',
      keyNotes: ['Courbe', 'Volume', 'Lèvres brillantes'],
      imageAlt: 'Mascaras Maybelline Hyper Curl et Teviant avec des gloss et le Dior Lip Maximizer',
    },
    'makeup-lashes-brushes': {
      name: 'Faux cils et pinceaux',
      category: 'Maquillage',
      subtitle: 'Bandes de faux cils, pinceaux et crayons',
      description: 'Des bandes de faux cils de plusieurs styles, avec les pinceaux et crayons de nos maquilleuses.',
      keyNotes: ['Du naturel au spectaculaire', 'Pinceaux', 'Crayons'],
      imageAlt: 'Faux cils, pinceaux et crayons de maquillage chez AFROPINAS',
    },
  },
  gallery: {
    'gallery-waves': {
      title: 'Brushing volume',
      category: 'Cheveux & tresses',
      caption: 'Ondulations lumineuses et reflets champagne réalisés dans notre salon phare de Pasig.',
      imageAlt: 'Portrait AFROPINAS, coiffure ondulée pleine de volume',
    },
    'gallery-braids': {
      title: 'Tresses sans nœuds précises',
      category: 'Cheveux & tresses',
      caption: 'Raies géométriques nettes et tresses à la tension maîtrisée.',
      imageAlt: 'Coiffeuse réalisant des box braids sans nœuds chez AFROPINAS',
    },
    'gallery-color': {
      title: 'Gloss nuancé et hydratation',
      category: 'Cheveux & tresses',
      caption: 'Coloration chaude et riche, associée à un soin réparateur.',
      imageAlt: 'Coiffeuse appliquant un gloss couleur miel et bronze',
    },
    'gallery-barber': {
      title: 'Dégradé et barbe soignés',
      category: 'Barbier & dégradés',
      caption: 'Contours nets au rasoir et barbe parfaitement symétrique au barbier AFROPINAS.',
      imageAlt: 'Dégradé sur mesure et barbe sculptée à Taguig',
    },
    'gallery-makeup': {
      title: 'Glamour champagne éditorial',
      category: 'Ongles & maquillage',
      caption: 'Teint lumineux et reflets dorés, adaptés à chaque carnation.',
      imageAlt: 'Fard doré champagne et portrait maquillage éditorial',
    },
    'gallery-nails': {
      title: 'Ongles bordeaux velours et chrome',
      category: 'Ongles & maquillage',
      caption: 'Extensions amande sculptées, gloss bordeaux profond et chrome champagne.',
      imageAlt: 'Ongles amande sculptés bordeaux et doré champagne',
    },
    'gallery-massage': {
      title: 'Gommage et massage à la bougie',
      category: 'Bien-être & studio',
      caption: 'Exfoliation botanique et soin du corps sans précipitation, dans des cabines paisibles.',
      imageAlt: 'Massage réparateur à la bougie et gommage botanique',
    },
    'gallery-facial': {
      title: 'Rituel visage purifiant',
      category: 'Bien-être & studio',
      caption: 'Nettoyage doux et soin hydratant pour un éclat calme et équilibré.',
      imageAlt: 'Soin du visage à la bougie chez AFROPINAS',
    },
    'gallery-studio': {
      title: 'Studio photo sur place',
      category: 'Bien-être & studio',
      caption: 'Éclairage studio et direction de pose, juste après la mise en beauté.',
      imageAlt: 'Séance portrait au studio photo AFROPINAS',
    },
    'gallery-lounge': {
      title: 'Le salon phare de Pasig',
      category: 'Bien-être & studio',
      caption: 'Miroirs en arche rétroéclairés et marbre obsidienne dans notre salon de De Castro.',
      imageAlt: 'Intérieur noir et or du salon de luxe AFROPINAS',
    },
  },
};
