const LESSON_KEY="schoolup-6-14-v1",LESSON_TITLE="Текст на зображеннях",LESSON_REFLECTION="Створіть афішу з редагованими текстовими об’єктами, оцініть контраст і композицію, експортуйте графіку та обґрунтуйте дизайн.";
const LESSON_PROFESSIONAL=true;
const slides=[
  {
    "level": 0,
    "title": "Зображення і текст працюють разом",
    "type": "info",
    "body": "<p>Текст на зображенні надає графіці конкретного змісту: називає подію, пояснює деталь, вказує на дію або підписує об’єкт. У графічному редакторі текст часто додають як окремий об’єкт, який має зміст і властивості. Це дозволяє поєднувати зображення, форми та написи в одному макеті.</p><div class=\"use-grid\"><div><b>Бізнес</b><p>Плакат, етикетка, банер, інформація про товар.</p></div><div><b>Школа</b><p>Афіша заходу, інфографіка, підписи до схеми.</p></div><div><b>Ігри та UI</b><p>Назви дій, лічильники, підказки й навігація.</p></div><div><b>Наука та міста</b><p>Підписи на карті, діаграмі, інформаційній табличці.</p></div></div><p>Перед роботою визначте ціль і аудиторію. Наприклад, афіша повинна повідомити назву події, час, місце й наступний крок. Текст не повинен маскувати важливу частину зображення або бути надто дрібним.</p>"
  },
  {
    "level": 1,
    "title": "Вибір інформації",
    "type": "quiz",
    "prompt": "В афіші клубу цифрових технологій найважливіше повідомити…",
    "options": [
      "Усі налаштування редактора",
      "Назву події, час, місце та наступний крок",
      "П’ять випадкових гасел",
      "Лише колір тла"
    ],
    "answer": [
      1
    ],
    "why": "Афіша має дати інформацію, необхідну аудиторії."
  },
  {
    "level": 0,
    "title": "Редагований текст і пікселі",
    "type": "info",
    "body": "<p>У багатьох графічних редакторах інструмент «Текст» створює текстовий шар або об’єкт. Можна змінювати слова, шрифт, кегль, колір, розташування, вирівнювання та порядок без перемальовування зображення.</p><div class=\"type-compare\"><div><div class=\"type-sample editable-type\">ДИЗАЙН</div><b>Редагований текст</b><small>Можна змінити слова та властивості</small></div><div><div class=\"type-sample pixel-type\">ДИЗАЙН</div><b>Растровий результат</b><small>Текст стає кольорами пікселів</small></div></div><p><b>Растеризація</b> перетворює текст або геометричні об’єкти на растр. Після цього змінити слово як звичайний текст вже не можна без додаткового розпізнавання або перемальовування. У векторному редакторі текст також можна перетворювати на контури: форма букв зберігається, але редагування як текст втрачається.</p><p>Зберігайте редагований проєкт окремо. PNG чи JPEG зберігає видиму картинку, а SVG може містити редаговані текстові елементи та вбудовані растрові зображення. Вигляд тексту в SVG може залежати від доступних шрифтів на іншому пристрої.</p>"
  },
  {
    "level": 2,
    "title": "Зміна й експорт",
    "type": "match",
    "prompt": "Зістав дію та результат.",
    "items": [
      "Змінити слово в текстовому об’єкті",
      "Експортувати плакат у PNG",
      "Перетворити букви на векторні контури"
    ],
    "labels": [
      "Текст редагується як текст",
      "Піксельна копія готової композиції",
      "Геометрична форма букв без звичайного редагування слова"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Збереження редагованого джерела важливе для подальших змін."
  },
  {
    "level": 2,
    "title": "Виправлення дати",
    "type": "quiz",
    "prompt": "Після експорту афіші у PNG потрібно змінити дату. Який найкращий спосіб?",
    "options": [
      "Перейменувати .png на .svg",
      "Відкрити збережений редагований проєкт, змінити текст і експортувати знову",
      "Збільшити PNG",
      "Змінити лише колір файла"
    ],
    "answer": [
      1
    ],
    "why": "Вихідний текстовий шар дозволяє змінити зміст без втрати якості."
  },
  {
    "level": 0,
    "title": "Візуальний порядок читання",
    "type": "info",
    "body": "<p><b>Типографіка</b> — добір та організація тексту. Властивості тексту: гарнітура, накреслення, розмір, міжрядковий інтервал, вирівнювання, колір. Написи мають бути узгоджені за стилем. У графічній композиції можна використовувати один шрифт різних розмірів або кілька сумісних шрифтів.</p><div class=\"poster-compare\"><div class=\"poster-demo weak\"><b>ЦИФРОВА ВИСТАВКА</b><p>12:00 · АКТОВА ЗАЛА</p><span>ДОЛУЧАЙСЯ</span></div><div class=\"poster-demo strong\"><b>Цифрова виставка</b><p>Субота · 12:00<br>Актова зала</p><span>Долучайся →</span></div></div><p>Ієрархія визначає, що читається першим, другим і третім. Заголовок зазвичай найбільший, відомості — дрібніші, але читабельні, заклик — помітний. Розмір потрібно оцінювати відносно формату зображення: 24 px на маленькій іконці й на плакаті 1000×700 мають різну роль.</p>"
  },
  {
    "level": 3,
    "title": "Вдала типографіка",
    "type": "multi",
    "prompt": "Які рішення допоможуть створити зрозумілу афішу?",
    "options": [
      "Виділити назву більшим розміром",
      "Залишити простір між блоками",
      "Узгодити шрифти та кольори",
      "Використати якомога більше різних шрифтів"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Розмір, простір та узгоджений стиль підтримують структуру."
  },
  {
    "level": 2,
    "title": "Визначте акцент",
    "type": "quiz",
    "prompt": "Потрібно відокремити назву заходу від деталей. Що доцільно?",
    "options": [
      "Однаковий маленький кегль скрізь",
      "Більший заголовок, менші читабельні відомості",
      "Усі слова різного кольору",
      "Відсутність заголовка"
    ],
    "answer": [
      1
    ],
    "why": "Візуальна ієрархія полегшує пошук важливої інформації."
  },
  {
    "level": 0,
    "title": "Текст має залишатися читабельним",
    "type": "info",
    "body": "<p>Напис на фотографії може потрапити на світлу або темну ділянку. Однаковий колір на різних ділянках читається по-різному. Щоб покращити видимість, використовують однотонну підкладку, затемнення фону, контур або вільну ділянку зображення. Контур чи тінь мають бути доречними, а не замінювати контраст.</p><div class=\"poster-compare\"><div class=\"poster-demo photo-demo\"><b>Досліджуй</b><p>Технології навколо нас</p></div><div class=\"poster-demo photo-demo backed\"><b>Досліджуй</b><p>Технології навколо нас</p></div></div><p>Для звичайного тексту коефіцієнт контрасту 4,5:1 — корисний орієнтир доступності (для великого тексту можуть застосовуватися інші пороги). На складній фотографії автоматична оцінка не гарантує читабельності: перевіряйте реальний вигляд. У лабораторії контраст рахується відносно суцільної підкладки або однотонного фону.</p><p>Не розміщуйте важливі написи впритул до краю: під час кадрування вони можуть бути втрачені. Використовуйте поля, пробіли між блоками та вирівнювання. Враховуйте, чи текст не перекриває ключові об’єкти і чи не перекривають текстові блоки один одного.</p>"
  },
  {
    "level": 2,
    "title": "Текст на фото",
    "type": "quiz",
    "prompt": "Білий напис губиться на світлій частині фотографії. Який спосіб надійніший?",
    "options": [
      "Зменшити розмір",
      "Додати темну суцільну підкладку або перенести напис у відповідну ділянку",
      "Повернути картинку навмання",
      "Замінити літери пробілами"
    ],
    "answer": [
      1
    ],
    "why": "Підкладка або відповідна ділянка створює контраст."
  },
  {
    "level": 3,
    "title": "Перевірка композиції",
    "type": "multi",
    "prompt": "Що потрібно перевірити перед експортом?",
    "options": [
      "Текст не виходить за межі полотна",
      "Блоки не перекриваються",
      "Шрифт добре читається в потрібному масштабі",
      "Написи прикривають важливі деталі фотографії без причини"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Межі, порядок, читабельність та зміст важливі для якісної графіки."
  },
  {
    "level": 0,
    "title": "Один дизайн — різні носії",
    "type": "info",
    "body": "<p>Графіку створюють з урахуванням розміру полотна й носія. Для сайту чи месенджера важливе швидке завантаження, для друку — достатня роздільна здатність і поля. Величини в пікселях описують цифрове зображення; фізичний розмір друку залежить від кількості пікселів на дюйм та умов друку.</p><div class=\"use-grid\"><div><b>Соціальні мережі</b><p>Короткий текст, який можна прочитати на мобільному екрані.</p></div><div><b>Друкована афіша</b><p>Достатня роздільна здатність, поля, перевірка правопису й фактичних даних.</p></div><div><b>Схема чи інфографіка</b><p>Підписи пов’язані з об’єктами та мають однаковий стиль.</p></div><div><b>Редагований макет</b><p>Зберігаємо текстові об’єкти, компонування та джерела графіки.</p></div></div><p>Під час експорту тексту у растрове зображення його розмір у пікселях фіксується, а при великому збільшенні може знизитися чіткість. SVG зберігає геометрію та текстові об’єкти, але вбудовані фотографії залишаються растром. Перед публікацією перевіряйте дозвіл на використання сторонніх ілюстрацій та приватність.</p>"
  },
  {
    "level": 2,
    "title": "Вибір результату",
    "type": "match",
    "prompt": "Який варіант найбільш відповідає задачі?",
    "items": [
      "Готова афіша для надсилання в чаті",
      "Макет зі змінними текстовими об’єктами",
      "Логотип із геометричних форм для різних розмірів"
    ],
    "labels": [
      "PNG-зображення",
      "Редагований проєкт або SVG із текстом",
      "Векторний SVG"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Готова растрова копія та редагований макет мають різні призначення."
  },
  {
    "level": 4,
    "title": "Професійне рішення",
    "type": "discussion",
    "prompt": "Афіша читається на комп’ютері, але в повідомленні з телефону більшість слів не видно. Які зміни запропонуєте?",
    "hint": "Скоротити другорядний текст, збільшити ключові написи, перевірити контраст і малий попередній перегляд; за потреби створити окрему версію для телефону."
  },
  {
    "level": 3,
    "title": "Місія — афіша цифрової виставки",
    "type": "info",
    "body": "<p>Створіть графічну афішу умовної події: «Цифрова виставка», субота, 12:00, актова зала. Визначте ієрархію, доберіть фон, розмір шрифту, вирівнювання та контрастну підкладку. Текстові блоки можна редагувати, додавати, переміщувати та впорядковувати. Після перевірки збережіть готовий PNG та редагований SVG.</p><schoolup-poster-team></schoolup-poster-team><p class=\"lab-note\">Навчальна графічна студія: полотно 1000×700, фонові кольори та вбудована ілюстрація SchoolUp, текстові об’єкти, локальний експорт PNG/SVG. SVG з фото містить растровий фон.</p>"
  },
  {
    "level": 4,
    "title": "Дизайн-рев’ю",
    "type": "discussion",
    "prompt": "Покажіть афішу однокласникам у малому розмірі. Вони мають прочитати назву, час, місце та заклик до дії. Назвіть одну сильну сторону і конкретне покращення.",
    "hint": "Наприклад: «Назва помітна завдяки розміру. Час і місце краще об’єднати в одну групу й додати підкладку»."
  },
  {
    "level": 2,
    "title": "Нова задача",
    "type": "quiz",
    "prompt": "Ви працюєте над картою шкільного корпусу. Як підписати кабінети, щоб карта лишалася зрозумілою?",
    "options": [
      "Підписи дрібним сірим текстом поверх усіх ліній",
      "Чіткі підписи біля відповідних об’єктів з однаковим стилем і контрастом",
      "Різний декоративний шрифт у кожному кабінеті",
      "Без підписів"
    ],
    "answer": [
      1
    ],
    "why": "Підписи мають бути зрозумілими, пов’язаними з елементами та узгодженими."
  },
  {
    "level": 3,
    "title": "Перед експортом",
    "type": "multi",
    "prompt": "Які критерії слід перевірити?",
    "options": [
      "Точність відомостей та правопис",
      "Ієрархію, контраст і положення тексту",
      "Розмір і формат файла відповідно до мети",
      "Наявність редагованої версії",
      "Чим більше ефектів, тим професійніша графіка"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Зміст, читабельність, формат і можливість редагувати визначають якість роботи."
  },
  {
    "level": 5,
    "title": "Підсумковий результат",
    "type": "end"
  }
];
const chapters=[{"title": "Текст як частина графічного повідомлення", "start": 0, "end": 1}, {"title": "Текстові об’єкти та растеризація", "start": 2, "end": 4}, {"title": "Типографіка та ієрархія", "start": 5, "end": 7}, {"title": "Контраст, підкладка та розташування", "start": 8, "end": 10}, {"title": "Розмір, формати і призначення графіки", "start": 11, "end": 13}, {"title": "Командна практика: дизайнерська студія", "start": 14, "end": 15}, {"title": "Контроль і перенесення знань", "start": 16, "end": 18}];

const POSTER_IMAGE="data:image/jpeg;base64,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";
