// DOM Elements
const header = document.querySelector('.header');
const loginButton = document.querySelector('.btn-login');
const registerButton = document.querySelector('.btn-register');
const languageSelector = document.querySelector('.language-selector');
const crown = document.querySelector('.crown');
const spheres = document.querySelectorAll('.sphere');
const mirrorButtons = document.querySelectorAll('.btn-mirror');
const downloadButtons = document.querySelectorAll('.btn-download');
const bonusButtons = document.querySelectorAll('.btn-bonus');

// Translations object
const translations = {
    ru: {
        // Header
        login: 'Войти',
        register: 'РЕГИСТРАЦИЯ',
        
        // Hero section
        bonusText: '500% БОНУС',
        bonusDetails: '4 бонусных депозита',
        
        // Info section
        infoTitle: '1XBET ru — зеркало для входа и регистрации! Скачать приложение 1XBET',
        infoDescription: '1XBET — это международный букмекер и онлайн-казино, предлагающий ставки на спорт, киберспорт и азартные игры. Компания работает с 2007 года и имеет лицензию Кюрасао (Curaçao eGaming). Официальный сайт доступен в России, но в некоторых странах может требоваться зеркало для обхода блокировок.',
        
        // About section
        aboutTitle: 'О компании 1XBET',
        historyTitle: 'История 1XBET',
        historyText: '1XBET начал свою деятельность в 2007 году как международный букмекер. За годы работы компания завоевала доверие миллионов игроков по всему миру, включая Россию. Сегодня 1XBET — это надежная платформа для ставок на спорт и азартных игр.',
        licenseTitle: 'Лицензия и безопасность',
        licenseText: '1XBET имеет официальную лицензию Кюрасао (Curaçao eGaming), что гарантирует честную игру и защиту средств игроков. Все операции проходят через защищенные каналы связи с использованием современных технологий шифрования.',
        servicesTitle: 'Услуги 1XBET',
        servicesText: 'Мы предлагаем ставки на более чем 30 видов спорта, включая футбол, баскетбол, теннис, хоккей. Также доступны ставки на киберспорт, политику, развлечения. В казино 1XBET представлены тысячи игр от ведущих провайдеров.',
        
        // Mirror section
        mirrorTitle: 'Зеркало 1XBET для входа',
        mirrorSubtitle: 'Актуальные зеркала 1XBET',
        mirrorText: 'В случае блокировки основного сайта 1XBET, используйте наши зеркала для бесперебойного доступа ко всем функциям платформы. Зеркала полностью идентичны основному сайту и обеспечивают:',
        mirrorList1: 'Полный доступ к ставкам на спорт',
        mirrorList2: 'Игры в казино 1XBET',
        mirrorList3: 'Депозиты и вывод средств',
        mirrorList4: 'Бонусы и акции',
        mirrorList5: 'Поддержку клиентов',
        mirrorBtn1: 'Основное зеркало',
        mirrorBtn2: 'Резервное зеркало',
        mirrorBtn3: 'Мобильное зеркало',
        
        // Apps section
        appsTitle: 'Приложения 1XBET',
        androidTitle: 'Android приложение',
        androidText: 'Скачайте приложение 1XBET для Android и получите быстрый доступ к ставкам и играм. Приложение оптимизировано для мобильных устройств и работает стабильно.',
        androidBtn: 'Скачать APK',
        iosTitle: 'iOS приложение',
        iosText: 'Официальное приложение 1XBET для iPhone и iPad. Установите из App Store или скачайте напрямую с нашего сайта для максимального удобства.',
        iosBtn: 'Скачать iOS',
        windowsTitle: 'Windows приложение',
        windowsText: 'Десктопное приложение 1XBET для Windows. Идеально подходит для стационарных компьютеров и ноутбуков с расширенным функционалом.',
        windowsBtn: 'Скачать Windows',
        featuresTitle: 'Преимущества приложений 1XBET:',
        feature1: 'Быстрый вход в аккаунт',
        feature2: 'Уведомления о матчах и акциях',
        feature3: 'Упрощенные депозиты и вывод',
        feature4: 'Адаптивный интерфейс',
        
        // Bonuses section
        bonusesTitle: 'Бонусы и акции 1XBET',
        welcomeTitle: 'Приветственный бонус',
        welcomeText: '4 бонусных депозита',
        welcomeList1: '4 бонусных депозита без вейджера',
        welcomeList2: 'Минимальный депозит: 1000 рублей',
        welcomeList3: 'Вейджер: x25',
        welcomeList4: 'Срок отыгрыша: 15 дней',
        welcomeBtn: 'Получить бонус',
        promoTitle: 'Промокоды 1XBET',
        promoText: 'Дополнительные начисления и фрибеты',
        promoList1: 'Промокод "SWOFS" - +500 ПРОЦЕНТОВ',
        promoBtn: 'Активировать',
        
        // Rules section
        rulesTitle: 'Правила и условия 1XBET',
        registrationTitle: 'Условия регистрации',
        registrationList1: 'Возраст от 18 лет',
        registrationList2: 'Один аккаунт на человека',
        registrationList3: 'Достоверные данные при регистрации',
        registrationList4: 'Подтверждение личности',
        bettingTitle: 'Прием ставок',
        bettingList1: 'Минимальная ставка: 50 рублей',
        bettingList2: 'Максимальная ставка: до 100,000,000 рублей',
        bettingList3: 'Коэффициенты могут изменяться',
        bettingList4: 'Ставки принимаются до начала события',
        paymentsTitle: 'Выплаты',
        paymentsList1: 'Вывод от 500 рублей',
        paymentsList2: 'Обработка в течение 12 часов',
        paymentsList3: 'Множество способов вывода',
        paymentsList4: 'Без комиссий',
        responsibleTitle: 'Ответственная игра',
        responsibleList1: 'Ограничения по депозитам',
        responsibleList2: 'Самоисключение',
        responsibleList3: 'Контроль времени игры',
        responsibleList4: 'Помощь при игровой зависимости'
    },
    
    tj: {
        // Header
        login: 'Даромадан',
        register: 'САБТНОМА',
        
        // Hero section
        bonusText: '500% БОНУС',
        bonusDetails: '4 бонуси депозит',
        
        // Info section
        infoTitle: '1XBET tj — оина барои дохил ва сабтнома! Боргирӣ кардани барномаи 1XBET',
        infoDescription: '1XBET — ин букмекер ва казинои онлайн-и байналмилалӣ аст, ки барои варзиш, киберспорт ва бозиҳои қиморӣ пешниҳод мекунад. Ширкат аз соли 2007 фаъолият мекунад ва литсензияи Кюрасао (Curaçao eGaming) дорад. Сомонаи расмӣ дар Тоҷикистон дастрас аст, вале дар баъзе кишварҳо оина барои гузариш аз блокировкаҳо лозим аст.',
        
        // About section
        aboutTitle: 'Дар бораи ширкати 1XBET',
        historyTitle: 'Таърихи 1XBET',
        historyText: '1XBET фаъолияти худро дар соли 2007 ҳамчун букмекер байналмилалӣ оғоз кард. Дар давоми солҳо ширкат эътимоди миллионҳо бозигарон дар тамоми ҷаҳон, аз ҷумла Тоҷикистонро ба даст овард. Имрӯз 1XBET — ин платформаи эътимоднок барои баҳсҳо дар варзиш ва бозиҳои қиморӣ аст.',
        licenseTitle: 'Литсензия ва амният',
        licenseText: '1XBET литсензияи расмии Кюрасао (Curaçao eGaming) дорад, ки бозии одилона ва ҳимояи маблағҳои бозигаронро кафолат медиҳад. Ҳама амалиётҳо тавассути каналҳои ҳимояшудаи алоқа бо истифодаи технологияҳои муосири рамзгузорӣ гузаронида мешаванд.',
        servicesTitle: 'Хизматрасониҳои 1XBET',
        servicesText: 'Мо баҳсҳо дар беш аз 30 намуди варзиш, аз ҷумла футбол, баскетбол, теннис, хоккей пешниҳод мекунем. Инчунин баҳсҳо дар киберспорт, сиёсат, варзишҳо дастрасанд. Дар казинои 1XBET ҳазорон бозӣ аз таъминкунандагони пешбари пешниҳод карда мешаванд.',
        
        // Mirror section
        mirrorTitle: 'Оинаи 1XBET барои дохил',
        mirrorSubtitle: 'Оинаҳои ҷории 1XBET',
        mirrorText: 'Дар ҳолати блокировкаи сомонаи асосии 1XBET, оинаҳои моро барои дастрасии бевақт ба ҳамаи вазифаҳои платформа истифода баред. Оинаҳо пурра ба сомонаи асосӣ монанд буда, таъмин мекунанд:',
        mirrorList1: 'Дастрасии пурра ба баҳсҳо дар варзиш',
        mirrorList2: 'Бозиҳо дар казинои 1XBET',
        mirrorList3: 'Депозитҳо ва баровардани маблағҳо',
        mirrorList4: 'Бонусҳо ва аксияҳо',
        mirrorList5: 'Дастгирии муштариён',
        mirrorBtn1: 'Оинаи асосӣ',
        mirrorBtn2: 'Оинаи нӯгтеъ',
        mirrorBtn3: 'Оинаи мобилӣ',
        
        // Apps section
        appsTitle: 'Барномаҳои 1XBET',
        androidTitle: 'Барномаи Android',
        androidText: 'Барномаи 1XBET барои Android боргирӣ кунед ва дастрасии зуд ба баҳсҳо ва бозиҳоро ба даст оред. Барнома барои дастгоҳҳои мобилӣ оптимизатсия шуда ва устувор кор мекунад.',
        androidBtn: 'Боргирӣ кардани APK',
        iosTitle: 'Барномаи iOS',
        iosText: 'Барномаи расмии 1XBET барои iPhone ва iPad. Аз App Store насб кунед ё мустақиман аз сомонаи мо боргирӣ кунед барои ҳадди аксар осонии.',
        iosBtn: 'Боргирӣ кардани iOS',
        windowsTitle: 'Барномаи Windows',
        windowsText: 'Барномаи десктопии 1XBET барои Windows. Барои компютерҳои истгоҳӣ ва ноутбукҳо бо функционали мукаммал мусоидат мекунад.',
        windowsBtn: 'Боргирӣ кардани Windows',
        featuresTitle: 'Фойдаҳои барномаҳои 1XBET:',
        feature1: 'Даромади зуд ба ҳисоб',
        feature2: 'Огоҳиномаҳо дар бораи мусобиқаҳо ва аксияҳо',
        feature3: 'Депозитҳо ва баровардани соддашуда',
        feature4: 'Интерфейси мутаадил',
        
        // Bonuses section
        bonusesTitle: 'Бонусҳо ва аксияҳои 1XBET',
        welcomeTitle: 'Бонуси ташриф',
        welcomeText: '4 депозити бонусӣ',
        welcomeList1: '4 депозити бонусӣ бе вейҷер',
        welcomeList2: 'Депозити ҳадди ақал: 1000 рубл',
        welcomeList3: 'Вейҷер: x25',
        welcomeList4: 'Мӯҳлати бозӣ: 15 рӯз',
        welcomeBtn: 'Бонус гиред',
        promoTitle: 'Промокодҳои 1XBET',
        promoText: 'Ҳисобкуниҳо ва фрибетҳои иловагӣ',
        promoList1: 'Промокод "SWOFS" - +500 ФОИЗ',
        promoBtn: 'Фаъол кардан',
        
        // Rules section
        rulesTitle: 'Қоидаҳо ва шартҳои 1XBET',
        registrationTitle: 'Шартҳои сабтнома',
        registrationList1: 'Синни аз 18 сол',
        registrationList2: 'Як ҳисоб барои як одам',
        registrationList3: 'Додаҳои дуруст дар вақти сабтнома',
        registrationList4: 'Тасдиқи шахсия',
        bettingTitle: 'Қабули баҳсҳо',
        bettingList1: 'Баҳси ҳадди ақал: 50 рубл',
        bettingList2: 'Баҳси ҳадди аксар: то 100,000,000 рубл',
        bettingList3: 'Коэффитсиентҳо метавонанд тағйир ёбанд',
        bettingList4: 'Баҳсҳо то оғози воқеа қабул карда мешаванд',
        paymentsTitle: 'Пардохтҳо',
        paymentsList1: 'Баровардани аз 500 рубл',
        paymentsList2: 'Коркард дар мӯҳлати 12 соат',
        paymentsList3: 'Бисёр роҳҳои баровардан',
        paymentsList4: 'Бе комиссия',
        responsibleTitle: 'Бозии масъулиятнок',
        responsibleList1: 'Маҳдудиятҳо дар депозитҳо',
        responsibleList2: 'Худмаҳрумӣ',
        responsibleList3: 'Назорати вақти бозӣ',
        responsibleList4: 'Кӯмак дар вобастагии бозӣ'
    },
    
    uz: {
        // Header
        login: 'Kirish',
        register: 'RO\'YXATDAN O\'TISH',
        
        // Hero section
        bonusText: '500% BONUS',
        bonusDetails: '4 bonus depozit',
        
        // Info section
        infoTitle: '1XBET uz — kirish va ro\'yxatdan o\'tish uchun oyna! 1XBET ilovasini yuklab olish',
        infoDescription: '1XBET — bu sport, kiber-sport va qimor o\'yinlariga tikish taklif qiluvchi xalqaro bukmeker va onlayn kazino. Kompaniya 2007 yildan beri faoliyat ko\'rsatmoqda va Kyurasao (Curaçao eGaming) litsenziyasiga ega. Rasmiy sayt O\'zbekistonda mavjud, lekin ba\'zi mamlakatlarda blokirovkalardan o\'tish uchun oyna kerak bo\'lishi mumkin.',
        
        // About section
        aboutTitle: '1XBET kompaniyasi haqida',
        historyTitle: '1XBET tarixi',
        historyText: '1XBET o\'z faoliyatini 2007 yilda xalqaro bukmeker sifatida boshlagan. Yillar davomida kompaniya butun dunyo bo\'ylab millionlab o\'yinchilarning ishonchini qozongan, jumladan O\'zbekiston. Bugun 1XBET — bu sport tikishlari va qimor o\'yinlari uchun ishonchli platforma.',
        licenseTitle: 'Litsenziya va xavfsizlik',
        licenseText: '1XBET Kyurasao (Curaçao eGaming) rasmiy litsenziyasiga ega, bu adolatli o\'yin va o\'yinchilarning mablag\'larini himoya qilishni kafolatlaydi. Barcha operatsiyalar zamonaviy shifrlash texnologiyalaridan foydalangan holda himoyalangan aloqa kanallari orqali amalga oshiriladi.',
        servicesTitle: '1XBET xizmatlari',
        servicesText: 'Biz futbol, basketbol, tennis, xokkey kabi 30 dan ortiq sport turlariga tikish taklif qilamiz. Shuningdek, kiber-sport, siyosat, o\'yin-kulgi tikishlari ham mavjud. 1XBET kazinosida etakchi provayderlardan minglab o\'yinlar taqdim etilgan.',
        
        // Mirror section
        mirrorTitle: '1XBET kirish uchun oyna',
        mirrorSubtitle: '1XBET joriy oynalari',
        mirrorText: '1XBET asosiy saytining bloklanishi holatida, platformaning barcha funksiyalariga uzluksiz kirish uchun bizning oynalarimizdan foydalaning. Oynalar asosiy sayt bilan to\'liq bir xil va quyidagilarni ta\'minlaydi:',
        mirrorList1: 'Sport tikishlariga to\'liq kirish',
        mirrorList2: '1XBET kazinosida o\'yinlar',
        mirrorList3: 'Depozitlar va mablag\' yechish',
        mirrorList4: 'Bonuslar va aksiyalar',
        mirrorList5: 'Mijozlar yordami',
        mirrorBtn1: 'Asosiy oyna',
        mirrorBtn2: 'Zaxira oyna',
        mirrorBtn3: 'Mobil oyna',
        
        // Apps section
        appsTitle: '1XBET ilovalari',
        androidTitle: 'Android ilovasi',
        androidText: '1XBET Android ilovasini yuklab oling va tikishlar va o\'yinlarga tez kirishni oling. Ilova mobil qurilmalar uchun optimallashtirilgan va barqaror ishlaydi.',
        androidBtn: 'APK yuklab olish',
        iosTitle: 'iOS ilovasi',
        iosText: 'iPhone va iPad uchun 1XBET rasmiy ilovasi. App Store dan o\'rnating yoki maksimal qulaylik uchun bizning saytimizdan to\'g\'ridan-to\'g\'ri yuklab oling.',
        iosBtn: 'iOS yuklab olish',
        windowsTitle: 'Windows ilovasi',
        windowsText: 'Windows uchun 1XBET desktop ilovasi. Statsionar kompyuterlar va noutbuklar uchun kengaytirilgan funksionallik bilan ideal mos keladi.',
        windowsBtn: 'Windows yuklab olish',
        featuresTitle: '1XBET ilovalarining afzalliklari:',
        feature1: 'Hisobga tez kirish',
        feature2: 'O\'yinlar va aksiyalar haqida bildirishnomalar',
        feature3: 'Soddalashtirilgan depozitlar va yechish',
        feature4: 'Moslashuvchan interfeys',
        
        // Bonuses section
        bonusesTitle: '1XBET bonuslari va aksiyalari',
        welcomeTitle: 'Xush kelibsiz bonusi',
        welcomeText: '4 bonus depozit',
        welcomeList1: 'Veyjer siz 4 bonus depozit',
        welcomeList2: 'Minimal depozit: 1000 rubl',
        welcomeList3: 'Veyjer: x25',
        welcomeList4: 'O\'ynash muddati: 15 kun',
        welcomeBtn: 'Bonus olish',
        promoTitle: '1XBET promokodlari',
        promoText: 'Qo\'shimcha hisob-kitoblar va fribetlar',
        promoList1: 'Promokod "SWOFS" - +500 FOIZ',
        promoBtn: 'Faollashtirish',
        
        // Rules section
        rulesTitle: '1XBET qoidalari va shartlari',
        registrationTitle: 'Ro\'yxatdan o\'tish shartlari',
        registrationList1: '18 yoshdan katta',
        registrationList2: 'Bir kishi uchun bitta hisob',
        registrationList3: 'Ro\'yxatdan o\'tishda to\'g\'ri ma\'lumotlar',
        registrationList4: 'Shaxsni tasdiqlash',
        bettingTitle: 'Tikishlarni qabul qilish',
        bettingList1: 'Minimal tikish: 50 rubl',
        bettingList2: 'Maksimal tikish: 100,000,000 rublgacha',
        bettingList3: 'Koeffitsientlar o\'zgarishi mumkin',
        bettingList4: 'Tikishlar voqea boshlanishidan oldin qabul qilinadi',
        paymentsTitle: 'To\'lovlar',
        paymentsList1: '500 rubl dan yechish',
        paymentsList2: '12 soat ichida qayta ishlash',
        paymentsList3: 'Yechishning ko\'plab usullari',
        paymentsList4: 'Komissiyasiz',
        responsibleTitle: 'Mas\'uliyatli o\'yin',
        responsibleList1: 'Depozitlar bo\'yicha cheklovlar',
        responsibleList2: 'O\'z-o\'zini cheklash',
        responsibleList3: 'O\'yin vaqtini nazorat qilish',
        responsibleList4: 'O\'yin qaramligida yordam'
    },
    
    en: {
        // Header
        login: 'Login',
        register: 'REGISTER',
        
        // Hero section
        bonusText: '500% BONUS',
        bonusDetails: '4 bonus deposits',
        
        // Info section
        infoTitle: '1XBET en — mirror for login and registration! Download 1XBET app',
        infoDescription: '1XBET is an international bookmaker and online casino offering sports betting, esports and gambling. The company has been operating since 2007 and has a Curacao (Curaçao eGaming) license. The official website is available in Russia, but in some countries a mirror may be required to bypass blocks.',
        
        // About section
        aboutTitle: 'About 1XBET company',
        historyTitle: '1XBET history',
        historyText: '1XBET started its activities in 2007 as an international bookmaker. Over the years, the company has gained the trust of millions of players worldwide, including Russia. Today 1XBET is a reliable platform for sports betting and gambling.',
        licenseTitle: 'License and security',
        licenseText: '1XBET has an official Curacao (Curaçao eGaming) license, which guarantees fair play and protection of players\' funds. All operations are carried out through secure communication channels using modern encryption technologies.',
        servicesTitle: '1XBET services',
        servicesText: 'We offer betting on more than 30 sports, including football, basketball, tennis, hockey. Also available are esports, politics, entertainment betting. 1XBET casino features thousands of games from leading providers.',
        
        // Mirror section
        mirrorTitle: '1XBET mirror for login',
        mirrorSubtitle: 'Current 1XBET mirrors',
        mirrorText: 'In case of blocking the main 1XBET website, use our mirrors for uninterrupted access to all platform functions. Mirrors are completely identical to the main site and provide:',
        mirrorList1: 'Full access to sports betting',
        mirrorList2: '1XBET casino games',
        mirrorList3: 'Deposits and withdrawals',
        mirrorList4: 'Bonuses and promotions',
        mirrorList5: 'Customer support',
        mirrorBtn1: 'Main mirror',
        mirrorBtn2: 'Backup mirror',
        mirrorBtn3: 'Mobile mirror',
        
        // Apps section
        appsTitle: '1XBET applications',
        androidTitle: 'Android application',
        androidText: 'Download the 1XBET app for Android and get quick access to betting and games. The app is optimized for mobile devices and works stably.',
        androidBtn: 'Download APK',
        iosTitle: 'iOS application',
        iosText: 'Official 1XBET app for iPhone and iPad. Install from App Store or download directly from our website for maximum convenience.',
        iosBtn: 'Download iOS',
        windowsTitle: 'Windows application',
        windowsText: '1XBET desktop app for Windows. Perfect for desktop computers and laptops with extended functionality.',
        windowsBtn: 'Download Windows',
        featuresTitle: 'Advantages of 1XBET applications:',
        feature1: 'Quick account login',
        feature2: 'Match and promotion notifications',
        feature3: 'Simplified deposits and withdrawals',
        feature4: 'Adaptive interface',
        
        // Bonuses section
        bonusesTitle: '1XBET bonuses and promotions',
        welcomeTitle: 'Welcome bonus',
        welcomeText: '4 bonus deposits',
        welcomeList1: '4 bonus deposits without wagering',
        welcomeList2: 'Minimum deposit: 1000 rubles',
        welcomeList3: 'Wagering: x25',
        welcomeList4: 'Playthrough period: 15 days',
        welcomeBtn: 'Get bonus',
        promoTitle: '1XBET promo codes',
        promoText: 'Additional accruals and freebets',
        promoList1: 'Promo code "SWOFS" - +500 PERCENT',
        promoBtn: 'Activate',
        
        // Rules section
        rulesTitle: '1XBET rules and conditions',
        registrationTitle: 'Registration conditions',
        registrationList1: 'Age from 18 years',
        registrationList2: 'One account per person',
        registrationList3: 'Reliable data when registering',
        registrationList4: 'Identity verification',
        bettingTitle: 'Betting acceptance',
        bettingList1: 'Minimum bet: 50 rubles',
        bettingList2: 'Maximum bet: up to 100,000,000 rubles',
        bettingList3: 'Odds may change',
        bettingList4: 'Bets are accepted before the event starts',
        paymentsTitle: 'Payments',
        paymentsList1: 'Withdrawal from 500 rubles',
        paymentsList2: 'Processing within 12 hours',
        paymentsList3: 'Multiple withdrawal methods',
        paymentsList4: 'No commissions',
        responsibleTitle: 'Responsible gaming',
        responsibleList1: 'Deposit restrictions',
        responsibleList2: 'Self-exclusion',
        responsibleList3: 'Game time control',
        responsibleList4: 'Help with gambling addiction'
    }
};

// Current language
let currentLanguage = 'ru';

// Function to translate content
function translateContent(lang) {
    const t = translations[lang];
    if (!t) return;
    
    // Update header elements
    const loginBtn = document.querySelector('.btn-login');
    const registerBtn = document.querySelector('.btn-register');
    if (loginBtn) loginBtn.textContent = t.login;
    if (registerBtn) registerBtn.textContent = t.register;
    
    // Update hero section
    const bonusText = document.querySelector('.bonus-text');
    const bonusDetails = document.querySelector('.bonus-details');
    if (bonusText) bonusText.textContent = t.bonusText;
    if (bonusDetails) bonusDetails.textContent = t.bonusDetails;
    
    // Update info section
    const infoTitle = document.querySelector('.info-title');
    const infoDescription = document.querySelector('.info-description');
    if (infoTitle) infoTitle.textContent = t.infoTitle;
    if (infoDescription) infoDescription.textContent = t.infoDescription;
    
    // Update about section
    const aboutTitle = document.querySelector('.about-section .section-title');
    const historyTitle = document.querySelector('.about-card:nth-child(1) h3');
    const historyText = document.querySelector('.about-card:nth-child(1) p');
    const licenseTitle = document.querySelector('.about-card:nth-child(2) h3');
    const licenseText = document.querySelector('.about-card:nth-child(2) p');
    const servicesTitle = document.querySelector('.about-card:nth-child(3) h3');
    const servicesText = document.querySelector('.about-card:nth-child(3) p');
    
    if (aboutTitle) aboutTitle.textContent = t.aboutTitle;
    if (historyTitle) historyTitle.textContent = t.historyTitle;
    if (historyText) historyText.textContent = t.historyText;
    if (licenseTitle) licenseTitle.textContent = t.licenseTitle;
    if (licenseText) licenseText.textContent = t.licenseText;
    if (servicesTitle) servicesTitle.textContent = t.servicesTitle;
    if (servicesText) servicesText.textContent = t.servicesText;
    
    // Update mirror section
    const mirrorTitle = document.querySelector('.mirror-section .section-title');
    const mirrorSubtitle = document.querySelector('.mirror-text h3');
    const mirrorText = document.querySelector('.mirror-text p');
    const mirrorListItems = document.querySelectorAll('.mirror-list li');
    const mirrorButtons = document.querySelectorAll('.btn-mirror');
    
    if (mirrorTitle) mirrorTitle.textContent = t.mirrorTitle;
    if (mirrorSubtitle) mirrorSubtitle.textContent = t.mirrorSubtitle;
    if (mirrorText) mirrorText.textContent = t.mirrorText;
    if (mirrorListItems[0]) mirrorListItems[0].textContent = t.mirrorList1;
    if (mirrorListItems[1]) mirrorListItems[1].textContent = t.mirrorList2;
    if (mirrorListItems[2]) mirrorListItems[2].textContent = t.mirrorList3;
    if (mirrorListItems[3]) mirrorListItems[3].textContent = t.mirrorList4;
    if (mirrorListItems[4]) mirrorListItems[4].textContent = t.mirrorList5;
    if (mirrorButtons[0]) mirrorButtons[0].textContent = t.mirrorBtn1;
    if (mirrorButtons[1]) mirrorButtons[1].textContent = t.mirrorBtn2;
    if (mirrorButtons[2]) mirrorButtons[2].textContent = t.mirrorBtn3;
    
    // Update apps section
    const appsTitle = document.querySelector('.apps-section .section-title');
    const androidTitle = document.querySelector('.app-card:nth-child(1) h3');
    const androidText = document.querySelector('.app-card:nth-child(1) p');
    const androidBtn = document.querySelector('.app-card:nth-child(1) .btn-download');
    const iosTitle = document.querySelector('.app-card:nth-child(2) h3');
    const iosText = document.querySelector('.app-card:nth-child(2) p');
    const iosBtn = document.querySelector('.app-card:nth-child(2) .btn-download');
    const windowsTitle = document.querySelector('.app-card:nth-child(3) h3');
    const windowsText = document.querySelector('.app-card:nth-child(3) p');
    const windowsBtn = document.querySelector('.app-card:nth-child(3) .btn-download');
    const featuresTitle = document.querySelector('.app-features h3');
    const featureItems = document.querySelectorAll('.feature-item span');
    
    if (appsTitle) appsTitle.textContent = t.appsTitle;
    if (androidTitle) androidTitle.textContent = t.androidTitle;
    if (androidText) androidText.textContent = t.androidText;
    if (androidBtn) androidBtn.textContent = t.androidBtn;
    if (iosTitle) iosTitle.textContent = t.iosTitle;
    if (iosText) iosText.textContent = t.iosText;
    if (iosBtn) iosBtn.textContent = t.iosBtn;
    if (windowsTitle) windowsTitle.textContent = t.windowsTitle;
    if (windowsText) windowsText.textContent = t.windowsText;
    if (windowsBtn) windowsBtn.textContent = t.windowsBtn;
    if (featuresTitle) featuresTitle.textContent = t.featuresTitle;
    if (featureItems[0]) featureItems[0].textContent = t.feature1;
    if (featureItems[1]) featureItems[1].textContent = t.feature2;
    if (featureItems[2]) featureItems[2].textContent = t.feature3;
    if (featureItems[3]) featureItems[3].textContent = t.feature4;
    
    // Update bonuses section
    const bonusesTitle = document.querySelector('.bonuses-section .section-title');
    const welcomeTitle = document.querySelector('.bonus-card.featured h3');
    const welcomeText = document.querySelector('.bonus-card.featured p');
    const welcomeListItems = document.querySelectorAll('.bonus-card.featured .bonus-list li');
    const welcomeBtn = document.querySelector('.bonus-card.featured .btn-bonus');
    const promoTitle = document.querySelector('.bonus-card:not(.featured) h3');
    const promoText = document.querySelector('.bonus-card:not(.featured) p');
    const promoListItems = document.querySelectorAll('.bonus-card:not(.featured) .bonus-list li');
    const promoBtn = document.querySelector('.bonus-card:not(.featured) .btn-bonus');
    
    if (bonusesTitle) bonusesTitle.textContent = t.bonusesTitle;
    if (welcomeTitle) welcomeTitle.textContent = t.welcomeTitle;
    if (welcomeText) welcomeText.textContent = t.welcomeText;
    if (welcomeListItems[0]) welcomeListItems[0].textContent = t.welcomeList1;
    if (welcomeListItems[1]) welcomeListItems[1].textContent = t.welcomeList2;
    if (welcomeListItems[2]) welcomeListItems[2].textContent = t.welcomeList3;
    if (welcomeListItems[3]) welcomeListItems[3].textContent = t.welcomeList4;
    if (welcomeBtn) welcomeBtn.textContent = t.welcomeBtn;
    if (promoTitle) promoTitle.textContent = t.promoTitle;
    if (promoText) promoText.textContent = t.promoText;
    if (promoListItems[0]) promoListItems[0].textContent = t.promoList1;
    if (promoBtn) promoBtn.textContent = t.promoBtn;
    
    // Update rules section
    const rulesTitle = document.querySelector('.rules-section .section-title');
    const registrationTitle = document.querySelector('.rule-card:nth-child(1) h3');
    const registrationListItems = document.querySelectorAll('.rule-card:nth-child(1) ul li');
    const bettingTitle = document.querySelector('.rule-card:nth-child(2) h3');
    const bettingListItems = document.querySelectorAll('.rule-card:nth-child(2) ul li');
    const paymentsTitle = document.querySelector('.rule-card:nth-child(3) h3');
    const paymentsListItems = document.querySelectorAll('.rule-card:nth-child(3) ul li');
    const responsibleTitle = document.querySelector('.rule-card:nth-child(4) h3');
    const responsibleListItems = document.querySelectorAll('.rule-card:nth-child(4) ul li');
    
    if (rulesTitle) rulesTitle.textContent = t.rulesTitle;
    if (registrationTitle) registrationTitle.textContent = t.registrationTitle;
    if (registrationListItems[0]) registrationListItems[0].textContent = t.registrationList1;
    if (registrationListItems[1]) registrationListItems[1].textContent = t.registrationList2;
    if (registrationListItems[2]) registrationListItems[2].textContent = t.registrationList3;
    if (registrationListItems[3]) registrationListItems[3].textContent = t.registrationList4;
    if (bettingTitle) bettingTitle.textContent = t.bettingTitle;
    if (bettingListItems[0]) bettingListItems[0].textContent = t.bettingList1;
    if (bettingListItems[1]) bettingListItems[1].textContent = t.bettingList2;
    if (bettingListItems[2]) bettingListItems[2].textContent = t.bettingList3;
    if (bettingListItems[3]) bettingListItems[3].textContent = t.bettingList4;
    if (paymentsTitle) paymentsTitle.textContent = t.paymentsTitle;
    if (paymentsListItems[0]) paymentsListItems[0].textContent = t.paymentsList1;
    if (paymentsListItems[1]) paymentsListItems[1].textContent = t.paymentsList2;
    if (paymentsListItems[2]) paymentsListItems[2].textContent = t.paymentsList3;
    if (paymentsListItems[3]) paymentsListItems[3].textContent = t.paymentsList4;
    if (responsibleTitle) responsibleTitle.textContent = t.responsibleTitle;
    if (responsibleListItems[0]) responsibleListItems[0].textContent = t.responsibleList1;
    if (responsibleListItems[1]) responsibleListItems[1].textContent = t.responsibleList2;
    if (responsibleListItems[2]) responsibleListItems[2].textContent = t.responsibleList3;
    if (responsibleListItems[3]) responsibleListItems[3].textContent = t.responsibleList4;
    
    // Save language preference
    localStorage.setItem('selectedLanguage', lang);
    currentLanguage = lang;
}

// Optimized header scroll effect
let lastScrollY = 0;
let headerTicking = false;

function updateHeader() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        header.style.background = 'rgba(26, 75, 155, 0.98)';
        header.style.backdropFilter = 'blur(10px)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.background = '#1A4B9B';
        header.style.backdropFilter = 'none';
        header.style.boxShadow = 'none';
    }
    
    lastScrollY = currentScrollY;
    headerTicking = false;
}

window.addEventListener('scroll', () => {
    if (!headerTicking) {
        requestAnimationFrame(updateHeader);
        headerTicking = true;
    }
});

// Login button interaction
if (loginButton) {
    loginButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.open('https://1wilib.life/casino/list?open=register&p=rupr', '_blank');
    });
}

// Register button interaction
if (registerButton) {
    registerButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.open('https://1wilib.life/casino/list?open=register&p=rupr', '_blank');
    });
}

// Language selector interaction
if (languageSelector) {
    languageSelector.addEventListener('click', (e) => {
        e.stopPropagation();
        languageSelector.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!languageSelector.contains(e.target)) {
            languageSelector.classList.remove('active');
        }
    });
    
    // Handle language selection
    const languageOptions = languageSelector.querySelectorAll('.language-option');
    languageOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const selectedLang = option.dataset.lang;
            const currentLanguageSpan = languageSelector.querySelector('.current-language');
            
            // Update current language display
            switch(selectedLang) {
                case 'ru':
                    currentLanguageSpan.textContent = 'RU';
                    break;
                case 'tj':
                    currentLanguageSpan.textContent = 'TJ';
                    break;
                case 'uz':
                    currentLanguageSpan.textContent = 'UZ';
                    break;
                case 'en':
                    currentLanguageSpan.textContent = 'EN';
                    break;
            }
            
            // Translate content
            translateContent(selectedLang);
            
            // Close dropdown
            languageSelector.classList.remove('active');
        });
    });
}

// Mirror buttons interaction
mirrorButtons.forEach(button => {
    button.addEventListener('click', () => {
        window.open('https://1wilib.life/casino/list?open=register&p=rupr', '_blank');
    });
});

// Download buttons interaction
downloadButtons.forEach(button => {
    button.addEventListener('click', () => {
        window.open('https://1wilib.life/casino/list?open=register&p=rupr', '_blank');
    });
});

// Bonus buttons interaction
bonusButtons.forEach(button => {
    button.addEventListener('click', () => {
        window.open('https://1wilib.life/casino/list?open=register&p=rupr', '_blank');
    });
});

// Crown interaction
if (crown) {
    crown.addEventListener('mouseenter', () => {
        crown.style.transform = 'rotate(-15deg) scale(1.1)';
        crown.style.transition = 'all 0.3s ease';
    });
    
    crown.addEventListener('mouseleave', () => {
        crown.style.transform = 'rotate(-15deg) scale(1)';
    });
    
    crown.addEventListener('click', () => {
        window.open('https://1wilib.life/casino/list?open=register&p=rupr', '_blank');
    });
}

// Spheres interaction
spheres.forEach((sphere, index) => {
    sphere.addEventListener('mouseenter', () => {
        sphere.style.transform = 'translateY(-25px) scale(1.2)';
        sphere.style.transition = 'all 0.3s ease';
    });
    
    sphere.addEventListener('mouseleave', () => {
        sphere.style.transform = 'translateY(0) scale(1)';
    });
    
    sphere.addEventListener('click', () => {
        window.open('https://1wilib.life/casino/list?open=register&p=rupr', '_blank');
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.info-section, .about-section, .mirror-section, .apps-section, .bonuses-section, .rules-section');
    animateElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
});

// Modal functionality
function showModal(title, content) {
    // Remove existing modal if any
    const existingModal = document.querySelector('.modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p>${content}</p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary modal-confirm">Понятно</button>
                    <button class="btn btn-register modal-register">Регистрация</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    const modalStyles = `
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(5px);
        }
        
        .modal-content {
            background: white;
            border-radius: 16px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            z-index: 1;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
            animation: slideIn 0.3s ease;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid #eee;
        }
        
        .modal-header h3 {
            margin: 0;
            color: #333;
            font-size: 1.5rem;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: #999;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        
        .modal-close:hover {
            background: #f5f5f5;
            color: #333;
        }
        
        .modal-body {
            padding: 1.5rem;
        }
        
        .modal-body p {
            margin: 0;
            color: #666;
            line-height: 1.6;
        }
        
        .modal-footer {
            padding: 1.5rem;
            border-top: 1px solid #eee;
            text-align: right;
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
        }
        
        .modal-register {
            background: #1A4B9B;
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .modal-register:hover {
            background: #2A5BB8;
            transform: translateY(-2px);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { 
                opacity: 0;
                transform: translateY(-50px) scale(0.9);
            }
            to { 
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#modal-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'modal-styles';
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeModal = () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    };
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-confirm').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    modal.querySelector('.modal-register').addEventListener('click', () => {
        window.open('https://1wilib.life/casino/list?open=register&p=rupr', '_blank');
        closeModal();
    });
    
    // Add fadeOut animation
    const fadeOutStyle = `
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    
    if (!document.querySelector('#fadeout-styles')) {
        const fadeOutSheet = document.createElement('style');
        fadeOutSheet.id = 'fadeout-styles';
        fadeOutSheet.textContent = fadeOutStyle;
        document.head.appendChild(fadeOutSheet);
    }
}

// Optimized crown animation
if (crown && !isReducedMotion) {
    const crownInterval = isMobile ? 8000 : 6000;
    
    setInterval(() => {
        crown.style.animation = 'none';
        setTimeout(() => {
            crown.style.animation = `crownFloat ${isMobile ? '8s' : '6s'} ease-in-out infinite`;
        }, 10);
    }, crownInterval);
}

// Add loading states to buttons
function addLoadingState(button, duration = 2000) {
    const originalText = button.textContent;
    button.textContent = 'Загрузка...';
    button.classList.add('loading');
    
    setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('loading');
    }, duration);
}

// Add click effects to all buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn')) {
        addLoadingState(e.target, 1000);
    }
});

// Optimized scroll effect for hero section (removed problematic parallax)
let ticking = false;

function updateScrollEffects() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    // Only apply subtle transform to hero, no heavy parallax
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
});

// Optimized sphere animations (reduced for mobile performance)
const isMobile = window.innerWidth <= 768;
const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!isReducedMotion) {
spheres.forEach((sphere, index) => {
        // Reduce animation frequency on mobile
        const interval = isMobile ? 6000 + (index * 1500) : 4000 + (index * 1000);
        
    setInterval(() => {
        sphere.style.animation = 'none';
        setTimeout(() => {
                sphere.style.animation = `sphereFloat ${isMobile ? '6s' : '4s'} ease-in-out infinite`;
        }, 10);
        }, interval);
});
}

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple styles
const rippleStyles = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

if (!document.querySelector('#ripple-styles')) {
    const rippleSheet = document.createElement('style');
    rippleSheet.id = 'ripple-styles';
    rippleSheet.textContent = rippleStyles;
    document.head.appendChild(rippleSheet);
}

// Add ripple effect to all buttons (optimized for touch)
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn')) {
        createRipple(e);
    }
});

// Touch-friendly interactions
document.addEventListener('touchstart', (e) => {
    if (e.target.classList.contains('btn') || 
        e.target.classList.contains('about-card') ||
        e.target.classList.contains('app-card') ||
        e.target.classList.contains('bonus-card') ||
        e.target.classList.contains('rule-card')) {
        e.target.style.transform = 'scale(0.98)';
        e.target.style.transition = 'transform 0.1s ease';
    }
});

document.addEventListener('touchend', (e) => {
    if (e.target.classList.contains('btn') || 
        e.target.classList.contains('about-card') ||
        e.target.classList.contains('app-card') ||
        e.target.classList.contains('bonus-card') ||
        e.target.classList.contains('rule-card')) {
        e.target.style.transform = 'scale(1)';
    }
});

// Prevent zoom on double tap for buttons
document.addEventListener('touchend', (e) => {
    if (e.target.classList.contains('btn')) {
        e.preventDefault();
    }
}, { passive: false });

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('1XBET website loaded successfully!');
    
    // Load saved language or default to Russian
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'ru';
    translateContent(savedLanguage);
    
    // Update language selector display
    const currentLanguageSpan = document.querySelector('.current-language');
    if (currentLanguageSpan) {
        switch(savedLanguage) {
            case 'ru':
                currentLanguageSpan.textContent = 'RU';
                break;
            case 'tj':
                currentLanguageSpan.textContent = 'TJ';
                break;
            case 'uz':
                currentLanguageSpan.textContent = 'UZ';
                break;
            case 'en':
                currentLanguageSpan.textContent = 'EN';
                break;
        }
    }
    
    // Add entrance animation to hero content (optimized for mobile)
    const heroText = document.querySelector('.hero-text');
    const crownContainer = document.querySelector('.crown-container');
    
    if (!isReducedMotion) {
    if (heroText) {
        heroText.style.opacity = '0';
        heroText.style.transform = 'translateX(-50px)';
        
        setTimeout(() => {
                heroText.style.transition = isMobile ? 'all 0.8s ease' : 'all 1s ease';
            heroText.style.opacity = '1';
            heroText.style.transform = 'translateX(0)';
        }, 300);
    }
    
    if (crownContainer) {
        crownContainer.style.opacity = '0';
        crownContainer.style.transform = 'translateX(50px) scale(0.8)';
        
        setTimeout(() => {
                crownContainer.style.transition = isMobile ? 'all 0.8s ease' : 'all 1s ease';
                crownContainer.style.opacity = '1';
                crownContainer.style.transform = 'translateX(0) scale(1)';
            }, 600);
        }
    } else {
        // Skip animations for reduced motion preference
        if (heroText) {
            heroText.style.opacity = '1';
            heroText.style.transform = 'translateX(0)';
        }
        if (crownContainer) {
            crownContainer.style.opacity = '1';
            crownContainer.style.transform = 'translateX(0) scale(1)';
        }
    }
    
    // Add sparkle effect to crown (reduced on mobile)
    if (crown && !isReducedMotion) {
        const sparkleInterval = isMobile ? 4000 : 2000;
        
        setInterval(() => {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'absolute';
            sparkle.style.width = isMobile ? '3px' : '4px';
            sparkle.style.height = isMobile ? '3px' : '4px';
            sparkle.style.background = '#ffd700';
            sparkle.style.borderRadius = '50%';
            sparkle.style.left = Math.random() * 200 + 'px';
            sparkle.style.top = Math.random() * 150 + 'px';
            sparkle.style.animation = 'sparkle 1s ease-out forwards';
            sparkle.style.pointerEvents = 'none';
            
            crown.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }, sparkleInterval);
    }
    
    // Add viewport meta tag for mobile if not present
    if (!document.querySelector('meta[name="viewport"]')) {
        const viewport = document.createElement('meta');
        viewport.name = 'viewport';
        viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
        document.head.appendChild(viewport);
    }
});
