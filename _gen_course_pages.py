# Run: python _gen_course_pages.py  (from LearnWithCoddy folder)
# Para gjenerimit: në frontend-course.html përdor vetëm <body class="fe-body"> (hiq fe-course--*).
# Pas gjenerimit: kthe te Front End <body class="fe-body fe-course--frontend">.

from pathlib import Path

ROOT = Path(__file__).resolve().parent
TEMPLATE = (ROOT / "frontend-course.html").read_text(encoding="utf-8")

TOPICS_HEAD = """          <header class="fe-topics__head">
            <h2 id="feTopicsTitle">Çfarë mësojnë në praktikë?</h2>
            <p>
              {intro}
            </p>
          </header>"""


def topic_card(icon_inner: str, h3: str, p: str) -> str:
    return f"""            <article class="fe-topic-card" role="listitem">
              <div class="fe-topic-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  {icon_inner}
                </svg>
              </div>
              <h3>{h3}</h3>
              <p>
                {p}
              </p>
            </article>"""


def build_topics_grid(cards: list[tuple[str, str, str]]) -> str:
    lines = ['          <div class="fe-topic-grid" role="list">']
    for icon, h3, p in cards:
        lines.append(topic_card(icon, h3, p))
    lines.append("          </div>")
    return "\n".join(lines)


def benefits_list_items(items: list[tuple[str, str]]) -> str:
    lines = []
    for strong, rest in items:
        lines.append("              <li>")
        lines.append(f"                <strong>{strong}</strong> — {rest}")
        lines.append("              </li>")
    return "\n".join(lines)


OLD_LEAD = """            <p class="fe-hero-w__lead">
              Struktura me HTML, pamja me CSS dhe pak “magji” me JavaScript — projekte të këndshme për fëmijë dhe të rinj
              që duan të ndërtojnë faqe të vërteta në shfletues.
            </p>"""

OLD_TOPICS_HEAD = """          <header class="fe-topics__head">
            <h2 id="feTopicsTitle">Çfarë mësojnë në praktikë?</h2>
            <p>
              Katër shtylla kryesore të Front End-it — të shpjeguara për moshë të re, me ushtrime dhe projekte që i
              përkasin botës reale të web-it.
            </p>
          </header>"""

OLD_BENEFITS = """            <ul class="fe-benefits__list">
              <li>
                <strong>Portfolio personal në web</strong> — projekte të vërteta (faqje, mini-aplikacione) që mund t’i
                ndajnë me familjen dhe miqtë.
              </li>
              <li>
                <strong>Certifikata ndërkombëtare</strong> — pjesë e rrjetit Coddy, me nivele dhe module të njohura në
                shumë vende.
              </li>
              <li>
                <strong>Projekte reale</strong> — nga ide të vogla te detyra që ngjajnë me problemet e botës së vërtetë të
                teknologjisë, jo vetëm ushtrime të izoluara.
              </li>
            </ul>"""

GRID_START = '          <div class="fe-topic-grid" role="list">'


def splice_topic_grid(html: str, cards: list[tuple[str, str, str]]) -> str:
    start = html.index(GRID_START)
    end = html.index('      <section class="fe-benefits', start)
    new_block = build_topics_grid(cards) + "\n        </div>\n      </section>\n\n"
    return html[:start] + new_block + html[end:]


COURSES = [
    {
        "file": "python-course.html",
        "body_class": "fe-course--python",
        "title": "Python",
        "desc": "Variabla, cikle, funksione dhe mini-projekte me Python për fëmijë dhe të rinj — Coddy School Kosova.",
        "tag": "Python",
        "nav_href": "./python-course.html",
        "nav_label": "Python",
        "eyebrow": "Coding · Python",
        "h1": "Çfarë mësojnë fëmijët në Python?",
        "lead": "Shkrimi i parë i kodit që lexohet si anglishte e thjeshtë: variabla, lista, cikle dhe funksione — me lojëra të vogla dhe output të qartë në ekran.",
        "topics_intro": "Katër shtylla kryesore të Python-it për moshë të re — me ushtrime dhe projekte që ndërtojnë mendim logjik dhe kënaqësi nga rezultati.",
        "topic_cards": [
            (
                '<path d="M4 6h16M4 12h10M4 18h14" stroke-linecap="round" />',
                "Sintaksa &amp; të dhëna",
                "Numra, tekst, lista dhe fjalorë: si i përshkruajnë informacionin programet. Fillojnë me print, input të thjeshtë dhe rregulla të qarta të shkrimit.",
            ),
            (
                '<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M17.66 7.76l2.83-2.83" stroke-linecap="round" />',
                "Kontrolli i rrjedhës",
                "Nëse / përndryshe dhe cikle for &amp; while: vendimmarrje dhe përsëritje pa hutim. Shembuj me lojëra me pikë dhe sfida të shkurtra.",
            ),
            (
                '<rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 9l3 3-3 3M13 15h3" stroke-linecap="round" stroke-linejoin="round" />',
                "Funksione &amp; organizim",
                "Ndajnë kodin në pjesë të vogla të ripërdorshme. Emërtim i mirë, parametra dhe kthime — bazë për projekte më të mëdha më vonë.",
            ),
            (
                '<path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7-6-4.6-6 4.6 2.3-7-6-4.6h7.6z" fill="none" stroke-linecap="round" stroke-linejoin="round" />',
                "Mini-projekte",
                "Nga lojëra me zgjedhje te mjete të vogla që llogarisin ose vizatojnë në konsolë. Çdo projekt lidh konceptet në diçka të prekshme.",
            ),
        ],
        "benefits": [
            (
                "Projekte Python të ruajtura",
                "skripta dhe mini-lojëra që mund t’i tregojnë familjes — dëshmi konkrete e progresit.",
            ),
            (
                "Certifikata ndërkombëtare",
                "pjesa e rrjetit Coddy, me module të strukturuara dhe nivele të njohura.",
            ),
            (
                "Mendim logjik &amp; zgjidhje problemesh",
                "nga ide të thjeshta te detyra hap pas hapi, pa zhargon për të rritur.",
            ),
        ],
    },
    {
        "file": "scratch-course.html",
        "body_class": "fe-course--scratch",
        "title": "Scratch",
        "desc": "Programim me blloqe, animacione dhe histori interaktive me Scratch — Coddy School Kosova.",
        "tag": "Scratch",
        "nav_href": "./scratch-course.html",
        "nav_label": "Scratch",
        "eyebrow": "Coding · Scratch",
        "h1": "Çfarë mësojnë fëmijët në Scratch?",
        "lead": "Blloqe ngjyrësh që zëvendësojnë rreshtat e kodit: personazhe, prapavije, tinguj dhe ngjarje — rezultati duket menjëherë dhe fëmijët kuptojnë shkak–pasojë.",
        "topics_intro": "Katër shtylla kryesore të Scratch-it në klasë — fokus te kreativiteti, rendi i ideve dhe ndarja e projekteve me të tjerët.",
        "topic_cards": [
            (
                '<rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />',
                "Skena &amp; personažhe",
                "Shtesa, kostume dhe lëvizje: si organizohet një projekt vizual. Fëmijët planifikojnë historinë para se të prekin blloqet.",
            ),
            (
                '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke-linejoin="round" />',
                "Ngjarje &amp; ndërveprime",
                "Klikime, tastiera, përplasje: lidhin veprime me përgjigje. Bazat e “kur ndodh X, bëj Y” pa sintaksë të rëndë.",
            ),
            (
                '<circle cx="12" cy="12" r="3" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke-linecap="round" />',
                "Përsëritje &amp; variabla",
                "Numërues, pikë dhe gjendje loje: përdorin variabla të dukshme dhe cikle me kuptim në ekran.",
            ),
            (
                '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke-linejoin="round" />',
                "Histori &amp; prezantim",
                "Projekte që tregojnë një ide nga fillimi deri në fund: titull, udhëzime dhe mesazh — gati për shfaqje në klasë ose në shtëpi.",
            ),
        ],
        "benefits": [
            (
                "Projekte vizuale të eksportueshme",
                "animacione dhe lojëra që fëmija i krenohet t’i ndajë.",
            ),
            (
                "Certifikata ndërkombëtare",
                "rrjeti Coddy, module dhe nivele të njëpasnjëshme.",
            ),
            (
                "Kalim i butë drejt kodit me tekst",
                "kur janë gati për Python ose web, konceptet janë tashmë të njohura.",
            ),
        ],
    },
    {
        "file": "game-design-course.html",
        "body_class": "fe-course--gamedesign",
        "title": "Game Design · Roblox Studio",
        "desc": "Botë, modele dhe skriptim me Roblox Studio për fëmijë dhe të rinj — Coddy School Kosova.",
        "tag": "Roblox",
        "nav_href": "./game-design-course.html",
        "nav_label": "Roblox",
        "eyebrow": "Coding · Roblox Studio",
        "h1": "Çfarë mësojnë fëmijët në Game Design me Roblox?",
        "lead": "Nga ideja te një botë 3D: objekte, dritë, terren dhe skripte të thjeshta që sjellin lojën në jetë — në një mjedis që fëmijët e njohin tashmë.",
        "topics_intro": "Katër shtylla për dizajn lojërash në Roblox Studio — hap pas hapi, me theks te siguria dhe kreativiteti i përbashkët.",
        "topic_cards": [
            (
                '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-linejoin="round" />',
                "Hapësira 3D &amp; objekte",
                "Vendosja e pjesëve, ngjyrat dhe forma të thjeshta. Si duket një nivel para se të ketë logjikë loje.",
            ),
            (
                '<rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 3v4M8 3v4" stroke-linecap="round" />',
                "Luajtës &amp; kamera",
                "Karakteri, lëvizja dhe kufijtë e botës. Bazat e përvojës së lojtarit dhe testimit të shpejtë.",
            ),
            (
                '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />',
                "Skriptim fillestar",
                "Ngjarje, funksione të vogla dhe ndërveprime — hyrje e kontrolluar në logjikë loje pa humbur në detaje.",
            ),
            (
                '<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" stroke-linecap="round" />',
                "Publikim &amp; etikë",
                "Si funksionon loja me miqtë, çfarë është e përshtatshme për moshën dhe rregulla të shkurtra sigurie në platformë.",
            ),
        ],
        "benefits": [
            (
                "Lojëra &amp; bota personale",
                "projekte që mund t’i tregojnë shokëve — portfolio praktike.",
            ),
            (
                "Certifikata ndërkombëtare",
                "Coddy, module dhe nivele të qarta.",
            ),
            (
                "Bashkëpunim &amp; komente",
                "mësojnë të punojnë në ide grupi dhe të përmirësojnë nga feedback-i.",
            ),
        ],
    },
    {
        "file": "minecraft-course.html",
        "body_class": "fe-course--minecraft",
        "title": "Minecraft",
        "desc": "Ndërtim, logjikë dhe kreativitet në Minecraft për fëmijë — Coddy School Kosova.",
        "tag": "Minecraft",
        "nav_href": "./minecraft-course.html",
        "nav_label": "Minecraft",
        "eyebrow": "Coding · Minecraft",
        "h1": "Çfarë mësojnë fëmijët në Minecraft?",
        "lead": "Bota bllokëshe si fushë eksperimentesh: ndërtim, planifikim, bashkëpunim dhe hapa të parë drejt komandave dhe logjikës — pa humbur kënaqësinë e lojës.",
        "topics_intro": "Katër fokuse në kursin Minecraft — strukturë, kreativitet, punë grupi dhe lidhje me ide të tjera të teknologjisë.",
        "topic_cards": [
            (
                '<rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" stroke-linecap="round" />',
                "Planifikim &amp; ndërtim",
                "Para se të vendosin bllokun e parë: qëllimi, materialet dhe hapat. Ndërtesa që kanë funksion, jo vetëm pamje.",
            ),
            (
                '<circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><path d="M9 15c1.5 2 4.5 2 6 0" stroke-linecap="round" />',
                "Bashkëpunim në server",
                "Rregulla të qarta, ndarja e detyrave dhe respekti për projektin e përbashkët — si në klasë, ashtu në lojë.",
            ),
            (
                '<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83" stroke-linecap="round" />',
                "Redstone &amp; shkaku–pasoja",
                "Ide bazë: sinjalet, portat dhe zinxhir i thjeshtë ngjarjesh — përgatitje për mendim inxhinierik.",
            ),
            (
                '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><path d="M14 2v6h6" stroke-linecap="round" stroke-linejoin="round" />',
                "Projekte &amp; histori",
                "Mini-misione, parkure ose muze virtual: përmbledhin të gjitha aftësitë në një demonstrim të qartë.",
            ),
        ],
        "benefits": [
            (
                "Kreativitet i strukturuar",
                "nga vizatimi i ideve te realizimi në botë.",
            ),
            (
                "Certifikata ndërkombëtare",
                "rrjeti Coddy dhe module të përshtatura për moshë.",
            ),
            (
                "Aftësi të transferueshme",
                "planifikim, durim dhe zgjidhje problemesh përtej lojës.",
            ),
        ],
    },
    {
        "file": "ai-course.html",
        "body_class": "fe-course--ai",
        "title": "Artificial Intelligence",
        "desc": "Hyrje e butë në inteligjencën artificiale për fëmijë — shembuj, etikë dhe projekte pa matematikë të rëndë.",
        "tag": "AI",
        "nav_href": "./ai-course.html",
        "nav_label": "AI",
        "eyebrow": "Coding · AI",
        "h1": "Çfarë mësojnë fëmijët në Artificial Intelligence?",
        "lead": "Si “mëson” një kompjuter nga shembuj, çfarë është e mundur dhe çfarë jo — me demonstrime të kuptueshme, bisedë për etikë dhe projekte pa frikë.",
        "topics_intro": "Katër shtylla për IA në nivel fëmijësh — intuitë, përgjegjësi dhe lidhje me botën e tyre të përditshme.",
        "topic_cards": [
            (
                '<circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" stroke-linecap="round" />',
                "Çfarë është IA?",
                "Shembuj nga jeta: zëri në telefon, rekomandime, lojëra. Pa formulë — me analogji dhe pyetje.",
            ),
            (
                '<path d="M4 7h16M4 12h16M4 17h10" stroke-linecap="round" />',
                "Të dhëna &amp; modele",
                "Ideja e thjeshtë: shembuj → model → parashikim. Pse cilësia e të dhënave ka rëndësi.",
            ),
            (
                '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-linejoin="round" />',
                "Etikë &amp; siguri",
                "Privatësia, mashtrimet dhe përgjegjësia kur përdorim mjete të fuqishme — bisedë e hapur me moshën.",
            ),
            (
                '<rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6v6H9z" />',
                "Projekte kreative",
                "Përdorim i mjeteve të lejuara për moshën: ide, prototip dhe prezantim i shkurtër para grupit.",
            ),
        ],
        "benefits": [
            (
                "Lexim kritik i botës dixhitale",
                "dallojnë mes mjetit dhe mitit.",
            ),
            (
                "Certifikata ndërkombëtare",
                "Coddy dhe module të strukturuara.",
            ),
            (
                "Gjuhë e ardhmes",
                "bazë për shkencë, art dhe teknologji më vonë.",
            ),
        ],
    },
    {
        "file": "mobile-app-course.html",
        "body_class": "fe-course--mobileapp",
        "title": "Mobile App",
        "desc": "Aplikacione për telefon me MIT App Inventor — Coddy School Kosova.",
        "tag": "Mobile App",
        "nav_href": "./mobile-app-course.html",
        "nav_label": "Mobile App",
        "eyebrow": "Coding · Mobile App",
        "h1": "Çfarë mësojnë fëmijët në Mobile App?",
        "lead": "Ekrane, butona, lista dhe sensorë të thjeshtë: ndërtojnë një app që mund ta provojnë në telefon — duke parë lidhjen mes dizajnit dhe sjelljes.",
        "topics_intro": "Katër shtylla për MIT App Inventor — vizual, logjikë dhe testim në pajisje reale kur është e mundur.",
        "topic_cards": [
            (
                '<rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" stroke-linecap="round" />',
                "Ndërfaqja (UI)",
                "Komponentë vizualë: si duket aplikacioni dhe si renditen elementet për përdoruesin.",
            ),
            (
                '<path d="M4 6h16M4 12h16M4 18h8" stroke-linecap="round" />',
                "Logjika me blloqe",
                "Ngjarje, kushte dhe variabla — i njëjti mendim si në Scratch, por për app.",
            ),
            (
                '<circle cx="12" cy="12" r="3" /><path d="M12 2v2M12 20v2" stroke-linecap="round" />',
                "Sensorë &amp; përdoruesi",
                "Lëvizja, orientimi ose të dhëna të thjeshta hyrëse: lidhin botën fizike me ekranin.",
            ),
            (
                '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke-linecap="round" stroke-linejoin="round" />',
                "Testim &amp; përmirësim",
                "Instalim në pajisje, gabime të zakonshme dhe iterim — si në prodhimin e vërtetë.",
            ),
        ],
        "benefits": [
            (
                "App që mund ta tregojnë",
                "në telefon ose në emulator — dëshmi konkrete.",
            ),
            (
                "Certifikata ndërkombëtare",
                "rrjeti Coddy.",
            ),
            (
                "Udhëtim drejt zhvillimit të avancuar",
                "kur janë gati për më shumë kod ose platforma të tjera.",
            ),
        ],
    },
    {
        "file": "ethical-hacker-course.html",
        "body_class": "fe-course--ethical",
        "title": "Ethical Hacker",
        "desc": "Siguri në internet, fjalëkalime, privatësi dhe mendim etik — Coddy School Kosova.",
        "tag": "Ethical Hacker",
        "nav_href": "./ethical-hacker-course.html",
        "nav_label": "Ethical Hacker",
        "eyebrow": "Coding · Ethical Hacker",
        "h1": "Çfarë mësojnë fëmijët në Ethical Hacker?",
        "lead": "Si mendojnë sulmuesit — dhe si mbroheni me etikë: fjalëkalime, phishing, privatësi dhe rregulla të qarta. Gjithmonë në këndvështrimin e mbrojtësit të përgjegjshëm.",
        "topics_intro": "Katër shtylla për siguri dhe etikë dixhitale — pa glamur të rrezikshëm, me fokus te përgjegjësia.",
        "topic_cards": [
            (
                '<rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" stroke-linecap="round" />',
                "Fjalëkalime &amp; llogari",
                "Si krijohen të forta, pse të ndryshme, dhe çfarë është 2FA — me shembuj të përshtatshëm për moshën.",
            ),
            (
                '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01" stroke-linecap="round" stroke-linejoin="round" />',
                "Kërcënime të njohura",
                "Phishing, mashtrime dhe si t’i njohësh pa u frikësuar — veprime praktike kur diçka duket e dyshimtë.",
            ),
            (
                '<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" />',
                "Privatësia jote",
                "Çfarë ndajnë në rrjet, gjurmët dixhitale dhe respekti për të tjerët.",
            ),
            (
                '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-linejoin="round" />',
                "Hacker etik",
                "Leje, ligje të thjeshta për moshën dhe misioni: ndihmo të mbroshish, mos të dëmoshë kurrë.",
            ),
        ],
        "benefits": [
            (
                "Zakon të sigurt në rrjet",
                "që u shërbejnë në shkollë dhe në shtëpi.",
            ),
            (
                "Certifikata ndërkombëtare",
                "Coddy.",
            ),
            (
                "Mendim kritik",
                "ndaj informacionit dhe presionit në botën dixhitale.",
            ),
        ],
    },
]


def build_page(c: dict) -> str:
    html = TEMPLATE.replace("<body class=\"fe-body\">", f'<body class="fe-body {c["body_class"]}">')
    html = html.replace(
        "<title>Front End · Çfarë mësojnë fëmijët · Coddy School Kosova</title>",
        f"<title>{c['title']} · Çfarë mësojnë fëmijët · Coddy School Kosova</title>",
    )
    html = html.replace(
        'content="HTML, CSS, JavaScript dhe dizajn përgjegjës për fëmijë dhe të rinj — Coddy School Kosova."',
        f'content="{c["desc"]}"',
    )
    html = html.replace('<span class="fe-brand__tag">Front End</span>', f'<span class="fe-brand__tag">{c["tag"]}</span>')
    html = html.replace(
        '<a href="./frontend-course.html">Front End</a>',
        f'<a href="{c["nav_href"]}">{c["nav_label"]}</a>',
    )
    html = html.replace('<p class="fe-hero-w__eyebrow">Coding · Front End</p>', f'<p class="fe-hero-w__eyebrow">{c["eyebrow"]}</p>')
    html = html.replace(
        '<h1 id="feHeroTitle">Çfarë mësojnë fëmijët në Front End?</h1>',
        f'<h1 id="feHeroTitle">{c["h1"]}</h1>',
    )
    html = html.replace(OLD_LEAD, f'            <p class="fe-hero-w__lead">\n              {c["lead"]}\n            </p>')
    html = html.replace(OLD_TOPICS_HEAD, TOPICS_HEAD.format(intro=c["topics_intro"]))
    html = splice_topic_grid(html, c["topic_cards"])
    new_benefits = f"""            <ul class="fe-benefits__list">
{benefits_list_items(c['benefits'])}
            </ul>"""
    html = html.replace(OLD_BENEFITS, new_benefits)
    return html


def main() -> None:
    for c in COURSES:
        out = ROOT / c["file"]
        out.write_text(build_page(c), encoding="utf-8")
        print("Wrote", out.name)


if __name__ == "__main__":
    main()
