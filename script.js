/* =========================================================
   1. ОҚУШЫЛАР ТІЗІМІ
   ========================================================= */

const studentNames = [
    "Абдималикова Мохинур",
    "Абдимавланов Мухаммадали",
    "Абдукаримова Райхон",
    "Абдуманнатов Лазизбек",
    "Баратов Жахонгир",
    "Ирсмухамадов Абдишукур",
    "Мадрахимов Шохмалик",
    "Моминжанова Гулдона",
    "Мухамматалиев Иброхим",
    "Насриддинова Гулироза",
    "Низамтаева Гавхарой",
    "Ниязов Эльнур",
    "Равшанбекова Махлияхон",
    "Сайдирахимова Мухлиса",
    "Улугбекова Чарос"
];

/*
  ЖЕКЕ СУРЕТТЕР САНЫ
  Көрсетілмесе, әр оқушыға 6 сурет шығады (1a.png ... 1f.png).
  Басқа сан керек болса: photoCounts = { 2: 10 }
*/
const photoCounts = {};


/* =========================================================
   2. ОҚУШЫЛАР ДЕРЕКТЕРІ
   Бос қалған өрістер стандартты мәтінмен толтырылады.
   ========================================================= */

const defaultInfo = {
    about: "Мен туралы ақпарат.",
    interests: "Қызығушылықтарым.",
    achievements: "Жетістіктерім.",
    career: "Болашақ мамандығым.",
    dream: "Арманым.",
    goal: "Мақсатым.",
    memories: "Естеліктерім."
};

const studentInfo = {
    1: {
        about: "Мен Абдималикова Мохинур 2010 жылы 28 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.",
        interests: "Әртүрлі жанрдағы кітаптар оқу.",
        favoriteSubject: "Орыс тілі және әдебиеті",
        hobbies: "Кітап оқу",
        achievements: "9-сыныпты үздік бағамен, 11-сыныпты «Алтын белгі» иегері болып бітірдім. Көптеген олимпиадалардан грамота, сертификат және алғыс хаттар алдым, тіпті аудандық олимпиадада 2-дәрежелі дипломым бар.",
        career: "Мұғалім",
        dream: "Болашақта бізді оқытқан ұстаздардың жолын жалғастырып, оқушыларды оқытқым келеді.",
        goal: "Өз кәсібімнің кемел маманы болу."
    },
    2: {
        about: "Мен Абдимавланов Мухаммадали 2009 жылы 21 шілдеде дүниеге келдім. Ә сыныбына дейін 9 жыл Б сыныбында оқыдым.",
        interests: "Креатив, медиа, бейнеграфия.",
        favoriteSubject: "Информатика (қызығушылықтарыма жақын болғандықтан) және ағылшын тілі",
        hobbies: "Бейне монтаж жасау, суретке түсіру",
        achievements: "Жетістіктерімді бөліскім келмейді.",
        career: "Робототехника маманы",
        dream: "Робототехниканы оқып, еліміздің дамуына үлес қосу.",
        goal: "Робототехниканы оқып, еліміздің дамуына үлес қосу."
    },
    3: {
        about: "Мен Абдукаримова Райхон 2010 жылы 15 наурызда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.",
        interests: "Кітап оқу.",
        favoriteSubject: "Биология және химия",
        hobbies: "Сүйікті пәніме қатысты есептер шығару",
        achievements: "«Алтын қазына» республикалық олимпиадасының облыстық кезеңінде 2-орын алдым."
    },
    4: {
        favoriteSubject: "Орыс тілі",
        hobbies: "Ұсталық",
        about: "Мен Абдуманнатов Лазизбек 2009 жылы 16 қазанда дүниеге келдім. Ә сыныбына дейін 8 жыл А сыныбында оқыдым.",
        interests: "Тіл үйрену.",
        achievements: "Жетістіктерімді бөліскім келмейді.",
        career: "Ұсталық, сәулет",
        dream: "Өз кәсібімнің шебер ұстасы болу.",
        goal: "Өз кәсібімнің шебер ұстасы болу."
    },
    5: {
        favoriteSubject: "Математика",
        hobbies: "Спортпен шұғылдану",
        about: "Мен Баратов Жахонгир 2009 жылы 21 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.",
        interests: "Мал шаруашылығы.",
        achievements: "Алғашқы әскери дайындықтан облыстық деңгейде 3-дәрежелі диплом мен алғыс хатым бар.",
        career: "Мұғалім",
        goal: "Білімді маман болу."
    },
    6: {
        favoriteSubject: "Биология және химия",
        hobbies: "Сүйікті пәніме қатысты есептер шығару",
        about: "Мен Ирсмухамадов Абдишукур 2010 жылы 30 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.",
        interests: "Музыка тыңдау.",
        achievements: "Жетістіктерімді бөліскім келмейді.",
        career: "Стоматология",
        dream: "Өз стоматологиялық компаниямды ашып, оны дамыту.",
        goal: "Өз стоматологиялық компаниямды ашып, оны дамыту."
    },
    7: {
        favoriteSubject: "Биология және химия",
        hobbies: "Сүйікті пәніме қатысты есептер шығару",
        about: "Мен Мадрахимов Шохмалик 2009 жылы 13 тамызда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.",
        interests: "Бейне ойындар.",
        achievements: "Жетістіктерімді бөліскім келмейді.",
        career: "Стоматология",
        dream: "Өз стоматологиялық компаниямды ашып, оны дамыту.",
        goal: "Өз стоматологиялық компаниямды ашып, оны дамыту."
    },
    8: {
        favoriteSubject: "Маған барлық пән бірдей ұнайды",
        hobbies: "Мамандығыма қатысты нәрселерді үйрену",
        about: "Мен Моминжанова Гулдона 2009 жылы 14 ақпанда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.",
        interests: "Әлеуметтік желі жүргізу.",
        achievements: "Кейбір олимпиадалардан дипломдарым мен сертификаттарым бар.",
        career: "Банкир (есеп-қисап)",
        dream: "Ең ірі банктерде жұмыс істеу.",
        goal: "Өз кәсібімнің адал әрі ең мықты шебері болу."
    },
    9: {
        about: "Мен Мухамматалиев Иброхим 2010 жылы 12 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл В сыныбында оқыдым.",
        interests: "Компьютермен жұмыс істеу.",
        favoriteSubject: "Информатика және математика",
        hobbies: "Кез келген сайттармен жұмыс істеу",
        achievements: "10-сыныпта «Ауыл мектептеріне арналған республикалық» олимпиаданың республикалық кезеңінде 3-орын алдым. Басқа жылдары облыстық кезеңдерде 1, 2 және 3-орындарды иелендім. «Алтын түлек» олимпиадасында республикалық кезеңге шықтым.",
        career: "Киберқауіпсіздік маманы",
        dream: "Осы салада ең үздік маман болып, ең ірі компанияларда жұмыс істеу.",
        goal: "Киберқауіпсіздікті үйренгеннен кейін өз бетімше еңбектеніп, тереңдетілген математика (алгебра, геометрия) сияқты басқа да нәрселерді оқу."
    },
    10: {
        about: "Мен Насриддинова Гулироза 2009 жылы 1 қыркүйекте дүниеге келдім. Ә сыныбына дейін 8 жыл оқыдым.",
        interests: "Әртүрлі жанрдағы кітаптар оқу.",
        favoriteSubject: "Орыс тілі және әдебиеті",
        hobbies: "Кітап оқу",
        achievements: "«Ауыл мектептері арасындағы республикалық» олимпиаданың облыстық кезеңінде 2-дәрежелі дипломға ие болдым.",
        career: "Мұғалім",
        dream: "Болашақта бізді оқытқан ұстаздардың жолын жалғастырып, оқушыларды оқытқым келеді.",
        goal: "Өз кәсібімнің кемел маманы болу."
    },
    11: {
        favoriteSubject: "Биология және химия",
        hobbies: "Сүйікті пәніме қатысты есептер шығару",
        about: "Мен Низамтаева Гавхарой 2009 жылы 4 сәуірде дүниеге келдім. Ә сыныбына дейін 10 жыл Б сыныбында оқыдым.",
        interests: "Кино көру.",
        achievements: "Кейбір олимпиадалардан дипломдарым мен сертификаттарым бар. 9-сыныпты үздік, 11-сыныпты «Алтын белгіге» бітірдім.",
        career: "Хирург",
        dream: "Өз саламдағы ең үздік мамандардың бірі болу.",
        goal: "Өз саламдағы ең үздік мамандардың бірі болу."
    },
    12: {
        favoriteSubject: "Дене шынықтыру",
        hobbies: "Спортпен шұғылдану",
        about: "Мен Ниязов Эльнур 2010 жылы 19 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.",
        interests: "Жылқыға қызығамын (атқа міну).",
        achievements: "Футболдан командамен аудандық деңгейде 1-орын алдым.",
        dream: "Бөліскім келмейді.",
        goal: "Бөліскім келмейді."
    },
    13: {
        favoriteSubject: "Әдебиет",
        hobbies: "Кітап оқу",
        about: "Мен Равшанбекова Махлияхон 2010 жылы дүниеге келдім."
    },
    14: {
        interests: "Әртүрлі жанрдағы кітаптар оқу.",
        favoriteSubject: "Орыс тілі және әдебиеті",
        hobbies: "Кітап оқу",
        achievements: "Сурет салу байқауының облыстық кезеңінде 2-орын алдым.",
        career: "Мұғалім",
        dream: "Болашақта бізді оқытқан ұстаздардың жолын жалғастырып, оқушыларды оқытқым келеді.",
        goal: "Өз кәсібімнің кемел маманы болу.",
        about: "Мен Сайдирахимова Мухлиса 2009 жылы 7 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым."
    },
    15: {
        interests: "Әртүрлі жанрдағы кітаптар оқу.",
        favoriteSubject: "Орыс тілі және әдебиеті",
        hobbies: "Кітап оқу",
        achievements: "«Ауыл мектептеріне арналған республикалық» олимпиаданың республикалық кезеңінде 2-дәрежелі диплом алдым.",
        career: "Мұғалім",
        dream: "Болашақта бізді оқытқан ұстаздардың жолын жалғастырып, оқушыларды оқытқым келеді.",
        goal: "Өз кәсібімнің кемел маманы болу.",
        about: "Мен Улугбекова Чарос 2009 жылы 28 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым."
    },
};

const students = studentNames.map((name, index) => ({
    id: index + 1,
    name: name,
    ...defaultInfo,
    ...studentInfo[index + 1]
}));


/* =========================================================
   3. СЫНЫПТАСТАР ГАЛЕРЕЯСЫ
   ========================================================= */

const classmates = [
    { photo: "sinf1.png",  title: "8 наурыз мерекесі" },
    { photo: "sinf2.png",  title: "Жаңа жыл 2027" },
    { photo: "sinf3.png",  title: "Сынып бөлмесінде" },
    { photo: "sinf4.png",  title: "Саяхат кезінде" },
    { photo: "sinf5.png",  title: "Соңғы қоңырау" },
    { photo: "sinf6.png",  title: "Ашық сабақ барысы" },
    { photo: "sinf7.png",  title: "Спорт жарысы" },
    { photo: "sinf8.png",  title: "Экскурсия" },
    { photo: "sinf9.png",  title: "Мерекелік іс-шара" },
    { photo: "sinf10.png", title: "Күзгі табиғат" },
    { photo: "sinf11.png", title: "Наурыз мерекесі" },
    { photo: "sinf12.png", title: "Олимпиада күні" },
    { photo: "sinf13.png", title: "Театрға саяхат" },
    { photo: "sinf14.png", title: "Кітапханада" },
    { photo: "sinf15.png", title: "1 қыркүйек – Білім күні" },
    { photo: "sinf16.png", title: "Сынып жиналысы" },
    { photo: "sinf17.png", title: "Дарынды оқушылар" },
    { photo: "sinf18.png", title: "Фотосеанс" },
    { photo: "sinf19.png", title: "Естелік дәптері" },
    { photo: "sinf20.png", title: "Біздің тату сыныбымыз" }
];

/* =========================================================
   3.1 ВИДЕО БӨЛІМДЕРІ
   video1.png  -> бөлімнің мұқабасы (мысалы "Жаңа жыл"); жоқ болса бөлім көрінбейді
   video1a.mp4, video1b.mp4 ... video1z.mp4 -> бөлім ішіндегі видеолар (26-ға дейін)
   Папкада жоқ файл сайтта көрінбейді.
   Жаңа бөлім қосу үшін бір жол қосыңыз.
   ========================================================= */

const videoAlbums = [
    {
        file: "video1.mp4",
        title: "Жаңа жыл",
        /* YouTube сілтемелерін осында қойыңыз (кез келген түрі болады) */
        youtube: [
            // "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            // "https://youtu.be/XXXXXXXXXXX",
            // { url: "https://youtu.be/XXXXXXXXXXX", title: "Видео атауы" },
        ]
    },
    {   file: "video2.mp4",
        title: "8 наурыз мерекесі",
        youtube: [] },
];

/* YouTube сілтемесінен видео ID алу */
function youtubeId(url) {
    const match = String(url).match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
    return match ? match[1] : null;
}

function youtubeItems(album) {
    return (album.youtube || [])
        .map(entry => typeof entry === "string" ? { url: entry } : entry)
        .map(entry => ({ id: youtubeId(entry.url), url: entry.url, title: entry.title || "" }))
        .filter(entry => entry.id);
}

function showVideos() {
    const list = document.getElementById("videoList");
    if (!list) return;

    list.innerHTML = videoAlbums.map(item => {
        const title = escapeAttr(item.title);
        const base = item.file.replace(/\.[^.]+$/, "");
        const first = youtubeItems(item)[0];
        const fallback = first ? `https://img.youtube.com/vi/${first.id}/hqdefault.jpg` : "";

        /* Мұқаба: video1.png; жоқ болса YouTube-тың алғашқы суреті; ол да жоқ болса бөлім көрінбейді */
        return `
            <button class="video-item video-card" data-video-album="${base}" data-title="${title}">
                <div class="video-frame">
                    <img src="${base}.png" alt="${title}" data-fallback="${fallback}" draggable="false"
                         onerror="if (this.dataset.fallback && this.src !== this.dataset.fallback) { this.src = this.dataset.fallback; } else { this.closest('.video-card').style.display = 'none'; }">
                    <span class="video-play">▶</span>
                </div>
                <p>${title}</p>
            </button>
        `;
    }).join("");
}

function openVideoAlbum(base, title) {
    const album = videoAlbums.find(item => item.file.replace(/\.[^.]+$/, "") === base) || {};

    document.getElementById("videoAlbumTitle").textContent = title;

    /* YouTube видеосы сурет-карточка болып шығады, басқанда YouTube-та ашылады */
    const youtubeHtml = youtubeItems(album).map(entry => `
        <a class="video-item video-card" href="${entry.url}" target="_blank" rel="noopener noreferrer">
            <div class="video-frame">
                <img src="https://img.youtube.com/vi/${entry.id}/hqdefault.jpg" alt="YouTube" draggable="false"
                     onerror="this.style.opacity='0.15'">
                <span class="video-play">▶</span>
            </div>
            ${entry.title ? `<p>${escapeAttr(entry.title)}</p>` : ""}
        </a>
    `).join("");

    const fileHtml = Array.from({ length: 26 }, (_, index) => `
        <div class="video-item">
            <video controls playsinline preload="metadata"
                   controlsList="nodownload noremoteplayback"
                   disablePictureInPicture
                   oncontextmenu="return false"
                   src="${base}${LETTERS[index]}.mp4"
                   onerror="this.parentElement.style.display='none'"></video>
        </div>
    `).join("");

    document.getElementById("videoAlbumGrid").innerHTML = youtubeHtml + fileHtml;

    showPage("videoAlbum");

    const navButton = document.querySelector('.nav-link[data-page="classmates"]');
    if (navButton) navButton.classList.add("active");
}

function showTab(tabId) {
    document.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.toggle("active", panel.id === tabId);
    });
    document.querySelectorAll(".tab-btn").forEach(button => {
        button.classList.toggle("active", button.dataset.tab === tabId);
    });
    pauseVideos();
}

function pauseVideos() {
    document.querySelectorAll("video").forEach(video => video.pause());
}

/* Альбомдағы сурет саны (көрсетілмесе 6): sinf2: 10 */
const albumCounts = {};
const DEFAULT_ALBUM_COUNT = 6;


/* =========================================================
   4. МҰҒАЛІМДЕР
   ========================================================= */

const teachers = [
    { role: "Мектеп директоры", name: "Нишанқулов Валихан", image: "d1.png" },
    { role: "Тәрбие ісі жөніндегі орынбасар: орыс тілі мен әдебиеті мұғалімі", name: "Эшанқулова Парахат", image: "z1.png" },
    { role: "Директордың орынбасары: химия мұғалімі", name: "Баратов Абдуллажон", image: "z2.png" },
    { role: "Инновация жөніндегі орынбасар", name: "Нишанқулов Маъруфжон", image: "z3.png" },
    { role: "Сынып жетекшісі", name: "Муталова Гулнора", image: "m1.png" },
    { role: "В сыныбының бастауыш сынып мұғалімі", name: "Карибаева Ойдин", image: "m2.png" },
    { role: "Б сыныбының бастауыш сынып мұғалімі", name: "Худайбергенова Мухлиса", image: "m3.png" },
    { role: "А сыныбының бастауыш сынып мұғалімі", name: "Баратова Кизилгул", image: "m4.png" },
    { role: "Информатика мұғалімі", name: "Баратов Суннат", image: "u1.png" },
    { role: "Қазақ тілі мен әдебиеті мұғалімі", name: "Жандарбаев Мухит", image: "u2.png" },
    { role: "Математикалық сауаттылық мұғалімі", name: "Абдирахимов Муслимбек", image: "u3.png" },
    { role: "Алгебра және геометрия мұғалімі", name: "Қасимова Наргиза", image: "u4.png" },
    { role: "Python бағдарламалау мұғалімі", name: "Азамханов Сухроб", image: "u5.png" },
    { role: "Физика мұғалімі", name: "Баратов Оятуллоҳ", image: "u6.png" },
    { role: "География мұғалімі", name: "Абдиғаниева Шоира", image: "u7.png" },
    { role: "Қазақстан және дүниежүзі тарихы мұғалімі", name: "Акрамов Сардор", image: "u8.png" },
    { role: "Құқық мұғалімі", name: "Нуриддинов Адил", image: "u9.png" },
    { role: "Ағылшын тілі мұғалімі", name: "Ахметова Нигора", image: "u10.png" },
    { role: "Биология мұғалімі", name: "Астанова Гавхарой", image: "u11.png" },
    { role: "Дене шынықтыру мұғалімі", name: "Имамов Вахитжан", image: "u12.png" },
    { role: "Алғашқы әскери дайындық мұғалімі", name: "Имамов Музаффар", image: "u13.png" }
];


/* =========================================================
   4.1 ТІЛ АУЫСТЫРУ (қазақша ⇄ o‘zbekcha)
   Сайттың негізгі тілі — қазақша. Өзбекше аударма төменде:
   "қазақша мәтін": "o‘zbekcha matn".
   Жаңа мәтін қосылса, осы тізімге де бір жол қосыңыз.
   ========================================================= */

const studentNamesUz = [
    "Abdimalikova Mohinur", "Abdimavlanov Muhammadali", "Abdukarimova Rayhon",
    "Abdumannatov Lazizbek", "Baratov Jahongir", "Irsmuhamadov Abdishukur",
    "Madrahimov Shohmalik", "Mominjanova Guldona", "Muhammataliev Ibrohim",
    "Nasriddinova Guliroza", "Nizamtaeva Gavharoy", "Niyazov Elnur",
    "Ravshanbekova Mahliyaxon", "Saydirahimova Muxlisa", "Ulug‘bekova Charos"
];

const teacherNamesUz = [
    "Nishanqulo'v Valihan", "Eshanqulo'va Parahat", "Barato'v Abdullazhon", "Nishanqulo'v Ma'rufzhon",
    "Mutalo'va Gulnora", "Karibaeva Oydin", "Hudaybergeno'va Muhlisa", "Barato'va Qizilgul",
    "Barato'v Sunnat", "Zhandarbaev Muhit", "Abdirahimo'v Muslimbek", "Kasimo'va Nargiza",
    "Azamkhano'v Suhrob", "Barato'v Oyatulloh", "Abdig'anieva Shoira", "Akramo'v Sardor",
    "Nuriddino'v Adil", "Axmeto'va Nigora", "Astano'va Gavharoy", "Imamo'v Vohitzhan", "Imamo'v Muzaffar"
];

const UZ = {
    /* Менюлер мен беттер */
    "Біздің сынып": "Bizning sinf", "БІЗДІҢ СЫНЫП": "BIZNING SINF",
    "Басты бет": "Bosh sahifa", "Оқушылар": "O‘quvchilar", "Сыныптастармен": "Sinfdoshlar bilan", "Мұғалімдер": "Muallimlar",
    "Бірге өткен күндеріміз, достығымыз және ұмытылмас естеліктеріміз.": "Birgalikdagi kunlarimiz, do‘stligimiz va unutilmas xotiralarimiz.",
    "Бір сынып —": "Bir sinf —", "мың естелік": "ming xotira", "Бір сынып — мың естелік.": "Bir sinf — ming xotira.",
    "БІЗ ТУРАЛЫ": "BIZ HAQIMIZDA", "Бұл — біздің шағын әлеміміз": "Bu — bizning kichik olamimiz",
    "Әр оқушы, әр күн және әр сурет сынып тарихымыздың бір бөлігі.": "Har bir o‘quvchi, har bir kun va har bir surat sinfimiz tarixining bir qismi.",
    "Сыныптағы оқушылармен және олардың қызығушылықтарымен танысыңыз.": "Sinfimizdagi o‘quvchilar va ularning qiziqishlari bilan tanishing.",
    "Бірге түскен суреттеріміз және ұмытылмас естеліктеріміз.": "Birgalikdagi suratlarimiz va unutilmas xotiralarimiz.",
    "Көру →": "Ko‘rish →", "БІЗДІҢ ТОП": "BIZNING JAMOA",
    "Әрқайсымыздың өз қызығушылығымыз, арманымыз және мақсатымыз бар.": "Har birimizning o‘z qiziqishimiz, orzularimiz va maqsadlarimiz bor.",
    "15 ОҚУШЫ": "15 NAFAR O‘QUVCHI", "ОҚУШЫ": "O‘QUVCHI",
    "Сыныптастарымызбен танысыңыз": "Sinfdoshlarimiz bilan tanishing",
    "Оқушының суретін немесе атын басып, жеке бетін ашыңыз.": "O‘quvchi suratini yoki ismini bosib, uning shaxsiy sahifasini oching.",
    "← Оқушыларға қайту": "← O‘quvchilarga qaytish", "← Сыныптастарға қайту": "← Sinfdoshlarga qaytish",
    "БІЗДІҢ ЕСТЕЛІКТЕР": "BIZNING XOTIRALAR",
    "Бірге түскен видео және суреттеріміз.": "Birgalikda tushgan video va suratlarimiz.",
    "Бірге түскен суреттеріміз.": "Birgalikda tushgan suratlarimiz.",
    "Бірге түскен видеоларымыз.": "Birgalikda tushgan videolarimiz.",
    "🎬 Видеолар": "🎬 Videolar", "📸 Суреттер": "📸 Suratlar", "Видеолар": "Videolar",
    "БІЗДІҢ ҰСТАЗДАРЫМЫЗ": "BIZNING USTOZLARIMIZ",
    "Бізге білім мен тәрбие беріп жүрген қымбатты ұстаздарымыз.": "Bizga bilim va tarbiya berayotgan aziz ustozlarimiz.",

    /* Баптаулар */
    "Баптаулар": "Sozlamalar", "Тіл": "Til", "Дизайн": "Dizayn",
    "Қараңғы": "Qorong‘i", "Жарық": "Yorug‘", "Мұхит": "Okean", "Күн батысы": "Quyosh botishi",
    "Орман": "O‘rmon", "Көктем": "Bahor", "Шөл": "Cho‘l", "Аврора": "Aurora",
    "Байланыс": "Aloqa", "WhatsApp арқылы байланысу": "WhatsApp orqali bog‘lanish",
    "Қосымшаны жүктеу": "Ilovani yuklab olish", "Құрылғыңызды таңдаңыз:": "Qurilmangizni tanlang:",
    "iOS үшін жүктеу": "iOS uchun yuklab olish", "Android үшін жүктеу": "Android uchun yuklab olish",
    "Кодты енгізіңіз:": "Kodni kiriting:", "Жүктеп алу": "Yuklab olish", "← Артқа": "← Orqaga",
    "Код дұрыс емес. Қайта тексеріңіз.": "Kod noto‘g‘ri. Qayta tekshiring.", "Жүктеу басталды ✓": "Yuklash boshlandi ✓",

    /* Профиль */
    "1. Мен туралы": "1. Men haqimda", "2. Қызығушылықтарым": "2. Qiziqishlarim",
    "Сүйікті пәнім:": "Sevimli fanim:", "Шұғылданатын ісім:": "Mashg‘ulotlarim:",
    "3. Жетістіктерім": "3. Yutuqlarim", "4. Армандарым мен мақсаттарым": "4. Orzularim va maqsadlarim",
    "Болашақ мамандығым:": "Kelajakdagi kasbim:", "Арманым:": "Orzum:", "Мақсатым:": "Maqsadim:", "5. Суреттер": "5. Suratlar",
    "Мен туралы ақпарат.": "Men haqimda ma’lumot.", "Қызығушылықтарым.": "Qiziqishlarim.", "Жетістіктерім.": "Yutuqlarim.",
    "Болашақ мамандығым.": "Kelajakdagi kasbim.", "Арманым.": "Orzularim.", "Мақсатым.": "Maqsadlarim.",
    "Математика": "Matematika", "Информатика": "Informatika", "Ағылшын тілі": "Ingliz tili", "Тарих": "Tarix",
    "Биология": "Biologiya", "Физика": "Fizika", "Ана тілі": "Ona tili", "Химия": "Kimyo", "География": "Geografiya", "Әдебиет": "Adabiyot",
    "Кітап оқу": "Kitob o‘qish", "Бағдарламалау": "Dasturlash", "Сурет салу": "Rasm chizish", "Спорт": "Sport",
    "Шахмат": "Shaxmat", "Музыка": "Musiqa", "Саяхат": "Sayohat",

    /* ---- 1-оқушы ---- */
    "Мен Абдималикова Мохинур 2010 жылы 28 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.":
        "Men Abdimalikova Mohinur 2010 yil 28-iyunda tug‘ilganman. Ә sinfgacha 8 yil B sinfida o‘qiganman.",
    "Әртүрлі жанрдағы кітаптар оқу.": "Turli janrlarda kitoblar o‘qish.",
    "Орыс тілі және әдебиеті": "Rus tili va adabiyoti",
    "9-сыныпты үздік бағамен, 11-сыныпты «Алтын белгі» иегері болып бітірдім. Көптеген олимпиадалардан грамота, сертификат және алғыс хаттар алдым, тіпті аудандық олимпиадада 2-дәрежелі дипломым бар.":
        "9-sinfni a’lo baholar bilan, 11-sinfni «Oltin belgi» bilan tugatganman. Ancha olimpiadalardan gramota, sertifikat va maqtov qog‘ozlari olganman, hatto tuman olimpiadalarida 2-darajali diplomim bor.",
    "Мұғалім": "O‘qituvchi",
    "Болашақта бізді оқытқан ұстаздардың жолын жалғастырып, оқушыларды оқытқым келеді.":
        "Kelajakda bizni o‘qitgan ustozlarning yo‘lini davom ettirib, o‘quvchilarni o‘qitishni xohlayman.",
    "Өз кәсібімнің кемел маманы болу.": "O‘z kasbimning yetuk egasi bo‘lib yetishish.",

    /* ---- 2-оқушы ---- */
    "Мен Абдимавланов Мухаммадали 2009 жылы 21 шілдеде дүниеге келдім. Ә сыныбына дейін 9 жыл Б сыныбында оқыдым.":
        "Men Abdimavlanov Muhammadali 2009 yil 21-iyulda tug‘ilganman. Ә sinfgacha 9 yil B sinfida o‘qiganman.",
    "Креатив, медиа, бейнеграфия.": "Kreativlik, media, videografiya.",
    "Информатика (қызығушылықтарыма жақын болғандықтан) және ағылшын тілі":
        "Informatika (qiziqishlarimga aloqasi bor) va ingliz tili",
    "Бейне монтаж жасау, суретке түсіру": "Video montaj qilish, suratga olish",
    "Жетістіктерімді бөліскім келмейді.": "Yutuqlarim bilan bo‘lishishni xohlamayman.",
    "Робототехника маманы": "Robototexnika mutaxassisi",
    "Робототехниканы оқып, еліміздің дамуына үлес қосу.":
        "Robototexnikani o‘qib, davlatimiz rivojlanishiga hissa qo‘shish.",

    /* ---- 3-оқушы ---- */
    "Мен Абдукаримова Райхон 2010 жылы 15 наурызда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.":
        "Men Abdukarimova Rayhon 2010 yil 15-martda tug‘ilganman. Ә sinfgacha 8 yil B sinfida o‘qiganman.",
    "Кітап оқу.": "Kitob o‘qish.",
    "Биология және химия": "Biologiya va kimyo",
    "Сүйікті пәніме қатысты есептер шығару": "Sevimli fanimga taalluqli masalalar ishlash",
    "«Алтын қазына» республикалық олимпиадасының облыстық кезеңінде 2-орын алдым.":
        "«Oltin qazina» respublika olimpiadasining viloyat bosqichida 2-o‘rinni olganman.",

    /* ---- 9-оқушы ---- */
    "Мен Мухамматалиев Иброхим 2010 жылы 12 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл В сыныбында оқыдым.":
        "Men Muhammataliev Ibrohim 2010 yil 12-yanvarda tug‘ilganman. Ә sinfgacha 8 yil V sinfida o‘qiganman.",
    "Компьютермен жұмыс істеу.": "Kompyuterlar bilan ishlash.",
    "Информатика және математика": "Informatika va matematika",
    "Кез келген сайттармен жұмыс істеу": "Har qanday saytlar ustida ishlash",
    "10-сыныпта «Ауыл мектептеріне арналған республикалық» олимпиаданың республикалық кезеңінде 3-орын алдым. Басқа жылдары облыстық кезеңдерде 1, 2 және 3-орындарды иелендім. «Алтын түлек» олимпиадасында республикалық кезеңге шықтым.":
        "10-sinfda «Qishloq maktablari uchun respublika» olimpiadasining respublika bosqichida 3-o‘rinni olganman. Boshqa yillarda viloyat bosqichlarida 1, 2 va 3-o‘rinlarni egallaganman. «Oltin bitiruvchi» olimpiadasida respublika bosqichiga chiqqanman.",
    "Киберқауіпсіздік маманы": "Kiberxavfsizlik mutaxassisi",
    "Осы салада ең үздік маман болып, ең ірі компанияларда жұмыс істеу.":
        "Shu sohada eng yaxshisi bo‘lib, eng katta kompaniyalarda ishlash.",
    "Киберқауіпсіздікті үйренгеннен кейін өз бетімше еңбектеніп, тереңдетілген математика (алгебра, геометрия) сияқты басқа да нәрселерді оқу.":
        "Kiberxavfsizlikni o‘rgangandan keyin o‘z ustimda ishlab, chuqurlashtirilgan matematika (algebra, geometriya) kabi boshqa narsalarni o‘qish.",

    /* ---- 10-оқушы ---- */
    "Мен Насриддинова Гулироза 2009 жылы 1 қыркүйекте дүниеге келдім. Ә сыныбына дейін 8 жыл оқыдым.":
        "Men Nasriddinova Guliroza 2009 yil 1-sentabrda tug‘ilganman. Ә sinfgacha 8 yil o‘qiganman.",
    "«Ауыл мектептері арасындағы республикалық» олимпиаданың облыстық кезеңінде 2-дәрежелі дипломға ие болдым.":
        "«Qishloq maktablari o‘rtasidagi respublika» olimpiadasining viloyat bosqichida 2-darajali diplomga egaman.",

    /* ---- 14, 15-оқушы ---- */
    "Сурет салу байқауының облыстық кезеңінде 2-орын алдым.":
        "Rasm chizish musobaqasining viloyat bosqichida 2-o‘rinni olganman.",
    "«Ауыл мектептеріне арналған республикалық» олимпиаданың республикалық кезеңінде 2-дәрежелі диплом алдым.":
        "«Qishloq maktablari uchun respublika» olimpiadasining respublika bosqichida 2-darajali diplom olganman.",

    /* Галерея */
    "8 наурыз мерекесі": "8-Mart bayrami", "Жаңа жыл 2027": "Yangi yil 2027", "Жаңа жыл": "Yangi yil",
    "Сынып бөлмесінде": "Sinf xonasida", "Саяхат кезінде": "Sayohat vaqtida", "Соңғы қоңырау": "So'nggi qo'ng'iroq",
    "Ашық сабақ барысы": "Ochiq dars jarayoni", "Спорт жарысы": "Sport musobaqasi", "Экскурсия": "Ekskursiya",
    "Мерекелік іс-шара": "Bayram tadbiri", "Күзгі табиғат": "Kuzgi tabiat", "Наурыз мерекесі": "Navro'z bayrami",
    "Олимпиада күні": "Olimpiada kuni", "Театрға саяхат": "Teatrga sayohat", "Кітапханада": "Kutubxonada",
    "1 қыркүйек – Білім күні": "1-sentabr - Bilimlar kuni", "Сынып жиналысы": "Sinf yig'ilishi",
    "Дарынды оқушылар": "Iqtidorli o'quvchilar", "Фотосеанс": "Fotoseans", "Естелік дәптері": "Xotira daftari",
    "Біздің тату сыныбымыз": "Bizning ahil sinf",

    /* Мұғалімдер лавозимдері */
    "Мектеп директоры": "Maktabimiz direktori",
    "Тәрбие ісі жөніндегі орынбасар: орыс тілі мен әдебиеті мұғалімі": "Maktabimiz tarbiya zavuchi: rus tili va adabiyot ustozimiz",
    "Директордың орынбасары: химия мұғалімі": "Direktor o'rinbosari: kimyo ustozimiz",
    "Инновация жөніндегі орынбасар": "Innovatsiya zavuchi", "Сынып жетекшісі": "Sinf rahbari",
    "В сыныбының бастауыш сынып мұғалімі": "Boshlang‘ich sinf o‘qituvchisi V-sinfning",
    "Б сыныбының бастауыш сынып мұғалімі": "Boshlang‘ich sinf o‘qituvchisi B-sinfning",
    "А сыныбының бастауыш сынып мұғалімі": "Boshlang‘ich sinf o‘qituvchisi A-sinfning",
    "Информатика мұғалімі": "Informatika ustozimiz", "Қазақ тілі мен әдебиеті мұғалімі": "Qozoq tili va adabiyot ustozimiz",
    "Математикалық сауаттылық мұғалімі": "Matematik savodxonlik ustozimiz", "Алгебра және геометрия мұғалімі": "Algebra va geometriya ustozimiz",
    "Python бағдарламалау мұғалімі": "Python dasturlash ustozimiz", "Физика мұғалімі": "Fizika ustozimiz",
    "География мұғалімі": "Geografiya ustozimiz", "Қазақстан және дүниежүзі тарихы мұғалімі": "Qozog‘iston va jahon tarixi ustozimiz",
    "Құқық мұғалімі": "Huquq ustozimiz", "Ағылшын тілі мұғалімі": "Ingliz tili ustozimiz", "Биология мұғалімі": "Biologiya ustozimiz",
    "Дене шынықтыру мұғалімі": "Jismoniy tarbiya ustozimiz", "Алғашқы әскери дайындық мұғалімі": "Birinchi harbiy tayyorgarlik ustozimiz",

    /* ---- жаңа мәліметтер ---- */
    "Орыс тілі": "Rus tili",
    "Спортпен шұғылдану": "Sport bilan shug‘ullanish",
    "Стоматология": "Stomatologiya",
    "Өз стоматологиялық компаниямды ашып, оны дамыту.": "O‘z stomatologiya kompaniyamni ochib, rivojlantirish.",
    "Өз саламдағы ең үздік мамандардың бірі болу.": "O‘z sohamning eng yaxshi mutaxassislaridan biri bo‘lish.",
    "Бөліскім келмейді.": "Bo‘lishishni xohlamayman.",
    "Өз кәсібімнің шебер ұстасы болу.": "O‘z kasbimning mohir ustasi bo‘lish.",
    "Мен Абдуманнатов Лазизбек 2009 жылы 16 қазанда дүниеге келдім. Ә сыныбына дейін 8 жыл А сыныбында оқыдым.": "Men Abdumannatov Lazizbek 2009-yil 16-oktabrda tug‘ilganman. Ә sinfgacha 8 yil A sinfida o‘qiganman.",
    "Тіл үйрену.": "Til o‘rganish.",
    "Ұсталық": "Ustachilik",
    "Ұсталық, сәулет": "Ustachilik, arxitektura",
    "Мен Баратов Жахонгир 2009 жылы 21 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Men Baratov Jahongir 2009-yil 21-iyunda tug‘ilganman. Ә sinfgacha 8 yil B sinfida o‘qiganman.",
    "Мал шаруашылығы.": "Chorvachilik.",
    "Алғашқы әскери дайындықтан облыстық деңгейде 3-дәрежелі диплом мен алғыс хатым бар.": "Boshlang‘ich harbiy tayyorgarlikdan viloyat bo‘yicha 3-darajali diplom va tabriknomam bor.",
    "Білімді маман болу.": "Yetuk ilm egasi bo‘lish.",
    "Мен Ирсмухамадов Абдишукур 2010 жылы 30 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Men Irsmuhamadov Abdishukur 2010-yil 30-yanvarda tug‘ilganman. Ә sinfgacha 8 yil B sinfida o‘qiganman.",
    "Музыка тыңдау.": "Musiqa tinglash.",
    "Мен Мадрахимов Шохмалик 2009 жылы 13 тамызда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Men Madrahimov Shohmalik 2009-yil 13-avgustda tug‘ilganman. Ә sinfgacha 8 yil B sinfida o‘qiganman.",
    "Бейне ойындар.": "Video o‘yinlar.",
    "Мен Моминжанова Гулдона 2009 жылы 14 ақпанда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Men Mominjanova Guldona 2009-yil 14-fevralda tug‘ilganman. Ә sinfgacha 8 yil B sinfida o‘qiganman.",
    "Әлеуметтік желі жүргізу.": "Ijtimoiy tarmoq yuritish.",
    "Маған барлық пән бірдей ұнайды": "Menga hamma fan birdek yoqadi",
    "Мамандығыма қатысты нәрселерді үйрену": "Kasbimga taalluqli narsalarni o‘rganish",
    "Кейбір олимпиадалардан дипломдарым мен сертификаттарым бар.": "Ba’zi olimpiadalardan diplom va sertifikatlarim bor.",
    "Банкир (есеп-қисап)": "Bankir (hisob-kitob)",
    "Ең ірі банктерде жұмыс істеу.": "Eng katta banklarda ishlash.",
    "Өз кәсібімнің адал әрі ең мықты шебері болу.": "Kasbimning halol va eng kuchli ustasi bo‘lish.",
    "Мен Низамтаева Гавхарой 2009 жылы 4 сәуірде дүниеге келдім. Ә сыныбына дейін 10 жыл Б сыныбында оқыдым.": "Men Nizamtaeva Gavharoy 2009-yil 4-aprelda tug‘ilganman. Ә sinfgacha 10 yil B sinfida o‘qiganman.",
    "Кино көру.": "Kino ko‘rish.",
    "Кейбір олимпиадалардан дипломдарым мен сертификаттарым бар. 9-сыныпты үздік, 11-сыныпты «Алтын белгіге» бітірдім.": "Ba’zi olimpiadalardan diplom va sertifikatlarim bor. 9-sinfni a’lo, 11-sinfni «Oltin belgi» bilan tugatganman.",
    "Хирург": "Jarroh",
    "Мен Ниязов Эльнур 2010 жылы 19 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Men Niyazov Elnur 2010-yil 19-yanvarda tug‘ilganman. Ә sinfgacha 8 yil B sinfida o‘qiganman.",
    "Жылқыға қызығамын (атқа міну).": "Otlarga qiziqaman (minishga).",
    "Дене шынықтыру": "Jismoniy tarbiya",
    "Футболдан командамен аудандық деңгейде 1-орын алдым.": "Futboldan jamoam bilan tumanda 1-o‘rinni olganman.",
    "Мен Равшанбекова Махлияхон 2010 жылы дүниеге келдім.": "Men Ravshanbekova Mahliyaxon 2010-yilda tug‘ilganman.",
    "Мен Сайдирахимова Мухлиса 2009 жылы 7 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Men Saydirahimova Muxlisa 2009-yil 7-iyunda tug‘ilganman. Ә sinfgacha 8 yil B sinfida o‘qiganman.",
    "Мен Улугбекова Чарос 2009 жылы 28 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Men Ulug‘bekova Charos 2009-yil 28-iyunda tug‘ilganman. Ә sinfgacha 8 yil B sinfida o‘qiganman."
};

/* Есімдерді де қосамыз */
studentNames.forEach((name, i) => { UZ[name] = studentNamesUz[i]; });
teachers.forEach((teacher, i) => { UZ[teacher.name] = teacherNamesUz[i]; });


/* =========================================================
   4.1.1 ОРЫСША (RU) ЖӘНЕ АҒЫЛШЫНША (EN) АУДАРМА
   "қазақша мәтін": "аударма"
   Ўзбекша (кирил) аудармасы o‘zbekcha (латын) нұсқасынан автоматты түрде жасалады.
   Жаңа мәтін қосылса, UZ, RU, EN тізімдеріне де бір жолдан қосыңыз.
   ========================================================= */

const RU = {
    /* Менюлер мен беттер */
    "Біздің сынып": "Наш класс", "БІЗДІҢ СЫНЫП": "НАШ КЛАСС",
    "Басты бет": "Главная", "Оқушылар": "Ученики", "Сыныптастармен": "С одноклассниками", "Мұғалімдер": "Учителя",
    "Бірге өткен күндеріміз, достығымыз және ұмытылмас естеліктеріміз.": "Наши совместные дни, наша дружба и незабываемые воспоминания.",
    "Бір сынып —": "Один класс —", "мың естелік": "тысяча воспоминаний", "Бір сынып — мың естелік.": "Один класс — тысяча воспоминаний.",
    "БІЗ ТУРАЛЫ": "О НАС", "Бұл — біздің шағын әлеміміз": "Это наш маленький мир",
    "Әр оқушы, әр күн және әр сурет сынып тарихымыздың бір бөлігі.": "Каждый ученик, каждый день и каждая фотография — часть истории нашего класса.",
    "Сыныптағы оқушылармен және олардың қызығушылықтарымен танысыңыз.": "Познакомьтесь с учениками класса и их интересами.",
    "Бірге түскен суреттеріміз және ұмытылмас естеліктеріміз.": "Наши совместные фотографии и незабываемые воспоминания.",
    "Көру →": "Смотреть →", "БІЗДІҢ ТОП": "НАША КОМАНДА",
    "Әрқайсымыздың өз қызығушылығымыз, арманымыз және мақсатымыз бар.": "У каждого из нас есть свои интересы, мечты и цели.",
    "15 ОҚУШЫ": "15 УЧЕНИКОВ", "ОҚУШЫ": "УЧЕНИК",
    "Сыныптастарымызбен танысыңыз": "Познакомьтесь с нашими одноклассниками",
    "Оқушының суретін немесе атын басып, жеке бетін ашыңыз.": "Нажмите на фото или имя ученика, чтобы открыть его личную страницу.",
    "← Оқушыларға қайту": "← Назад к ученикам", "← Сыныптастарға қайту": "← Назад к одноклассникам",
    "БІЗДІҢ ЕСТЕЛІКТЕР": "НАШИ ВОСПОМИНАНИЯ",
    "Бірге түскен видео және суреттеріміз.": "Наши совместные видео и фотографии.",
    "Бірге түскен суреттеріміз.": "Наши совместные фотографии.",
    "Бірге түскен видеоларымыз.": "Наши совместные видео.",
    "🎬 Видеолар": "🎬 Видео", "📸 Суреттер": "📸 Фотографии", "Видеолар": "Видео",
    "БІЗДІҢ ҰСТАЗДАРЫМЫЗ": "НАШИ УЧИТЕЛЯ",
    "Бізге білім мен тәрбие беріп жүрген қымбатты ұстаздарымыз.": "Наши дорогие учителя, которые дают нам знания и воспитание.",

    /* Баптаулар */
    "Баптаулар": "Настройки", "Тіл": "Язык", "Дизайн": "Дизайн",
    "Қараңғы": "Тёмная", "Жарық": "Светлая", "Мұхит": "Океан", "Күн батысы": "Закат",
    "Орман": "Лес", "Көктем": "Весна", "Шөл": "Пустыня", "Аврора": "Аврора",
    "Байланыс": "Связь", "WhatsApp арқылы байланысу": "Связаться в WhatsApp",
    "Қосымшаны жүктеу": "Скачать приложение", "Құрылғыңызды таңдаңыз:": "Выберите ваше устройство:",
    "iOS үшін жүктеу": "Скачать для iOS", "Android үшін жүктеу": "Скачать для Android",
    "Кодты енгізіңіз:": "Введите код:", "Жүктеп алу": "Скачать", "← Артқа": "← Назад",
    "Код дұрыс емес. Қайта тексеріңіз.": "Неверный код. Проверьте и попробуйте снова.", "Жүктеу басталды ✓": "Загрузка началась ✓",

    /* Профиль */
    "1. Мен туралы": "1. Обо мне", "2. Қызығушылықтарым": "2. Мои интересы",
    "Сүйікті пәнім:": "Любимый предмет:", "Шұғылданатын ісім:": "Мои занятия:",
    "3. Жетістіктерім": "3. Мои достижения", "4. Армандарым мен мақсаттарым": "4. Мои мечты и цели",
    "Болашақ мамандығым:": "Моя будущая профессия:", "Арманым:": "Моя мечта:", "Мақсатым:": "Моя цель:", "5. Суреттер": "5. Фотографии",
    "Мен туралы ақпарат.": "Информация обо мне.", "Қызығушылықтарым.": "Мои интересы.", "Жетістіктерім.": "Мои достижения.",
    "Болашақ мамандығым.": "Моя будущая профессия.", "Арманым.": "Моя мечта.", "Мақсатым.": "Моя цель.",
    "Математика": "Математика", "Информатика": "Информатика", "Ағылшын тілі": "Английский язык", "Тарих": "История",
    "Биология": "Биология", "Физика": "Физика", "Ана тілі": "Родной язык", "Химия": "Химия", "География": "География", "Әдебиет": "Литература",
    "Кітап оқу": "Чтение книг", "Бағдарламалау": "Программирование", "Сурет салу": "Рисование", "Спорт": "Спорт",
    "Шахмат": "Шахматы", "Музыка": "Музыка", "Саяхат": "Путешествия",

    /* ---- 1-оқушы ---- */
    "Мен Абдималикова Мохинур 2010 жылы 28 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.":
        "Я, Абдималикова Мохинур, родилась 28 июня 2010 года. До класса Ә 8 лет училась в классе Б.",
    "Әртүрлі жанрдағы кітаптар оқу.": "Чтение книг разных жанров.",
    "Орыс тілі және әдебиеті": "Русский язык и литература",
    "9-сыныпты үздік бағамен, 11-сыныпты «Алтын белгі» иегері болып бітірдім. Көптеген олимпиадалардан грамота, сертификат және алғыс хаттар алдым, тіпті аудандық олимпиадада 2-дәрежелі дипломым бар.":
        "9 класс окончила с отличием, а 11 класс — со знаком «Алтын белгі». Получила множество грамот, сертификатов и благодарственных писем на олимпиадах, а на районной олимпиаде у меня есть диплом 2-й степени.",
    "Мұғалім": "Учитель",
    "Болашақта бізді оқытқан ұстаздардың жолын жалғастырып, оқушыларды оқытқым келеді.":
        "В будущем я хочу пойти по стопам наших учителей и обучать школьников.",
    "Өз кәсібімнің кемел маманы болу.": "Стать настоящим профессионалом своего дела.",

    /* ---- 2-оқушы ---- */
    "Мен Абдимавланов Мухаммадали 2009 жылы 21 шілдеде дүниеге келдім. Ә сыныбына дейін 9 жыл Б сыныбында оқыдым.":
        "Я, Абдимавланов Мухаммадали, родился 21 июля 2009 года. До класса Ә 9 лет учился в классе Б.",
    "Креатив, медиа, бейнеграфия.": "Креатив, медиа, видеография.",
    "Информатика (қызығушылықтарыма жақын болғандықтан) және ағылшын тілі":
        "Информатика (она близка моим интересам) и английский язык",
    "Бейне монтаж жасау, суретке түсіру": "Видеомонтаж, фотосъёмка",
    "Жетістіктерімді бөліскім келмейді.": "Не хочу делиться своими достижениями.",
    "Робототехника маманы": "Специалист по робототехнике",
    "Робототехниканы оқып, еліміздің дамуына үлес қосу.":
        "Изучить робототехнику и внести вклад в развитие нашей страны.",

    /* ---- 3-оқушы ---- */
    "Мен Абдукаримова Райхон 2010 жылы 15 наурызда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.":
        "Я, Абдукаримова Райхон, родилась 15 марта 2010 года. До класса Ә 8 лет училась в классе Б.",
    "Кітап оқу.": "Чтение книг.",
    "Биология және химия": "Биология и химия",
    "Сүйікті пәніме қатысты есептер шығару": "Решение задач по любимому предмету",
    "«Алтын қазына» республикалық олимпиадасының облыстық кезеңінде 2-орын алдым.":
        "Заняла 2-е место на областном этапе республиканской олимпиады «Алтын қазына».",

    /* ---- 9-оқушы ---- */
    "Мен Мухамматалиев Иброхим 2010 жылы 12 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл В сыныбында оқыдым.":
        "Я, Мухамматалиев Иброхим, родился 12 января 2010 года. До класса Ә 8 лет учился в классе В.",
    "Компьютермен жұмыс істеу.": "Работа с компьютером.",
    "Информатика және математика": "Информатика и математика",
    "Кез келген сайттармен жұмыс істеу": "Работа над любыми сайтами",
    "10-сыныпта «Ауыл мектептеріне арналған республикалық» олимпиаданың республикалық кезеңінде 3-орын алдым. Басқа жылдары облыстық кезеңдерде 1, 2 және 3-орындарды иелендім. «Алтын түлек» олимпиадасында республикалық кезеңге шықтым.":
        "В 10 классе занял 3-е место на республиканском этапе республиканской олимпиады для сельских школ. В другие годы занимал 1-е, 2-е и 3-е места на областных этапах. На олимпиаде «Алтын түлек» вышел на республиканский этап.",
    "Киберқауіпсіздік маманы": "Специалист по кибербезопасности",
    "Осы салада ең үздік маман болып, ең ірі компанияларда жұмыс істеу.":
        "Стать лучшим специалистом в этой области и работать в самых крупных компаниях.",
    "Киберқауіпсіздікті үйренгеннен кейін өз бетімше еңбектеніп, тереңдетілген математика (алгебра, геометрия) сияқты басқа да нәрселерді оқу.":
        "После освоения кибербезопасности продолжать работать над собой и изучать другие области, например углублённую математику (алгебру, геометрию).",

    /* ---- 10-оқушы ---- */
    "Мен Насриддинова Гулироза 2009 жылы 1 қыркүйекте дүниеге келдім. Ә сыныбына дейін 8 жыл оқыдым.":
        "Я, Насриддинова Гулироза, родилась 1 сентября 2009 года. До класса Ә училась 8 лет.",
    "«Ауыл мектептері арасындағы республикалық» олимпиаданың облыстық кезеңінде 2-дәрежелі дипломға ие болдым.":
        "Получила диплом 2-й степени на областном этапе республиканской олимпиады среди сельских школ.",

    /* ---- 14, 15-оқушы ---- */
    "Сурет салу байқауының облыстық кезеңінде 2-орын алдым.":
        "Заняла 2-е место на областном этапе конкурса рисунков.",
    "«Ауыл мектептеріне арналған республикалық» олимпиаданың республикалық кезеңінде 2-дәрежелі диплом алдым.":
        "Получила диплом 2-й степени на республиканском этапе республиканской олимпиады для сельских школ.",

    /* Галерея */
    "8 наурыз мерекесі": "Праздник 8 Марта", "Жаңа жыл 2027": "Новый год 2027", "Жаңа жыл": "Новый год",
    "Сынып бөлмесінде": "В классе", "Саяхат кезінде": "Во время поездки", "Соңғы қоңырау": "Последний звонок",
    "Ашық сабақ барысы": "Открытый урок", "Спорт жарысы": "Спортивные соревнования", "Экскурсия": "Экскурсия",
    "Мерекелік іс-шара": "Праздничное мероприятие", "Күзгі табиғат": "Осенняя природа", "Наурыз мерекесі": "Праздник Наурыз",
    "Олимпиада күні": "День олимпиады", "Театрға саяхат": "Поездка в театр", "Кітапханада": "В библиотеке",
    "1 қыркүйек – Білім күні": "1 сентября – День знаний", "Сынып жиналысы": "Классное собрание",
    "Дарынды оқушылар": "Одарённые ученики", "Фотосеанс": "Фотосессия", "Естелік дәптері": "Альбом воспоминаний",
    "Біздің тату сыныбымыз": "Наш дружный класс",

    /* Мұғалімдер лавозимдері */
    "Мектеп директоры": "Директор школы",
    "Тәрбие ісі жөніндегі орынбасар: орыс тілі мен әдебиеті мұғалімі": "Заместитель директора по воспитательной работе: учитель русского языка и литературы",
    "Директордың орынбасары: химия мұғалімі": "Заместитель директора: учитель химии",
    "Инновация жөніндегі орынбасар": "Заместитель директора по инновациям", "Сынып жетекшісі": "Классный руководитель",
    "В сыныбының бастауыш сынып мұғалімі": "Учитель начальных классов (класс В)",
    "Б сыныбының бастауыш сынып мұғалімі": "Учитель начальных классов (класс Б)",
    "А сыныбының бастауыш сынып мұғалімі": "Учитель начальных классов (класс А)",
    "Информатика мұғалімі": "Учитель информатики", "Қазақ тілі мен әдебиеті мұғалімі": "Учитель казахского языка и литературы",
    "Математикалық сауаттылық мұғалімі": "Учитель математической грамотности", "Алгебра және геометрия мұғалімі": "Учитель алгебры и геометрии",
    "Python бағдарламалау мұғалімі": "Учитель программирования на Python", "Физика мұғалімі": "Учитель физики",
    "География мұғалімі": "Учитель географии", "Қазақстан және дүниежүзі тарихы мұғалімі": "Учитель истории Казахстана и всемирной истории",
    "Құқық мұғалімі": "Учитель права", "Ағылшын тілі мұғалімі": "Учитель английского языка", "Биология мұғалімі": "Учитель биологии",
    "Дене шынықтыру мұғалімі": "Учитель физкультуры", "Алғашқы әскери дайындық мұғалімі": "Учитель начальной военной подготовки",

    /* ---- жаңа мәліметтер ---- */
    "Орыс тілі": "Русский язык",
    "Спортпен шұғылдану": "Занятия спортом",
    "Стоматология": "Стоматология",
    "Өз стоматологиялық компаниямды ашып, оны дамыту.": "Открыть собственную стоматологическую компанию и развивать её.",
    "Өз саламдағы ең үздік мамандардың бірі болу.": "Стать одним из лучших специалистов в своей области.",
    "Бөліскім келмейді.": "Не хочу делиться.",
    "Өз кәсібімнің шебер ұстасы болу.": "Стать настоящим мастером своего дела.",
    "Мен Абдуманнатов Лазизбек 2009 жылы 16 қазанда дүниеге келдім. Ә сыныбына дейін 8 жыл А сыныбында оқыдым.": "Я, Абдуманнатов Лазизбек, родился 16 октября 2009 года. До класса Ә 8 лет учился в классе А.",
    "Тіл үйрену.": "Изучение языков.",
    "Ұсталық": "Ремесло мастера",
    "Ұсталық, сәулет": "Ремесло мастера, архитектура",
    "Мен Баратов Жахонгир 2009 жылы 21 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Я, Баратов Жахонгир, родился 21 июня 2009 года. До класса Ә 8 лет учился в классе Б.",
    "Мал шаруашылығы.": "Животноводство.",
    "Алғашқы әскери дайындықтан облыстық деңгейде 3-дәрежелі диплом мен алғыс хатым бар.": "Есть диплом 3-й степени областного уровня и благодарственное письмо по начальной военной подготовке.",
    "Білімді маман болу.": "Стать высокообразованным человеком.",
    "Мен Ирсмухамадов Абдишукур 2010 жылы 30 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Я, Ирсмухамадов Абдишукур, родился 30 января 2010 года. До класса Ә 8 лет учился в классе Б.",
    "Музыка тыңдау.": "Слушать музыку.",
    "Мен Мадрахимов Шохмалик 2009 жылы 13 тамызда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Я, Мадрахимов Шохмалик, родился 13 августа 2009 года. До класса Ә 8 лет учился в классе Б.",
    "Бейне ойындар.": "Видеоигры.",
    "Мен Моминжанова Гулдона 2009 жылы 14 ақпанда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Я, Моминжанова Гулдона, родилась 14 февраля 2009 года. До класса Ә 8 лет училась в классе Б.",
    "Әлеуметтік желі жүргізу.": "Ведение соцсетей.",
    "Маған барлық пән бірдей ұнайды": "Все предметы нравятся одинаково",
    "Мамандығыма қатысты нәрселерді үйрену": "Изучение того, что связано с моей профессией",
    "Кейбір олимпиадалардан дипломдарым мен сертификаттарым бар.": "Есть дипломы и сертификаты некоторых олимпиад.",
    "Банкир (есеп-қисап)": "Банкир (расчёты)",
    "Ең ірі банктерде жұмыс істеу.": "Работать в крупнейших банках.",
    "Өз кәсібімнің адал әрі ең мықты шебері болу.": "Стать честным и самым сильным мастером своего дела.",
    "Мен Низамтаева Гавхарой 2009 жылы 4 сәуірде дүниеге келдім. Ә сыныбына дейін 10 жыл Б сыныбында оқыдым.": "Я, Низамтаева Гавхарой, родилась 4 апреля 2009 года. До класса Ә 10 лет училась в классе Б.",
    "Кино көру.": "Просмотр фильмов.",
    "Кейбір олимпиадалардан дипломдарым мен сертификаттарым бар. 9-сыныпты үздік, 11-сыныпты «Алтын белгіге» бітірдім.": "Есть дипломы и сертификаты олимпиад. 9 класс окончила с отличием, 11 класс — со знаком «Алтын белгі».",
    "Хирург": "Хирург",
    "Мен Ниязов Эльнур 2010 жылы 19 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Я, Ниязов Эльнур, родился 19 января 2010 года. До класса Ә 8 лет учился в классе Б.",
    "Жылқыға қызығамын (атқа міну).": "Увлекаюсь лошадьми (верховая езда).",
    "Дене шынықтыру": "Физкультура",
    "Футболдан командамен аудандық деңгейде 1-орын алдым.": "С командой занял 1-е место в районе по футболу.",
    "Мен Равшанбекова Махлияхон 2010 жылы дүниеге келдім.": "Я, Равшанбекова Махлияхон, родилась в 2010 году.",
    "Мен Сайдирахимова Мухлиса 2009 жылы 7 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Я, Сайдирахимова Мухлиса, родилась 7 июня 2009 года. До класса Ә 8 лет училась в классе Б.",
    "Мен Улугбекова Чарос 2009 жылы 28 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "Я, Улугбекова Чарос, родилась 28 июня 2009 года. До класса Ә 8 лет училась в классе Б."
};

const EN = {
    /* Менюлер мен беттер */
    "Біздің сынып": "Our class", "БІЗДІҢ СЫНЫП": "OUR CLASS",
    "Басты бет": "Home", "Оқушылар": "Students", "Сыныптастармен": "With classmates", "Мұғалімдер": "Teachers",
    "Бірге өткен күндеріміз, достығымыз және ұмытылмас естеліктеріміз.": "Our days together, our friendship and unforgettable memories.",
    "Бір сынып —": "One class —", "мың естелік": "a thousand memories", "Бір сынып — мың естелік.": "One class — a thousand memories.",
    "БІЗ ТУРАЛЫ": "ABOUT US", "Бұл — біздің шағын әлеміміз": "This is our little world",
    "Әр оқушы, әр күн және әр сурет сынып тарихымыздың бір бөлігі.": "Every student, every day and every photo is a part of our class history.",
    "Сыныптағы оқушылармен және олардың қызығушылықтарымен танысыңыз.": "Meet the students of our class and their interests.",
    "Бірге түскен суреттеріміз және ұмытылмас естеліктеріміз.": "Our photos together and unforgettable memories.",
    "Көру →": "View →", "БІЗДІҢ ТОП": "OUR TEAM",
    "Әрқайсымыздың өз қызығушылығымыз, арманымыз және мақсатымыз бар.": "Each of us has our own interests, dreams and goals.",
    "15 ОҚУШЫ": "15 STUDENTS", "ОҚУШЫ": "STUDENT",
    "Сыныптастарымызбен танысыңыз": "Meet our classmates",
    "Оқушының суретін немесе атын басып, жеке бетін ашыңыз.": "Click a student's photo or name to open their personal page.",
    "← Оқушыларға қайту": "← Back to students", "← Сыныптастарға қайту": "← Back to classmates",
    "БІЗДІҢ ЕСТЕЛІКТЕР": "OUR MEMORIES",
    "Бірге түскен видео және суреттеріміз.": "Our videos and photos together.",
    "Бірге түскен суреттеріміз.": "Our photos together.",
    "Бірге түскен видеоларымыз.": "Our videos together.",
    "🎬 Видеолар": "🎬 Videos", "📸 Суреттер": "📸 Photos", "Видеолар": "Videos",
    "БІЗДІҢ ҰСТАЗДАРЫМЫЗ": "OUR TEACHERS",
    "Бізге білім мен тәрбие беріп жүрген қымбатты ұстаздарымыз.": "Our dear teachers who give us knowledge and guidance.",

    /* Баптаулар */
    "Баптаулар": "Settings", "Тіл": "Language", "Дизайн": "Design",
    "Қараңғы": "Dark", "Жарық": "Light", "Мұхит": "Ocean", "Күн батысы": "Sunset",
    "Орман": "Forest", "Көктем": "Spring", "Шөл": "Desert", "Аврора": "Aurora",
    "Байланыс": "Contact", "WhatsApp арқылы байланысу": "Contact via WhatsApp",
    "Қосымшаны жүктеу": "Download the app", "Құрылғыңызды таңдаңыз:": "Choose your device:",
    "iOS үшін жүктеу": "Download for iOS", "Android үшін жүктеу": "Download for Android",
    "Кодты енгізіңіз:": "Enter the code:", "Жүктеп алу": "Download", "← Артқа": "← Back",
    "Код дұрыс емес. Қайта тексеріңіз.": "Incorrect code. Please check and try again.", "Жүктеу басталды ✓": "Download started ✓",

    /* Профиль */
    "1. Мен туралы": "1. About me", "2. Қызығушылықтарым": "2. My interests",
    "Сүйікті пәнім:": "Favorite subject:", "Шұғылданатын ісім:": "My hobbies:",
    "3. Жетістіктерім": "3. My achievements", "4. Армандарым мен мақсаттарым": "4. My dreams and goals",
    "Болашақ мамандығым:": "My future profession:", "Арманым:": "My dream:", "Мақсатым:": "My goal:", "5. Суреттер": "5. Photos",
    "Мен туралы ақпарат.": "Information about me.", "Қызығушылықтарым.": "My interests.", "Жетістіктерім.": "My achievements.",
    "Болашақ мамандығым.": "My future profession.", "Арманым.": "My dream.", "Мақсатым.": "My goal.",
    "Математика": "Mathematics", "Информатика": "Computer science", "Ағылшын тілі": "English", "Тарих": "History",
    "Биология": "Biology", "Физика": "Physics", "Ана тілі": "Native language", "Химия": "Chemistry", "География": "Geography", "Әдебиет": "Literature",
    "Кітап оқу": "Reading books", "Бағдарламалау": "Programming", "Сурет салу": "Drawing", "Спорт": "Sports",
    "Шахмат": "Chess", "Музыка": "Music", "Саяхат": "Traveling",

    /* ---- 1-оқушы ---- */
    "Мен Абдималикова Мохинур 2010 жылы 28 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.":
        "I, Abdimalikova Mohinur, was born on June 28, 2010. Before class Ә, I studied for 8 years in class B.",
    "Әртүрлі жанрдағы кітаптар оқу.": "Reading books of various genres.",
    "Орыс тілі және әдебиеті": "Russian language and literature",
    "9-сыныпты үздік бағамен, 11-сыныпты «Алтын белгі» иегері болып бітірдім. Көптеген олимпиадалардан грамота, сертификат және алғыс хаттар алдым, тіпті аудандық олимпиадада 2-дәрежелі дипломым бар.":
        "I finished 9th grade with honors and 11th grade with the Golden Badge («Altyn Belgi»). I have received many certificates of honor, certificates and letters of appreciation from olympiads, and I even hold a 2nd-degree diploma from a district olympiad.",
    "Мұғалім": "Teacher",
    "Болашақта бізді оқытқан ұстаздардың жолын жалғастырып, оқушыларды оқытқым келеді.":
        "In the future, I want to follow in the footsteps of the teachers who taught us and teach students.",
    "Өз кәсібімнің кемел маманы болу.": "To become a true master of my profession.",

    /* ---- 2-оқушы ---- */
    "Мен Абдимавланов Мухаммадали 2009 жылы 21 шілдеде дүниеге келдім. Ә сыныбына дейін 9 жыл Б сыныбында оқыдым.":
        "I, Abdimavlanov Muhammadali, was born on July 21, 2009. Before class Ә, I studied for 9 years in class B.",
    "Креатив, медиа, бейнеграфия.": "Creativity, media, videography.",
    "Информатика (қызығушылықтарыма жақын болғандықтан) және ағылшын тілі":
        "Computer science (because it is close to my interests) and English",
    "Бейне монтаж жасау, суретке түсіру": "Video editing, photography",
    "Жетістіктерімді бөліскім келмейді.": "I prefer not to share my achievements.",
    "Робототехника маманы": "Robotics specialist",
    "Робототехниканы оқып, еліміздің дамуына үлес қосу.":
        "To study robotics and contribute to the development of our country.",

    /* ---- 3-оқушы ---- */
    "Мен Абдукаримова Райхон 2010 жылы 15 наурызда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.":
        "I, Abdukarimova Rayhon, was born on March 15, 2010. Before class Ә, I studied for 8 years in class B.",
    "Кітап оқу.": "Reading books.",
    "Биология және химия": "Biology and chemistry",
    "Сүйікті пәніме қатысты есептер шығару": "Solving problems related to my favorite subject",
    "«Алтын қазына» республикалық олимпиадасының облыстық кезеңінде 2-орын алдым.":
        "I took 2nd place in the regional stage of the national olympiad «Altyn Qazyna».",

    /* ---- 9-оқушы ---- */
    "Мен Мухамматалиев Иброхим 2010 жылы 12 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл В сыныбында оқыдым.":
        "I, Muhammataliev Ibrohim, was born on January 12, 2010. Before class Ә, I studied for 8 years in class V.",
    "Компьютермен жұмыс істеу.": "Working with computers.",
    "Информатика және математика": "Computer science and mathematics",
    "Кез келген сайттармен жұмыс істеу": "Working on all kinds of websites",
    "10-сыныпта «Ауыл мектептеріне арналған республикалық» олимпиаданың республикалық кезеңінде 3-орын алдым. Басқа жылдары облыстық кезеңдерде 1, 2 және 3-орындарды иелендім. «Алтын түлек» олимпиадасында республикалық кезеңге шықтым.":
        "In 10th grade, I took 3rd place at the national stage of the national olympiad for rural schools. In other years, I won 1st, 2nd and 3rd places at regional stages. I reached the national stage of the «Altyn Tulek» olympiad.",
    "Киберқауіпсіздік маманы": "Cybersecurity specialist",
    "Осы салада ең үздік маман болып, ең ірі компанияларда жұмыс істеу.":
        "To become the best specialist in this field and work at the biggest companies.",
    "Киберқауіпсіздікті үйренгеннен кейін өз бетімше еңбектеніп, тереңдетілген математика (алгебра, геометрия) сияқты басқа да нәрселерді оқу.":
        "After learning cybersecurity, to keep working on myself and study other things, such as advanced mathematics (algebra, geometry).",

    /* ---- 10-оқушы ---- */
    "Мен Насриддинова Гулироза 2009 жылы 1 қыркүйекте дүниеге келдім. Ә сыныбына дейін 8 жыл оқыдым.":
        "I, Nasriddinova Guliroza, was born on September 1, 2009. I studied for 8 years before class Ә.",
    "«Ауыл мектептері арасындағы республикалық» олимпиаданың облыстық кезеңінде 2-дәрежелі дипломға ие болдым.":
        "I received a 2nd-degree diploma at the regional stage of the national olympiad among rural schools.",

    /* ---- 14, 15-оқушы ---- */
    "Сурет салу байқауының облыстық кезеңінде 2-орын алдым.":
        "I took 2nd place in the regional stage of a drawing competition.",
    "«Ауыл мектептеріне арналған республикалық» олимпиаданың республикалық кезеңінде 2-дәрежелі диплом алдым.":
        "I received a 2nd-degree diploma at the national stage of the national olympiad for rural schools.",

    /* Галерея */
    "8 наурыз мерекесі": "March 8 celebration", "Жаңа жыл 2027": "New Year 2027", "Жаңа жыл": "New Year",
    "Сынып бөлмесінде": "In the classroom", "Саяхат кезінде": "On a trip", "Соңғы қоңырау": "Last bell",
    "Ашық сабақ барысы": "Open lesson", "Спорт жарысы": "Sports competition", "Экскурсия": "Excursion",
    "Мерекелік іс-шара": "Holiday event", "Күзгі табиғат": "Autumn nature", "Наурыз мерекесі": "Nauryz holiday",
    "Олимпиада күні": "Olympiad day", "Театрға саяхат": "Trip to the theater", "Кітапханада": "At the library",
    "1 қыркүйек – Білім күні": "September 1 – Knowledge Day", "Сынып жиналысы": "Class meeting",
    "Дарынды оқушылар": "Gifted students", "Фотосеанс": "Photo session", "Естелік дәптері": "Memory book",
    "Біздің тату сыныбымыз": "Our close-knit class",

    /* Мұғалімдер лавозимдері */
    "Мектеп директоры": "School principal",
    "Тәрбие ісі жөніндегі орынбасар: орыс тілі мен әдебиеті мұғалімі": "Deputy head for educational affairs: Russian language and literature teacher",
    "Директордың орынбасары: химия мұғалімі": "Deputy principal: chemistry teacher",
    "Инновация жөніндегі орынбасар": "Deputy head for innovation", "Сынып жетекшісі": "Class teacher",
    "В сыныбының бастауыш сынып мұғалімі": "Primary school teacher of class V",
    "Б сыныбының бастауыш сынып мұғалімі": "Primary school teacher of class B",
    "А сыныбының бастауыш сынып мұғалімі": "Primary school teacher of class A",
    "Информатика мұғалімі": "Computer science teacher", "Қазақ тілі мен әдебиеті мұғалімі": "Kazakh language and literature teacher",
    "Математикалық сауаттылық мұғалімі": "Mathematical literacy teacher", "Алгебра және геометрия мұғалімі": "Algebra and geometry teacher",
    "Python бағдарламалау мұғалімі": "Python programming teacher", "Физика мұғалімі": "Physics teacher",
    "География мұғалімі": "Geography teacher", "Қазақстан және дүниежүзі тарихы мұғалімі": "History of Kazakhstan and world history teacher",
    "Құқық мұғалімі": "Law teacher", "Ағылшын тілі мұғалімі": "English language teacher", "Биология мұғалімі": "Biology teacher",
    "Дене шынықтыру мұғалімі": "Physical education teacher", "Алғашқы әскери дайындық мұғалімі": "Basic military training teacher",

    /* ---- жаңа мәліметтер ---- */
    "Орыс тілі": "Russian",
    "Спортпен шұғылдану": "Doing sports",
    "Стоматология": "Dentistry",
    "Өз стоматологиялық компаниямды ашып, оны дамыту.": "To open my own dental company and develop it.",
    "Өз саламдағы ең үздік мамандардың бірі болу.": "To become one of the best specialists in my field.",
    "Бөліскім келмейді.": "I prefer not to share.",
    "Өз кәсібімнің шебер ұстасы болу.": "To become a skilled master of my profession.",
    "Мен Абдуманнатов Лазизбек 2009 жылы 16 қазанда дүниеге келдім. Ә сыныбына дейін 8 жыл А сыныбында оқыдым.": "I, Abdumannatov Lazizbek, was born on October 16, 2009. Before class Ә, I studied for 8 years in class A.",
    "Тіл үйрену.": "Learning languages.",
    "Ұсталық": "Craftsmanship",
    "Ұсталық, сәулет": "Craftsmanship, architecture",
    "Мен Баратов Жахонгир 2009 жылы 21 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "I, Baratov Jahongir, was born on June 21, 2009. Before class Ә, I studied for 8 years in class B.",
    "Мал шаруашылығы.": "Livestock farming.",
    "Алғашқы әскери дайындықтан облыстық деңгейде 3-дәрежелі диплом мен алғыс хатым бар.": "I have a regional 3rd-degree diploma and a letter of commendation in basic military training.",
    "Білімді маман болу.": "To become a highly knowledgeable person.",
    "Мен Ирсмухамадов Абдишукур 2010 жылы 30 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "I, Irsmuhamadov Abdishukur, was born on January 30, 2010. Before class Ә, I studied for 8 years in class B.",
    "Музыка тыңдау.": "Listening to music.",
    "Мен Мадрахимов Шохмалик 2009 жылы 13 тамызда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "I, Madrahimov Shohmalik, was born on August 13, 2009. Before class Ә, I studied for 8 years in class B.",
    "Бейне ойындар.": "Video games.",
    "Мен Моминжанова Гулдона 2009 жылы 14 ақпанда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "I, Mominjanova Guldona, was born on February 14, 2009. Before class Ә, I studied for 8 years in class B.",
    "Әлеуметтік желі жүргізу.": "Running social media.",
    "Маған барлық пән бірдей ұнайды": "I like all subjects equally",
    "Мамандығыма қатысты нәрселерді үйрену": "Learning things related to my profession",
    "Кейбір олимпиадалардан дипломдарым мен сертификаттарым бар.": "I have diplomas and certificates from several olympiads.",
    "Банкир (есеп-қисап)": "Banker (accounting)",
    "Ең ірі банктерде жұмыс істеу.": "To work at the biggest banks.",
    "Өз кәсібімнің адал әрі ең мықты шебері болу.": "To become an honest and top expert in my profession.",
    "Мен Низамтаева Гавхарой 2009 жылы 4 сәуірде дүниеге келдім. Ә сыныбына дейін 10 жыл Б сыныбында оқыдым.": "I, Nizamtaeva Gavharoy, was born on April 4, 2009. Before class Ә, I studied for 10 years in class B.",
    "Кино көру.": "Watching movies.",
    "Кейбір олимпиадалардан дипломдарым мен сертификаттарым бар. 9-сыныпты үздік, 11-сыныпты «Алтын белгіге» бітірдім.": "I have olympiad diplomas and certificates. I finished 9th grade with honors and 11th grade with the «Altyn Belgi».",
    "Хирург": "Surgeon",
    "Мен Ниязов Эльнур 2010 жылы 19 қаңтарда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "I, Niyazov Elnur, was born on January 19, 2010. Before class Ә, I studied for 8 years in class B.",
    "Жылқыға қызығамын (атқа міну).": "I am into horses (riding).",
    "Дене шынықтыру": "Physical education",
    "Футболдан командамен аудандық деңгейде 1-орын алдым.": "My team and I took 1st place in the district in football.",
    "Мен Равшанбекова Махлияхон 2010 жылы дүниеге келдім.": "I, Ravshanbekova Mahliyaxon, was born in 2010.",
    "Мен Сайдирахимова Мухлиса 2009 жылы 7 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "I, Saydirahimova Muxlisa, was born on June 7, 2009. Before class Ә, I studied for 8 years in class B.",
    "Мен Улугбекова Чарос 2009 жылы 28 маусымда дүниеге келдім. Ә сыныбына дейін 8 жыл Б сыныбында оқыдым.": "I, Ulugbekova Charos, was born on June 28, 2009. Before class Ә, I studied for 8 years in class B."
};


/* =========================================================
   4.1.2 ЕСІМДЕР ЖӘНЕ ЎЗБЕКША КИРИЛ
   ========================================================= */

/*
  ЕСІМДЕР ТІЛ АУЫСҚАНДА ӨЗГЕРМЕЙДІ:
  - қазақша және ўзбекча (кирил) — қазақша кирилл жазуы;
  - русский — сол есім, бірақ қазақ әріптері орысшаға ауысады (қ -> к);
  - o‘zbekcha (латын) — studentNamesUz / teacherNamesUz жазуы;
  - English — сол латын жазуы, бірақ апострофсыз.
*/
/* қазақ әріптері -> орыс әріптері (тек русский тілі үшін: қ -> к, ғ -> г ...) */
const KK_RU = { "ә": "а", "ғ": "г", "қ": "к", "ң": "н", "ө": "о", "ұ": "у", "ү": "у", "һ": "х", "ҳ": "х", "і": "и" };
function kkToRu(text) {
    return text.replace(/[әғқңөұүһҳіӘҒҚҢӨҰҮҺҲІ]/g, ch => {
        const low = ch.toLowerCase();
        return ch === low ? KK_RU[low] : KK_RU[low].toUpperCase();
    });
}

const allNames = studentNames.concat(teachers.map(teacher => teacher.name));
const NAMES_KK = new Set(allNames);
const LATIN_TO_KK = {};
allNames.forEach(name => {
    const latin = UZ[name];
    LATIN_TO_KK[latin] = name;
    EN[name] = latin.replace(/[‘’ʻʼ'`]/g, "");   /* English: апостроф жоқ */
    RU[name] = kkToRu(name);                      /* Русский: қ -> к т.б. */
});
const LATIN_NAME_KEYS = Object.keys(LATIN_TO_KK).sort((x, y) => y.length - x.length);

/* o‘zbekcha (латын) -> ўзбекша (кирил) */
const UZC_SINGLE = {
    a: "а", b: "б", c: "с", d: "д", e: "е", f: "ф", g: "г", h: "ҳ", i: "и", j: "ж", k: "к", l: "л", m: "м",
    n: "н", o: "о", p: "п", q: "қ", r: "р", s: "с", t: "т", u: "у", v: "в", w: "в", x: "х", y: "й", z: "з"
};
const UZC_DIGRAPH = { sh: "ш", ch: "ч", yo: "ё", yu: "ю", ya: "я" };
const UZC_PROTECT = /Python|WhatsApp|iOS|Android|N65-2027-11/g;
const UZC_APOS = "[‘’ʻʼ'`]";

function uzCyr(text) {
    const saved = [];
    text = text.replace(UZC_PROTECT, match => {
        saved.push(match);
        return "\u0001" + (saved.length - 1) + "\u0001";
    });

    /* Есімдер өзгермейді: латынша есім -> қазақша кирилл есім */
    LATIN_NAME_KEYS.forEach(latin => {
        if (text.includes(latin)) {
            saved.push(LATIN_TO_KK[latin]);
            text = text.split(latin).join("\u0001" + (saved.length - 1) + "\u0001");
        }
    });

    text = text
        .replace(new RegExp("([oO])" + UZC_APOS, "g"), (m, c) => c === "o" ? "ў" : "Ў")
        .replace(new RegExp("([gG])" + UZC_APOS, "g"), (m, c) => c === "g" ? "ғ" : "Ғ")
        .replace(new RegExp(UZC_APOS, "g"), "ъ")
        .replace(/sh|ch|yo|yu|ya/gi, match => {
            const cyr = UZC_DIGRAPH[match.toLowerCase()];
            return match[0] === match[0].toUpperCase() ? cyr.toUpperCase() : cyr;
        })
        .replace(/(^|[^\p{L}])([eE])/gu, (m, before, e) => before + (e === "e" ? "э" : "Э"))
        .replace(/[a-z]/gi, ch => {
            const low = ch.toLowerCase();
            return ch === low ? UZC_SINGLE[low] : UZC_SINGLE[low].toUpperCase();
        });

    return text.replace(/\u0001(\d+)\u0001/g, (m, index) => saved[Number(index)]);
}


/* =========================================================
   4.1.3 ТІЛДІ ҚОЛДАНУ
   kk — қазақша, uzc — ўзбекча (кирил), uz — o‘zbekcha (латын), ru — русский, en — English
   ========================================================= */

const LANGS = ["kk", "uzc", "uz", "ru", "en"];
const HTML_LANG = { kk: "kk", uzc: "uz", uz: "uz", ru: "ru", en: "en" };
const DICTS = { uz: UZ, ru: RU, en: EN };
const DICT_KEYS = {};
Object.keys(DICTS).forEach(code => {
    DICT_KEYS[code] = Object.keys(DICTS[code]).sort((a, b) => b.length - a.length);
});

let lang = "kk";
try {
    const savedLang = localStorage.getItem("lang");
    if (LANGS.includes(savedLang)) lang = savedLang;
} catch (e) {}

function tr(text) {
    if (lang === "kk") return text;

    const base = lang === "uzc" ? "uz" : lang;
    const dict = DICTS[base];
    const lead = text.match(/^\s*/)[0];
    const trail = text.match(/\s*$/)[0];
    const norm = text.replace(/\s+/g, " ").trim();

    if (NAMES_KK.has(norm) && lang === "uzc") return text;

    let out;
    if (dict[norm] !== undefined) {
        out = lead + dict[norm] + trail;
    } else {
        out = text;
        DICT_KEYS[base].forEach(key => {
            if (out.includes(key)) out = out.split(key).join(dict[key]);
        });
    }

    if (lang === "uzc" && out !== text) out = uzCyr(out);
    return out;
}

function translateDom(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;

    while ((node = walker.nextNode())) {
        const parent = node.parentNode;
        if (["SCRIPT", "STYLE"].includes(parent.nodeName)) continue;
        if (parent.closest && parent.closest("[data-lang]")) continue;
        if (!node.nodeValue.trim()) continue;

        if (node.__orig === undefined) node.__orig = node.nodeValue;
        node.nodeValue = lang === "kk" ? node.__orig : tr(node.__orig);
    }
}

function setLang(newLang) {
    if (!LANGS.includes(newLang)) return;
    lang = newLang;
    try { localStorage.setItem("lang", lang); } catch (e) {}

    document.documentElement.lang = HTML_LANG[lang];
    document.title = "N65-2027-11Ә | " + tr("Біздің сынып");

    document.querySelectorAll("[data-lang]").forEach(button => {
        button.classList.toggle("active", button.dataset.lang === lang);
    });

    translateDom(document.body);
}


/* =========================================================
   4.2 БАПТАУЛАР: ДИЗАЙН (тема) ЖӘНЕ ПАНЕЛЬ
   Жаңа дизайн қосу: THEMES тізіміне атын жазып,
   style.css-те :root[data-theme="атауы"] блогын және
   index.html-де data-theme-set="атауы" батырмасын қосыңыз.
   ========================================================= */

const THEMES = ["dark", "ocean", "forest", "sunset", "aurora", "light", "spring", "desert"];
let theme = "dark";
try {
    const savedTheme = localStorage.getItem("theme");
    if (THEMES.includes(savedTheme)) theme = savedTheme;
} catch (e) {}

function setTheme(name) {
    if (!THEMES.includes(name)) return;
    theme = name;
    try { localStorage.setItem("theme", theme); } catch (e) {}

    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-set]").forEach(button => {
        button.classList.toggle("active", button.dataset.themeSet === theme);
    });
}

function toggleSettings(force) {
    const box = document.getElementById("settings");
    const open = typeof force === "boolean" ? force : !box.classList.contains("open");
    box.classList.toggle("open", open);
    document.getElementById("settingsToggle").setAttribute("aria-expanded", String(open));
    if (open) document.getElementById("nav").classList.remove("open");
}


/* =========================================================
   5. КӨМЕКШІ ФУНКЦИЯЛАР
   ========================================================= */

const LETTERS = "abcdefghijklmnopqrstuvwxyz";

function escapeAttr(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function getPersonalPhotoNames(studentId) {
    const count = photoCounts[studentId] ?? 6;
    return Array.from({ length: count }, (_, index) => `${studentId}${LETTERS[index]}.png`);
}


/* =========================================================
   6. БЕТТЕРДІ АУЫСТЫРУ
   ========================================================= */

function showPage(pageId) {
    const target = document.getElementById(pageId);
    if (!target) return;

    pauseVideos();
    document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
    target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle("active", button.dataset.page === pageId);
    });

    document.getElementById("nav").classList.remove("open");
    translateDom(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
}


/* =========================================================
   7. ОҚУШЫ КАРТАЛАРЫ
   ========================================================= */

function createStudentCards() {
    const container = document.getElementById("studentList");

    container.innerHTML = students.map(student => `
        <button class="student-card" data-student-id="${student.id}">
            <img src="${student.id}.png"
                 alt="${escapeAttr(student.name)}"
                 draggable="false"
                 onerror="this.style.opacity='0.15'">
            <div class="student-card-info">
                <span>ОҚУШЫ ${String(student.id).padStart(2, "0")}</span>
                <h3>${student.name}</h3>
            </div>
        </button>
    `).join("");
}


/* =========================================================
   8. ОҚУШЫ ПРОФИЛІ
   ========================================================= */

function openProfile(id) {
    const student = students.find(item => item.id === Number(id));
    if (!student) return;

    const profile = document.getElementById("profileContent");
    const personalPhotos = getPersonalPhotoNames(student.id);

    profile.innerHTML = `
        <div class="profile-header">
            <img class="profile-photo" src="${student.id}.png" alt="${escapeAttr(student.name)}" draggable="false">
            <div>
                <span class="eyebrow">ОҚУШЫ ${String(student.id).padStart(2, "0")}</span>
                <h1>${student.name}</h1>
            </div>
        </div>

        <div class="profile-sections">

            <article class="profile-info-card">
                <h3>1. Мен туралы</h3>
                <p>${student.about}</p>
            </article>

            <article class="profile-info-card">
                <h3>2. Қызығушылықтарым</h3>
                <p>
                    ${student.interests}

                    Сүйікті пәнім: ${student.favoriteSubject}

                    Шұғылданатын ісім: ${student.hobbies}
                </p>
            </article>

            <article class="profile-info-card">
                <h3>3. Жетістіктерім</h3>
                <p>${student.achievements}</p>
            </article>

            <article class="profile-info-card">
                <h3>4. Армандарым мен мақсаттарым</h3>
                <p>
                    Болашақ мамандығым: ${student.career}

                    Арманым: ${student.dream}

                    Мақсатым: ${student.goal}
                </p>
            </article>

            <div class="personal-gallery">
                <h3>5. Суреттер</h3>
                <div class="personal-photo-grid">
                    ${personalPhotos.map(photo => `
                        <img class="personal-photo"
                             src="${photo}"
                             alt="${escapeAttr(student.name)} суреті"
                             draggable="false"
                             data-image="${photo}"
                             data-caption="${escapeAttr(student.name)}"
                             onerror="this.style.display='none'">
                    `).join("")}
                </div>
            </div>

        </div>
    `;

    showPage("profile");
}


/* =========================================================
   9. СЫНЫПТАСТАР ГАЛЕРЕЯСЫ ЖӘНЕ АЛЬБОМЫ
   ========================================================= */

function showClassmatesGallery() {
    const gallery = document.getElementById("classmatesGallery");
    if (!gallery) return;

    gallery.innerHTML = classmates.map(item => {
        const title = escapeAttr(item.title);
        const base = item.photo.replace(/\.[^.]+$/, "");

        return `
            <button class="memory-item" data-album="${base}" data-title="${title}">
                <img src="${item.photo}" alt="${title}" draggable="false"
                     onerror="this.parentElement.style.display='none'">
                <span class="memory-caption">${title}</span>
            </button>
        `;
    }).join("");
}

function openAlbum(base, title) {
    const count = albumCounts[base] ?? DEFAULT_ALBUM_COUNT;
    const safeTitle = escapeAttr(title);

    document.getElementById("albumTitle").textContent = title;

    document.getElementById("albumGrid").innerHTML = Array.from({ length: count }, (_, index) => {
        const photo = `${base}${LETTERS[index]}.png`;
        const caption = `${safeTitle} — ${index + 1}`;

        return `
            <button class="memory-item" data-image="${photo}" data-caption="${caption}">
                <img src="${photo}" alt="${caption}" draggable="false"
                     onerror="this.parentElement.style.display='none'">
                <span class="memory-caption">${caption}</span>
            </button>
        `;
    }).join("");

    showPage("classmatesAlbum");

    const navButton = document.querySelector('.nav-link[data-page="classmates"]');
    if (navButton) navButton.classList.add("active");
}


/* =========================================================
   10. МҰҒАЛІМДЕР
   ========================================================= */

function showTeachers() {
    const container = document.getElementById("teacherList");

    container.innerHTML = teachers.map(teacher => `
        <article class="teacher-card">
            <img src="${teacher.image}"
                 alt="${escapeAttr(teacher.name)}"
                 draggable="false"
                 data-image="${teacher.image}"
                 data-caption="${escapeAttr(teacher.name)}">
            <div class="teacher-info">
                <span>${teacher.role}</span>
                <h2>${teacher.name}</h2>
            </div>
        </article>
    `).join("");
}


/* =========================================================
   11. СУРЕТТІ ҮЛКЕЙТУ (LIGHTBOX) + ЖАҚЫНДАТУ (PINCH ZOOM)
   - екі саусақпен жақындату / алшақтату
   - екі рет басу: 2.5x ⇄ 1x
   - жақындатылған суретті бір саусақпен жылжыту
   - компьютерде: тінтуір дөңгелегі
   ========================================================= */

const lbImg = document.getElementById("lightboxImage");
const zoom = { scale: 1, x: 0, y: 0 };
const pointers = new Map();
let startDist = 0;
let startScale = 1;
let startPos = { x: 0, y: 0, px: 0, py: 0 };
let lastTap = 0;

function applyZoom() {
    lbImg.style.transform = `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.scale})`;
}

function resetZoom() {
    zoom.scale = 1;
    zoom.x = 0;
    zoom.y = 0;
    pointers.clear();
    applyZoom();
}

function openLightbox(src, caption) {
    resetZoom();
    lbImg.src = src;
    document.getElementById("lightboxCaption").textContent = tr(caption);
    document.getElementById("lightbox").classList.add("open");
}

function closeLightbox() {
    document.getElementById("lightbox").classList.remove("open");
    resetZoom();
}

lbImg.addEventListener("pointerdown", event => {
    lbImg.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        startDist = Math.hypot(a.x - b.x, a.y - b.y);
        startScale = zoom.scale;
    } else if (pointers.size === 1) {
        startPos = { x: event.clientX, y: event.clientY, px: zoom.x, py: zoom.y };

        const now = Date.now();
        if (now - lastTap < 300) {
            if (zoom.scale > 1) {
                resetZoom();
            } else {
                zoom.scale = 2.5;
                applyZoom();
            }
        }
        lastTap = now;
    }
});

lbImg.addEventListener("pointermove", event => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        zoom.scale = Math.min(6, Math.max(1, startScale * dist / startDist));
        applyZoom();
    } else if (pointers.size === 1 && zoom.scale > 1) {
        zoom.x = startPos.px + (event.clientX - startPos.x);
        zoom.y = startPos.py + (event.clientY - startPos.y);
        applyZoom();
    }
});

function endPointer(event) {
    pointers.delete(event.pointerId);

    if (zoom.scale <= 1.01) resetZoom();

    /* Pinch-тан кейін сурет секіріп кетпеуі үшін */
    if (pointers.size === 1) {
        const p = [...pointers.values()][0];
        startPos = { x: p.x, y: p.y, px: zoom.x, py: zoom.y };
    }
}

lbImg.addEventListener("pointerup", endPointer);
lbImg.addEventListener("pointercancel", endPointer);

/* Компьютерде дөңгелекпен жақындату */
lbImg.addEventListener("wheel", event => {
    event.preventDefault();
    zoom.scale = Math.min(6, Math.max(1, zoom.scale * (event.deltaY < 0 ? 1.15 : 0.87)));
    if (zoom.scale === 1) { zoom.x = 0; zoom.y = 0; }
    applyZoom();
}, { passive: false });


/* =========================================================
   12. БАТЫРМАЛАР
   ========================================================= */

document.addEventListener("click", function (event) {
    const pageButton    = event.target.closest("[data-page]");
    const goButton      = event.target.closest("[data-go]");
    const studentButton = event.target.closest("[data-student-id]");
    const albumButton   = event.target.closest("[data-album]");
    const imageButton   = event.target.closest("[data-image]");
    const tabButton     = event.target.closest("[data-tab]");
    const videoAlbumButton = event.target.closest("[data-video-album]");
    const langButton    = event.target.closest("[data-lang]");
    const themeButton   = event.target.closest("[data-theme-set]");

    if (langButton) setLang(langButton.dataset.lang);

    if (themeButton) setTheme(themeButton.dataset.themeSet);

    if (!event.target.closest("#settings")) toggleSettings(false);

    if (videoAlbumButton) openVideoAlbum(videoAlbumButton.dataset.videoAlbum, videoAlbumButton.dataset.title);

    if (tabButton) showTab(tabButton.dataset.tab);

    if (pageButton) showPage(pageButton.dataset.page);

    if (goButton) {
        event.preventDefault();
        showPage(goButton.dataset.go);
    }

    if (studentButton) openProfile(studentButton.dataset.studentId);

    if (albumButton) openAlbum(albumButton.dataset.album, albumButton.dataset.title);

    if (imageButton) openLightbox(imageButton.dataset.image, imageButton.dataset.caption);
});

document.getElementById("menuToggle").addEventListener("click", function () {
    toggleSettings(false);
    document.getElementById("nav").classList.toggle("open");
});

document.getElementById("settingsToggle").addEventListener("click", function () {
    toggleSettings();
});

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);

document.getElementById("lightbox").addEventListener("click", function (event) {
    if (event.target.id === "lightbox") closeLightbox();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { closeLightbox(); toggleSettings(false); closeDownload(); }
});


/* =========================================================
   12.1 ҚОСЫМШАНЫ ЖҮКТЕУ (iOS / Android)
   Footer ортасындағы жүктеу батырмасы -> құрылғы таңдау -> код.
   Код дұрыс болса, сайт папкасындағы файл жүктеледі.
   Файл аттарын осында өзгертіңіз (файлдар index.html жанында тұруы керек).
   ========================================================= */

const DOWNLOAD_CODE = "_min_010_";
const DOWNLOAD_FILES = {
    android: "android.apk",
    ios: "ios.ipa"
};

let dlOs = "";
const dlModal = document.getElementById("dlModal");
const dlStep1 = document.getElementById("dlStep1");
const dlStep2 = document.getElementById("dlStep2");
const dlCode  = document.getElementById("dlCode");
const dlError = document.getElementById("dlError");
const dlOk    = document.getElementById("dlOk");

function openDownload() {
    dlOs = "";
    dlCode.value = "";
    dlError.hidden = true;
    dlOk.hidden = true;
    dlStep1.hidden = false;
    dlStep2.hidden = true;
    dlModal.classList.add("open");
}

function closeDownload() {
    dlModal.classList.remove("open");
}

function chooseOs(os) {
    dlOs = os;
    dlStep1.hidden = true;
    dlStep2.hidden = false;
    dlError.hidden = true;
    dlOk.hidden = true;
    dlStep2.querySelectorAll("[data-for]").forEach(item => {
        item.hidden = item.dataset.for !== os;
    });
    setTimeout(() => dlCode.focus(), 50);
}

function submitDownload() {
    if (dlCode.value.trim() !== DOWNLOAD_CODE) {
        dlOk.hidden = true;
        dlError.hidden = false;
        return;
    }

    dlError.hidden = true;
    dlOk.hidden = false;

    const file = DOWNLOAD_FILES[dlOs];
    if (!file) return;

    const link = document.createElement("a");
    link.href = file;
    link.download = file;
    document.body.appendChild(link);
    link.click();
    link.remove();
}

document.getElementById("dlOpen").addEventListener("click", openDownload);
document.getElementById("dlClose").addEventListener("click", closeDownload);
document.getElementById("dlBack").addEventListener("click", openDownload);
document.getElementById("dlGo").addEventListener("click", submitDownload);

dlModal.addEventListener("click", function (event) {
    if (event.target === dlModal) closeDownload();
    const osButton = event.target.closest("[data-os]");
    if (osButton) chooseOs(osButton.dataset.os);
});

dlCode.addEventListener("keydown", function (event) {
    if (event.key === "Enter") submitDownload();
});


/* =========================================================
   13. ҚОРҒАНЫС (жүктеп алуды қиындату)
   Ескерту: браузерде скриншотты толық бұғаттау мүмкін емес.
   ========================================================= */

["contextmenu", "dragstart", "selectstart", "copy", "cut"].forEach(type =>
    document.addEventListener(type, event => {
        /* Код енгізу жолында теру/таңдау жұмыс істеуі үшін */
        if (type !== "contextmenu" && event.target.closest && event.target.closest("input")) return;
        event.preventDefault();
    })
);

function shieldOn() {
    document.body.classList.add("shield");
    pauseVideos();
}

function shieldOff() {
    document.body.classList.remove("shield");
}

function printScreenGuard() {
    shieldOn();
    try { navigator.clipboard.writeText(""); } catch (e) {}
    setTimeout(shieldOff, 1500);
}

document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();
    const mod = event.ctrlKey || event.metaKey;

    if (
        event.key === "F12" || event.key === "PrintScreen" ||
        (mod && ["s", "p", "u"].includes(key)) ||
        (mod && event.shiftKey && ["i", "j", "c", "s", "3", "4", "5"].includes(key))
    ) {
        event.preventDefault();
        if (event.key === "PrintScreen") printScreenGuard();
    }
});

document.addEventListener("keyup", function (event) {
    if (event.key === "PrintScreen") printScreenGuard();
});

/* Терезе/қойынды белсенді болмағанда мазмұн жасырылады */
window.addEventListener("blur", shieldOn);
window.addEventListener("focus", shieldOff);
document.addEventListener("visibilitychange", function () {
    if (document.hidden) shieldOn();
    else shieldOff();
});


/* =========================================================
   14. САЙТТЫ ІСКЕ ҚОСУ
   ========================================================= */

createStudentCards();
showClassmatesGallery();
showVideos();
showTeachers();

document.getElementById("year").textContent = "2027";

setTheme(theme);
setLang(lang);
