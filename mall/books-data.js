/* Steimatzky books for the bookstore page (/books/).
   Source: steimatzky.co.il – the "רבי־המכר של סטימצקי" and "חדש על המדף" lists and each book's own page.
   Collected on 13 December 2026. Prices are the site's printed-book price on that day (₪).
   - img: the cover, downloaded to mall/assets/books/<id>.jpg (WebGL textures need same-origin images); coverUrl is where it came from.
   - pages: the site does not list page counts, so it is null; size is a typical size for the kind of book, in cm (w, h, thickness).
   - summary: a short description in our own words, not the publisher's text.
   - lists: which list the book appeared on that day (bestseller / new). */
export const BOOKS = [
  {
    "id": "010500456",
    "title": "מילים איפה אתן?",
    "author": "דויד גרוסמן",
    "price": 88.2,
    "url": "https://www.steimatzky.co.il/010500456",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/010500456-1785147731797102.jpg",
    "img": "assets/books/010500456.jpg",
    "publisher": "הספריה החדשה",
    "pages": null,
    "category": "סיפורת",
    "language": "עברית",
    "lists": [
      "bestseller"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "רומן קצר על משפחה יוצאת דופן של אב, אם ובן: ירון מתבונן בהוריו ובקשר הסבוך ביניהם, כשאביו עומד למשפט ארוך."
  },
  {
    "id": "011375351",
    "title": "מבעד לאדמה",
    "author": "אבינתן אור",
    "price": 84.8,
    "url": "https://www.steimatzky.co.il/011375351",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011375351-1787137238381949.jpg",
    "img": "assets/books/011375351.jpg",
    "publisher": "כנרת זמורה",
    "pages": null,
    "category": "אוטוביוגרפיה זכרונות",
    "language": "עברית",
    "lists": [
      "bestseller"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "הממואר של אבינתן אור על יותר משנתיים בשבי חמאס במנהרות, ועל מה שלקח מחייו הקודמים כדי לשרוד – ואף לחפור מנהרת בריחה."
  },
  {
    "id": "010033428",
    "title": "הלילה הארוך ביותר",
    "author": "אשכול נבו",
    "price": 78.4,
    "url": "https://www.steimatzky.co.il/010033428",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/010033428-17778843071047640.jpg",
    "img": "assets/books/010033428.jpg",
    "publisher": "זמורה",
    "pages": null,
    "category": "סיפורת",
    "language": "עברית",
    "lists": [
      "bestseller"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "רומן של אשכול נבו על כמה גיבורים שמנסים להגיע הביתה בלילה אחד של שיבושים – בים, באוויר וביבשה – ונפגשים זה בזה בדרך."
  },
  {
    "id": "013730254",
    "title": "עקידה",
    "author": "צביקה מור, איתן מור",
    "price": 49.9,
    "url": "https://www.steimatzky.co.il/013730254",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/013730254-179368767468844.jpg",
    "img": "assets/books/013730254.jpg",
    "publisher": "סלע מאיר",
    "pages": null,
    "category": "אוטוביוגרפיה זכרונות",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "ספר משותף לאב ולבן, צביקה ואיתן מור: על המשפחה, על הפער ביניהם לפני 7 באוקטובר ועל הימים שבהם איתן היה בשבי."
  },
  {
    "id": "011415864",
    "title": "הקצה",
    "author": "דיוויד באלדאצ’י",
    "price": 89.1,
    "url": "https://www.steimatzky.co.il/011415864",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011415864-1792585015117973.jpg",
    "img": "assets/books/011415864.jpg",
    "publisher": "מודן",
    "pages": null,
    "category": "מתח",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "מותחן: סוכנת CIA נרצחת בעיירת חוף במיין והמחשב שלה, מלא סודות, נעלם. הסוכן טרוויס דווין נשלח לפענח את הרצח בין מקומיים חשדנים."
  },
  {
    "id": "011981421",
    "title": "אל תשקר",
    "author": "פרידה מקפדן",
    "price": 94.4,
    "url": "https://www.steimatzky.co.il/011981421",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011981421-1792481936271880.jpg",
    "img": "assets/books/011981421.jpg",
    "publisher": "ספר לכל",
    "pages": null,
    "category": "מתח",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "מותחן של פרידה מקפדן: זוג צעיר נתקע בסופת שלג באחוזה של פסיכיאטרית שנעלמה, ומוצא בחדר סודי קלטות של המטופלים שלה."
  },
  {
    "id": "011325807",
    "title": "הסחלב השחור",
    "author": "לורת’ אן וייט",
    "price": 88.2,
    "url": "https://www.steimatzky.co.il/011325807",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011325807-1792047380966045.jpg",
    "img": "assets/books/011325807.jpg",
    "publisher": "דיונה",
    "pages": null,
    "category": "מתח",
    "language": "עברית",
    "lists": [
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "מותחן על הפלגת הבכורה של יאכטת פאר בים האגאי, עם תשעה אורחים בלבד. לכל אחד מהם יש סוד – ולא כולם ישרדו."
  },
  {
    "id": "011563572",
    "title": "שתיקתה של קאלי",
    "author": "הת’ר גונדקאוף",
    "price": 97.2,
    "url": "https://www.steimatzky.co.il/011563572",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011563572-1792400775240360.jpg",
    "img": "assets/books/011563572.jpg",
    "publisher": "עין טובה",
    "pages": null,
    "category": "מתח",
    "language": "עברית",
    "lists": [
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "קאלי בת השבע הפסיקה לדבר, ויום אחד היא וחברתה פטרה נעלמות. העיירה כולה יוצאת לחפש, וסודותיה נחשפים."
  },
  {
    "id": "011460060",
    "title": "מכתבים מפריז",
    "author": "ג’ולייט בלקוול",
    "price": 89.1,
    "url": "https://www.steimatzky.co.il/011460060",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011460060-1791981397515836.jpg",
    "img": "assets/books/011460060.jpg",
    "publisher": "הכורסא",
    "pages": null,
    "category": "סיפורת",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "קלייר נוסעת לפריז בעקבות מסכה שסבא רבא שלה שלח משם בזמן המלחמה, ומגלה בקופסת מכתבים ישנים את סיפורה של האישה שמאחוריה."
  },
  {
    "id": "010200610",
    "title": "כשהיינו אוייבים",
    "author": "אמילי בליקר",
    "price": 91.8,
    "url": "https://www.steimatzky.co.il/010200610",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/010200610-1787820188311177.jpg",
    "img": "assets/books/010200610.jpg",
    "publisher": "תכלת הוצאה לאור",
    "pages": null,
    "category": "סיפורת",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "אליס, נכדתה של כוכבת הוליווד, מגלה סוד מ־1943, כשסבתה הצעירה הייתה מתורגמנית במחנה שבויים איטלקים בארצות הברית."
  },
  {
    "id": "010110257",
    "title": "זרים - סיפור נישואים",
    "author": "בל ברדן",
    "price": 88.2,
    "url": "https://www.steimatzky.co.il/010110257",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/010110257-1792046675953080.jpg",
    "img": "assets/books/010110257.jpg",
    "publisher": "אחוזת בית",
    "pages": null,
    "category": "סיפורת",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "ממואר של בל ברדן על בעלה, שעזב בבת אחת בתחילת הקורונה אחרי עשרים שנה, ועל איך האדם הקרוב ביותר הופך לזר."
  },
  {
    "id": "010200614",
    "title": "מה קרה לאדם פרסון?",
    "author": "אנג’י קים",
    "price": 93.6,
    "url": "https://www.steimatzky.co.il/010200614",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/010200614-1789033368137470.jpg",
    "img": "assets/books/010200614.jpg",
    "publisher": "תכלת הוצאה לאור",
    "pages": null,
    "category": "סיפורת",
    "language": "עברית",
    "lists": [
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "אב נעלם בטיול בפארק, והעד היחיד הוא בנו הקטן, שאינו מדבר. המשפחה מגלה צדדים נסתרים באיש שחשבה שהיא מכירה."
  },
  {
    "id": "011375383",
    "title": "חיים לא כסדרם",
    "author": "אודרי ניפנגר",
    "price": 104.4,
    "url": "https://www.steimatzky.co.il/011375383",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011375383-1792488281319294.jpg",
    "img": "assets/books/011375383.jpg",
    "publisher": "כנרת זמורה",
    "pages": null,
    "category": "סיפורת",
    "language": "עברית",
    "lists": [
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "אלבה נעה בזמן בין עשורים, כמו אביה הנרי לפניה, ומאוהבת בשני גברים שכל אחד מהם מציע לה חיים אחרים."
  },
  {
    "id": "012011024",
    "title": "אם יום אחד",
    "author": "שרון צוהר",
    "price": 98.1,
    "url": "https://www.steimatzky.co.il/012011024",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/012011024-1791204731276642.jpg",
    "img": "assets/books/012011024.jpg",
    "publisher": "יהלומים",
    "pages": null,
    "category": "ספרות רומנטית",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      22,
      3.2
    ],
    "summary": "רומן רומנטי ישראלי על אופיר וברק – שני אנשים שהחיים שברו כל אחד בדרכו – ועל השאלה אם יחד הם יכולים לבנות משהו שלם."
  },
  {
    "id": "015500405",
    "title": "הבונוס",
    "author": "ט.ל. סוואן",
    "price": 95.4,
    "url": "https://www.steimatzky.co.il/015500405",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/015500405-1795436116850590.jpg",
    "img": "assets/books/015500405.jpg",
    "publisher": "אופוריה",
    "pages": null,
    "category": "ספרות רומנטית",
    "language": "עברית",
    "lists": [
      "bestseller"
    ],
    "size": [
      15,
      22,
      3.2
    ],
    "summary": "רומן רומנטי משרדי: עוזרת אישית מתפטרת מהבוס שהיא מאוהבת בו בסתר, אבל הבונוס שהוא משאיר לה משנה את כללי המשחק."
  },
  {
    "id": "013730234",
    "title": "האירוע הסתיים",
    "author": "יהונתן אדירי",
    "price": 83.2,
    "url": "https://www.steimatzky.co.il/013730234",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/013730234-177969645191393.jpg",
    "img": "assets/books/013730234.jpg",
    "publisher": "סלע מאיר",
    "pages": null,
    "category": "חברה ומדינה",
    "language": "עברית",
    "lists": [
      "bestseller"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "ספר עיון על \"דבק קוגניטיבי\": למה מומחים ומוסדות נאחזים בתמונת העולם של אתמול גם כשהמציאות כבר השתנתה."
  },
  {
    "id": "011375379",
    "title": "דברים שהלוואי שידעתי על מזל",
    "author": "טינה סיליג",
    "price": 49.0,
    "url": "https://www.steimatzky.co.il/011375379",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011375379-1791970845223169.jpg",
    "img": "assets/books/011375379.jpg",
    "publisher": "כנרת זמורה",
    "pages": null,
    "category": "פסיכולוגיה מודעות ועזרה עצמית",
    "language": "עברית",
    "lists": [
      "new"
    ],
    "size": [
      15,
      22.5,
      2.8
    ],
    "summary": "טינה סיליג טוענת שמזל אינו רק מקרה, ומציעה דרכים מעשיות לייצר לעצמנו יותר הזדמנויות."
  },
  {
    "id": "011251687",
    "title": "חוטים שקופים",
    "author": "נעם חורב",
    "price": 89.6,
    "url": "https://www.steimatzky.co.il/011251687",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011251687-1756115591142464.jpg",
    "img": "assets/books/011251687.jpg",
    "publisher": "דיאלוג",
    "pages": null,
    "category": "ספרי מתנה",
    "language": "עברית",
    "lists": [
      "bestseller"
    ],
    "size": [
      15,
      20,
      1.4
    ],
    "summary": "נעם חורב כותב על החיים בישראל של \"גם וגם\" – כאב ותקווה, זעם וחמלה – ועל החוטים הבלתי נראים שקושרים את כולנו."
  },
  {
    "id": "011325803",
    "title": "פו הדוב 100 רגעים של מיינדפולנס",
    "author": "ננסי פרנט",
    "price": 39.9,
    "url": "https://www.steimatzky.co.il/011325803",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011325803-17900570031921206.jpg",
    "img": "assets/books/011325803.jpg",
    "publisher": "ידיעות ספרים",
    "pages": null,
    "category": "ספרי מתנה",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      20,
      1.4
    ],
    "summary": "ספר מתנה מאויר עם תרגילי מיינדפולנס קצרים בחברת פו הדוב וחבריו, ומקום לכתוב לצד כל תרגיל."
  },
  {
    "id": "011375395",
    "title": "יומנו של חנון 21 משקל נוצה",
    "author": "ג’ף קיני",
    "price": 84.6,
    "url": "https://www.steimatzky.co.il/011375395",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011375395-17937857331100659.jpg",
    "img": "assets/books/011375395.jpg",
    "publisher": "כנרת זמורה",
    "pages": null,
    "category": "נוער צעיר",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      21,
      1.6
    ],
    "summary": "גרג הפלי שורד בחטיבת הביניים בעזרת קלסר סודי על כל הבריונים – עד שהקלסר נופל לידיים הלא נכונות. הספר ה־21 בסדרה."
  },
  {
    "id": "010033432",
    "title": "מחנה החצויים 1 אזור הפרא",
    "author": "ריק ריירדן, אנבל או",
    "price": 75.2,
    "url": "https://www.steimatzky.co.il/010033432",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/010033432-1791968654411426.jpg",
    "img": "assets/books/010033432.jpg",
    "publisher": "זמורה",
    "pages": null,
    "category": "נוער צעיר",
    "language": "עברית",
    "lists": [
      "new"
    ],
    "size": [
      15,
      21,
      1.6
    ],
    "summary": "מהעולם של פרסי ג׳קסון: קייטי, טירונית במחנה החצויים, נשלחת לאזור הפרא האסור – ואחיה נעלם ומפלצות עולות מהמעמקים."
  },
  {
    "id": "011375399",
    "title": "גברת בלום הקטנה 1",
    "author": "מאירה ברנע גולדברג",
    "price": 75.2,
    "url": "https://www.steimatzky.co.il/011375399",
    "coverUrl": "https://www.steimatzky.co.il/pub/media/catalog/product/0/1/011375399-1793633334581322.jpg",
    "img": "assets/books/011375399.jpg",
    "publisher": "כנרת זמורה",
    "pages": null,
    "category": "נוער צעיר",
    "language": "עברית",
    "lists": [
      "bestseller",
      "new"
    ],
    "size": [
      15,
      21,
      1.6
    ],
    "summary": "ספר קריאה מנוקד לילדים על גברת בלום, ילדה פרועה שתמיד מתכננת משהו – ואף פעם לא משעמם איתה."
  }
];
export default BOOKS;
