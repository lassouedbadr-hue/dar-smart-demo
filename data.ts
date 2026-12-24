import type { Bundle, Category, Product } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'c1',
    slug: 'smart-kitchen',
    nameAr: 'المطبخ الذكي',
    nameFr: 'Cuisine intelligente',
    taglineAr: 'أدوات وأجهزة تجعل الطبخ أسرع وأسهل',
    taglineFr: 'Des outils qui rendent la cuisine plus simple',
    image:
      'https://images.pexels.com/photos/20653872/pexels-photo-20653872.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: 'ChefHat',
  },
  {
    id: 'c2',
    slug: 'home-organization',
    nameAr: 'تنظيم المنزل',
    nameFr: 'Rangement maison',
    taglineAr: 'لكل شيء مكانه في بيت مرتب وجميل',
    taglineFr: 'Une place pour chaque chose',
    image:
      'https://images.pexels.com/photos/220685/pexels-photo-220685.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: 'Package',
  },
  {
    id: 'c3',
    slug: 'bathroom-accessories',
    nameAr: 'إكسسوارات الحمام',
    nameFr: 'Accessoires de salle de bain',
    taglineAr: 'لمسة فخامة في حمامك اليومي',
    taglineFr: 'Une touche de luxe au quotidien',
    image:
      'https://images.pexels.com/photos/4194851/pexels-photo-4194851.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: 'Droplets',
  },
  {
    id: 'c4',
    slug: 'cleaning-tools',
    nameAr: 'أدوات التنظيف',
    nameFr: 'Outils de nettoyage',
    taglineAr: 'نظافة لامعة بجهد أقل',
    taglineFr: 'Propreté brillante, effort minimal',
    image:
      'https://images.pexels.com/photos/35871023/pexels-photo-35871023.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: 'SprayCan',
  },
  {
    id: 'c5',
    slug: 'wardrobe-organization',
    nameAr: 'تنظيم الخزانة',
    nameFr: 'Organisation du dressing',
    taglineAr: 'خزانة مرتبة وأنيقة كل يوم',
    taglineFr: 'Un dressing élégant et ordonné',
    image:
      'https://images.pexels.com/photos/15923917/pexels-photo-15923917.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: 'Shirt',
  },
  {
    id: 'c6',
    slug: 'space-saving',
    nameAr: 'منتجات توفير المساحة',
    nameFr: 'Produits gain de place',
    taglineAr: 'مساحة أكبر حتى في أصغر بيوت',
    taglineFr: 'Plus d espace, même chez soi',
    image:
      'https://images.pexels.com/photos/6558410/pexels-photo-6558410.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: 'Layers',
  },
];

export const PRODUCTS: Product[] = [
  // Smart Kitchen
  {
    id: 'p1',
    nameAr: 'طقم أدوات مطبخ ستانلس ستيل 12 قطعة',
    nameFr: 'Set d ustensiles inox 12 pièces',
    descAr:
      'طقم كامل من أدوات المطبخ المصنوعة من الستانلس ستيل المقاوم للصدأ، مع حامل معدني أنيق. مقبض مريح وسهلة التنظيف.',
    descFr:
      'Set complet d ustensiles en acier inoxydable avec support élégant. Poignée ergonomique et nettoyage facile.',
    priceTnd: 89.5,
    oldPriceTnd: 119,
    image:
      'https://images.pexels.com/photos/7262891/pexels-photo-7262891.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c1',
    rating: 4.8,
    reviews: 214,
    isBestSeller: true,
    badgeAr: 'الأكثر طلباً',
    badgeFr: 'Best-seller',
  },
  {
    id: 'p2',
    nameAr: 'منظم أدراج المطبخ القابل للتعديل',
    nameFr: 'Organisateur de tiroir modulable',
    descAr:
      'منظم أدراج قابل للتمدد يناسب جميع الأحجام، يرتب السكاكين والأدوات الصغيرة ويوفر مساحة مضاعفة.',
    descFr:
      'Organisateur extensible pour tous les tiroirs, range couteaux et petits ustensiles avec gain de place.',
    priceTnd: 42,
    image:
      'https://images.pexels.com/photos/37067674/pexels-photo-37067674.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c1',
    rating: 4.6,
    reviews: 98,
    isBestSeller: true,
  },
  {
    id: 'p3',
    nameAr: 'طقم شواقل وعديد متعدد الاستخدام',
    nameFr: 'Ensemble fouet et louche multifonction',
    descAr:
      'شواقل ومغرفة وقطاعة من النايلون الآمن على الطناجر غير اللاصقة، بتصميم عصري أنيق.',
    descFr:
      'Fouet, louche et râpe en nylon sûr pour les poêles antiadhésives, au design moderne.',
    priceTnd: 36.75,
    image:
      'https://images.pexels.com/photos/6996092/pexels-photo-6996092.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c1',
    rating: 4.5,
    reviews: 67,
    isNew: true,
  },
  {
    id: 'p4',
    nameAr: 'حامل أدوات مطبخ عصري',
    nameFr: 'Support d ustensiles moderne',
    descAr: 'حامل زجاجي أنيق يرتب الأدوات اليومية ويضيف لمسة عصرية لطاولة المطبخ.',
    descFr: 'Support en verre élégant qui organise les ustensiles du quotidien.',
    priceTnd: 28.5,
    image:
      'https://images.pexels.com/photos/5430064/pexels-photo-5430064.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c1',
    rating: 4.4,
    reviews: 52,
  },
  {
    id: 'p5',
    nameAr: 'مجموعة سكاكين شيف بغطاء خشبي',
    nameFr: 'Coffret couteaux chef avec étui bois',
    descAr: 'مجموعة سكاكين احترافية بحدّة عالية وغطاء خشبي أنيق للحفظ الآمن.',
    descFr: 'Coffret de couteaux professionnels bien aiguisés avec étui en bois.',
    priceTnd: 129,
    oldPriceTnd: 165,
    image:
      'https://images.pexels.com/photos/38848780/pexels-photo-38848780.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c1',
    rating: 4.9,
    reviews: 143,
    isBestSeller: true,
  },

  // Home Organization
  {
    id: 'p6',
    nameAr: 'صناديق تخزين مبطنة – 6 قطع',
    nameFr: 'Boîtes de rangement doublées – lot de 6',
    descAr:
      'طقم صناديق تخزين بألوان هادئة وغطاء محكم، مثالي للرفوف وخزائن الملابس والمستندات.',
    descFr:
      'Lot de boîtes aux tons doux avec couvercle, idéal pour étagères, placards et papiers.',
    priceTnd: 55,
    image:
      'https://images.pexels.com/photos/220685/pexels-photo-220685.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c2',
    rating: 4.7,
    reviews: 121,
    isBestSeller: true,
  },
  {
    id: 'p7',
    nameAr: 'رف خشبي متعدد الطوابق',
    nameFr: 'Étagère en bois multi-niveaux',
    descAr: 'رف خشبي بتصميم مينيماليست لترتيب الكتب والنباتات والتحف الصغيرة.',
    descFr: 'Étagère minimaliste pour livres, plantes et petits objets déco.',
    priceTnd: 95,
    image:
      'https://images.pexels.com/photos/28853681/pexels-photo-28853681.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c2',
    rating: 4.6,
    reviews: 74,
    isNew: true,
  },
  {
    id: 'p8',
    nameAr: 'منظم باب المنزل متعدد الجيوب',
    nameFr: 'Organisateur de porte à poches',
    descAr:
      'يُعلق على أي باب ويوفر 20 جيباً شفافاً لترتيب المستحضرات والأدوات الصغيرة.',
    descFr:
      'Se suspend à toute porte avec 20 poches transparentes pour les petits objets.',
    priceTnd: 33,
    oldPriceTnd: 45,
    image:
      'https://images.pexels.com/photos/7309200/pexels-photo-7309200.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c2',
    rating: 4.5,
    reviews: 89,
  },

  // Bathroom
  {
    id: 'p9',
    nameAr: 'موزع صابون فخم بلمسة ذهبية',
    nameFr: 'Distributeur de savon luxe doré',
    descAr:
      'موزع صابون بسطح مطفي وتفاصيل ذهبية، يجمع بين الفخامة والاستخدام اليومي العملي.',
    descFr:
      'Distributeur au fini mat et détails dorés, alliant luxe et praticité quotidienne.',
    priceTnd: 47,
    image:
      'https://images.pexels.com/photos/4194851/pexels-photo-4194851.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c3',
    rating: 4.9,
    reviews: 167,
    isBestSeller: true,
  },
  {
    id: 'p10',
    nameAr: 'طقم حمام فاخر – 5 قطع',
    nameFr: 'Ensemble de bain luxe – 5 pièces',
    descAr:
      'طقم كامل: موزع صابون، كوب، صحن صابون، صندوق مناديل وسلة صغيرة بلون عاجي هادئ.',
    descFr:
      'Complet : distributeur, gobelet, porte-savon, boîte à mouchoirs et panier ton ivoire.',
    priceTnd: 110,
    oldPriceTnd: 140,
    image:
      'https://images.pexels.com/photos/18071802/pexels-photo-18071802.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c3',
    rating: 4.8,
    reviews: 96,
    isNew: true,
  },
  {
    id: 'p11',
    nameAr: 'حامل مناشف بحمّام عصري',
    nameFr: 'Porte-serviettes moderne',
    descAr: 'حامل مناشف معدني بتصميم بسيط يوفر مساحة ويعطي مظهراً مرتباً للحمام.',
    descFr: 'Porte-serviettes métall au design épuré, gain de place et esthétique.',
    priceTnd: 39.5,
    image:
      'https://images.pexels.com/photos/3761560/pexels-photo-3761560.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c3',
    rating: 4.4,
    reviews: 58,
  },
  {
    id: 'p12',
    nameAr: 'طقم عناية بالبشرة وحمام سباري',
    nameFr: 'Coffret soin et spa',
    descAr: 'طقم يشمل فرشاة جسم، إسفنجة طبيعية وعلبة قطن بتصميم أنيق للحمام.',
    descFr: 'Brosse corps, éponge naturelle et boîte à coton au design élégant.',
    priceTnd: 52,
    image:
      'https://images.pexels.com/photos/8015786/pexels-photo-8015786.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c3',
    rating: 4.6,
    reviews: 71,
  },

  // Cleaning
  {
    id: 'p13',
    nameAr: 'منظم أدوات التنظيف المثبت على الحائط',
    nameFr: 'Rang mural pour produits ménagers',
    descAr:
      'ينظم كل أدوات التنظيف على الحائط: زجاجات، فرش ومكان لأي مستحضر، يوفر أرضية الشورت.',
    descFr:
      'Organise tous vos produits au mur : vaporisateurs, brosses et accessoires.',
    priceTnd: 45,
    image:
      'https://images.pexels.com/photos/35871023/pexels-photo-35871023.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c4',
    rating: 4.7,
    reviews: 103,
    isBestSeller: true,
  },
  {
    id: 'p14',
    nameAr: 'طقم فرش تنظيف متعدد الاستخدام – 5 قطع',
    nameFr: 'Set brosses de nettoyage – 5 pièces',
    descAr:
      'فرش بأحجام مختلفة للمطبخ، الحمّام والزوايا الضيقة، بشعيرات قوية ومرنة.',
    descFr:
      'Brosses de tailles variées pour cuisine, salle de bain et coins étroits.',
    priceTnd: 29.9,
    image:
      'https://images.pexels.com/photos/9225633/pexels-photo-9225633.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c4',
    rating: 4.5,
    reviews: 84,
  },
  {
    id: 'p15',
    nameAr: 'سلة تنظيم مستحضرات التنظيف',
    nameFr: 'Panier de rangement ménager',
    descAr: 'سلة عملية تحمل كل زجاجات وفرش التنظيف وتسهّل عليك نقلها من غرفة لأخرى.',
    descFr: 'Panier pratique pour transporter vos produits de pièce en pièce.',
    priceTnd: 35,
    oldPriceTnd: 44,
    image:
      'https://images.pexels.com/photos/10557498/pexels-photo-10557498.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c4',
    rating: 4.3,
    reviews: 46,
    isNew: true,
  },

  // Wardrobe
  {
    id: 'p16',
    nameAr: 'معلقات خشبية فخمة للملابس',
    nameFr: 'Cintres en bois premium',
    descAr: 'طقم معلقات خشبية متينة تحافظ على شكل الملابس وتمنح خزانتك مظهراً راقياً.',
    descFr: 'Cintres en bois solides qui préservent vos vêtements avec élégance.',
    priceTnd: 49,
    image:
      'https://images.pexels.com/photos/15923917/pexels-photo-15923917.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c5',
    rating: 4.8,
    reviews: 132,
    isBestSeller: true,
  },
  {
    id: 'p17',
    nameAr: 'منظم خزانة قماشي بغرف متعددة',
    nameFr: 'Organisateur de placard à compartiments',
    descAr: 'منظم قماشي يعلّق في الخزانة ويقسمها لغرف مرتبة للملابس والاكسسوارات.',
    descFr: 'Organisateur en tissu qui divise le placard en compartiments nets.',
    priceTnd: 38.5,
    image:
      'https://images.pexels.com/photos/12945027/pexels-photo-12945027.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c5',
    rating: 4.5,
    reviews: 77,
  },
  {
    id: 'p18',
    nameAr: 'خزانة مشي أنيقة بأبواب زجاجية',
    nameFr: 'Dressing élégant à portes vitrées',
    descAr: 'خزانة مفتوحة بأرفف مجهزة لعرض الملابس والحقائب بشكل راقٍ ومنظم.',
    descFr: 'Dressing ouvert avec étagères pour vêtements et sacs, bien agencé.',
    priceTnd: 185,
    oldPriceTnd: 230,
    image:
      'https://images.pexels.com/photos/5705477/pexels-photo-5705477.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c5',
    rating: 4.7,
    reviews: 41,
    isNew: true,
  },

  // Space Saving
  {
    id: 'p19',
    nameAr: 'كرسي قابل للطي بتصميم مينيمالي',
    nameFr: 'Chaise pliante minimaliste',
    descAr: 'كرسي أنيق يُطوى بسهولة ويُخزّن في أي زاوية، مثالي للشقق الصغيرة والشرفة.',
    descFr: 'Chaise élégante, facile à plier et ranger, parfaite pour petits espaces.',
    priceTnd: 69,
    image:
      'https://images.pexels.com/photos/6558410/pexels-photo-6558410.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c6',
    rating: 4.6,
    reviews: 88,
    isBestSeller: true,
  },
  {
    id: 'p20',
    nameAr: 'طاولة شرفة قابلة للطي مع كرسيين',
    nameFr: 'Table de balcon pliante + 2 chaises',
    descAr: 'طقم شرفة كامل يُطوى ويُحفظ بسهولة، مقاوم للشمس ومثالي للقهوة الصباحية.',
    descFr: 'Ensemble balcon pliable, résistant au soleil, parfait pour le café du matin.',
    priceTnd: 145,
    oldPriceTnd: 180,
    image:
      'https://images.pexels.com/photos/14737974/pexels-photo-14737974.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c6',
    rating: 4.7,
    reviews: 64,
  },
  {
    id: 'p21',
    nameAr: 'زاوية طعام مدمجة توفّر المساحة',
    nameFr: 'Coin repas compact gain de place',
    descAr: 'طاولة وكراسي بتصميم دافئ تناسب الزوايا الصغيرة وتمنح بيتك إحساساً واسعاً.',
    descFr: 'Table et chaises chaleureuses pour petits coins, sensation d espace.',
    priceTnd: 220,
    image:
      'https://images.pexels.com/photos/5991561/pexels-photo-5991561.jpeg?auto=compress&cs=tinysrgb&w=900',
    categoryId: 'c6',
    rating: 4.5,
    reviews: 37,
    isNew: true,
  },
];

export const BUNDLES: Bundle[] = [
  {
    id: 'b1',
    nameAr: 'باكيت المطبخ الذكي',
    nameFr: 'Pack Cuisine intelligente',
    descAr: 'كل ما يحتاجه مطبخك في باكيت واحد: أدوات، منظم أدراج وحامل عصري.',
    descFr: 'Tout pour votre cuisine : ustensiles, organisateur et support moderne.',
    priceTnd: 139,
    oldPriceTnd: 180,
    image:
      'https://images.pexels.com/photos/10117711/pexels-photo-10117711.jpeg?auto=compress&cs=tinysrgb&w=900',
    itemsAr: ['طقم أدوات 12 قطعة', 'منظم أدراج قابل للتعديل', 'حامل أدوات عصري'],
    itemsFr: ['Set 12 pièces', 'Organisateur modulable', 'Support moderne'],
  },
  {
    id: 'b2',
    nameAr: 'باكيت الحمّام الفخم',
    nameFr: 'Pack Salle de bain luxe',
    descAr: 'باكيت متكامل يمنح حمامك مظهر السبا: طقم 5 قطع، موزع ذهبي وحامل مناشف.',
    descFr: 'Complet pour un look spa : set 5 pièces, distributeur doré, porte-serviettes.',
    priceTnd: 169,
    oldPriceTnd: 215,
    image:
      'https://images.pexels.com/photos/7795400/pexels-photo-7795400.jpeg?auto=compress&cs=tinysrgb&w=900',
    itemsAr: ['طقم حمام 5 قطع', 'موزع صابون ذهبي', 'حامل مناشف عصري'],
    itemsFr: ['Ensemble 5 pièces', 'Distributeur doré', 'Porte-serviettes'],
  },
  {
    id: 'b3',
    nameAr: 'باكيت ترتيب البيت الكامل',
    nameFr: 'Pack Rangement maison complet',
    descAr: 'صناديق تخزين، منظم باب، ومنظم خزانة — بيتك مرتب من المستودع للغرفة.',
    descFr: 'Boîtes, organiseur de porte et de placard — toute la maison rangée.',
    priceTnd: 115,
    oldPriceTnd: 148,
    image:
      'https://images.pexels.com/photos/5705477/pexels-photo-5705477.jpeg?auto=compress&cs=tinysrgb&w=900',
    itemsAr: ['صناديق تخزين 6 قطع', 'منظم باب متعدد الجيوب', 'منظم خزانة قماشي'],
    itemsFr: ['Boîtes lot de 6', 'Organisateur de porte', 'Organisateur placard'],
  },
];
