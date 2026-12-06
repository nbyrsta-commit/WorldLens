import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import "./App.css";

import ProfilePanel from "./components/ProfilePanel";
import WorldMap from "./components/WorldMap";
import {
  countries,
  type Country,
} from "./data/countries";

type Language = "en" | "fa";

type AuthMode =
  | "welcome"
  | "email"
  | "code";

type UserProfile = {
  name: string;
  email: string;
  avatar: string;
};

const translations = {
  en: {
    explore: "Explore",
    compare: "Compare",
    learn: "Learn",
    aiTutor: "AI Tutor",

    library: "LIBRARY",
    savedCountries: "Saved Countries",
    learningPaths: "Learning Paths",
    freeAccount: "Free account",

    globalAtlas: "GLOBAL POLITICAL ATLAS",
    exploreWorld: "Explore the world",
    notifications: "Notifications",
    tryPremium: "Try Premium",

    liveAtlas: "LIVE ATLAS",
    countries: "countries",
    interactiveMap: "Interactive political map",
    dragZoomExplore: "Drag • Zoom • Explore",

    countryProfile: "COUNTRY PROFILE",
    capital: "Capital",
    region: "Region",
    iso: "ISO",
    coordinates: "Coordinates",

    overview: "Overview",
    government: "Government",
    history: "History",
    geography: "Geography",

    learnAbout: "Learn about",
    exploreDescription:
      "Explore political systems, institutions, history, geography, economy, society and culture.",
    openProfile: "Open full country profile",

    discover: "DISCOVER",
    findCountry: "Find a country",
    results: "results",
    searchPlaceholder:
      "Search country, capital or region...",

    quickAccess: "QUICK ACCESS",
    popularCountries: "Popular countries",
    viewAll: "View all",

    learningPath: "LEARNING PATH",
    governments: "How governments work",
    learningDescription:
      "Build your political science foundation through short, interactive lessons.",

    quickQuiz: "QUICK QUIZ",
    worldKnowledge: "Test your world knowledge",
    quizDescription: "5 questions · about 3 minutes",
    startQuiz: "Start quiz",

    welcome: "Welcome to WorldLens",
    welcomeDescription:
      "Explore countries, understand political systems and build your world knowledge.",

    continueGoogle: "Continue with Google",
    continueEmail: "Continue with Email",
    continueGuest: "Continue as Guest",
    chooseLanguage: "Choose your language",

    profile: "Profile",
    explorer: "Explorer",
    guest: "Guest",

    signIn: "Sign in",
    email: "Email",
    emailDescription:
      "We'll send a secure verification code to your email.",

    sendCode: "Send code",
    back: "Back",

    codeSent: "Check your email",
    codeDescription:
      "Enter the 6-digit code we sent to",
    verify: "Verify",
    demoCode: "For this prototype, use 123456",

    continue: "Continue",
  },

  fa: {
    explore: "کاوش",
    compare: "مقایسه",
    learn: "یادگیری",
    aiTutor: "استاد هوش مصنوعی",

    library: "کتابخانه",
    savedCountries: "کشورهای ذخیره‌شده",
    learningPaths: "مسیرهای یادگیری",
    freeAccount: "حساب رایگان",

    globalAtlas: "اطلس سیاسی جهان",
    exploreWorld: "جهان را کاوش کن",
    notifications: "اعلان‌ها",
    tryPremium: "امتحان Premium",

    liveAtlas: "اطلس زنده",
    countries: "کشور",
    interactiveMap: "نقشه سیاسی تعاملی",
    dragZoomExplore:
      "حرکت • بزرگنمایی • کاوش",

    countryProfile: "پروفایل کشور",
    capital: "پایتخت",
    region: "منطقه",
    iso: "کد ISO",
    coordinates: "مختصات",

    overview: "نمای کلی",
    government: "حکومت",
    history: "تاریخ",
    geography: "جغرافیا",

    learnAbout: "دربارهٔ این کشور یاد بگیر",
    exploreDescription:
      "نظام سیاسی، نهادها، تاریخ، جغرافیا، اقتصاد، جامعه و فرهنگ را بررسی کن.",
    openProfile: "باز کردن پروفایل کامل کشور",

    discover: "کشف",
    findCountry: "پیدا کردن کشور",
    results: "نتیجه",
    searchPlaceholder:
      "نام کشور، پایتخت یا منطقه را جستجو کن...",

    quickAccess: "دسترسی سریع",
    popularCountries: "کشورهای محبوب",
    viewAll: "مشاهده همه",

    learningPath: "مسیر یادگیری",
    governments:
      "حکومت‌ها چگونه کار می‌کنند؟",
    learningDescription:
      "پایه‌های علوم سیاسی را با درس‌های کوتاه و تعاملی یاد بگیر.",

    quickQuiz: "آزمون سریع",
    worldKnowledge:
      "دانش خودت درباره جهان را امتحان کن",
    quizDescription: "۵ سؤال • حدود ۳ دقیقه",
    startQuiz: "شروع آزمون",

    welcome: "به WorldLens خوش آمدی",
    welcomeDescription:
      "کشورها را کشف کن، نظام‌های سیاسی را بهتر بشناس و دانش جهانی خودت را بساز.",

    continueGoogle: "ادامه با Google",
    continueEmail: "ادامه با ایمیل",
    continueGuest: "ادامه به‌عنوان مهمان",
    chooseLanguage: "زبان خود را انتخاب کن",

    profile: "پروفایل",
    explorer: "کاوشگر",
    guest: "مهمان",

    signIn: "ورود",
    email: "ایمیل",
    emailDescription:
      "یک کد تأیید امن برای ایمیل شما ارسال خواهد شد.",

    sendCode: "ارسال کد",
    back: "بازگشت",

    codeSent: "ایمیلت را بررسی کن",
    codeDescription:
      "کد ۶ رقمی ارسال‌شده به این ایمیل را وارد کن:",
    verify: "تأیید",
    demoCode:
      "در این نسخه آزمایشی از 123456 استفاده کن",

    continue: "ادامه",
  },
} as const;

function App() {
  const [language, setLanguage] =
    useState<Language>("en");

  const [showWelcome, setShowWelcome] =
    useState(true);

  const [authMode, setAuthMode] =
    useState<AuthMode>("welcome");

  const [email, setEmail] =
    useState("");

  const [code, setCode] =
    useState("");

  const [user, setUser] =
    useState<UserProfile | null>(null);

  const [profileOpen, setProfileOpen] =
    useState(false);

  const [selectedCountry, setSelectedCountry] =
    useState<Country | null>(
      countries.find(
        (country) => country.iso3 === "IRN"
      ) ?? null
    );

  const [search, setSearch] =
    useState("");

  const t = translations[language];

  const isRTL = language === "fa";

  /*
   * Search
   */
  const filteredCountries = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    if (!query) {
      return countries;
    }

    return countries.filter((country) => {
      const values = [
        country.name,
        country.nativeName,
        country.capital,
        country.iso2,
        country.iso3,
        country.region,
      ];

      return values
        .filter(
          (value): value is string =>
            typeof value === "string"
        )
        .some((value) =>
          value
            .toLowerCase()
            .includes(query)
        );
    });
  }, [search]);

  /*
   * Popular countries
   */
  const popularCountries = useMemo(() => {
    const ids = [
      "IRN",
      "USA",
      "TUR",
      "CHN",
      "JPN",
      "FRA",
    ];

    return ids
      .map((id) =>
        countries.find(
          (country) =>
            country.iso3 === id
        )
      )
      .filter(
        (country): country is Country =>
          country !== undefined
      );
  }, []);

  /*
   * Country selection
   */
  const selectCountry = useCallback(
    (country: Country) => {
      setSelectedCountry(country);
    },
    []
  );

  /*
   * Guest login
   */
  const continueAsGuest = useCallback(() => {
    setUser({
      name: t.guest,
      email: "",
      avatar: "G",
    });

    setShowWelcome(false);
    setAuthMode("welcome");
  }, [t.guest]);

  /*
   * Demo Google login
   */
  const continueWithGoogle =
    useCallback(() => {
      setUser({
        name: t.explorer,
        email:
          "google.user@example.com",
        avatar: "G",
      });

      setShowWelcome(false);
      setAuthMode("welcome");
    }, [t.explorer]);

  /*
   * Send email code
   */
  const sendEmailCode =
    useCallback(() => {
      const cleanEmail =
        email.trim();

      if (!cleanEmail) {
        return;
      }

      setEmail(cleanEmail);
      setCode("");
      setAuthMode("code");
    }, [email]);

  /*
   * Verify demo email code
   */
  const verifyEmailCode =
    useCallback(() => {
      const cleanCode =
        code.trim();

      if (cleanCode !== "123456") {
        return;
      }

      const userName =
        email
          .split("@")[0]
          .trim() || t.explorer;

      setUser({
        name: userName,
        email,
        avatar: (
          email.charAt(0) || "U"
        ).toUpperCase(),
      });

      setShowWelcome(false);
      setAuthMode("welcome");
      setCode("");
    }, [
      code,
      email,
      t.explorer,
    ]);

  /*
   * Logout
   */
  const handleLogout =
    useCallback(() => {
      setProfileOpen(false);
      setUser(null);
      setShowWelcome(true);
      setAuthMode("welcome");
      setEmail("");
      setCode("");
    }, []);

  /*
   * RTL / language
   */
  useEffect(() => {
    document.documentElement.dir =
      isRTL ? "rtl" : "ltr";

    document.documentElement.lang =
      language;
  }, [isRTL, language]);

  /*
   * Keyboard shortcut:
   * Escape closes profile panel
   */
  useEffect(() => {
    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (
        event.key === "Escape"
      ) {
        setProfileOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  return (
    <div
      className={`app-shell ${
        isRTL
          ? "rtl-layout"
          : ""
      }`}
      dir={
        isRTL ? "rtl" : "ltr"
      }
    >
      {/* =====================================================
          WELCOME / AUTH
          ===================================================== */}

      {showWelcome && (
        <div className="welcome-overlay">
          <div className="welcome-glow welcome-glow-one" />
          <div className="welcome-glow welcome-glow-two" />

   <div className="welcome-card">

  <div className="welcome-brand">

    <div className="brand-mark large">
      W
    </div>

    <div>
      <div className="brand-name">
        WorldLens
      </div>

      <div className="brand-subtitle">
        Political Atlas
      </div>
    </div>

  </div>
  


  {/* =================================================
      AUTH WELCOME
      ================================================= */}
            {authMode ===
              "welcome" && (
              <>
                <div className="welcome-content">
                  <span className="welcome-eyebrow">
                    {t.globalAtlas}
                  </span>

                  <h1>
                    {t.welcome}
                  </h1>

                  <p>
                    {
                      t.welcomeDescription
                    }
                  </p>
                </div>

                <div className="language-selector">
                  <span>
                    🌐
                  </span>

                  <button
                    type="button"
                    className={
                      language ===
                      "en"
                        ? "selected"
                        : ""
                    }
                    onClick={() =>
                      setLanguage(
                        "en"
                      )
                    }
                  >
                    English
                  </button>

                  <button
                    type="button"
                    className={
                      language ===
                      "fa"
                        ? "selected"
                        : ""
                    }
                    onClick={() =>
                      setLanguage(
                        "fa"
                      )
                    }
                  >
                    فارسی
                  </button>
                </div>

                <div className="auth-buttons">
  <button
    type="button"
    className="auth-button google-button"
    onClick={continueWithGoogle}
  >
    <span className="auth-icon">
      G
    </span>

    {t.continueGoogle}
  </button>

  <button
    type="button"
    className="auth-button email-button"
    onClick={() =>
      setAuthMode("email")
    }
  >
    <span className="auth-icon">
      ✉️
    </span>

    {t.continueEmail}
  </button>

  <button
    type="button"
    className="guest-button"
    onClick={continueAsGuest}
  >
    {t.continueGuest}
  </button>
</div>
             <div className="welcome-footer">
                  {
                    t.chooseLanguage
                  }
                </div>
              </>
            )}

            {/* =================================================
                EMAIL LOGIN
                ================================================= */}

            {authMode ===
              "email" && (
              <div className="auth-screen">
                <button
                  type="button"
                  className="back-button"
                  onClick={() =>
                    setAuthMode(
                      "welcome"
                    )
                  }
                >
                  ← {t.back}
                </button>

                <span className="welcome-eyebrow">
                  {t.signIn}
                </span>

                <h1>
                  {t.email}
                </h1>

                <p>
                  {
                    t.emailDescription
                  }
                </p>

                <div className="email-input-wrap">
                  <span>
                    ✉️
                  </span>

                  <input
                    type="email"
                    value={email}
                    onChange={(
                      event
                    ) =>
                      setEmail(
                        event
                          .target
                          .value
                      )
                    }
                    placeholder="you@example.com"
                    autoFocus
                  />
                </div>

                <button
                  type="button"
                  className="primary-auth-button"
                  onClick={
                    sendEmailCode
                  }
                >
                  {t.sendCode}

                  <span>
                    →
                  </span>
                </button>
              </div>
            )}

            {/* =================================================
                CODE VERIFICATION
                ================================================= */}

            {authMode ===
              "code" && (
              <div className="auth-screen">
                <button
                  type="button"
                  className="back-button"
                  onClick={() =>
                    setAuthMode(
                      "email"
                    )
                  }
                >
                  ← {t.back}
                </button>

                <div className="code-icon">
                  ✉️
                </div>

                <span className="welcome-eyebrow">
                  {t.codeSent}
                </span>

                <h1>
                  {t.signIn}
                </h1>

                <p>
                  {
                    t.codeDescription
                  }

                  <br />

                  <strong>{email}
                  </strong>
                </p>

                <input
                  className="code-input"
                  value={code}
                  onChange={(
                    event
                  ) =>
                    setCode(
                      event.target.value
                        .replace(
                          /\D/g,
                          ""
                        )
                        .slice(
                          0,
                          6
                        )
                    )
                  }
                  placeholder="123456"
                  inputMode="numeric"
                  maxLength={6}
                  autoFocus
                />

                <small className="demo-code">
                  {t.demoCode}
                </small>

                <button
                  type="button"
                  className="primary-auth-button"
                  onClick={
                    verifyEmailCode
                  }
                >
                  {t.verify}

                  <span>
                    ✓
                  </span>
                </button>
              </div>
            )}
          </div>
      </div>

      )}

      {/* =====================================================
          MAIN APPLICATION
          ===================================================== */}

      {!showWelcome && (
        <>
          {/* =================================================
              SIDEBAR
              ================================================= */}

          <aside className="sidebar">
            <div className="brand">
              <div className="brand-mark">
                W
              </div>

              <div>
                <div className="brand-name">
                  WorldLens
                </div>

                <div className="brand-subtitle">
                  Political Atlas
                </div>
              </div>
            </div>

            <nav className="sidebar-nav">
              <button
                type="button"
                className="nav-item active"
              >
                <span>
                  ◉
                </span>

                <span>
                  {t.explore}
                </span>
              </button>

              <button
                type="button"
                className="nav-item"
              >
                <span>
                  ▦
                </span>

                <span>
                  {t.compare}
                </span>
              </button>

              <button
                type="button"
                className="nav-item"
              >
                <span>
                  ⌘
                </span>

                <span>
                  {t.learn}
                </span>
              </button>

              <button
                type="button"
                className="nav-item"
              >
                <span>
                  ✦
                </span>

                <span>
                  {t.aiTutor}
                </span>
              </button>
            </nav>

            <div className="sidebar-section">
              <div className="sidebar-label">
                {t.library}
              </div>

              <button
                type="button"
                className="nav-item"
              >
                <span>
                  ◇
                </span>

                <span>
                  {
                    t.savedCountries
                  }
                </span>
              </button>

              <button
                type="button"
                className="nav-item"
              >
                <span>
                  ◌
                </span>

                <span>
                  {
                    t.learningPaths
                  }
                </span>
              </button>
            </div>

            <div className="sidebar-bottom">
              <button
                type="button"
                className="profile-button"
                onClick={() =>
                  setProfileOpen(
                    (value) =>
                      !value
                  )
                }
              >
                <div className="avatar">
                  {user?.avatar ||
                    "U"}
                </div>

                <div className="profile-text">
                  <strong>
                    {user?.name ||
                      t.explorer}
                  </strong>

                  <span>
                    {user?.email ||
                      t.freeAccount}
                  </span>
                </div>

                <span className="profile-arrow">
                  ›
                </span>
              </button>
            </div>
          </aside>

          {/* =================================================
              MAIN
              ================================================= */}

          <main className="main-content">
            {/* =================================================
                TOP BAR
                ================================================= */}

            <header className="topbar">
              <div>
                <div className="eyebrow">
                  {t.globalAtlas}
                </div>

                <h1>
                  {t.exploreWorld}
                </h1>
              </div>

              <div className="topbar-actions">
                <button
                  type="button"
                  className="icon-button"
                  title={
                    t.notifications
                  }
                  aria-label={
                    t.notifications
                  }
                >
                  ♢
                </button>

                <button
                  type="button"
                  className="language-top-button"
                  onClick={() =>
                    setLanguage(
                      language ===
                        "en"
                        ? "fa"
                        : "en"
                    )
                  }
                >
                  🌐{" "}
                  {language ===
                  "fa"
                    ? "FA"
                    : "EN"}
                </button>

                <button
                  type="button"
                  className="upgrade-button"
                  onClick={() =>
                    setProfileOpen(
                      true
                    )
                  }
                >
                  <span>
                    ✦
                  </span>

                  {
                    t.tryPremium
                  }
                </button>
              </div>
            </header>

            {/* =================================================
                HERO
                ================================================= */}

            <section className="hero-grid">
              {/* MAP */}

              <div className="globe-card">
                <div className="globe-overlay top-left">
                  <span className="status-dot" />

                  {
                    t.liveAtlas
                  }
                </div>

                <div className="globe-overlay top-right">
                  <span>
                    {
                      countries.length
                    }
                  </span>

                  <small>
                    {t.countries}
                  </small>
                </div>

                <WorldMap
                  selectedCountry={
                    selectedCountry
                  }
                  onCountrySelect={
                    selectCountry
                  }
                />

                <div className="globe-caption">
                  <span>
                    {
                      t.interactiveMap
                    }
                  </span>

                  <span>
                    {
                      t.dragZoomExplore
                    }
                  </span>
                </div>
              </div>

              {/* COUNTRY CARD */}

              <div className="country-card">
                {selectedCountry && (
                  <>
                    <div
                      className="country-cover"
                      style={{
                        background: `
                          radial-gradient(
                            circle at 80% 20%,
                            ${selectedCountry.color}55,
                            transparent 35%
                          ),
                          linear-gradient(
                            135deg,
                            #07141a,
                            #102a31 55%,
                            ${selectedCountry.color}33
                          )
                        `,
                      }}
                    >
                      <div className="country-pattern">
                        ◇　◇　◇　◇
                      </div>

                      <div className="country-flag">
                        {
                          selectedCountry.flag
                        }
                      </div>

                      <div className="country-cover-info">
                        <div className="country-region">
                          {
                            selectedCountry.region
                          }
                        </div>

                        <h2>
                          {
                            selectedCountry.name
                          }
                        </h2>

                        {selectedCountry.nativeName && (
                          <p>
                            {
                              selectedCountry.nativeName
                            }
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="country-body">
                      <div className="country-title-row">
                        <div>
                          <span className="mini-label">
                            {
                              t.countryProfile
                            }
                          </span>

                          <h3>
                            {
                              selectedCountry.name
                            }
                          </h3>
                        </div>

                        <button
                          type="button"
                          className="save-button"
                          aria-label="Save country"
                        >
                          ♡
                        </button>
                      </div>

                      <div className="stats-grid">
                        <div className="stat-card">
                          <span>
                            {t.capital}
                          </span>

                          <strong>
                            {
                              selectedCountry.capital
                            }
                          </strong>
                        </div>

                        <div className="stat-card">
                          <span>
                            {t.region}
                          </span>

                          <strong>
                            {
                              selectedCountry.region
                            }
                          </strong>
                        </div>

                        <div className="stat-card">
                          <span>
                            {t.iso}
                          </span>

                          <strong>
                            {
                              selectedCountry.iso3
                            }
                          </strong>
                        </div>

                        <div className="stat-card">
                          <span>
                            {t.coordinates
                            }
                          </span>

                          <strong>
                            {
                              selectedCountry.lat.toFixed(
                                1
                              )
                            }
                            °,{" "}
                            {
                              selectedCountry.lng.toFixed(
                                1
                              )
                            }
                            °
                          </strong>
                        </div>
                      </div>

                      <div className="country-tabs">
                        <button
                          type="button"
                          className="active"
                        >
                          {
                            t.overview
                          }
                        </button>

                        <button type="button">
                          {
                            t.government
                          }
                        </button>

                        <button type="button">
                          {
                            t.history
                          }
                        </button>

                        <button type="button">
                          {
                            t.geography
                          }
                        </button>
                      </div>

                      <div className="overview-box">
                        <div className="overview-icon">
                          ✦
                        </div>

                        <div>
                          <strong>
                            {
                              t.learnAbout
                            }{" "}
                            {
                              selectedCountry.name
                            }
                          </strong>

                          <p>
                            {
                              t.exploreDescription
                            }
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="open-profile"
                      >
                        {
                          t.openProfile
                        }

                        <span>
                          →
                        </span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </section>

            {/* =================================================
                SEARCH
                ================================================= */}

            <section className="search-section">
              <div className="section-heading">
                <div>
                  <span className="mini-label">
                    {t.discover}
                  </span>

                  <h2>
                    {t.findCountry}
                  </h2>
                </div>

                <span className="result-count">
                  {
                    filteredCountries.length
                  }{" "}
                  {t.results}
                </span>
              </div>

              <div className="search-box">
                <span>
                  ⌕
                </span>

                <input
                  value={search}
                  onChange={(
                    event
                  ) =>
                    setSearch(
                      event.target
                        .value
                    )
                  }
                  placeholder={
                    t.searchPlaceholder
                  }
                  aria-label={
                    t.findCountry
                  }
                />

                {search && (
                  <button type="button"
                    onClick={() =>
                      setSearch(
                        ""
                      )
                    }
                    className="clear-search"
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>

              {search && (
                <div className="search-results">
                  {filteredCountries
                    .slice(0, 12)
                    .map(
                      (
                        country
                      ) => (
                        <button
                          type="button"
                          key={
                            country.iso3
                          }
                          className="search-result"
                          onClick={() => {
                            selectCountry(
                              country
                            );
                            setSearch(
                              ""
                            );
                          }}
                        >
                          <span className="result-flag">
                            {
                              country.flag
                            }
                          </span>

                          <span className="result-info">
                            <strong>
                              {
                                country.name
                              }
                            </strong>

                            <small>
                              {
                                country.capital
                              }{" "}
                              ·{" "}
                              {
                                country.region
                              }
                            </small>
                          </span>

                          <span className="result-arrow">
                            →
                          </span>
                        </button>
                      )
                    )}

                  {filteredCountries.length ===
                    0 && (
                    <div className="search-result">
                      <span className="result-info">
                        <strong>
                          No countries
                          found
                        </strong>

                        <small>
                          Try another
                          search term.
                        </small>
                      </span>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* =================================================
                POPULAR COUNTRIES
                ================================================= */}

            <section className="popular-section">
              <div className="section-heading">
                <div>
                  <span className="mini-label">
                    {
                      t.quickAccess
                    }
                  </span>

                  <h2>
                    {
                      t.popularCountries
                    }
                  </h2>
                </div>

                <button
                  type="button"
                  className="text-button"
                >
                  {
                    t.viewAll
                  }{" "}
                  →
                </button>
              </div>

              <div className="country-grid">
                {popularCountries.map(
                  (country) => (
                    <button
                      type="button"
                      key={
                        country.iso3
                      }
                      className={`popular-card ${
                        selectedCountry?.iso3 ===
                        country.iso3
                          ? "selected": ""
                      }`}
                      onClick={() =>
                        selectCountry(
                          country
                        )
                      }
                    >
                      <div
                        className="popular-glow"
                        style={{
                          background:
                            country.color,
                        }}
                      />

                      <div className="popular-flag">
                        {
                          country.flag
                        }
                      </div>

                      <div className="popular-info">
                        <strong>
                          {
                            country.name
                          }
                        </strong>

                        <span>
                          {
                            country.region
                          }
                        </span>
                      </div>

                      <span className="popular-arrow">
                        ↗️
                      </span>
                    </button>
                  )
                )}
              </div>
            </section>

            {/* =================================================
                LEARNING
                ================================================= */}

            <section className="learning-grid">
              <div className="learning-card">
                <div className="learning-icon">
                  ✦
                </div>

                <div className="learning-content">
                  <span className="mini-label">
                    {
                      t.learningPath
                    }
                  </span>

                  <h2>
                    {
                      t.governments
                    }
                  </h2>

                  <p>
                    {
                      t.learningDescription
                    }
                  </p>

                  <div className="progress-row">
                    <div className="progress-bar">
                      <span
                        style={{
                          width:
                            "32%",
                        }}
                      />
                    </div>

                    <span>
                      32%
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="round-arrow"
                  aria-label="Open learning path"
                >
                  →
                </button>
              </div>

              <div className="quiz-card">
                <span className="mini-label">
                  {
                    t.quickQuiz
                  }
                </span>

                <h2>
                  {
                    t.worldKnowledge
                  }
                </h2>

                <p>
                  {
                    t.quizDescription
                  }
                </p>

                <button
                  type="button"
                  className="quiz-button"
                >
                  {
                    t.startQuiz
                  }

                  <span>
                    →
                  </span>
                </button>
              </div>
            </section>
          </main>
        </>
      )}

      {/* =====================================================
          PROFILE PANEL
          ===================================================== */}

      <ProfilePanel
        open={profileOpen}
        onClose={() =>
          setProfileOpen(false)
        }
        user={user}
        language={language}
        onLanguageChange={
          setLanguage
        }
        onLogout={
          handleLogout
        }
      />
    </div>
  );
}

export default App;