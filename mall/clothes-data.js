/* Clothes, shoes and accessories for the clothing store page (/clothes/, "אופנה ועוד").
   Source: terminalx.com category listings (women, men, kids, shoes, bags and accessories), items shown as in stock.
   Collected on 14 December 2026. Prices are the listed price on that day, in ₪, and change often;
   regularPrice is set only where the item was on sale (the price before the sale).
   - name / brand / colors / sizes: as listed (sizes and colours in stock that day).
   - url: the product page on terminalx.com. imageUrl: its main image there;
     img / thumb: that image downloaded to mall/assets/clothes/ (384x512 and 96x128), since WebGL textures need same-origin images.
   - dept: the department of our shop the item hangs in. kind: the mannequin slot it fits (top, bottom, dress, shoes, hat, bag, scarf).
   The shop is not connected with the source site: it only links to the product pages there. */
export const COLLECTED = '2026-12-14';
export const DEPTS = { women: 'נשים', men: 'גברים', kids: 'ילדים', shoes: 'נעליים', acc: 'תיקים ואקססוריז' };

export const CLOTHES = [
 {
  "id": "k069670001",
  "name": "חולצה ארוכה וי עם צעיף",
  "brand": "TERMINAL X",
  "price": 129.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "חולצות",
  "colors": [
   "שמנת",
   "Black"
  ],
  "sizes": [
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/tops/tshirts/k069670001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k069670001-11788246604.jpg",
  "img": "assets/clothes/k069670001.jpg",
  "thumb": "assets/clothes/thumbs/k069670001.jpg"
 },
 {
  "id": "k315780001",
  "name": "טי שירט קרופ",
  "brand": "TX COLLABS",
  "price": 129.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "חולצות",
  "colors": [
   "לבן",
   "Black"
  ],
  "sizes": [
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/tops/tshirts/k315780001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/3/k315780001-11797192655.jpg",
  "img": "assets/clothes/k315780001.jpg",
  "thumb": "assets/clothes/thumbs/k315780001.jpg"
 },
 {
  "id": "k239340001",
  "name": "טי שירט עם שרוולים ארוכים",
  "brand": "BANANA REPUBLIC",
  "price": 119.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "חולצות",
  "colors": [
   "VINTAGE OL",
   "שחור",
   "לבן"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/tops/tshirts/k239340001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k239340001-11796898044.jpg",
  "img": "assets/clothes/k239340001.jpg",
  "thumb": "assets/clothes/thumbs/k239340001.jpg"
 },
 {
  "id": "k243100001",
  "name": "טי שירט עם צווארון עגול",
  "brand": "GAP",
  "price": 69.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "חולצות",
  "colors": [
   "POSY GREEN"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/tops/tshirts/k243100001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k243100001-11796891390.jpg",
  "img": "assets/clothes/k243100001.jpg",
  "thumb": "assets/clothes/thumbs/k243100001.jpg"
 },
 {
  "id": "k243440003",
  "name": "טישירט צמודה",
  "brand": "OLD NAVY",
  "price": 69.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "חולצות",
  "colors": [
   "WISH BONE"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/tops/tshirts/k243440003",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k243440003-11796890643.jpg",
  "img": "assets/clothes/k243440003.jpg",
  "thumb": "assets/clothes/thumbs/k243440003.jpg"
 },
 {
  "id": "k127200015",
  "name": "סוודר RIZZI",
  "brand": "MANGO",
  "price": 449.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "סריגים",
  "colors": [
   "צהוב"
  ],
  "sizes": [
   "XS",
   "M",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/knitwear-sweatshirts/knitwear/k127200015",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k127200015-11797162358.jpg",
  "img": "assets/clothes/k127200015.jpg",
  "thumb": "assets/clothes/thumbs/k127200015.jpg"
 },
 {
  "id": "k395030002",
  "name": "חולצת סריג צווארון כפתורים",
  "brand": "ITAY BRANDS",
  "price": 180,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "סריגים",
  "colors": [
   "לבן",
   "שחור",
   "מוקה"
  ],
  "sizes": [
   "XS/S",
   "M/L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/women/knitwear-sweatshirts/knitwear/k395030002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/3/k395030002-11796195404.jpg",
  "img": "assets/clothes/k395030002.jpg",
  "thumb": "assets/clothes/thumbs/k395030002.jpg"
 },
 {
  "id": "r94898",
  "name": "סוודר לנשים עם צווארון פולו",
  "brand": "FOX",
  "price": 149.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "סריגים",
  "colors": [
   "אפור מלאנז'",
   "ורוד בייבי"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/knitwear-sweatshirts/knitwear/r94898",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r948980026-11796893211.jpg",
  "img": "assets/clothes/r94898.jpg",
  "thumb": "assets/clothes/thumbs/r94898.jpg"
 },
 {
  "id": "k108430001",
  "name": "סוודר סריג עם אבזם",
  "brand": "ONLY",
  "price": 189.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "סריגים",
  "colors": [
   "חום",
   "Black"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/knitwear-sweatshirts/knitwear/k108430001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k108430001-11796738704.jpg",
  "img": "assets/clothes/k108430001.jpg",
  "thumb": "assets/clothes/thumbs/k108430001.jpg"
 },
 {
  "id": "k135890002",
  "name": "מעיל JIL",
  "brand": "MANGO",
  "price": 1599.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "מעילים",
  "colors": [
   "חום"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/jackets-coats/coats/k135890002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k135890002-11797161550.jpg",
  "img": "assets/clothes/k135890002.jpg",
  "thumb": "assets/clothes/thumbs/k135890002.jpg"
 },
 {
  "id": "r968770001",
  "name": "מעיל עם צווארון מנוגד",
  "brand": "TERMINAL X",
  "price": 269.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "מעילים",
  "colors": [
   "DARK BROWN",
   "Beige"
  ],
  "sizes": [
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/jackets-coats/coats/r968770001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r968770001-11795698605.jpg",
  "img": "assets/clothes/r968770001.jpg",
  "thumb": "assets/clothes/thumbs/r968770001.jpg"
 },
 {
  "id": "k287840001",
  "name": "מעיל טרנץ' עם חגורה / FemmeFit",
  "brand": "TX COLLABS",
  "price": 299.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "top",
  "type": "מעילים",
  "colors": [
   "Beige",
   "Black"
  ],
  "sizes": [
   "S/M",
   "L/XL"
  ],
  "url": "https://www.terminalx.com/women/jackets-coats/coats/k287840001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k287840001-11796897143.jpg",
  "img": "assets/clothes/k287840001.jpg",
  "thumb": "assets/clothes/thumbs/k287840001.jpg"
 },
 {
  "id": "k128240001",
  "name": "שמלה XOSAKA",
  "brand": "MANGO",
  "price": 429.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "שחור"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/dresses/midi/k128240001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k128240001-11797161534.jpg",
  "img": "assets/clothes/k128240001.jpg",
  "thumb": "assets/clothes/thumbs/k128240001.jpg"
 },
 {
  "id": "k401740001",
  "name": "שמלת מידי ללא שרוולים",
  "brand": "PARFOIS",
  "price": 189.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "בורדו"
  ],
  "sizes": [
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/dresses/midi/k401740001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/4/k401740001-11796716205.jpg",
  "img": "assets/clothes/k401740001.jpg",
  "thumb": "assets/clothes/thumbs/k401740001.jpg"
 },
 {
  "id": "k108940001",
  "name": "שמלת סאטן עם תחרה",
  "brand": "ONLY",
  "price": 189.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "חום",
   "Black"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/dresses/midi/k108940001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k108940001-11796740804.jpg",
  "img": "assets/clothes/k108940001.jpg",
  "thumb": "assets/clothes/thumbs/k108940001.jpg"
 },
 {
  "id": "k276680001",
  "name": "דזיגואל שמלת מידי לנשים",
  "brand": "DESIGUAL",
  "price": 529,
  "regularPrice": null,
  "dept": "women",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "לבן"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/dresses/midi/k276680001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k276680001-11792503304.jpg",
  "img": "assets/clothes/k276680001.jpg",
  "thumb": "assets/clothes/thumbs/k276680001.jpg"
 },
 {
  "id": "r444350007",
  "name": "שמלת בלייזר בשילוב כפתורים",
  "brand": "TERMINAL X",
  "price": 161.94,
  "regularPrice": 269.9,
  "dept": "women",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "שמנת"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/dresses/midi/r444350007",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/4/r444350007-11765787404.jpg",
  "img": "assets/clothes/r444350007.jpg",
  "thumb": "assets/clothes/thumbs/r444350007.jpg"
 },
 {
  "id": "k070340001",
  "name": "שמלת מיני עם כיווצים וכתף נשמטת",
  "brand": "TERMINAL X",
  "price": 169.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "Black"
  ],
  "sizes": [
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/dresses/short-dresses/k070340001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k070340001-11795698304.jpg",
  "img": "assets/clothes/k070340001.jpg",
  "thumb": "assets/clothes/thumbs/k070340001.jpg"
 },
 {
  "id": "k286570018",
  "name": "שמלה MULLER",
  "brand": "MANGO",
  "price": 369.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "בז'"
  ],
  "sizes": [
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/dresses/short-dresses/k286570018",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k286570018-11797163608.jpg",
  "img": "assets/clothes/k286570018.jpg",
  "thumb": "assets/clothes/thumbs/k286570018.jpg"
 },
 {
  "id": "k243410001",
  "name": "שמלת צמודה עם שרוול קצר",
  "brand": "OLD NAVY",
  "price": 139.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "BLACK JACK",
   "פסים כחול לבן"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/dresses/short-dresses/k243410001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k243410001-11796890641.jpg",
  "img": "assets/clothes/k243410001.jpg",
  "thumb": "assets/clothes/thumbs/k243410001.jpg"
 },
 {
  "id": "k297590001",
  "name": "ג'ינס בגזרת בלון בהדפס",
  "brand": "TERMINAL X",
  "price": 199.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "bottom",
  "type": "ג׳ינסים",
  "colors": [
   "zebra"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/pants-skirts/jeans/k297590001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k297590001-11795698304.jpg",
  "img": "assets/clothes/k297590001.jpg",
  "thumb": "assets/clothes/thumbs/k297590001.jpg"
 },
 {
  "id": "k242570001",
  "name": "ג'ינס בגזרה משוחררת",
  "brand": "GAP",
  "price": 269.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "bottom",
  "type": "ג׳ינסים",
  "colors": [
   "כחול ווש"
  ],
  "sizes": [
   "24",
   "25",
   "26",
   "27",
   "28",
   "29",
   "30",
   "31",
   "32",
   "33",
   "34",
   "35"
  ],
  "url": "https://www.terminalx.com/women/pants-skirts/jeans/k242570001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k242570001-11796891387.jpg",
  "img": "assets/clothes/k242570001.jpg",
  "thumb": "assets/clothes/thumbs/k242570001.jpg"
 },
 {
  "id": "k287930002",
  "name": "ג'ינס בגזרה ישרה / FemmeFit",
  "brand": "TX COLLABS",
  "price": 199.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "bottom",
  "type": "ג׳ינסים",
  "colors": [
   "תכלת",
   "Black"
  ],
  "sizes": [
   "34",
   "36",
   "38",
   "40",
   "42"
  ],
  "url": "https://www.terminalx.com/women/pants-skirts/jeans/k287930002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k287930002-11796897151.jpg",
  "img": "assets/clothes/k287930002.jpg",
  "thumb": "assets/clothes/thumbs/k287930002.jpg"
 },
 {
  "id": "r523910018",
  "name": "ג'ינס GEORGIA",
  "brand": "RUBY BAY",
  "price": 199.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "bottom",
  "type": "ג׳ינסים",
  "colors": [
   "שחור",
   "כחול",
   "בז'"
  ],
  "sizes": [
   "30",
   "32",
   "34",
   "36",
   "38",
   "40"
  ],
  "url": "https://www.terminalx.com/women/pants-skirts/jeans/r523910018",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/5/r523910018-11796288104.jpg",
  "img": "assets/clothes/r523910018.jpg",
  "thumb": "assets/clothes/thumbs/r523910018.jpg"
 },
 {
  "id": "k037420001",
  "name": "חצאית א-סימטרית",
  "brand": "TERMINAL X",
  "price": 169.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "bottom",
  "type": "חצאיות",
  "colors": [
   "Black"
  ],
  "sizes": [
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/dresses/midiskirts/k037420001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k037420001-11795698304.jpg",
  "img": "assets/clothes/k037420001.jpg",
  "thumb": "assets/clothes/thumbs/k037420001.jpg"
 },
 {
  "id": "k241900001",
  "name": "חצאית בגזרת SLIP עם תחרה",
  "brand": "GAP",
  "price": 309.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "bottom",
  "type": "חצאיות",
  "colors": [
   "TERRA BROW"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL"
  ],
  "url": "https://www.terminalx.com/women/dresses/midiskirts/k241900001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k241900001-11794315665.jpg",
  "img": "assets/clothes/k241900001.jpg",
  "thumb": "assets/clothes/thumbs/k241900001.jpg"
 },
 {
  "id": "k127800008",
  "name": "חצאית אסימטרית בגזרה צמודה",
  "brand": "MANGO",
  "price": 369.9,
  "regularPrice": null,
  "dept": "women",
  "kind": "bottom",
  "type": "חצאיות",
  "colors": [
   "אפור"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L"
  ],
  "url": "https://www.terminalx.com/women/dresses/midiskirts/k127800008",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k127800008-11796798715.jpg",
  "img": "assets/clothes/k127800008.jpg",
  "thumb": "assets/clothes/thumbs/k127800008.jpg"
 },
 {
  "id": "k053660001",
  "name": "חולצת טי לגברים בגזרה רגילה",
  "brand": "MC2 SAINT BARTH ",
  "price": 259.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "טישירטים",
  "colors": [
   "01N WHITE"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/tshirts/k053660001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k053660001-11797171889.jpg",
  "img": "assets/clothes/k053660001.jpg",
  "thumb": "assets/clothes/thumbs/k053660001.jpg"
 },
 {
  "id": "k241140001",
  "name": "חולצת טי קלאסית עם צווארון עגול",
  "brand": "GAP",
  "price": 69.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "טישירטים",
  "colors": [
   "TUSCAN RED",
   "לבן",
   "כחול כהה",
   "שחור"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/tshirts/k241140001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k241140001-11797153118.jpg",
  "img": "assets/clothes/k241140001.jpg",
  "thumb": "assets/clothes/thumbs/k241140001.jpg"
 },
 {
  "id": "k395210001",
  "name": "טי שירט Relaxed Fit עם לוגו",
  "brand": "ALLSAINTS",
  "price": 300,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "טישירטים",
  "colors": [
   "לבן",
   "Black"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/tshirts/k395210001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/3/k395210001-11797158010.jpg",
  "img": "assets/clothes/k395210001.jpg",
  "thumb": "assets/clothes/thumbs/k395210001.jpg"
 },
 {
  "id": "k416000005",
  "name": "חולצה PLAYR",
  "brand": "MANGO",
  "price": 249.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "טישירטים",
  "colors": [
   "לבן"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/tshirts/k416000005",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/4/k416000005-11797163647.jpg",
  "img": "assets/clothes/k416000005.jpg",
  "thumb": "assets/clothes/thumbs/k416000005.jpg"
 },
 {
  "id": "r661740001",
  "name": "טי שירט עם לוגו מובלט",
  "brand": "BALR",
  "price": 499,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "טישירטים",
  "colors": [
   "לבן"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/tshirts/r661740001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/6/r661740001-11797147377.jpg",
  "img": "assets/clothes/r661740001.jpg",
  "thumb": "assets/clothes/thumbs/r661740001.jpg"
 },
 {
  "id": "k239270002",
  "name": "חולצת פולו לגברים",
  "brand": "BANANA REPUBLIC",
  "price": 239.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "חולצות פולו",
  "colors": [
   "ACORN BROW",
   "חום"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/polo/k239270002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k239270002-11797156766.jpg",
  "img": "assets/clothes/k239270002.jpg",
  "thumb": "assets/clothes/thumbs/k239270002.jpg"
 },
 {
  "id": "k243390001",
  "name": "חולצת פולו CloudMotion Pique",
  "brand": "OLD NAVY",
  "price": 89.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "חולצות פולו",
  "colors": [
   "CALLA LILY"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL",
   "XXXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/polo/k243390001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k243390001-11796890640.jpg",
  "img": "assets/clothes/k243390001.jpg",
  "thumb": "assets/clothes/thumbs/k243390001.jpg"
 },
 {
  "id": "w113130001",
  "name": "חולצת פולו עם לוגו",
  "brand": "LACOSTE",
  "price": 439.2,
  "regularPrice": 549,
  "dept": "men",
  "kind": "top",
  "type": "חולצות פולו",
  "colors": [
   "שחור"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/polo/w113130001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/w/1/w113130001-11790666705.jpg",
  "img": "assets/clothes/w113130001.jpg",
  "thumb": "assets/clothes/thumbs/w113130001.jpg"
 },
 {
  "id": "r95000",
  "name": "אוברשירט פליז משובץ עם כיסים",
  "brand": "FOX",
  "price": 199.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "חולצות מכופתרות",
  "colors": [
   "כחול"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL",
   "XXXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/dress-shirts/r95000",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r950006304-11797154150.jpg",
  "img": "assets/clothes/r95000.jpg",
  "thumb": "assets/clothes/thumbs/r95000.jpg"
 },
 {
  "id": "k089760001",
  "name": "חולצה מכופתרת בשילוב הדפס משבצות",
  "brand": "LACOSTE",
  "price": 535.2,
  "regularPrice": 669,
  "dept": "men",
  "kind": "top",
  "type": "חולצות מכופתרות",
  "colors": [
   "MASCARA BR"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "2XL",
   "3XL"
  ],
  "url": "https://www.terminalx.com/men/shirts/dress-shirts/k089760001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k089760001-11788677405.jpg",
  "img": "assets/clothes/k089760001.jpg",
  "thumb": "assets/clothes/thumbs/k089760001.jpg"
 },
 {
  "id": "k084190001",
  "name": "חולצה מכופתרת בהדפס משבצות",
  "brand": "TERMINAL X",
  "price": 169.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "חולצות מכופתרות",
  "colors": [
   "כחול"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/shirts/dress-shirts/k084190001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k084190001-21787817304.jpg",
  "img": "assets/clothes/k084190001.jpg",
  "thumb": "assets/clothes/thumbs/k084190001.jpg"
 },
 {
  "id": "r94395",
  "name": "סווטשירט קפוצ'ון FORD",
  "brand": "FOX",
  "price": 179.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "סווטשירטים",
  "colors": [
   "חום"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL",
   "XXXL"
  ],
  "url": "https://www.terminalx.com/men/knitwear-sweatshirts/sweatshirts/r94395",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r943950002-11797154015.jpg",
  "img": "assets/clothes/r94395.jpg",
  "thumb": "assets/clothes/thumbs/r94395.jpg"
 },
 {
  "id": "k117740001",
  "name": "סווטשירט פליז HELVETIA PRINT",
  "brand": "COLUMBIA",
  "price": 359.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "סווטשירטים",
  "colors": [
   "SEA SALT"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/knitwear-sweatshirts/sweatshirts/k117740001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k117740001-11791894005.jpg",
  "img": "assets/clothes/k117740001.jpg",
  "thumb": "assets/clothes/thumbs/k117740001.jpg"
 },
 {
  "id": "k241610001",
  "name": "סווטשירט קפוצ'ון עם לוגו GAP",
  "brand": "GAP",
  "price": 169.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "סווטשירטים",
  "colors": [
   "אפור כהה"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/knitwear-sweatshirts/sweatshirts/k241610001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k241610001-11796891371.jpg",
  "img": "assets/clothes/k241610001.jpg",
  "thumb": "assets/clothes/thumbs/k241610001.jpg"
 },
 {
  "id": "r682840003",
  "name": "סווטשירט קפוצ'ון סיומת פרומה",
  "brand": "ITAY BRANDS",
  "price": 180,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "סווטשירטים",
  "colors": [
   "שחור",
   "אפור",
   "קאמל",
   "אפור פלדה"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/knitwear-sweatshirts/sweatshirts/r682840003",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/6/r682840003-11796195405.jpg",
  "img": "assets/clothes/r682840003.jpg",
  "thumb": "assets/clothes/thumbs/r682840003.jpg"
 },
 {
  "id": "r95007",
  "name": "ג'קט קורדרוי עם צווארון פרווה",
  "brand": "FOX",
  "price": 279.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "ג׳קטים",
  "colors": [
   "אפור כהה",
   "חום"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL",
   "XXXL"
  ],
  "url": "https://www.terminalx.com/men/jackets-coats/jackets/r95007",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r950070002-11797154163.jpg",
  "img": "assets/clothes/r95007.jpg",
  "thumb": "assets/clothes/thumbs/r95007.jpg"
 },
 {
  "id": "r372462269",
  "name": "מעיל מיקרו-פליז קולומביה Sequoia Grove Full Zip",
  "brand": "COLUMBIA",
  "price": 359.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "ג׳קטים",
  "colors": [
   "ורוד עתיק"
  ],
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/jackets-coats/jackets/r372462269",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/3/r372462269-11756890756.jpg",
  "img": "assets/clothes/r372462269.jpg",
  "thumb": "assets/clothes/thumbs/r372462269.jpg"
 },
 {
  "id": "k381450005",
  "name": "קפוצון וופל ווש",
  "brand": "ITAY BRANDS",
  "price": 220,
  "regularPrice": null,
  "dept": "men",
  "kind": "top",
  "type": "ג׳קטים",
  "colors": [
   "לבן",
   "חום"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/jackets-coats/jackets/k381450005",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/3/k381450005-11794487805.jpg",
  "img": "assets/clothes/k381450005.jpg",
  "thumb": "assets/clothes/thumbs/k381450005.jpg"
 },
 {
  "id": "k241470001",
  "name": "ג'ינס גברים בגזרה ישרה ומשוחררת",
  "brand": "GAP",
  "price": 269.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "bottom",
  "type": "ג׳ינסים",
  "colors": [
   "כחול ווש"
  ],
  "sizes": [
   "29X32",
   "30X32",
   "31X32",
   "32X32",
   "33X32",
   "34X32",
   "36X32",
   "38X32",
   "40X32"
  ],
  "url": "https://www.terminalx.com/men/pants/jeans/k241470001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k241470001-11796891368.jpg",
  "img": "assets/clothes/k241470001.jpg",
  "thumb": "assets/clothes/thumbs/k241470001.jpg"
 },
 {
  "id": "k243330001",
  "name": "ג'ינס 90's בגזרה רפויה",
  "brand": "OLD NAVY",
  "price": 189.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "bottom",
  "type": "ג׳ינסים",
  "colors": [
   "תכלת"
  ],
  "sizes": [
   "29X30",
   "30X32",
   "32X32",
   "33X32",
   "34X32",
   "36X32",
   "38X32"
  ],
  "url": "https://www.terminalx.com/men/pants/jeans/k243330001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k243330001-11796890635.jpg",
  "img": "assets/clothes/k243330001.jpg",
  "thumb": "assets/clothes/thumbs/k243330001.jpg"
 },
 {
  "id": "k084270001",
  "name": "מכנסי ג'ינס בגזרה ישרה עם קרעים",
  "brand": "TERMINAL X",
  "price": 199.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "bottom",
  "type": "ג׳ינסים",
  "colors": [
   "תכלת",
   "Black"
  ],
  "sizes": [
   "38",
   "40",
   "42",
   "44",
   "46"
  ],
  "url": "https://www.terminalx.com/men/pants/jeans/k084270001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k084270001-11794509404.jpg",
  "img": "assets/clothes/k084270001.jpg",
  "thumb": "assets/clothes/thumbs/k084270001.jpg"
 },
 {
  "id": "k046500001",
  "name": "ג׳ינס גברים בגזרה ישרה ורחבה",
  "brand": "CALVIN KLEIN",
  "price": 459,
  "regularPrice": null,
  "dept": "men",
  "kind": "bottom",
  "type": "ג׳ינסים",
  "colors": [
   "RETRO LIGH"
  ],
  "sizes": [
   "28/32",
   "29/32",
   "30/32",
   "31/32",
   "32/32",
   "33/32",
   "34/32",
   "38/32"
  ],
  "url": "https://www.terminalx.com/men/pants/jeans/k046500001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k046500001-11796635805.jpg",
  "img": "assets/clothes/k046500001.jpg",
  "thumb": "assets/clothes/thumbs/k046500001.jpg"
 },
 {
  "id": "k394790005",
  "name": "מכנסי סריג ריב",
  "brand": "ITAY BRANDS",
  "price": 220,
  "regularPrice": null,
  "dept": "men",
  "kind": "bottom",
  "type": "מכנסיים",
  "colors": [
   "לבן",
   "חום",
   "ירוק"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/men/pants/long-pants/k394790005",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/3/k394790005-11796195404.jpg",
  "img": "assets/clothes/k394790005.jpg",
  "thumb": "assets/clothes/thumbs/k394790005.jpg"
 },
 {
  "id": "k084260001",
  "name": "מכנסיים בגימור קרודרוי",
  "brand": "TERMINAL X",
  "price": 199.9,
  "regularPrice": null,
  "dept": "men",
  "kind": "bottom",
  "type": "מכנסיים",
  "colors": [
   "חום",
   "כחול נייבי"
  ],
  "sizes": [
   "38",
   "40",
   "42",
   "44",
   "46"
  ],
  "url": "https://www.terminalx.com/men/pants/long-pants/k084260001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k084260001-11787817305.jpg",
  "img": "assets/clothes/k084260001.jpg",
  "thumb": "assets/clothes/thumbs/k084260001.jpg"
 },
 {
  "id": "k240260001",
  "name": "חולצת טי לילדות עם לוגו GAP",
  "brand": "GAP",
  "price": 89.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "top",
  "type": "חולצות",
  "colors": [
   "ורוד ניאון"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/kids/kids/shirts/k240260001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k240260001-11796891329.jpg",
  "img": "assets/clothes/k240260001.jpg",
  "thumb": "assets/clothes/thumbs/k240260001.jpg"
 },
 {
  "id": "k242850001",
  "name": "טי שירט עם הדפס פרוזן",
  "brand": "OLD NAVY",
  "price": 49.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "top",
  "type": "חולצות",
  "colors": [
   "ICED WATER"
  ],
  "sizes": [
   "12-18",
   "18-24",
   "2",
   "3",
   "4",
   "5"
  ],
  "url": "https://www.terminalx.com/kids/kids/shirts/k242850001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k242850001-11794311704.jpg",
  "img": "assets/clothes/k242850001.jpg",
  "thumb": "assets/clothes/thumbs/k242850001.jpg"
 },
 {
  "id": "r962260009",
  "name": "טי שירט עם לוגו",
  "brand": "THE CHILDREN'S PLACE",
  "price": 29.95,
  "regularPrice": 59.9,
  "dept": "kids",
  "kind": "top",
  "type": "חולצות",
  "colors": [
   "מולטי"
  ],
  "sizes": [
   "6-12M",
   "12-18",
   "18-24",
   "2Y",
   "3Y",
   "4Y"
  ],
  "url": "https://www.terminalx.com/kids/kids/shirts/r962260009",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r962260009-11786261267.jpg",
  "img": "assets/clothes/r962260009.jpg",
  "thumb": "assets/clothes/thumbs/r962260009.jpg"
 },
 {
  "id": "r823070001",
  "name": "חולצה מכופתרת בשילוב הדפס פרחים",
  "brand": "TERMINAL X KIDS",
  "price": 69.93,
  "regularPrice": 99.9,
  "dept": "kids",
  "kind": "top",
  "type": "חולצות",
  "colors": [
   "Stone"
  ],
  "sizes": [
   "12-18",
   "18-24",
   "2Y",
   "3Y",
   "4Y",
   "5Y",
   "6Y",
   "7Y",
   "8Y"
  ],
  "url": "https://www.terminalx.com/kids/kids/shirts/r823070001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/8/r823070001-11787804704.jpg",
  "img": "assets/clothes/r823070001.jpg",
  "thumb": "assets/clothes/thumbs/r823070001.jpg"
 },
 {
  "id": "k240280001",
  "name": "סווטשירט קפוצ'ון עם לוגו GAP",
  "brand": "GAP",
  "price": 149.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "top",
  "type": "סווטשירטים",
  "colors": [
   "כחול"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/kids/kids/sweatshirts-jumpers/k240280001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k240280001-11796891331.jpg",
  "img": "assets/clothes/k240280001.jpg",
  "thumb": "assets/clothes/thumbs/k240280001.jpg"
 },
 {
  "id": "r94320",
  "name": "פוטר עם דפוס",
  "brand": "FOX",
  "price": 99.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "top",
  "type": "סווטשירטים",
  "colors": [
   "אוף ווייט"
  ],
  "sizes": [
   "4",
   "6",
   "8",
   "10",
   "12",
   "14",
   "16",
   "18"
  ],
  "url": "https://www.terminalx.com/kids/kids/sweatshirts-jumpers/r94320",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r943202075-11796892305.jpg",
  "img": "assets/clothes/r94320.jpg",
  "thumb": "assets/clothes/thumbs/r94320.jpg"
 },
 {
  "id": "r962040009",
  "name": "סוודר סרוג עם דוגמת פפיון",
  "brand": "THE CHILDREN'S PLACE",
  "price": 149.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "top",
  "type": "סווטשירטים",
  "colors": [
   "מולטי"
  ],
  "sizes": [
   "5",
   "6",
   "8",
   "10",
   "12",
   "14"
  ],
  "url": "https://www.terminalx.com/kids/kids/sweatshirts-jumpers/r962040009",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r962040009-11796797805.jpg",
  "img": "assets/clothes/r962040009.jpg",
  "thumb": "assets/clothes/thumbs/r962040009.jpg"
 },
 {
  "id": "r828660001",
  "name": "סט שמלה וסיכת פפיון / בנות",
  "brand": "TERMINAL X KIDS",
  "price": 62.93,
  "regularPrice": 89.9,
  "dept": "kids",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "אפור כהה"
  ],
  "sizes": [
   "12-18",
   "18-24",
   "2Y",
   "3Y",
   "4Y",
   "5Y",
   "6Y",
   "7Y",
   "8Y"
  ],
  "url": "https://www.terminalx.com/kids/kids/dresses/r828660001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/8/r828660001-11791996904.jpg",
  "img": "assets/clothes/r828660001.jpg",
  "thumb": "assets/clothes/thumbs/r828660001.jpg"
 },
 {
  "id": "k127980027",
  "name": "שמלה בהדפס פרחוני",
  "brand": "MANGO",
  "price": 199.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "כחול נייבי"
  ],
  "sizes": [
   "6",
   "7",
   "8",
   "9",
   "10",
   "11-12"
  ],
  "url": "https://www.terminalx.com/kids/kids/dresses/k127980027",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k127980027-11796798716.jpg",
  "img": "assets/clothes/k127980027.jpg",
  "thumb": "assets/clothes/thumbs/k127980027.jpg"
 },
 {
  "id": "k405170001",
  "name": "שמלה לבנות",
  "brand": "ALMONET",
  "price": 159.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "dress",
  "type": "שמלות",
  "colors": [
   "לבן"
  ],
  "sizes": [
   "2-3Y",
   "3-4Y",
   "4-5Y",
   "5-6Y",
   "6-7Y",
   "7-8Y"
  ],
  "url": "https://www.terminalx.com/kids/kids/dresses/k405170001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/4/k405170001-11796719804.jpg",
  "img": "assets/clothes/k405170001.jpg",
  "thumb": "assets/clothes/thumbs/k405170001.jpg"
 },
 {
  "id": "k240200001",
  "name": "מכנסי טרנינג בגזרה משוחררת",
  "brand": "GAP",
  "price": 119.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "bottom",
  "type": "מכנסיים",
  "colors": [
   "חום בהיר",
   "שחור"
  ],
  "sizes": [
   "XS",
   "S",
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "url": "https://www.terminalx.com/kids/kids/pants-leggings/k240200001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k240200001-11796891325.jpg",
  "img": "assets/clothes/k240200001.jpg",
  "thumb": "assets/clothes/thumbs/k240200001.jpg"
 },
 {
  "id": "k243800001",
  "name": "ג'ינס סטרייט לבנים",
  "brand": "OLD NAVY",
  "price": 119.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "bottom",
  "type": "מכנסיים",
  "colors": [
   "THOMAS"
  ],
  "sizes": [
   "5",
   "6",
   "7",
   "8",
   "10",
   "12",
   "14",
   "16"
  ],
  "url": "https://www.terminalx.com/kids/kids/pants-leggings/k243800001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k243800001-11796890647.jpg",
  "img": "assets/clothes/k243800001.jpg",
  "thumb": "assets/clothes/thumbs/k243800001.jpg"
 },
 {
  "id": "r959790009",
  "name": "מכנסיים מתרחבים עם סמל Champions League",
  "brand": "THE CHILDREN'S PLACE",
  "price": 129.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "bottom",
  "type": "מכנסיים",
  "colors": [
   "ירוק",
   "מולטי"
  ],
  "sizes": [
   "5",
   "6",
   "8",
   "10",
   "12",
   "14"
  ],
  "url": "https://www.terminalx.com/kids/kids/pants-leggings/r959790009",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r959790009-11796797798.jpg",
  "img": "assets/clothes/r959790009.jpg",
  "thumb": "assets/clothes/thumbs/r959790009.jpg"
 },
 {
  "id": "k244470001",
  "name": "בגד גוף לתינוק עם שרוולים ארוכים וגימור מלמלה",
  "brand": "OLD NAVY",
  "price": 39.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "dress",
  "type": "בגדי גוף",
  "colors": [
   "DITSY FLOR"
  ],
  "sizes": [
   "3-6",
   "6-12",
   "0-3",
   "12-18",
   "18-24"
  ],
  "url": "https://www.terminalx.com/kids/baby/bodysuits-overalls/k244470001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k244470001-11796890657.jpg",
  "img": "assets/clothes/k244470001.jpg",
  "thumb": "assets/clothes/thumbs/k244470001.jpg"
 },
 {
  "id": "r93987",
  "name": "אוברול ממותג דיסני",
  "brand": "FOX",
  "price": 199.9,
  "regularPrice": null,
  "dept": "kids",
  "kind": "dress",
  "type": "בגדי גוף",
  "colors": [
   "ורוד בייבי"
  ],
  "sizes": [
   "N.B",
   "0-3M",
   "3-6M",
   "6-12M",
   "12-18",
   "18-24"
  ],
  "url": "https://www.terminalx.com/kids/baby/bodysuits-overalls/r93987",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/9/r939872032-11796892287.jpg",
  "img": "assets/clothes/r93987.jpg",
  "thumb": "assets/clothes/thumbs/r93987.jpg"
 },
 {
  "id": "k113990001",
  "name": "סניקרס TENNIS SUEDE MARRON / בייבי בנים",
  "brand": "IGOR",
  "price": 259.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "נעלי ילדים",
  "colors": [
   "חום"
  ],
  "sizes": [
   "20",
   "21",
   "22",
   "23",
   "24",
   "25",
   "26",
   "27",
   "28"
  ],
  "url": "https://www.terminalx.com/kids/kids/shoes/k113990001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k113990001-11785409219.jpg",
  "img": "assets/clothes/k113990001.jpg",
  "thumb": "assets/clothes/thumbs/k113990001.jpg"
 },
 {
  "id": "r085490001",
  "name": "Meteor - Lights סניקרס סקוץ' אורות",
  "brand": "SKECHERS",
  "price": 189.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "נעלי ילדים",
  "colors": [
   "שחור"
  ],
  "sizes": [
   "22",
   "23",
   "24",
   "25",
   "26"
  ],
  "url": "https://www.terminalx.com/kids/kids/shoes/r085490001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/0/r085490001-11792910105.jpg",
  "img": "assets/clothes/r085490001.jpg",
  "thumb": "assets/clothes/thumbs/r085490001.jpg"
 },
 {
  "id": "k162530001",
  "name": "סניקרס FORTARUN 40 EL C / בנים",
  "brand": "ADIDAS",
  "price": 199.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "נעלי ילדים",
  "colors": [
   "DARK BLUE"
  ],
  "sizes": [
   "28",
   "28.5",
   "29",
   "30",
   "30.5",
   "31",
   "31.5",
   "32",
   "33",
   "33.5",
   "34",
   "35"
  ],
  "url": "https://www.terminalx.com/kids/kids/shoes/k162530001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k162530001-11787647805.jpg",
  "img": "assets/clothes/k162530001.jpg",
  "thumb": "assets/clothes/thumbs/k162530001.jpg"
 },
 {
  "id": "r259452903",
  "name": "נעלי מוקסין Wallabee / נשים",
  "brand": "CLARKS",
  "price": 699.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "סניקרס",
  "colors": [
   "חול"
  ],
  "sizes": [
   "36",
   "37",
   "37.5",
   "38",
   "39",
   "39.5",
   "40",
   "41"
  ],
  "url": "https://www.terminalx.com/women/shoes/sneakers-shoes/r259452903",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/2/r259452903-11786020620.jpg",
  "img": "assets/clothes/r259452903.jpg",
  "thumb": "assets/clothes/thumbs/r259452903.jpg"
 },
 {
  "id": "k162670001",
  "name": "סניקרס HANDBALL SPEZIAL W / נשים",
  "brand": "ADIDAS",
  "price": 499.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "סניקרס",
  "colors": [
   "CORE BLACK"
  ],
  "sizes": [
   "36",
   "36⅔",
   "37⅓",
   "38",
   "38⅔",
   "39⅓",
   "40",
   "40⅔",
   "41⅓",
   "42"
  ],
  "url": "https://www.terminalx.com/women/shoes/sneakers-shoes/k162670001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k162670001-11787647805.jpg",
  "img": "assets/clothes/k162670001.jpg",
  "thumb": "assets/clothes/thumbs/k162670001.jpg"
 },
 {
  "id": "k246470001",
  "name": "Skech-Gel - Retro Pulse נעלי ספורט",
  "brand": "SKECHERS",
  "price": 399.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "סניקרס",
  "colors": [
   "לבן-כסוף"
  ],
  "sizes": [
   "36",
   "37",
   "37.5",
   "38",
   "38.5",
   "39",
   "40"
  ],
  "url": "https://www.terminalx.com/women/shoes/sneakers-shoes/k246470001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k246470001-11792910105.jpg",
  "img": "assets/clothes/k246470001.jpg",
  "thumb": "assets/clothes/thumbs/k246470001.jpg"
 },
 {
  "id": "k401710001",
  "name": "Contrast sneakers with double cords נעלי סניקרס לנשים",
  "brand": "PARFOIS",
  "price": 159.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "סניקרס",
  "colors": [
   "חום"
  ],
  "sizes": [
   "36",
   "37",
   "38",
   "39",
   "40",
   "41"
  ],
  "url": "https://www.terminalx.com/women/shoes/sneakers-shoes/k401710001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/4/k401710001-11796716205.jpg",
  "img": "assets/clothes/k401710001.jpg",
  "thumb": "assets/clothes/thumbs/k401710001.jpg"
 },
 {
  "id": "k138960001",
  "name": "מגפיים GIULIA1 / נשים",
  "brand": "MANGO",
  "price": 599.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "מגפיים",
  "colors": [
   "שחור"
  ],
  "sizes": [
   "35",
   "36",
   "37",
   "38",
   "39",
   "40",
   "41",
   "42"
  ],
  "url": "https://www.terminalx.com/women/shoes/boots/k138960001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k138960001-11797161553.jpg",
  "img": "assets/clothes/k138960001.jpg",
  "thumb": "assets/clothes/thumbs/k138960001.jpg"
 },
 {
  "id": "w820378263",
  "name": "מגפונים מבודדים קולומביה מינקס סליפ V \\ APRE SKI",
  "brand": "COLUMBIA",
  "price": 629.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "מגפיים",
  "colors": [
   "אבן"
  ],
  "sizes": [
   "37",
   "38",
   "39",
   "40",
   "41",
   "42"
  ],
  "url": "https://www.terminalx.com/women/shoes/boots/w820378263",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/w/8/w820378263-11737445953.jpg",
  "img": "assets/clothes/w820378263.jpg",
  "thumb": "assets/clothes/thumbs/w820378263.jpg"
 },
 {
  "id": "k224100002",
  "name": "מגפוני פרווה – Karen / נשים",
  "brand": "REPUBLIC FOOTWEAR",
  "price": 99,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "מגפיים",
  "colors": [
   "שחור",
   "קאמל",
   "בז'"
  ],
  "sizes": [
   "35",
   "36",
   "37",
   "38",
   "39",
   "40",
   "41"
  ],
  "url": "https://www.terminalx.com/women/shoes/boots/k224100002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k224100002-11790500216.jpg",
  "img": "assets/clothes/k224100002.jpg",
  "thumb": "assets/clothes/thumbs/k224100002.jpg"
 },
 {
  "id": "k127380002",
  "name": "נעלי עקב CUADRO / נשים",
  "brand": "MANGO",
  "price": 369.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "עקבים",
  "colors": [
   "חום"
  ],
  "sizes": [
   "35",
   "36",
   "37",
   "38",
   "39",
   "40",
   "41",
   "42"
  ],
  "url": "https://www.terminalx.com/women/shoes/heels/k127380002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k127380002-11797161524.jpg",
  "img": "assets/clothes/k127380002.jpg",
  "thumb": "assets/clothes/thumbs/k127380002.jpg"
 },
 {
  "id": "k040510001",
  "name": "נעלי מוקסין פלטפורמה Torhill / נשים",
  "brand": "CLARKS",
  "price": 549.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "עקבים",
  "colors": [
   "WARM SAND"
  ],
  "sizes": [
   "36",
   "37",
   "37.5",
   "38",
   "39",
   "39.5",
   "40",
   "41"
  ],
  "url": "https://www.terminalx.com/women/shoes/heels/k040510001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k040510001-11786020924.jpg",
  "img": "assets/clothes/k040510001.jpg",
  "thumb": "assets/clothes/thumbs/k040510001.jpg"
 },
 {
  "id": "k385310001",
  "name": "סניקרס SHAI 001 LACE UP OX",
  "brand": "CONVERSE",
  "price": 499.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "סניקרס",
  "colors": [
   "BURNT ORAN"
  ],
  "sizes": [
   "41",
   "42",
   "42.5",
   "43",
   "44",
   "44.5",
   "45",
   "46"
  ],
  "url": "https://www.terminalx.com/men/shoes/sneakers-shoes/k385310001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/3/k385310001-11796900724.jpg",
  "img": "assets/clothes/k385310001.jpg",
  "thumb": "assets/clothes/thumbs/k385310001.jpg"
 },
 {
  "id": "k246540001",
  "name": "Slip-Ins: Glide-Step Pro נעלי ספורט סליפ-אין",
  "brand": "SKECHERS",
  "price": 429.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "סניקרס",
  "colors": [
   "שחור"
  ],
  "sizes": [
   "40.5",
   "41",
   "42",
   "42.5",
   "43",
   "44",
   "45",
   "46"
  ],
  "url": "https://www.terminalx.com/men/shoes/sneakers-shoes/k246540001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k246540001-11792910105.jpg",
  "img": "assets/clothes/k246540001.jpg",
  "thumb": "assets/clothes/thumbs/k246540001.jpg"
 },
 {
  "id": "r507570006",
  "name": "סניקרס CAMPUS 00S / גברים",
  "brand": "ADIDAS",
  "price": 399.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "סניקרס",
  "colors": [
   "כחול"
  ],
  "sizes": [
   "41⅓",
   "42",
   "42⅔",
   "43⅓",
   "44",
   "44⅔",
   "45⅓",
   "46",
   "46⅔",
   "47⅓",
   "48",
   "48⅔"
  ],
  "url": "https://www.terminalx.com/men/shoes/sneakers-shoes/r507570006",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/5/r507570006-11762331123.jpg",
  "img": "assets/clothes/r507570006.jpg",
  "thumb": "assets/clothes/thumbs/r507570006.jpg"
 },
 {
  "id": "k153090001",
  "name": "סניקרס NIKE DUNK LOW RETRO PRM / גברים",
  "brand": "NIKE",
  "price": 579.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "סניקרס",
  "colors": [
   "LT BRITISH"
  ],
  "sizes": [
   "41",
   "42",
   "42.5",
   "43",
   "44",
   "44.5",
   "45",
   "45.5",
   "46",
   "47",
   "47.5",
   "48.5",
   "49.5"
  ],
  "url": "https://www.terminalx.com/men/shoes/sneakers-shoes/k153090001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k153090001-11787556304.jpg",
  "img": "assets/clothes/k153090001.jpg",
  "thumb": "assets/clothes/thumbs/k153090001.jpg"
 },
 {
  "id": "r259460002",
  "name": "נעלי מוקסין Wallabee / נשים",
  "brand": "CLARKS",
  "price": 699.9,
  "regularPrice": null,
  "dept": "shoes",
  "kind": "shoes",
  "type": "נעליים אלגנטיות",
  "colors": [
   "חום",
   "Cola"
  ],
  "sizes": [
   "36",
   "37",
   "37.5",
   "38",
   "39",
   "39.5",
   "40",
   "41",
   "42"
  ],
  "url": "https://www.terminalx.com/men/shoes/elegant/r259460002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/2/r259460002-11786020620.jpg",
  "img": "assets/clothes/r259460002.jpg",
  "thumb": "assets/clothes/thumbs/r259460002.jpg"
 },
 {
  "id": "r040700001",
  "name": "מגפוני עור דגם אלירן / גברים",
  "brand": "TRAK",
  "price": 262.43,
  "regularPrice": 349.9,
  "dept": "shoes",
  "kind": "shoes",
  "type": "נעליים אלגנטיות",
  "colors": [
   "שחור"
  ],
  "sizes": [
   "40",
   "41",
   "42",
   "43",
   "44",
   "45",
   "46"
  ],
  "url": "https://www.terminalx.com/men/shoes/elegant/r040700001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/0/r040700001-11743672002.jpg",
  "img": "assets/clothes/r040700001.jpg",
  "thumb": "assets/clothes/thumbs/r040700001.jpg"
 },
 {
  "id": "k053670001",
  "name": "תיק tote לנשים Essential",
  "brand": "MC2 SAINT BARTH ",
  "price": 539.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "bag",
  "type": "תיקי טוט",
  "colors": [
   "18 EMB"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/women/bags/tote-bags/k053670001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k053670001-11797171891.jpg",
  "img": "assets/clothes/k053670001.jpg",
  "thumb": "assets/clothes/thumbs/k053670001.jpg"
 },
 {
  "id": "k132210002",
  "name": "תיק יד קלוע זמש",
  "brand": "TOP SHOP",
  "price": 169.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "bag",
  "type": "תיקי טוט",
  "colors": [
   "חום",
   "כחול"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/women/bags/tote-bags/k132210002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k132210002-11796043904.jpg",
  "img": "assets/clothes/k132210002.jpg",
  "thumb": "assets/clothes/thumbs/k132210002.jpg"
 },
 {
  "id": "k127890001",
  "name": "תיק כתף MCH CAMELIA",
  "brand": "MANGO",
  "price": 229.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "bag",
  "type": "תיקי טוט",
  "colors": [
   "שחור",
   "קאמל",
   "אדום"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/women/bags/tote-bags/k127890001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k127890001-11796823653.jpg",
  "img": "assets/clothes/k127890001.jpg",
  "thumb": "assets/clothes/thumbs/k127890001.jpg"
 },
 {
  "id": "k053650001",
  "name": "תיק יד Colette Teddy",
  "brand": "MC2 SAINT BARTH ",
  "price": 919.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "bag",
  "type": "תיקי צד",
  "colors": [
   "COW SKIN 1"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/women/bags/cross-bags/k053650001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k053650001-11797171888.jpg",
  "img": "assets/clothes/k053650001.jpg",
  "thumb": "assets/clothes/thumbs/k053650001.jpg"
 },
 {
  "id": "k401620001",
  "name": "תיק צד מובנה מעור",
  "brand": "PARFOIS",
  "price": 189.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "bag",
  "type": "תיקי צד",
  "colors": [
   "סגול"
  ],
  "sizes": [
   "M"
  ],
  "url": "https://www.terminalx.com/women/bags/cross-bags/k401620001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/4/k401620001-11796716205.jpg",
  "img": "assets/clothes/k401620001.jpg",
  "thumb": "assets/clothes/thumbs/k401620001.jpg"
 },
 {
  "id": "k103870001",
  "name": "תיק Cemille",
  "brand": "VERO MODA",
  "price": 169.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "bag",
  "type": "תיקי צד",
  "colors": [
   "חום"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/women/bags/cross-bags/k103870001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k103870001-11795433105.jpg",
  "img": "assets/clothes/k103870001.jpg",
  "thumb": "assets/clothes/thumbs/k103870001.jpg"
 },
 {
  "id": "k101210001",
  "name": "תרמיל גב MLB Delaware",
  "brand": "NEW ERA",
  "price": 249.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "bag",
  "type": "תיקי גב",
  "colors": [
   "Black"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/men/bags/backpacks/k101210001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/1/k101210001-11796738704.jpg",
  "img": "assets/clothes/k101210001.jpg",
  "thumb": "assets/clothes/thumbs/k101210001.jpg"
 },
 {
  "id": "r864930001",
  "name": "תיק גב BOREALIS TRAIL / יוניסקס",
  "brand": "THE NORTH FACE",
  "price": 649.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "bag",
  "type": "תיקי גב",
  "colors": [
   "TNF Black"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/men/bags/backpacks/r864930001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/8/r864930001-11777184190.jpg",
  "img": "assets/clothes/r864930001.jpg",
  "thumb": "assets/clothes/thumbs/r864930001.jpg"
 },
 {
  "id": "k053640002",
  "name": "כובע בייסבול עם רקמת לוגו",
  "brand": "MC2 SAINT BARTH ",
  "price": 499.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "hat",
  "type": "כובעים",
  "colors": [
   "18 EMB",
   "19 EMB"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/women/accessories/hats/k053640002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k053640002-11797171887.jpg",
  "img": "assets/clothes/k053640002.jpg",
  "thumb": "assets/clothes/thumbs/k053640002.jpg"
 },
 {
  "id": "k224110002",
  "name": "סרט קשיח ורחב לשיער",
  "brand": "TERMINAL X",
  "price": 39.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "hat",
  "type": "כובעים",
  "colors": [
   "מנומר",
   "Black"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/women/accessories/hats/k224110002",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/2/k224110002-11796286605.jpg",
  "img": "assets/clothes/k224110002.jpg",
  "thumb": "assets/clothes/thumbs/k224110002.jpg"
 },
 {
  "id": "k382960001",
  "name": "כובע מצחייה 9TWENTY NEW ERA",
  "brand": "NEW ERA",
  "price": 229.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "hat",
  "type": "כובעים",
  "colors": [
   "Black"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/women/accessories/hats/k382960001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/3/k382960001-11795096504.jpg",
  "img": "assets/clothes/k382960001.jpg",
  "thumb": "assets/clothes/thumbs/k382960001.jpg"
 },
 {
  "id": "k053640001",
  "name": "כובע בייסבול עם לוגו רקום",
  "brand": "MC2 SAINT BARTH ",
  "price": 499.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "hat",
  "type": "כובעים",
  "colors": [
   "18 EMB",
   "19 EMB"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/men/accessories/hats/k053640001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k053640001-11797171886.jpg",
  "img": "assets/clothes/k053640001.jpg",
  "thumb": "assets/clothes/thumbs/k053640001.jpg"
 },
 {
  "id": "r213250008",
  "name": "כובע גרב סרוג עם לוגו רקום",
  "brand": "BALR",
  "price": 199,
  "regularPrice": null,
  "dept": "acc",
  "kind": "hat",
  "type": "כובעים",
  "colors": [
   "אפור"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/men/accessories/hats/r213250008",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/r/2/r213250008-11796738707.jpg",
  "img": "assets/clothes/r213250008.jpg",
  "thumb": "assets/clothes/thumbs/r213250008.jpg"
 },
 {
  "id": "z709060008",
  "name": "כובע גרב עם פאץ' לוגו",
  "brand": "BILLABONG",
  "price": 29.9,
  "regularPrice": 99.9,
  "dept": "acc",
  "kind": "hat",
  "type": "כובעים",
  "colors": [
   "אפור"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/men/accessories/hats/z709060008",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/z/7/z709060008-11668606852.jpg",
  "img": "assets/clothes/z709060008.jpg",
  "thumb": "assets/clothes/thumbs/z709060008.jpg"
 },
 {
  "id": "k004190001",
  "name": "צעיף בעיצוב חלק עם פרנזים",
  "brand": "TERMINAL X",
  "price": 69.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "scarf",
  "type": "צעיפים",
  "colors": [
   "אדום",
   "שמנת"
  ],
  "sizes": [
   "OS"
  ],
  "url": "https://www.terminalx.com/women/accessories/scarves/k004190001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/0/k004190001-11796286605.jpg",
  "img": "assets/clothes/k004190001.jpg",
  "thumb": "assets/clothes/thumbs/k004190001.jpg"
 },
 {
  "id": "k401500001",
  "name": "צעיף מתערובת צמר בדוגמת ריבועים",
  "brand": "PARFOIS",
  "price": 119.9,
  "regularPrice": null,
  "dept": "acc",
  "kind": "scarf",
  "type": "צעיפים",
  "colors": [
   "צבעוני"
  ],
  "sizes": [
   "M"
  ],
  "url": "https://www.terminalx.com/women/accessories/scarves/k401500001",
  "imageUrl": "https://media.terminalx.com/pub/media/catalog/product/cache/f112238e8de94b6d480bd02e7a9501b8/k/4/k401500001-11796716205.jpg",
  "img": "assets/clothes/k401500001.jpg",
  "thumb": "assets/clothes/thumbs/k401500001.jpg"
 }
];
