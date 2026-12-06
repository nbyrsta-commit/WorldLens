
type ProfilePanelProps = {
  open: boolean;
  onClose: () => void;
  user: {
    name: string;
    email: string;
    avatar: string;
  } | null;
  language: "en" | "fa";
  onLanguageChange: (language: "en" | "fa") => void;
  onLogout: () => void;
};

const translations = {
  en: {
    profile: "Profile",
    explorer: "World Explorer",
    countriesExplored: "Countries explored",
    lessonsCompleted: "Lessons completed",
    quizScore: "Quiz score",
    savedCountries: "Saved countries",
    settings: "Settings",
    language: "Language",
    english: "English",
    persian: "فارسی",
    signOut: "Sign out",
    close: "Close",
  },
  fa: {
    profile: "پروفایل",
    explorer: "کاوشگر جهان",
    countriesExplored: "کشورهای بررسی‌شده",
    lessonsCompleted: "درس‌های تکمیل‌شده",
    quizScore: "امتیاز آزمون",
    savedCountries: "کشورهای ذخیره‌شده",
    settings: "تنظیمات",
    language: "زبان",
    english: "English",
    persian: "فارسی",
    signOut: "خروج از حساب",
    close: "بستن",
  },
};

export default function ProfilePanel({
  open,
  onClose,
  user,
  language,
  onLanguageChange,
  onLogout,
}: ProfilePanelProps) {
  if (!open) return null;

  const t = translations[language];

  return (
    <div
      className="profile-panel-overlay"
      onClick={onClose}
      role="presentation"
    >
      <aside
        className="profile-panel"
        onClick={(event) => event.stopPropagation()}
        dir={language === "fa" ? "rtl" : "ltr"}
      >
        <div className="profile-panel-header">
          <div>
            <span className="profile-panel-eyebrow">
              {t.profile}
            </span>

            <h2>{t.explorer}</h2>
          </div>

          <button
            className="profile-close-button"
            onClick={onClose}
            aria-label={t.close}
            title={t.close}
          >
            ×
          </button>
        </div>

        <div className="profile-identity">
          <div className="profile-avatar-large">
            {user?.avatar || "W"}
          </div>

          <div className="profile-identity-text">
            <h3>{user?.name || "World Explorer"}</h3>
            <p>{user?.email || "Guest account"}</p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat-card">
            <span className="profile-stat-icon">🌍</span>
            <strong>12</strong>
            <span>{t.countriesExplored}</span>
          </div>

          <div className="profile-stat-card">
            <span className="profile-stat-icon">📚</span>
            <strong>8</strong>
            <span>{t.lessonsCompleted}</span>
          </div>

          <div className="profile-stat-card">
            <span className="profile-stat-icon">🎯</span>
            <strong>86%</strong>
            <span>{t.quizScore}</span>
          </div>

          <div className="profile-stat-card">
            <span className="profile-stat-icon">🔖</span>
            <strong>5</strong>
            <span>{t.savedCountries}</span>
          </div>
        </div>

        <section className="profile-settings-section">
          <div className="profile-section-title">
            <span>⚙️</span>
            <strong>{t.settings}</strong>
          </div>

          <div className="profile-setting-row">
            <div>
              <span className="profile-setting-label">
                {t.language}
              </span>
            </div>

            <div className="profile-language-switch">
              <button
                className={
                  language === "en"
                    ? "profile-language active"
                    : "profile-language"
                }
                onClick={() => onLanguageChange("en")}
              >
                {t.english}
              </button>

              <button
                className={
                  language === "fa"
                    ? "profile-language active"
                    : "profile-language"
                }
                onClick={() => onLanguageChange("fa")}
              >
                {t.persian}
              </button>
            </div>
          </div>
        </section>

        <div className="profile-panel-footer">
          <button className="profile-signout-button" onClick={onLogout}>
            <span>↪</span>
            {t.signOut}
          </button>
        </div>
      </aside>
    </div>
  );
}