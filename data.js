// ============================================================
// בלה הפרה — נתוני האתר (מוצרים ותגובות מזויפות)
// זה הקובץ העיקרי לעריכת מוצרים ותגובות. לא צריך לגעת ב-HTML בשביל זה.
//
// המבנה בכוונה דומה למה שיהיה ב-Firestore אם תחבר Firebase בעתיד:
//   products  -> אוסף "products", כל מוצר עם id קבוע שלא משתנה
//   comments  -> אוסף "comments", כל תגובה עם productId (למוצר מסוים)
//                או target: "shop" (תגובה כללית על החנות),
//                ו-status לאישור/מתינות ("approved" / "pending").
// ============================================================

window.BELLA_DATA = {
  // ---------- מוצרים ----------
  // להוספת מוצר: העתק את הבלוק של הטוסטר, שנה id (באנגלית, בלי רווחים,
  // ולא לשנות אותו אחר כך — התגובות משויכות אליו), שם, תמונה וטקסטים.
  // את קובץ התמונה שים בתיקיית assets/ וכתוב כאן את הנתיב היחסי.
  products: [
    {
      id: "tetrahedron-toaster",
      category: "מכשירי חשמל",
      name: "טוסטר טטראדר",
      image: "assets/tetrahedron-toaster.jpg",
      imageAlt: "טוסטר שמכין טוסט בצורת פירמידה משולשת",
      // לעריכה: הטקסטים הבאים הם טיוטה לעריכה — שנה בחופשיות.
      description: "נמאס לכם מטוסט מרובע ומשעמם שדומה לכל שאר הפרוסות בעולם? הטוסטר הטטראדרי הופך כל פרוסת לחם פשוטה לגוף גאומטרי תלת־ממדי בעל ארבע פאות משולשות שוות. קלייה אחידה בכל צלע, פריך מבחוץ, בלתי ניתן למריחה מבפנים, ומרשים במיוחד בארוחות בוקר מתמטיות.",
      priceLabel: "מחיר: 0.000000003 מיליארד ביטקוין.",
      stockLabel: "מצב מלאי: -3.14159",
      draft: true
    },
    {
      id: "dinosaur-poster",
      category: "פוסטרים",
      name: "פוסטר של דינוזאור",
      image: "assets/dinosaur-poster.png",
      imageAlt: "פוסטר של דינוזאור סטגוזאור עם ראסטות ועליו רוכב איש בחוף הים",
      // לעריכה: תיאור ומצב מלאי של הפוסטר — שנה בחופשיות.
      description: "נמאס מקירות לבנים וחסרי השראה? הפוסטר האמנותי של דינוזאור הסטגוזאור עם ראסטות בהליכה רגועה על חוף הים מביא שלווה פרה־היסטורית לכל חדר. הדפסה חדה בצבעים עמוקים של שקיעה, עם גימור שגורם לאורחים לתהות אם זה חלום או שיעור היסטוריה שהשתבש.",
      priceLabel: "מחיר: 3 סנט.",
      stockLabel: "מצב מלאי: √-1",
      draft: true
    },
    {
      id: "azrieli-horse-poster",
      category: "פוסטרים",
      name: "פוסטר של סוס בעזריאלי",
      image: "assets/horse-azrieli-poster.jpg",
      imageAlt: "פוסטר של סוס ירוק במעיל עור יושב על כיסא נדנדה מול מגדלי עזריאלי",
      // לעריכה: תיאור ומצב מלאי של הפוסטר — שנה בחופשיות.
      description: "פוסטר מרגיע ויוקרתי של סוס ירוק במעיל עור שחור, יושב בנחת על כיסא נדנדה ומשקיף על מגדלי עזריאלי והפקקים של איילון. מתאים לסלון, למשרד או לכל חלל שזקוק לנוכחות של סוס רגוע יותר מכם.",
      priceLabel: "מחיר: 3 אירו.",
      stockLabel: "מצב מלאי: e + 2i",
      draft: true
    }

,
    {
      id: "ceiling-table",
      category: "בית וריהוט",
      name: "שולחן תקרה",
      image: "assets/ceiling-table.webp",
      imageAlt: "שולחן תקרה",
      description: "נמאס לכם להיתקע ברגלי השולחן עם הזרת בלילה? שולחן התקרה תלוי מהתקרה בארבעה כבלי פלדה חזקים. אין לו רגליים בכלל - הזרת שלכם בטוחה לגמרי. מתאים לארוחות, לעבודה ולגיחות ליליות למטבח. התקנה עצמית פשוטה: קודחים בתקרה, תולים, ויושבים לאכול.",
      priceLabel: "מחיר: 3³ פני",
      stockLabel: "מצב מלאי: -7.5",
      draft: false
    },
    {
      id: "finger-lock",
      category: "בית וריהוט",
      name: "מנעול אצבע לדלת",
      image: "assets/finger-lock.webp",
      imageAlt: "מנעול אצבע לדלת",
      description: "תפסיקו לאבד מפתחות! האצבע שלכם תמיד איתכם. מכניסים אצבע לחור המנעול, מסובבים, והדלת נפתחת. עשרה מפתחות גיבוי מובנים. מכאני לגמרי — בלי חשמל, בלי סוללות, בלי אפליקציה — ואפשר להשתמש בו בשבת. ממש כמו טביעת אצבע רק יותר אמין.",
      priceLabel: "מחיר: 0.3 דולר קנדי",
      stockLabel: "מצב מלאי: 10π",
      draft: false
    },
    {
      id: "shortening-cable",
      category: "מכשירי חשמל",
      name: "כבל מקצר",
      image: "assets/shortening-cable.webp",
      imageAlt: "כבל מקצר",
      description: "יש לכם בבית כבלים ארוכים מדי? הכבל המקצר מקצר אותם! מכניסים כבל ארוך, בוחרים כמה מטרים להוריד, ומקבלים כבל קצר ומסודר בדיוק באורך הרצוי. בלי לחתוך, בלי לקשור, בלי לגלגל שאריות מאחורי הספה.",
      priceLabel: "מחיר: 3! רובל לכל מטר שקוצר",
      stockLabel: "מצב מלאי: 4 - 3i",
      draft: false
    },
    {
      id: "glasses-wipers",
      category: "אופנה ואביזרים",
      name: "מגבים חשמליים להתקנה עצמית על המשקפיים",
      image: "assets/glasses-wipers.webp",
      imageAlt: "מגבים חשמליים להתקנה עצמית על המשקפיים",
      description: "נמאס לנגב את המשקפיים בשרוול? המגבים החשמליים להתקנה עצמית מנקים את העדשות בזמן אמת, ומסונכרנים עם המצמוצים שלכם. ארבעה מצבים!!! 1. טפטוף. 2. גשם. 3. מגב אחורי בצד השני של העדשה - למקרה שהגשם נכנס פנימה. 4. מצב אדים.",
      priceLabel: "מחיר: 9:3 ין לעדשה, 18:3 לזוג",
      stockLabel: "מצב מלאי: -e",
      draft: false
    },
    {
      id: "cotton-coffee",
      category: "אוכל ושתייה",
      name: "ניגצ׳ינו",
      image: "assets/cotton-coffee.webp",
      imageAlt: "ניגצ׳ינו",
      description: "נמאס לכם שהקפה שלכם טעים כמו קפה? הניגצ׳ינו הוא קפה שחור חזק עם טעם כותנה עדין. בלי חלב, בלי קצף, עם שדות סוכר. כל לגימה סופגת את העייפות.",
      priceLabel: "מחיר: 33 לירה מצרית לכוס",
      stockLabel: "מצב מלאי: 0.0042i",
      draft: false
    },
    {
      id: "nonstick-sticker",
      category: "כללי",
      name: "סטיקר שלא נדבק",
      image: "assets/nonstick-sticker.webp",
      imageAlt: "סטיקר שלא נדבק",
      description: "נמאס לכם מסטיקרים בכל מקום? הזמינו חבילה וחלקו לנוער! הסטיקר נדבק מצוין ליומיים בדיוק, ואז מתקלף ונופל מעצמו, בלי להשאיר סימן. ככה הסטיקרים ייעלמו מהתחנות, מהרחובות ומכל מקום שתוקעים אותם מהר.",
      priceLabel: "מחיר: 300 אירו לחבילה",
      stockLabel: "מצב מלאי: 2π / 3",
      draft: false
    },
    {
      id: "open-bottom-bag",
      category: "טיולים ונסיעות",
      name: "תיק עם תחתית נפתחת",
      image: "assets/open-bottom-bag.webp",
      imageAlt: "תיק עם תחתית נפתחת",
      description: "נמאס לחפש בתוך התיק? מושכים את הסקוטש, שני לוחות התחתית נפתחים, וכל הציוד נופל החוצה בבת אחת. מהיר, פשוט, ועם צליל סקוטש מספק. מחברות, ספרים, קלמר וסנדוויץ׳ — הכול נראה מיד, כולל שיעורי הבית שלא עשיתם. בלי רוכסן, בלי לפשפש, בלי לנחש באיזה תא זה.",
      priceLabel: "מחיר: x שקל, כאשר 2x = 7x - 15",
      stockLabel: "מצב מלאי: -19.84",
      draft: false
    },
    {
      id: "reverse-slippers",
      category: "בית וריהוט",
      name: "נעלי בית עם צופר רוורס",
      image: "assets/reverse-slippers.webp",
      imageAlt: "נעלי בית עם צופר רוורס",
      description: "גם אתם דורכים על החתול בלילה? נעלי הבית עם צופר הרוורס מגיעות עם פנסים מלפנים לראייה ברורה בחושך, ואורות רוורס אדומים מאחור. ברגע שאתם הולכים אחורה, הצופר מתחיל לצפצף: ביפ. ביפ. ביפ. החתול יזוז מיד.",
      priceLabel: "מחיר: √9 ביטקוין לזוג",
      stockLabel: "מצב מלאי: √-9",
      draft: false
    },
    {
      id: "dust-spreader",
      category: "מכשירי חשמל",
      name: "שואב אבק מפזר",
      image: "assets/dust-spreader.webp",
      imageAlt: "שואב אבק מפזר",
      description: "נמאס לכם שרק פינה אחת בבית מאובקת ובולטת? שואב האבק המפזר שואב את האבק מהרצפה ומפזר אותו באופן שווה על כל החדר — רצפה, ספה, מדפים, הכול מקבל שכבה אחידה ודקה. ככה שום כתם אבק לא בולט, כי הכול מאובק באותה מידה בדיוק.",
      priceLabel: "מחיר: 1 + 1 + 1 לירה שטרלינג",
      stockLabel: "מצב מלאי: e^π",
      draft: false
    },
    {
      id: "seatbelt-chair",
      category: "בית וריהוט",
      name: "כיסא משרדי עם חגורת בטיחות",
      image: "assets/seatbelt-chair.webp",
      imageAlt: "כיסא משרדי עם חגורת בטיחות",
      description: "גם אתם נרדמים בכיסא במשרד ומתעוררים על הרצפה? חדש בשבילכם - הכיסא המשרדי עם חגורת הבטיחות מחזיק אתכם במקום כל הלילה. חוגרים, נשענים אחורה, וישנים בבטחה — בלי ליפול, בלי להתגלגל, בלי להתעורר מתחת לשולחן. הבוס יחשוב שאתם עובדים עד מאוחר.",
      priceLabel: "מחיר: 12:4 פרנק שווייצרי",
      stockLabel: "מצב מלאי: -0.333...",
      draft: false
    },
    {
      id: "alarm-pillow",
      category: "בית וריהוט",
      name: "כרית מעוררת",
      image: "assets/alarm-pillow.webp",
      imageAlt: "כרית מעוררת",
      description: "השעון המעורר מעיר את כל הבית? חדש -הכרית המעוררת רוטטת מתחת לראש שלכם בדיוק בשעה שקבעתם. בלי צלצול, בלי צפצוף, בלי להעיר את בן או בת הזוג. בן הזוג ממשיך לישון בשלווה, ואתם קמים בזמן ומרצון. כולל כפתור ייעודי למצב שבת שבו הכרית מפסיקה לרטוט לבד אחרי 20 שניות.",
      priceLabel: "מחיר: x דולר אוסטרלי, כאשר x² - 6x + 9 = 0",
      stockLabel: "מצב מלאי: 7i - 2",
      draft: false
    },
    {
      id: "lifetime-toothbrush",
      category: "טיפוח ובריאות",
      name: "מברשת שיניים עם אחסון למשחה",
      image: "assets/lifetime-toothbrush.webp",
      imageAlt: "מברשת שיניים עם אחסון למשחה",
      description: "נמאס להסתובב עם שפופרת משחה ולמרוח אותה על המברשת כל פעם מחדש? הכירו את מברשת השיניים עם מיכל אחסון למשחה! הידית היא מיכל גמיש שמאחסן את המשחה בנוחות בתוך המברשת עצמה. פשוט לוחצים, והמשחה עוברת בצינור פנימי דק מהמיכל שבידית ישר אל ראש המברשת, בהוצאה מיידית ונוחה. בלי שפופרת בתיק, בלי למרוח, בלי לשכוח משחה בטיולים. לוחצים ומצחצחים!",
      priceLabel: "מחיר: 3.0 רופי הודי",
      stockLabel: "מצב מלאי: 1.61803...",
      draft: false
    },
    {
      id: "built-in-bed",
      category: "בית וריהוט",
      name: "מיטה עם שמיכה וכרית מובנים מראש",
      image: "assets/built-in-bed.webp",
      imageAlt: "מיטה עם שמיכה וכרית מובנים מראש",
      description: "נמאס לסדר את המיטה כל בוקר? המיטה עם שמיכה וכרית מובנים מראש מגיעה מוכנה. השמיכה מחוברת למזרן ולא נופלת בלילה, הכרית היא חלק מהמיטה ולא בורחת לרצפה. פשוט מחליקים פנימה וישנים. בבוקר קמים, והמיטה כבר מסודרת. תמיד מסודרת.",
      priceLabel: "מחיר: 30:10 יואן סיני",
      stockLabel: "מצב מלאי: -π²",
      draft: false
    },
    {
      id: "charger-holder",
      category: "מכשירי חשמל",
      name: "מטען שמחזיק את הטלפון",
      image: "assets/charger-holder.webp",
      imageAlt: "מטען שמחזיק את הטלפון",
      description: "נמאס שהטלפון תלוי על הכבל כמו דג על חכה, או שוכב על הרצפה ליד השקע? חדש - מטען מתחבר לשקע, חוט קצר יוצא ממנו ומטעין את הטלפון, ושני תופסנים מהצד תופסים את הטלפון חזק שלא ייפול. הטלפון נטען באוויר, בבטחה, בגובה העיניים. אפשר אפילו לראות את האחוזים עולים בלי להתכופף.",
      priceLabel: "מחיר: 2³ - 5 וון דרום־קוריאני",
      stockLabel: "מצב מלאי: √2 + i",
      draft: false
    },
    {
      id: "folding-shtender",
      category: "בית וריהוט",
      name: "סטענדר מתקפל",
      image: "assets/folding-shtender.webp",
      imageAlt: "סטענדר מתקפל",
      description: "סטענדר גדול רגיל תופס חצי חדר גם כשלא לומדים, ואי אפשר לקחת אותו לשום מקום. הסטענדר המתקפל נראה כמו סטענדר רגיל: בסיס משני פרופילים מוגבהים מעט על רגליות קטנות, פרופיל מחבר להניח עליו רגל, ועוד מוט מרכזי מוגבה מעט בנקודות החיבור לחיזוק ולרגליים, ושני פרופילים מקבילים שעולים למעלה. אבל הפרופילים טלסקופיים ומתכווצים, יושבים על מסילות בבסיס ומתקפלים על ציר, ולוח העץ העליון ניתן לכוונון זווית ולניתוק מלא.",
      priceLabel: "מחיר: log₂8 פזו מקסיקני",
      stockLabel: "מצב מלאי: -42.069",
      draft: false
    },
    {
      id: "expanding-chair",
      category: "בית וריהוט",
      name: "כיסא מתרחב",
      image: "assets/expanding-chair.webp",
      imageAlt: "כיסא מתרחב",
      description: "כיסא משרדי רגיל מגיע במידה אחת. אנשים מגיעים בכמה מידות. הכיסא המתרחב פותר את זה: הידיות יושבות על מסילות ומחליקות הצידה, והמושב והמשענת עשויים משני חצאים עם בד קשיח מקופל כמו אקורדיון באמצע, שנפתח כשהכיסא מתרחב ומתקפל כשהוא מתכווץ. רזים לא יטבעו בכיסא ענק, שמנים לא ייתקעו בין הידיות. הכיסא המושלם לכולם.",
      priceLabel: "מחיר: 3 × 1 ריאל ברזילאי",
      stockLabel: "מצב מלאי: 3e / 2",
      draft: false
    },
    {
      id: "folding-heel",
      category: "אופנה ואביזרים",
      name: "עקב מתקפל",
      image: "assets/folding-heel.webp",
      imageAlt: "עקב מתקפל",
      description: "נעלי עקב נראות נהדר בתחילת הערב, ומרגישות כמו עונש בסופו. העקב המתקפל פותר את זה: בתחילת הערב עקב גבוה ואלגנטי, וכשהגיע הזמן ללכת הביתה העקב מתקפל פנימה על ציר לתוך הסוליה, והנעל הופכת לשטוחה ונוחה להליכה. אלגנטי בערב, שפוי בלילה. בלי לסחוב נעליים ספייר בתיק.",
      priceLabel: "מחיר: (5 + 4):3 קרונה שוודית לזוג",
      stockLabel: "מצב מלאי: ln(-1)",
      draft: false
    },
    {
      id: "stick-on-pockets",
      category: "אופנה ואביזרים",
      name: "כיסים נדבקים לשמלה",
      image: "assets/stick-on-pockets.webp",
      imageAlt: "כיסים נדבקים לשמלה",
      description: "מישהו, מתישהו, החליט שנשים לא צריכות כיסים. הכיסים הנדבקים מתקנים את ההחלטה הזו: כיסים אמיתיים שנדבקים על כל שמלה או חצאית, איפה שתבחרו. טלפון, מפתחות, הכול נכנס. ידיים פנויות, בלי תיק. מגיע בחבילה במגוון צבעים(וחבילות צבעים מותאמות אישית) - להתאים לכל שמלה.",
      priceLabel: "מחיר: 0.3 × 10 קרונה נורווגית לחבילה",
      stockLabel: "מצב מלאי: 12.75",
      draft: false
    },
    {
      id: "half-half-blanket",
      category: "בית וריהוט",
      name: "שמיכה חצי־חצי לזוג",
      image: "assets/half-half-blanket.webp",
      imageAlt: "שמיכה חצי־חצי לזוג",
      description: "בכל לילה אחת קופאת ולאחד חם ,שמיכה אחת לא יכולה לרצות את שניהם. עד עכשיו. חדש - שמיכת חצי-חצי. שמיכת חצי-חצי היא שמיכה זוגית אחת שחצי שלה עבה וחם - שמיכת פוך, והחצי השני דק וקל - שמיכה קייצית, עם מעבר חלק באמצע. כל אחד בצד שלו, באקלים שלו. שלום בית.",
      priceLabel: "מחיר: 3¹ זלוטי פולני",
      stockLabel: "מצב מלאי: 0.5 + 0.5i",
      draft: false
    },
    {
      id: "beeping-keys",
      category: "כללי",
      name: "מפתחות מצפצפים",
      image: "assets/beeping-keys.webp",
      imageAlt: "מפתחות מצפצפים",
      description: "המפתחות תמיד נעלמים בדיוק כשממהרים? מעכשיו לא מחפשים אותם -  קוראים להם: שריקה אחת, צפצוף אחד בתשובה, והם נמצאו. בלי להפוך את הבית, בלי לחפש בכיסים של מעיל מלפני חודש.",
      priceLabel: "מחיר: 15 - 4 × 3 לירה טורקית",
      stockLabel: "מצב מלאי: -100i",
      draft: false
    },
    {
      id: "collecting-umbrella",
      category: "אופנה ואביזרים",
      name: "מטרייה אוספת",
      image: "assets/collecting-umbrella.webp",
      imageAlt: "מטרייה אוספת",
      description: "למה לבזבז מי גשם? המטרייה האוספת מגינה כמו מטרייה רגילה, אבל בשוליים החיצוניים שלה יש מרזב, וזה פיצ\u0027ר רציני: שום טיפה לא זולגת מהקצה עליכם או על מי שלידכם. המים נאספים למרזב וזורמים בשמונה צינורות דקים וגמישים, אחד מכל פינה, בשיפוע מטה לתוך המוט המרכזי. הצינורות גמישים, אז הם לא מפריעים למי שעומד מתחת ולא מפריעים בקיפול. המוט דק ונוח לאחיזה ומתרחב רק רגע לפני המחבר. ובקצה: חיבור כפול, באמצע הברגה לבקבוק עם ראש קטן, ושם גם עוברים המים, ומסביבה הברגה גדולה יותר לבקבוק עם ראש גדול. ככה מרוויחים שני סוגי בקבוקים שיכולים להתחבר.",
      priceLabel: "מחיר: 3 + 3 - 3 דינר ירדני",
      stockLabel: "מצב מלאי: π^e",
      draft: false
    },
    {
      id: "glasses-mirrors",
      category: "אופנה ואביזרים",
      name: "מראות להתקנה עצמית על המשקפיים",
      image: "assets/glasses-mirrors.jpg",
      imageAlt: "מראות להתקנה עצמית על המשקפיים",
      description: "אם כבר יש מקום פנוי בקצה המשקפיים, למה לא לשים שם מראה ולהרחיב את מרחב הראייה? שתי מראות קטנות מתקינות את עצמן בקצה המסגרת, בזווית החוצה ואחורה  ואפשר לראות איתן אחורה בלי לסובב את הראש. והופ, השדייה ראיה התרחב ל 330°",
      priceLabel: "מחיר: x דירהם אמירתי לזוג, כאשר x:2 = 1.5",
      stockLabel: "מצב מלאי: -√5",
      draft: false
    },
    {
      id: "extra-nostril",
      category: "טיפוח ובריאות",
      name: "נחיר נוסף",
      image: "assets/extra-nostril.webp",
      imageAlt: "נחיר נוסף",
      description: "מצוננים? נחיר אחד סתום, השני בקושי עובד, ואתם נושמים מהפה כמו דג? הכירו את הנחיר הנוסף של בלה הפרה! נחיר שלישי שמחברים בצד האף רק כשמצוננים, ומורידים כשהצינון עובר. הוא נראה כמו נחיר אמיתי, הוא נוח על האף ובאותו צבע ובאותו מרקם של העור. אפשר לקנות ימין, אפשר לקנות שמאל, ואפשר גם וגם, למקרים קיצוניים שגם הנחיר השלישי נסתם. מגיע בשלל צבעים לבחירה, כדי שיתאים בדיוק לעור שלכם.",
      priceLabel: "מחיר: 6:2 באט תאילנדי לנחיר, 12:2 באט תאילנדי לזוג",
      stockLabel: "מצב מלאי: 3.0001",
      draft: false
    },
    {
      id: "plate-microwave",
      category: "מכשירי חשמל",
      name: "מיקרוגל שמחמם רק את הצלחת",
      image: "assets/plate-microwave.webp",
      imageAlt: "מיקרוגל שמחמם רק את הצלחת",
      description: "נמאס לכם ממיקרוגל שמחמם את האוכל ומשאיר את הצלחת קרה? הכירו את המיקרוגל של בלה הפרה, שמחמם רק את הצלחת! מכניסים צלחת עם אוכל, לוחצים על הכפתור, ותוך דקה הצלחת לוהטת ומעלה אדים. האוכל נשאר קר, רענן ומוכן לאכילה בדיוק כמו שהוא. מושלם למי שאוהב צלחת חמה.",
      priceLabel: "מחיר: 3²:3 דונג וייטנאמי",
      stockLabel: "מצב מלאי: e^(-iπ)",
      draft: false
    },
    {
      id: "backpack-chair",
      category: "טיולים ונסיעות",
      name: "תיק טיולים שהופך לכיסא",
      image: "assets/backpack-chair.webp",
      imageAlt: "תיק טיולים שהופך לכיסא",
      description: "מטיילים שעות, מגיעים לתצפית, ואין איפה לשבת? הכירו את תיק הטיולים שהופך לכיסא! בדרך הוא תיק טיולים גדול ונוח, עם מקום לכל הציוד. בתחתית התיק מחכים פאנל המושב והרגליים המתקפלות. מגיעים לנקודת המנוחה, פותחים את הרגליים, פורשים את המושב, וגוף התיק הופך למשענת נוחה. כל הציוד נשאר בתיק, אתם יושבים בנוחות, והנוף כולו שלכם.",
      priceLabel: "מחיר: 100 - 97 רנד דרום־אפריקאי",
      stockLabel: "מצב מלאי: -8.125i",
      draft: false
    },
    {
      id: "chair-backpack",
      category: "טיולים ונסיעות",
      name: "כיסא שהופך לתיק טיולים",
      image: "assets/chair-backpack.webp",
      imageAlt: "כיסא שהופך לתיק טיולים",
      description: "יושבים בנוחות בתצפית, ופתאום עולה בכם חשק להתחיל ללכת? הכירו את הכיסא שהופך לתיק טיולים! בהתחלה הוא כיסא שטח רגיל ונוח, עם מושב, משענת ורגליים יציבות, ובגב המשענת כיס גדול עם רצועות כתף. כשרוצים ללכת מקפלים את המושב כלפי מעלה אל המשענת, סוגרים אותו ברוכסן לתא אחסון גדול, מקפלים את הרגליים צמוד לצדי התיק, שולפים את רצועות הכתף מהכיס, מהעבירים אותן לצד השני והכיסא הופך לתיק טיולים מלא על הגב. כל הציוד בפנים, הכיסא על הגב, והשביל כולו שלכם.",
      priceLabel: "מחיר: x דולר ניו־זילנדי, כאשר (x - 3)(x + 5) = 0 ו־x \u003e 0",
            stockLabel: "מצב מלאי: 22/7 - π",
      draft: false
    },
    {
      id: "ceiling-cooling",
      category: "בית וריהוט",
      name: "קירור תקרתי",
      image: "assets/ceiling-cooling.webp",
      imageAlt: "קירור תקרתי",
      description: "קור יורד למטה, אז למה לקרר מהרצפה? הכירו את הקירור התקרתי של בלה הפרה! צינורות קירור עוברים בתוך התקרה ומקררים אותה מלמעלה, והקור יורד עליכם בעצמו, בדיוק כמו שהוא אוהב. בלי מזגן שמייבש, בלי מאוורר שמרעיש. כל הבית קריר מהתקרה ועד הרצפה.",
      priceLabel: "מחיר: x דולר סינגפורי, כאשר log₃27 = x",
      stockLabel: "מצב מלאי: -273.15i",
      draft: false
    },
    {
      id: "wall-curtain",
      category: "בית וריהוט",
      name: "וילון עם דוגמת קיר",
      image: "assets/wall-curtain.webp",
      imageAlt: "וילון עם דוגמת קיר",
      description: "רוצים חלון, אבל רק כשאתם מחליטים? הכירו את הוילון עם דוגמת הקיר של בלה הפרה! כשהוילון סגור, הקיר נראה רציף והחלון נעלם לגמרי. מושכים את הקצה, והחלון חוזר עם כל האור. מגיע בהתאמה אישית לצבע הקיר שלכם, כולל המרקם.",
      priceLabel: "מחיר: 3.00 זלוטי פולני למטר",
      stockLabel: "מצב מלאי: -7.07i",
      draft: false
    },
    {
      id: "heating-pillow",
      category: "בית וריהוט",
      name: "כרית מחממת",
      image: "assets/heating-pillow.webp",
      imageAlt: "כרית מחממת",
      description: "החדר קפוא, אבל הראש חם. הכירו את הכרית המחממת של בלה הפרה! כרית שמתחממת מבפנים ומחממת את כל הראש, האוזניים והצוואר, עם שלוש דרגות חום: פושר, נעים וחם. מחברים לחשמל, מניחים את הראש, והחורף נשאר בחוץ. מתאימה ללילות קרים ולכל מי שהכרית שלו תמיד קרה מדי.",
      priceLabel: "מחיר: 3×1 ריאל סעודי",
      stockLabel: "מצב מלאי: e² - 1",
      draft: false
    }
    // ,{
    //   id: "product-id-in-english",
    //   category: "קטגוריה",
    //   name: "שם המוצר",
    //   image: "assets/your-image.jpg",
    //   imageAlt: "תיאור קצר של התמונה",
    //   description: "תיאור המוצר",
    //   priceLabel: "מחיר: ...",
    //   stockLabel: "מצב מלאי: ...",
    //   draft: false
    // }
  ],

  // ---------- תגובות מזויפות ----------
  // לעריכה: אלה תגובות טיוטה מזויפות. החלף בשמות ובטקסטים שלך,
  // הוסף תגובות לפי התבנית, או מחק והשאר מערך ריק: comments: []
  // תגובה למוצר: productId חייב להיות ה-id של המוצר.
  // תגובה כללית על החנות: target: "shop" (בלי productId).
  // status: "approved" מוצג; כל ערך אחר מוסתר (למתינות עתידית).
  // rating: דירוג כוכבים שלם בין 1 ל-5.
  comments: [
    // --- תגובות על טוסטר טטראדר ---
    {
      id: "c1",
      productId: "tetrahedron-toaster",
      author: "לקוח מרוצה שלא היה",
      rating: 5,
      text: "קניתי. לא קיבלתי כלום. חמישה כוכבים.",
      status: "approved",
      draft: true
    },
    {
      id: "c2",
      productId: "tetrahedron-toaster",
      author: "אופה בדימוס",
      rating: 5,
      text: "הטוסט יצא בצורת פירמידה. הלחם שלי מעולם לא היה גאומטרי כל כך.",
      status: "approved",
      draft: true
    },
    {
      id: "c6",
      productId: "tetrahedron-toaster",
      author: "גאומטריקן מתוסכל",
      rating: 2,
      text: "ניסיתי למרוח חמאה על פירמידה. החמאה החליקה לצלע הרביעית ונעלמה.",
      status: "approved",
      draft: true
    },
    {
      id: "c7",
      productId: "tetrahedron-toaster",
      author: "שכן מהקומה השנייה",
      rating: 4,
      text: "לא הזמנתי, אבל הריח של הטוסט המשולש הגיע עד המעלית.",
      status: "approved",
      draft: true
    },
    {
      id: "c8",
      productId: "tetrahedron-toaster",
      author: "אנונימי עם מזלג",
      rating: 1,
      text: "המלאי היה משוואה ולא הבנתי אם x=3 או שזה מספר הטוסטים שמותר לי לאכול.",
      status: "approved",
      draft: true
    },
    {
      id: "c9",
      productId: "tetrahedron-toaster",
      author: "מבקר אלקטרוניקה",
      rating: 5,
      text: "מחיר הוגן מאוד ביחס לביטקוין, רק חבל שהטוסטר מתווכח איתי בבוקר.",
      status: "approved",
      draft: true
    },

    // --- תגובות על פוסטר של דינוזאור ---
    {
      id: "c10",
      productId: "dinosaur-poster",
      author: "מעצב פנים",
      rating: 5,
      text: "תליתי בסלון. הדינוזאור עם הראסטות הפך לבעל הבית ואני משלם לו שכירות.",
      status: "approved",
      draft: true
    },
    {
      id: "c11",
      productId: "dinosaur-poster",
      author: "פליאונטולוגית בשוק",
      rating: 4,
      text: "מבחינה מדעית הסטגוזאור לא הסתרק כך, אבל מי אני שאשפוט חופשה בחוף.",
      status: "approved",
      draft: true
    },
    {
      id: "c12",
      productId: "dinosaur-poster",
      author: "רוכב מנוסה",
      rating: 3,
      text: "שלושה סנט זה זול מדי, חשדתי שזה תרמית, ובאמת לא הצלחתי לשלם.",
      status: "approved",
      draft: true
    },
    {
      id: "c13",
      productId: "dinosaur-poster",
      author: "חובב חופים",
      rating: 5,
      text: "הפוסטר גרם לי להאמין שהאיש בגלימה הכתומה באמת הגיע לים בזמן.",
      status: "approved",
      draft: true
    },
    {
      id: "c14",
      productId: "dinosaur-poster",
      author: "מסגר קירות",
      rating: 2,
      text: "הקיר שלי התלונן שהדינוזאור מביט עליו בהתנשאות.",
      status: "approved",
      draft: true
    },

    // --- תגובות על פוסטר של סוס בעזריאלי ---
    {
      id: "c15",
      productId: "azrieli-horse-poster",
      author: "עובד באיילון",
      rating: 5,
      text: "רואים אותו מהפקק כל בוקר. הסוס היחיד שנראה רגוע ממגדלי עזריאלי.",
      status: "approved",
      draft: true
    },
    {
      id: "c16",
      productId: "azrieli-horse-poster",
      author: "חובב מעילי עור",
      rating: 4,
      text: "שלושה אירו על סוס במעיל עור על כיסא נדנדה — עסקת המאה שלא בוצעה.",
      status: "approved",
      draft: true
    },
    {
      id: "c17",
      productId: "azrieli-horse-poster",
      author: "שומר בקניון",
      rating: 3,
      text: "הוא ישב על הגג לפניי. לא העזתי לבקש ממנו לזוז.",
      status: "approved",
      draft: true
    },
    {
      id: "c18",
      productId: "azrieli-horse-poster",
      author: "אורח לרגע",
      rating: 5,
      text: "צילמתי את המסך ותליתי במקרר. מרגיע יותר ממרכך שיער.",
      status: "approved",
      draft: true
    },
    {
      id: "c19",
      productId: "azrieli-horse-poster",
      author: "מתנגד לכיסאות נדנדה",
      rating: 1,
      text: "לא ברור לי איך סוס השיג משקפי שמש כאלה. מוריד כוכב מקנאה.",
      status: "approved",
      draft: true
    },

    // --- תגובות כלליות על החנות (עמוד קישורים) ---
    {
      id: "c3",
      target: "shop",
      author: "מבקר",
      rating: 5,
      text: "הגעתי לפי גוגל מפות. לא היה שם כלום. בדיוק כמו שהובטח.",
      status: "approved",
      draft: true
    },
    {
      id: "c4",
      target: "shop",
      author: "עובר אורח",
      rating: 3,
      text: "הצוות אדיב ואכזרי בו־זמנית. לא הצלחתי להחליט אם להיעלב.",
      status: "approved",
      draft: true
    },
    {
      id: "c5",
      target: "shop",
      author: "כלכלן",
      rating: 4,
      text: "ניסיתי לשלם. סירבו לקחת כסף. זו החנות הכי ישרה שפגשתי.",
      status: "approved",
      draft: true
    },
    {
      id: "c20",
      target: "shop",
      author: "קונה נחוש",
      rating: 2,
      text: "לחצתי על מעבר לקופה שבע פעמים. הקופאי עדיין בהפסקה.",
      status: "approved",
      draft: true
    },
    {
      id: "c21",
      target: "shop",
      author: "עורך דין של הטוסטר",
      rating: 5,
      text: "מייצג את המוצר. הלקוח שלי מרוצה מאוד מכך שהוא לא נמכר.",
      status: "approved",
      draft: true
    },

    // --- תגובות על שולחן תקרה ---
    {
      id: "c22",
      productId: "ceiling-table",
      author: "לקוח מופתע",
      rating: 4,
      text: "הזרת שלי לא נפגעה כבר חודש. חודש!",
      status: "approved",
      draft: false
    },
    {
      id: "c23",
      productId: "ceiling-table",
      author: "שכן מהבניין",
      rating: 5,
      text: "שולחן יפהפה עם גימור מושלם",
      status: "approved",
      draft: false
    },
    {
      id: "c24",
      productId: "ceiling-table",
      author: "קונה סדרתי",
      rating: 4,
      text: "המשלוח הגיע בזמן, אבל אני ממש לא ממליץ על התקנה עצמית",
      status: "approved",
      draft: false
    },
    {
      id: "c25",
      productId: "ceiling-table",
      author: "מבקר אמיץ",
      rating: 5,
      text: "לא מומלץ לילדים קטנים, הם מנדנדים אותו בזמן האוכל",
      status: "approved",
      draft: false
    },
    // --- תגובות על מנעול אצבע לדלת ---
    {
      id: "c26",
      productId: "finger-lock",
      author: "חובב גאדג׳טים",
      rating: 3,
      text: "לא הבנתי איך אני מגדיר את האצבע שלי בתור המפתח, עזרה? מישהו?",
      status: "approved",
      draft: false
    },
    {
      id: "c27",
      productId: "finger-lock",
      author: "צרכנית נבונה",
      rating: 5,
      text: "מדהים, זה כמו טביעת אצבע אבל מתאים גם לשבת",
      status: "approved",
      draft: false
    },
    {
      id: "c28",
      productId: "finger-lock",
      author: "אורח לרגע",
      rating: 3,
      text: "קצת בעייתי כשרוצים לתת לאחרים להתארח בבית",
      status: "approved",
      draft: false
    },
    {
      id: "c29",
      productId: "finger-lock",
      author: "סטודנט עייף",
      rating: 4,
      text: "הילד הקטן לא הצליח לפתוח עם האצבעות שלו כי הם קטנות מידי",
      status: "approved",
      draft: false
    },
    // --- תגובות על כבל מקצר ---
    {
      id: "c30",
      productId: "shortening-cable",
      author: "מטייל ותיק",
      rating: 5,
      text: "אירגן באופן נפלא את הכבלים בבית",
      status: "approved",
      draft: false
    },
    {
      id: "c31",
      productId: "shortening-cable",
      author: "קונה זהיר",
      rating: 5,
      text: "בתור חשמלאי אני יכול להגיד שזה מציאה ושאני אמשיך להזמין מפה",
      status: "approved",
      draft: false
    },
    {
      id: "c32",
      productId: "shortening-cable",
      author: "מתעניין שקט",
      rating: 3,
      text: "קצת בעייתי שזה בלתי הפיך הקיצור, אשמח שתסדרו את זה",
      status: "approved",
      draft: false
    },
    {
      id: "c33",
      productId: "shortening-cable",
      author: "בליין לילי",
      rating: 5,
      text: "מדהים!!!!! איזו טכנולוגיה נפלאה!!!!!",
      status: "approved",
      draft: false
    },
    {
      id: "c34",
      productId: "shortening-cable",
      author: "מומחה לבית",
      rating: 4,
      text: "איפה הכבל הזה היה כל החיים שלי!!???",
      status: "approved",
      draft: false
    },
    // --- תגובות על מגבים חשמליים להתקנה עצמית על המשקפיים ---
    {
      id: "c35",
      productId: "glasses-wipers",
      author: "לקוחה מרוצה",
      rating: 5,
      text: "מצב 3 שינה לי את החיים. הגשם מבפנים כבר לא מפחיד.",
      status: "approved",
      draft: false
    },
    {
      id: "c36",
      productId: "glasses-wipers",
      author: "הייטקיסט עייף",
      rating: 4,
      text: "מסונכרן בדיוק עם המצמוץ שלי.",
      status: "approved",
      draft: false
    },
    {
      id: "c37",
      productId: "glasses-wipers",
      author: "חובב המצאות",
      rating: 5,
      text: "מדהים, אני שמח שמישהן הרים את הכפפה.",
      status: "approved",
      draft: false
    },
    {
      id: "c38",
      productId: "glasses-wipers",
      author: "קונה מאוכזב",
      rating: 5,
      text: "מדהים",
      status: "approved",
      draft: false
    },
    {
      id: "c39",
      productId: "glasses-wipers",
      author: "משתמש קבוע",
      rating: 5,
      text: "נפלא",
      status: "approved",
      draft: false
    },
    {
      id: "c40",
      productId: "glasses-wipers",
      author: "פילוסוף מקומי",
      rating: 5,
      text: "וואו, אני יכול לנהוג בגשם",
      status: "approved",
      draft: false
    },
    {
      id: "c41",
      productId: "glasses-wipers",
      author: "מעריץ סודי",
      rating: 3,
      text: "לא הבנתי איך להחליף מצבים, אפשר עזרה בבקשה?",
      status: "approved",
      draft: false
    },
    // --- תגובות על ניגצ׳ינו ---
    {
      id: "c42",
      productId: "cotton-coffee",
      author: "נסיין אמיץ",
      rating: 4,
      text: "טעם של כותנה. רך. מוזר. עוד כוס.",
      status: "approved",
      draft: false
    },
    {
      id: "c43",
      productId: "cotton-coffee",
      author: "מבקר קפדן",
      rating: 4,
      text: "אוקי, זה מוזר",
      status: "approved",
      draft: false
    },
    {
      id: "c44",
      productId: "cotton-coffee",
      author: "אמא מודאגת",
      rating: 3,
      text: "סימו לב שיש שחור ענק ושחור קטן",
      status: "approved",
      draft: false
    },
    {
      id: "c45",
      productId: "cotton-coffee",
      author: "אבא פרקטי",
      rating: 2,
      text: "ברח לי עם הפרטי אשראי",
      status: "approved",
      draft: false
    },
    {
      id: "c46",
      productId: "cotton-coffee",
      author: "קונה בדימוס",
      rating: 2,
      text: "משום מה התנגד לשתייה ודרש זכויות",
      status: "approved",
      draft: false
    },
    // --- תגובות על סטיקר שלא נדבק ---
    {
      id: "c47",
      productId: "nonstick-sticker",
      author: "שכנה סקרנית",
      rating: 4,
      text: "חילקתי לנוער בתחנה. אחרי יומיים הכול נקי.",
      status: "approved",
      draft: false
    },
    {
      id: "c48",
      productId: "nonstick-sticker",
      author: "ספקן מנוסה",
      rating: 4,
      text: "הדבקתי על המקרר תזכורת. אחרי יומיים שכחתי. בדיוק כמתוכנן.",
      status: "approved",
      draft: false
    },
    {
      id: "c49",
      productId: "nonstick-sticker",
      author: "צייד מציאות",
      rating: 4,
      text: "הסטיקר היחיד שמכבד את עצמו ועוזב בזמן.",
      status: "approved",
      draft: false
    },
    {
      id: "c50",
      productId: "nonstick-sticker",
      author: "לקוח מופתע",
      rating: 3,
      text: "הבעיה שזה לא מוריד את אלה שכבר קיימים, אשמח שתכינו מוצר שעושה את זה.",
      status: "approved",
      draft: false
    },
    // --- תגובות על תיק עם תחתית נפתחת ---
    {
      id: "c51",
      productId: "open-bottom-bag",
      author: "שכן מהבניין",
      rating: 5,
      text: "מוצא הכל בקלות, נפלא.",
      status: "approved",
      draft: false
    },
    {
      id: "c52",
      productId: "open-bottom-bag",
      author: "קונה סדרתי",
      rating: 3,
      text: "יש איזה פיצ\u0027ר שעוזר להכניס הכל בחזרה לתיק?",
      status: "approved",
      draft: false
    },
    {
      id: "c53",
      productId: "open-bottom-bag",
      author: "מבקר אמיץ",
      rating: 4,
      text: "צליל הסקוטש לבד שווה את המחיר.",
      status: "approved",
      draft: false
    },
    // --- תגובות על נעלי בית עם צופר רוורס ---
    {
      id: "c54",
      productId: "reverse-slippers",
      author: "חובב גאדג׳טים",
      rating: 1,
      text: "אל תעשו את הטעות הזו",
      status: "approved",
      draft: false
    },
    {
      id: "c55",
      productId: "reverse-slippers",
      author: "צרכנית נבונה",
      rating: 5,
      text: "ביפ. ביפ. ביפ. ככה נשמע שלום בית.",
      status: "approved",
      draft: false
    },
    {
      id: "c56",
      productId: "reverse-slippers",
      author: "אורח לרגע",
      rating: 4,
      text: "הפנסים מקדימה עוזרים גם למצוא את המקרר.",
      status: "approved",
      draft: false
    },
    {
      id: "c57",
      productId: "reverse-slippers",
      author: "סטודנט עייף",
      rating: 2,
      text: "לא להשתמש שיש אנשים אחרים בבית",
      status: "approved",
      draft: false
    },
    {
      id: "c58",
      productId: "reverse-slippers",
      author: "מטייל ותיק",
      rating: 1,
      text: "למה מכרתם את זה לבעלי!!!?? זה מעיר אותי ואז הילדים כל לילה",
      status: "approved",
      draft: false
    },
    // --- תגובות על שואב אבק מפזר ---
    {
      id: "c59",
      productId: "dust-spreader",
      author: "קונה זהיר",
      rating: 4,
      text: "כל הבית מאובק באותה מידה. שוויון מלא.",
      status: "approved",
      draft: false
    },
    {
      id: "c60",
      productId: "dust-spreader",
      author: "מתעניין שקט",
      rating: 2,
      text: "אמא שלי לא אהבה את הרעיון",
      status: "approved",
      draft: false
    },
    {
      id: "c61",
      productId: "dust-spreader",
      author: "בליין לילי",
      rating: 4,
      text: "שוויון מלא בכל הבית. העיקרון יפה.",
      status: "approved",
      draft: false
    },
    {
      id: "c62",
      productId: "dust-spreader",
      author: "מומחה לבית",
      rating: 2,
      text: "לא מתאים לאנשים עם אסתמה",
      status: "approved",
      draft: false
    },
    {
      id: "c63",
      productId: "dust-spreader",
      author: "לקוחה מרוצה",
      rating: 3,
      text: "אחרי מספיק שימושים פשוט רואים אבק בכל הבית, נראלי שפיספסתי משהו.",
      status: "approved",
      draft: false
    },
    // --- תגובות על כיסא משרדי עם חגורת בטיחות ---
    {
      id: "c64",
      productId: "seatbelt-chair",
      author: "הייטקיסט עייף",
      rating: 1,
      text: "מי המטומטם שחשב על הדבר הלא יעיל הזה?",
      status: "approved",
      draft: false
    },
    {
      id: "c65",
      productId: "seatbelt-chair",
      author: "חובב המצאות",
      rating: 4,
      text: "חגורה אחת שינתה את הקריירה שלי.",
      status: "approved",
      draft: false
    },
    {
      id: "c66",
      productId: "seatbelt-chair",
      author: "קונה מאוכזב",
      rating: 4,
      text: "התעוררתי בכיסא, לא מתחת לשולחן. התקדמות.",
      status: "approved",
      draft: false
    },
    {
      id: "c67",
      productId: "seatbelt-chair",
      author: "משתמש קבוע",
      rating: 5,
      text: "נהדר לילדים",
      status: "approved",
      draft: false
    },
    // --- תגובות על כרית מעוררת ---
    {
      id: "c68",
      productId: "alarm-pillow",
      author: "פילוסוף מקומי",
      rating: 4,
      text: "בן הזוג ישן, אני קם בזמן. מערכת מושלמת.",
      status: "approved",
      draft: false
    },
    {
      id: "c69",
      productId: "alarm-pillow",
      author: "מעריץ סודי",
      rating: 5,
      text: "מומלץ ביותר",
      status: "approved",
      draft: false
    },
    {
      id: "c70",
      productId: "alarm-pillow",
      author: "נסיין אמיץ",
      rating: 4,
      text: "בלי צלצול, בלי צפצוף, קמים בזמן.",
      status: "approved",
      draft: false
    },
    {
      id: "c71",
      productId: "alarm-pillow",
      author: "מבקר קפדן",
      rating: 4,
      text: "יש את זה גם בגרמין(מלמל)",
      status: "approved",
      draft: false
    },
    {
      id: "c72",
      productId: "alarm-pillow",
      author: "אמא מודאגת",
      rating: 5,
      text: "נפלא, לא עוד מנגינה מעצבנת של שעונים מעוררים.",
      status: "approved",
      draft: false
    },
    {
      id: "c73",
      productId: "alarm-pillow",
      author: "אבא פרקטי",
      rating: 4,
      text: "יעיל גם בתור כרית מסאז\u0027",
      status: "approved",
      draft: false
    },
    // --- תגובות על מברשת שיניים עם אחסון למשחה ---
    {
      id: "c74",
      productId: "lifetime-toothbrush",
      author: "קונה בדימוס",
      rating: 5,
      text: "נפלא",
      status: "approved",
      draft: false
    },
    {
      id: "c75",
      productId: "lifetime-toothbrush",
      author: "שכנה סקרנית",
      rating: 5,
      text: "בטיול האחרון לא סחבתי שפופרת. חופש.",
      status: "approved",
      draft: false
    },
    {
      id: "c76",
      productId: "lifetime-toothbrush",
      author: "ספקן מנוסה",
      rating: 4,
      text: "מאוד יעיל",
      status: "approved",
      draft: false
    },
    {
      id: "c77",
      productId: "lifetime-toothbrush",
      author: "צייד מציאות",
      rating: 4,
      text: "חוסך ממך לחשוב כשאתה עייף",
      status: "approved",
      draft: false
    },
    {
      id: "c78",
      productId: "lifetime-toothbrush",
      author: "לקוח מופתע",
      rating: 5,
      text: "נהדר לילדים, ממליץ",
      status: "approved",
      draft: false
    },
    {
      id: "c79",
      productId: "lifetime-toothbrush",
      author: "שכן מהבניין",
      rating: 3,
      text: "תזהרו לו ללחוץ חזק מידי(במיוחד שהמברשת פונה אליכם)",
      status: "approved",
      draft: false
    },
    // --- תגובות על מיטה עם שמיכה וכרית מובנים מראש ---
    {
      id: "c80",
      productId: "built-in-bed",
      author: "קונה סדרתי",
      rating: 4,
      text: "המיטה תמיד מסודרת. אמא שלי לא מאמינה.",
      status: "approved",
      draft: false
    },
    {
      id: "c81",
      productId: "built-in-bed",
      author: "מבקר אמיץ",
      rating: 4,
      text: "קצת קשה להיכנס כל פעם מתחת לשמיכה אבל שווה את זה",
      status: "approved",
      draft: false
    },
    {
      id: "c82",
      productId: "built-in-bed",
      author: "חובב גאדג׳טים",
      rating: 4,
      text: "המיטה תמיד מסודרת ומוכנה לשינה.",
      status: "approved",
      draft: false
    },
    // --- תגובות על מטען שמחזיק את הטלפון ---
    {
      id: "c83",
      productId: "charger-holder",
      author: "צרכנית נבונה",
      rating: 4,
      text: "יש סיכוי להתאים את זה גם לבוקסות? אבל שמתי 5 כי לטלפונים זה נהדר",
      status: "approved",
      draft: false
    },
    {
      id: "c84",
      productId: "charger-holder",
      author: "אורח לרגע",
      rating: 4,
      text: "הטלפון נשאר במקום, בטוח ונטען.",
      status: "approved",
      draft: false
    },
    {
      id: "c85",
      productId: "charger-holder",
      author: "סטודנט עייף",
      rating: 4,
      text: "התופסנים מחזיקים יותר טוב ממני.",
      status: "approved",
      draft: false
    },
    {
      id: "c86",
      productId: "charger-holder",
      author: "מטייל ותיק",
      rating: 4,
      text: "זה כלכ כך טוב שזה הפך למקום הקבוע שלו",
      status: "approved",
      draft: false
    },
    {
      id: "c87",
      productId: "charger-holder",
      author: "קונה זהיר",
      rating: 5,
      text: "יהיה נהדר אם תעשו שהחיבור יהיה יותר מהיר",
      status: "approved",
      draft: false
    },
    {
      id: "c88",
      productId: "charger-holder",
      author: "מתעניין שקט",
      rating: 4,
      text: "יש כזה גם למחשבים ניידים?",
      status: "approved",
      draft: false
    },
    // --- תגובות על סטענדר מתקפל ---
    {
      id: "c89",
      productId: "folding-shtender",
      author: "בליין לילי",
      rating: 4,
      text: "מתקפל שטוח, לא בצורת T. בדיוק כמו שהובטח.",
      status: "approved",
      draft: false
    },
    {
      id: "c90",
      productId: "folding-shtender",
      author: "מומחה לבית",
      rating: 4,
      text: "לומד בעמידה, מקפל, החדר חוזר להיות חדר.",
      status: "approved",
      draft: false
    },
    {
      id: "c91",
      productId: "folding-shtender",
      author: "לקוחה מרוצה",
      rating: 5,
      text: "השטייגען נהדר",
      status: "approved",
      draft: false
    },
    {
      id: "c92",
      productId: "folding-shtender",
      author: "הייטקיסט עייף",
      rating: 3,
      text: "זה כבד, יש סיכוי למצוא דרך להפוך את זה לתיק? (לחבר לו כתפיות וכזה..)",
      status: "approved",
      draft: false
    },
    // --- תגובות על כיסא מתרחב ---
    {
      id: "c93",
      productId: "expanding-chair",
      author: "חובב המצאות",
      rating: 4,
      text: "הכיסא התאים את עצמו אליי. סוף סוף מישהו.",
      status: "approved",
      draft: false
    },
    {
      id: "c94",
      productId: "expanding-chair",
      author: "קונה מאוכזב",
      rating: 5,
      text: "האקורדיון באמצע הוא גאונות שקטה.",
      status: "approved",
      draft: false
    },
    {
      id: "c95",
      productId: "expanding-chair",
      author: "משתמש קבוע",
      rating: 4,
      text: "לא לכווץ כשמישהו יושב. ניסינו. לא ניסוי חברתי.",
      status: "approved",
      draft: false
    },
    {
      id: "c96",
      productId: "expanding-chair",
      author: "פילוסוף מקומי",
      rating: 4,
      text: "סוף סוף כיסאות משרדיים שאני לא נתקע כל פעם שאני יושב",
      status: "approved",
      draft: false
    },
    {
      id: "c97",
      productId: "expanding-chair",
      author: "מעריץ סודי",
      rating: 4,
      text: "פעם ראשונה שקמתי והכיסא לא קם איתי",
      status: "approved",
      draft: false
    },
    // --- תגובות על עקב מתקפל ---
    {
      id: "c98",
      productId: "folding-heel",
      author: "נסיין אמיץ",
      rating: 4,
      text: "אלגנטית בערב, שפויה בלילה. בדיוק.",
      status: "approved",
      draft: false
    },
    {
      id: "c99",
      productId: "folding-heel",
      author: "מבקר קפדן",
      rating: 4,
      text: "ממליצה בחום",
      status: "approved",
      draft: false
    },
    {
      id: "c100",
      productId: "folding-heel",
      author: "אמא מודאגת",
      rating: 4,
      text: "בלי נעליים ספייר בתיק. התיק קל, הרגליים מאושרות.",
      status: "approved",
      draft: false
    },
    // --- תגובות על כיסים נדבקים לשמלה ---
    {
      id: "c101",
      productId: "stick-on-pockets",
      author: "אבא פרקטי",
      rating: 5,
      text: "טלפון ומפתחות בכיס של שמלה. היסטוריה.",
      status: "approved",
      draft: false
    },
    {
      id: "c102",
      productId: "stick-on-pockets",
      author: "קונה בדימוס",
      rating: 4,
      text: "ידיים פנויות, בלי תיק. למה זה לא תמיד ככה?",
      status: "approved",
      draft: false
    },
    {
      id: "c103",
      productId: "stick-on-pockets",
      author: "שכנה סקרנית",
      rating: 3,
      text: "שימו לב לא לשים בכביסה על מעל 100°, זה מחליש את הדבק (ולפעמים שורף את השמלה עצמה אבל זה שטויות)",
      status: "approved",
      draft: false
    },
    {
      id: "c104",
      productId: "stick-on-pockets",
      author: "ספקן מנוסה",
      rating: 3,
      text: "הדבקתי בטעות לעור, מישהו יכול להסביר לי איך מורידים?😬",
      status: "approved",
      draft: false
    },
    // --- תגובות על שמיכה חצי־חצי לזוג ---
    {
      id: "c105",
      productId: "half-half-blanket",
      author: "צייד מציאות",
      rating: 5,
      text: "אני בחורף, הוא בקיץ, באותה מיטה. שלום בית.",
      status: "approved",
      draft: false
    },
    {
      id: "c106",
      productId: "half-half-blanket",
      author: "לקוח מופתע",
      rating: 4,
      text: "התגלגלתי לצד הלא נכון. שינוי אקלים פתאומי.",
      status: "approved",
      draft: false
    },
    {
      id: "c107",
      productId: "half-half-blanket",
      author: "שכן מהבניין",
      rating: 5,
      text: "ממליץ לשלב ביחד עם המיטה שמסודרת תמיד, יכול להיות נהדר",
      status: "approved",
      draft: false
    },
    // --- תגובות על מפתחות מצפצפים ---
    {
      id: "c108",
      productId: "beeping-keys",
      author: "קונה סדרתי",
      rating: 5,
      text: "מדהים",
      status: "approved",
      draft: false
    },
    {
      id: "c109",
      productId: "beeping-keys",
      author: "מבקר אמיץ",
      rating: 5,
      text: "לא מחפשים יותר, קוראים להם. עובד.",
      status: "approved",
      draft: false
    },
    {
      id: "c110",
      productId: "beeping-keys",
      author: "חובב גאדג׳טים",
      rating: 4,
      text: "המפתחות עונים מיד. תמיד נמצאים.",
      status: "approved",
      draft: false
    },
    {
      id: "c111",
      productId: "beeping-keys",
      author: "צרכנית נבונה",
      rating: 4,
      text: "קניתי מלא וחיברתי לכל דבר שאני מאבד, מגרביים ועד הבית, ממליץ מאוד.",
      status: "approved",
      draft: false
    },
    // --- תגובות על מטרייה אוספת ---
    {
      id: "c112",
      productId: "collecting-umbrella",
      author: "אורח לרגע",
      rating: 4,
      text: "שום טיפה לא זולגת מהקצה. המרזב תופס הכול.",
      status: "approved",
      draft: false
    },
    {
      id: "c113",
      productId: "collecting-umbrella",
      author: "סטודנט עייף",
      rating: 4,
      text: "ידידותי מאוד לזוגות",
      status: "approved",
      draft: false
    },
    {
      id: "c114",
      productId: "collecting-umbrella",
      author: "מטייל ותיק",
      rating: 4,
      text: "אני יותר כבר לא צמא בגשם",
      status: "approved",
      draft: false
    },
    {
      id: "c115",
      productId: "collecting-umbrella",
      author: "קונה זהיר",
      rating: 4,
      text: "לא ממליצה עם בקבוק, זה מכביד מאוד, אבל המרזב נהדר.",
      status: "approved",
      draft: false
    },
    // --- תגובות על מראות להתקנה עצמית על המשקפיים ---
    {
      id: "c116",
      productId: "glasses-mirrors",
      author: "מתעניין שקט",
      rating: 4,
      text: "סוף סוף המסגרת לא רק מפריעה אלא גם שימושית",
      status: "approved",
      draft: false
    },
    {
      id: "c117",
      productId: "glasses-mirrors",
      author: "בליין לילי",
      rating: 4,
      text: "סוף סוף הנקודה העיוורת שימושית",
      status: "approved",
      draft: false
    },
    {
      id: "c118",
      productId: "glasses-mirrors",
      author: "מומחה לבית",
      rating: 4,
      text: "הרחבה משמעותית לטווח הראייה",
      status: "approved",
      draft: false
    },
    {
      id: "c119",
      productId: "glasses-mirrors",
      author: "לקוחה מרוצה",
      rating: 4,
      text: "שימושי מאוד לאופנוענים",
      status: "approved",
      draft: false
    },
    {
      id: "c120",
      productId: "glasses-mirrors",
      author: "הייטקיסט עייף",
      rating: 5,
      text: "מדהים",
      status: "approved",
      draft: false
    },
    {
      id: "c121",
      productId: "glasses-mirrors",
      author: "חובב המצאות",
      rating: 4,
      text: "ממליץ",
      status: "approved",
      draft: false
    },
    {
      id: "c122",
      productId: "glasses-mirrors",
      author: "קונה מאוכזב",
      rating: 2,
      text: "לי זה עשה סחרחורת",
      status: "approved",
      draft: false
    },
    // --- תגובות על נחיר נוסף ---
    {
      id: "c123",
      productId: "extra-nostril",
      author: "משתמש קבוע",
      rating: 5,
      text: "חיברתי בצד ימין וסוף סוף נשמתי. גאוני.",
      status: "approved",
      draft: false
    },
    {
      id: "c124",
      productId: "extra-nostril",
      author: "פילוסוף מקומי",
      rating: 3,
      text: "הזמנתי בצבע הלא נכון, יש אפשרות להחליף?",
      status: "approved",
      draft: false
    },
    {
      id: "c125",
      productId: "extra-nostril",
      author: "מעריץ סודי",
      rating: 4,
      text: "קניתי גם וגם. עכשיו אני מוכן לכל צינון.",
      status: "approved",
      draft: false
    },
    {
      id: "c126",
      productId: "extra-nostril",
      author: "נסיין אמיץ",
      rating: 4,
      text: "יש אפשרות לאף חמישי?",
      status: "approved",
      draft: false
    },
    // --- תגובות על מיקרוגל שמחמם רק את הצלחת ---
    {
      id: "c127",
      productId: "plate-microwave",
      author: "מבקר קפדן",
      rating: 4,
      text: "הצלחת לוהטת, האוכל רענן. בדיוק כמו שהובטח.",
      status: "approved",
      draft: false
    },
    {
      id: "c128",
      productId: "plate-microwave",
      author: "אמא מודאגת",
      rating: 4,
      text: "סוף סוף מיקרוגל שמבין מה חשוב באמת: הצלחת.",
      status: "approved",
      draft: false
    },
    {
      id: "c129",
      productId: "plate-microwave",
      author: "אבא פרקטי",
      rating: 5,
      text: "הכפפות שלי עובדות קשה. הצלחת זוהרת.",
      status: "approved",
      draft: false
    },
    {
      id: "c130",
      productId: "plate-microwave",
      author: "קונה בדימוס",
      rating: 5,
      text: "נהדר בתור מתנה לחברים",
      status: "approved",
      draft: false
    },
    // --- תגובות על תיק טיולים שהופך לכיסא ---
    {
      id: "c131",
      productId: "backpack-chair",
      author: "שכנה סקרנית",
      rating: 4,
      text: "הגעתי לתצפית, פתחתי את הרגליים וישבתי כמו מלך.",
      status: "approved",
      draft: false
    },
    {
      id: "c132",
      productId: "backpack-chair",
      author: "ספקן מנוסה",
      rating: 5,
      text: "כל הציוד בתיק ואני יושב עליו בנוחות. מושלם.",
      status: "approved",
      draft: false
    },
    {
      id: "c133",
      productId: "backpack-chair",
      author: "צייד מציאות",
      rating: 5,
      text: "המושב והרגליים בתחתית התיק. פשוט וגאוני.",
      status: "approved",
      draft: false
    },
    // --- תגובות על כיסא שהופך לתיק טיולים ---
    {
      id: "c134",
      productId: "chair-backpack",
      author: "לקוח מופתע",
      rating: 5,
      text: "נהדר לטיולים לא צפויים",
      status: "approved",
      draft: false
    },
    {
      id: "c135",
      productId: "chair-backpack",
      author: "שכן מהבניין",
      rating: 3,
      text: "כדאי לפשט את המנגנון, הוא קצת מסובך",
      status: "approved",
      draft: false
    },
    {
            id: "c136",
      productId: "chair-backpack",
      author: "קונה סדרתי",
      rating: 2,
      text: "הרגליים מפריעות בהליגה ולא נוחות בגב",
      status: "approved",
      draft: false
    },
    // --- תגובות על קירור תקרתי ---
    {
      id: "c137",
      productId: "ceiling-cooling",
      author: "שכן מהקומה העליונה",
      rating: 5,
      text: "סוף סוף הקור מגיע מאיפה שהוא אמור להגיע, מלמעלה",
      status: "approved",
      draft: false
    },
    {
      id: "c138",
      productId: "ceiling-cooling",
      author: "סובלת מרגליים קרות",
      rating: 5,
      text: "הרגליים שלי כבר לא קופאות לפני ששאר הגוף מתקרר",
      status: "approved",
      draft: false
    },
    {
      id: "c139",
      productId: "ceiling-cooling",
      author: "דייר מצונן",
      rating: 4,
      text: "התקרה שלי נראית כמו מפעל, אבל בבית נעים",
      status: "approved",
      draft: false
    }
    // תבנית להוספת תגובה למוצר:
    // ,{ id: "c22", productId: "tetrahedron-toaster", author: "כינוי", rating: 5, text: "תגובה", status: "approved" }
    // תבנית להוספת תגובה כללית על החנות:
    // ,{ id: "c23", target: "shop", author: "כינוי", rating: 4, text: "תגובה", status: "approved" }
  ],

  defaultLinks: [
    {
      id: "link-maps",
      url: "https://maps.app.goo.gl/2kGhxwSBvdQjvmPy5?g_st=aw",
      label: "בלה הפרה בגוגל מפות",
      note: "— החנות עצמה. לא מוכרת כלום, גם שם."
    },
    {
      id: "link-eincyclopedia",
      url: "https://eincyclopedia.org/wiki/%D7%A2%D7%9E%D7%95%D7%93_%D7%A8%D7%90%D7%A9%D7%99",
      label: "",
      note: ""
    },
    {
      id: "link-cow",
      url: "https://findtheinvisiblecow.com/",
      label: "",
      note: ""
    },
    {
      id: "link-pointer",
      url: "https://pointerpointer.com/",
      label: "",
      note: ""
    },
    {
      id: "link-toilet",
      url: "https://papertoilet.com/",
      label: "",
      note: ""
    },
    {
      id: "link-cats",
      url: "https://cat-bounce.com/",
      label: "",
      note: ""
    },
    {
      id: "link-doge",
      url: "https://longdogechallenge.com/",
      label: "",
      note: ""
    }
  ],

  defaultConspiracies: [
    { id: "conspiracy-10", title: "תיאוריה 10 — למה איילון תמיד חסום?" },
    { id: "conspiracy-9", title: "תיאוריה 9 — מזימת הנזלת והטישו" },
    { id: "conspiracy-8", title: "תיאוריה 8 — כיסא הפלסטיק של כתר" },
    { id: "conspiracy-7", title: "תיאוריה 7 — הפתיתים ומלכודת הפסח" },
    { id: "conspiracy-6", title: "תיאוריה 6 — מרכך השיער וניטרול החשמל הסטטי" },
    { id: "conspiracy-5", title: "תיאוריה 5 — תעשיית הטבק ולובי הפירומנים" },
    { id: "conspiracy-4", title: "תיאוריה 4 — סודן והתחנה המרכזית בתל אביב" },
    { id: "conspiracy-3", title: "תיאוריה 3 — הרינג לבן והרינג אדום" },
    { id: "conspiracy-2", title: "תיאוריה 2 — כובעי המשמר והגולגולת המוארכת" },
    { id: "conspiracy-1", title: "תיאוריה 1 — כובעי המשמר והחייזרים" }
  ]
};
