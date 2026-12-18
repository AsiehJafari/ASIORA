
export type Locale = 'de' | 'fa' | 'en';

export type CollectionKey =
  | 'necklaces'
  | 'bracelets'
  | 'earrings'
  | 'rings'
  | 'anklets'
  | 'sets';

export type Product = {
  id: string;
  collection: CollectionKey;
  price: number;
  image: string;
  name: Record<Locale, string>;
};

const imageSets: Record<CollectionKey, string[]> = {
  necklaces: [
    'photo-1599643478518-a784e5dc4c8f',
    'photo-1515562141207-7a88fb7ce338',
    'photo-1611652022419-a9419f74343d',
    'photo-1617038220319-276d3cfab638',
    'photo-1611591437281-460bfbe1220a',
    'photo-1535632066927-ab7c9ab60908',
    'photo-1611085583191-a3b181a88401',
    'photo-1605100804763-247f67b3557e'
  ],
  bracelets: [
    'photo-1611591437281-460bfbe1220a',
    'photo-1617038220319-276d3cfab638',
    'photo-1611652022419-a9419f74343d',
    'photo-1599643478518-a784e5dc4c8f',
    'photo-1515562141207-7a88fb7ce338',
    'photo-1535632066927-ab7c9ab60908',
    'photo-1611085583191-a3b181a88401',
    'photo-1605100804763-247f67b3557e'
  ],
  earrings: [
    'photo-1535632066927-ab7c9ab60908',
    'photo-1617038220319-276d3cfab638',
    'photo-1611652022419-a9419f74343d',
    'photo-1599643478518-a784e5dc4c8f',
    'photo-1515562141207-7a88fb7ce338',
    'photo-1611591437281-460bfbe1220a',
    'photo-1611085583191-a3b181a88401',
    'photo-1605100804763-247f67b3557e'
  ],
  rings: [
    'photo-1605100804763-247f67b3557e',
    'photo-1617038220319-276d3cfab638',
    'photo-1611652022419-a9419f74343d',
    'photo-1535632066927-ab7c9ab60908',
    'photo-1599643478518-a784e5dc4c8f',
    'photo-1515562141207-7a88fb7ce338',
    'photo-1611591437281-460bfbe1220a',
    'photo-1611085583191-a3b181a88401'
  ],
  anklets: [
  'photo-1611591437281-460bfbe1220a',
  'photo-1617038220319-276d3cfab638',
  'photo-1611652022419-a9419f74343d',
  'photo-1599643478518-a784e5dc4c8f',
  'photo-1515562141207-7a88fb7ce338',
  'photo-1535632066927-ab7c9ab60908',
  'photo-1611085583191-a3b181a88401',
  'photo-1605100804763-247f67b3557e'
],
  sets: [
    'photo-1617038220319-276d3cfab638',
    'photo-1599643478518-a784e5dc4c8f',
    'photo-1535632066927-ab7c9ab60908',
    'photo-1611652022419-a9419f74343d',
    'photo-1515562141207-7a88fb7ce338',
    'photo-1611591437281-460bfbe1220a',
    'photo-1605100804763-247f67b3557e',
    'photo-1611085583191-a3b181a88401'
  ]
};

const collectionNames: Record<
  CollectionKey,
  Record<Locale, string>
> = {
  necklaces: {
    de: 'Halskette',
    fa: 'گردنبند',
    en: 'Necklace'
  },
  bracelets: {
    de: 'Armband',
    fa: 'دستبند',
    en: 'Bracelet'
  },
  earrings: {
    de: 'Ohrringe',
    fa: 'گوشواره',
    en: 'Earrings'
  },
  rings: {
    de: 'Ring',
    fa: 'انگشتر',
    en: 'Ring'
  },
  anklets: {
  de: 'Fußkettchen',
  fa: 'پابند',
  en: 'Anklet'
},
  sets: {
    de: 'Schmuckset',
    fa: 'ست جواهرات',
    en: 'Jewelry Set'
  }
  
};
const necklaceNames: Record<Locale, string[]> = {
  de: [
    'Klassische Goldkette',
    'Elegante Perlenkette',
    'Zarte Anhängerkette',
    'Minimalistische Halskette',
    'Romantische Halskette',
    'Layered Goldkette',
    'Tropfen Anhängerkette',
    'Zeitlose Statement-Kette'
  ],
  fa: [
    'گردنبند زنجیری کلاسیک',
    'گردنبند مرواریدی ظریف',
    'گردنبند آویزدار',
    'گردنبند مینیمال',
    'گردنبند رمانتیک',
    'گردنبند چندلایه طلایی',
    'گردنبند آویز قطره‌ای',
    'گردنبند خاص و ماندگار'
  ],
  en: [
    'Classic Gold Chain',
    'Elegant Pearl Necklace',
    'Delicate Pendant Necklace',
    'Minimalist Necklace',
    'Romantic Necklace',
    'Layered Gold Necklace',
    'Drop Pendant Necklace',
    'Timeless Statement Necklace'
  ]
};
const earringNames: Record<Locale, string[]> = {
  de: [
    'Kleeblatt-Anhängerohrringe',
    'Elegante Perlenohrringe',
    'Zarte Schmetterlingsohrringe',
    'Romantische Blumenohrringe',
    'Herzförmige Ohrstecker',
    'Klassische Creolen',
    'Tropfenförmige Ohrringe',
    'Goldene Herzohrringe',
    'Kleeblatt-Ohrringe',
    'Perlen-Creolen'
  ],
  fa: [
    'گوشواره آویز شبدر',
    'گوشواره مرواریدی',
    'گوشواره پروانه‌ای',
    'گوشواره گل ظریف',
    'گوشواره میخی قلبی',
    'گوشواره حلقه‌ای کلاسیک',
    'گوشواره قطره‌ای',
    'گوشواره قلب طلایی',
    'گوشواره شبدر',
    'گوشواره حلقه‌ای مرواریدی'
  ],
  en: [
    'Clover Drop Earrings',
    'Elegant Pearl Earrings',
    'Delicate Butterfly Earrings',
    'Romantic Flower Earrings',
    'Heart Stud Earrings',
    'Classic Gold Hoops',
    'Teardrop Earrings',
    'Golden Heart Earrings',
    'Clover Earrings',
    'Pearl Hoop Earrings'
  ]
};

const braceletNames: Record<Locale, string[]> = {
  de: [
    'Kleeblatt-Armband',
    'Herzarmband',
    'Perlenarmband',
    'Elegantes Zirkonia-Armband',
    'Zartes Goldarmband',
    'Klassisches Perlenarmband',
    'Romantisches Charm-Armband',
    'Goldenes Kettenarmband'
  ],
  fa: [
    'دستبند شبدر طلایی',
    'دستبند قلب طلایی',
    'دستبند مرواریدی',
    'دستبند نگین‌دار ظریف',
    'دستبند زنجیری مینیمال',
    'دستبند مرواریدی کلاسیک',
    'دستبند آویزدار رمانتیک',
    'دستبند زنجیری طلایی'
  ],
  en: [
    'Golden Clover Bracelet',
    'Golden Heart Bracelet',
    'Pearl Bracelet',
    'Elegant Zirconia Bracelet',
    'Delicate Gold Bracelet',
    'Classic Pearl Bracelet',
    'Romantic Charm Bracelet',
    'Golden Chain Bracelet'
  ]
};
const ringNames: Record<Locale, string[]> = {
  de: [
    'Eleganter Solitärring',
    'Minimalistischer Goldring',
    'Zarter Herzring',
    'Klassischer Perlenring',
    'Blumenring mit Zirkonia',
    'Moderner Statement-Ring',
    'Feiner Stapelring',
    'Zeitloser ovaler Ring'
  ],
  fa: [
    'انگشتر تک‌نگین ظریف',
    'انگشتر مینیمال طلایی',
    'انگشتر قلبی',
    'انگشتر مرواریدی کلاسیک',
    'انگشتر گل نگین‌دار',
    'انگشتر خاص و مدرن',
    'انگشتر ظریف چندلایه',
    'انگشتر بیضی کلاسیک'
  ],
  en: [
    'Elegant Solitaire Ring',
    'Minimalist Gold Ring',
    'Delicate Heart Ring',
    'Classic Pearl Ring',
    'Zirconia Flower Ring',
    'Modern Statement Ring',
    'Delicate Stacking Ring',
    'Timeless Oval Ring'
  ]
};

const ankletNames: Record<Locale, string[]> = {
  de: [
    'Goldenes Kleeblatt-Fußkettchen',
    'Perlen-Fußkettchen',
    'Schmetterlings-Fußkettchen',
    'Herz-Fußkettchen',
    'Zirkonia-Fußkettchen',
    'Doppeltes Gold-Fußkettchen',
    'Blumen-Fußkettchen',
    'Charm-Fußkettchen'
  ],
  fa: [
    'پابند شبدر طلایی',
    'پابند مرواریدی',
    'پابند پروانه‌ای',
    'پابند قلب طلایی',
    'پابند نگین‌دار',
    'پابند زنجیری دولایه',
    'پابند گل ظریف',
    'پابند آویزدار طلایی'
  ],
  en: [
    'Golden Clover Anklet',
    'Pearl Anklet',
    'Butterfly Anklet',
    'Golden Heart Anklet',
    'Zirconia Anklet',
    'Double Chain Anklet',
    'Delicate Flower Anklet',
    'Golden Charm Anklet'
  ]
};

const setNames: Record<Locale, string[]> = {
  de: [
    'Perlmutt-Kleeblatt',
    'Eleganz der Perlen',
    'Herz der Liebe',
    'Goldener Schmetterling',
    'Goldene Blüte',
    'Königliches Kleeblatt',
    'Perlenzweig',
    'Kristallträne'
  ],
  fa: [
    'شبدر مرواریدی',
    'درخشش مروارید',
    'قلب عشق',
    'پروانه طلایی',
    'شکوفه طلایی',
    'شبدر سلطنتی',
    'شاخه مروارید',
    'قطره الماس'
  ],
  en: [
    'Pearl Clover',
    'Pearl Elegance',
    'Heart of Love',
    'Golden Butterfly',
    'Golden Blossom',
    'Royal Clover',
    'Pearl Branch',
    'Crystal Teardrop'
  ]
};
const prices: Record<CollectionKey, number[]> = {
  necklaces: [49, 59, 69, 79, 89, 99, 109, 119],
  bracelets: [29, 35, 39, 45, 49, 55, 59, 65],
earrings: [25, 29, 35, 39, 45, 49, 55, 59, 65, 69],
  rings: [29, 39, 45, 49, 59, 65, 75, 89],
  anklets: [29, 39, 45, 49, 59, 65, 75, 89],
  sets: [69, 79, 89, 99, 109, 119, 129, 149]
};

const collectionKeys: CollectionKey[] = [
  'necklaces',
  'bracelets',
  'earrings',
  'rings',
  'anklets',
  'sets'
];
const productCounts: Record<CollectionKey, number> = {
  necklaces: 8,
  bracelets: 8,
  earrings: 10,
  rings: 7,
  anklets: 7,
  sets: 8
};

export const products: Product[] = collectionKeys.flatMap(
  (collection) =>
Array.from({length: productCounts[collection]}, (_, index) => {
        const number = index + 1;
      const id = `${collection}-${number}`;

      return {
        id,
        collection,
        price: prices[collection][index],
image:
  collection === 'necklaces'
    ? `/images/products/necklaces/necklace-${String(number).padStart(2, '0')}.png`
    : collection === 'bracelets'
    ? `/images/products/bracelets/bracelet-${String(number).padStart(2, '0')}.png`
    : collection === 'earrings'
    ? `/images/products/earrings/earring-${String(number).padStart(2, '0')}.png`
    : collection === 'rings'
    ? `/images/products/rings/ring-${String(number).padStart(2, '0')}.png`
    : collection === 'anklets'
    ? `/images/products/anklets/anklet-${String(number).padStart(2, '0')}.png`
    : collection === 'sets'
  ? `/images/products/sets/set-${String(number).padStart(2, '0')}.png`
    : `https://images.unsplash.com/${imageSets[collection][index]}?w=900`,
                name: {
  de: collection === 'necklaces'
    ? necklaceNames.de[index]
    : collection === 'earrings'
      ? earringNames.de[index]
      : collection === 'bracelets'
        ? braceletNames.de[index]
        : collection === 'rings'
          ? ringNames.de[index]
          : collection === 'anklets'
            ? ankletNames.de[index]
            : setNames.de[index],

  fa: collection === 'necklaces'
    ? necklaceNames.fa[index]
    : collection === 'earrings'
      ? earringNames.fa[index]
      : collection === 'bracelets'
        ? braceletNames.fa[index]
        : collection === 'rings'
          ? ringNames.fa[index]
          : collection === 'anklets'
            ? ankletNames.fa[index]
            : setNames.fa[index],

  en: collection === 'necklaces'
    ? necklaceNames.en[index]
    : collection === 'earrings'
      ? earringNames.en[index]
      : collection === 'bracelets'
        ? braceletNames.en[index]
        : collection === 'rings'
          ? ringNames.en[index]
          : collection === 'anklets'
            ? ankletNames.en[index]
            : setNames.en[index]
}
      };
    })
);

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function getProductsByCollection(
  collection: CollectionKey
) {
  return products.filter(
    (product) => product.collection === collection
  );
}

