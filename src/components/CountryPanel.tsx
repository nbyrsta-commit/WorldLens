
import { useState } from "react";

import type { Country } from "../data/countries";
import type { CountryProfile } from "../data/countryProfiles";
import "./CountryPanel.css";

type CountryPanelProps = {
  country: Country;
  profile?: CountryProfile;
  language: "en" | "fa";
};

type TabKey =
  | "overview"
  | "history"
  | "culture"
  | "government"
  | "geography"
  | "economy"
  | "people";

const tabLabels = {
  en: {
    overview: "Overview",
    history: "History",
    culture: "Culture",
    government: "Government",
    geography: "Geography",
    economy: "Economy",
    people: "People",
    capital: "Capital",
    region: "Region",
    language: "Language",
    currency: "Currency",
    about: "About",
    cities: "Top Cities",
    cultureHeritage: "Culture & Heritage",
    historicalHighlights: "Historical Highlights",
    famousPeople: "Famous People",
    traditionalFood: "Traditional Food",
    historicalEvents: "Historical Events",
    noData: "Information for this section is being prepared.",
    population: "Population",
    area: "Area",
    governmentType: "Government",
    coordinates: "Coordinates",
  },

  fa: {
    overview: "نمای کلی",
    history: "تاریخ",
    culture: "فرهنگ",
    government: "حکومت",
    geography: "جغرافیا",
    economy: "اقتصاد",
    people: "مردم",
    capital: "پایتخت",
    region: "منطقه",
    language: "زبان",
    currency: "واحد پول",
    about: "درباره کشور",
    cities: "شهرهای مهم",
    cultureHeritage: "فرهنگ و میراث",
    historicalHighlights: "نکات تاریخی",
    famousPeople: "شخصیت‌های مشهور",
    traditionalFood: "غذاهای سنتی",
    historicalEvents: "رویدادهای تاریخی",
    noData: "اطلاعات این بخش در حال آماده‌سازی است.",
    population: "جمعیت",
    area: "مساحت",
    governmentType: "نوع حکومت",
    coordinates: "مختصات",
  },
};

export default function CountryPanel({
  country,
  profile,
  language,
}: CountryPanelProps) {
  const [activeTab, setActiveTab] =
    useState<TabKey>("overview");

  const labels = tabLabels[language];
  const isRTL = language === "fa";

  const theme = profile?.theme ?? {
    primary: country.color,
    secondary: "#10232b",
    accent: "#D5AE62",
  };

  const tabs: TabKey[] = [
    "overview",
    "history",
    "culture",
    "government",
    "geography",
    "economy",
    "people",
  ];

  const formatNumber = (value: number) =>
    new Intl.NumberFormat(
      language === "fa" ? "fa-IR" : "en-US"
    ).format(value);

  return (
    <article
      className="country-panel"
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        "--country-primary": theme.primary,
        "--country-secondary": theme.secondary,
        "--country-accent": theme.accent,
      } as React.CSSProperties}
    >
      <header className="cp-hero">
        <div className="cp-hero-pattern" />

        <div className="cp-hero-content">
          <div className="cp-country-flag">
            {country.flag}
          </div>

          <span className="cp-region">
            {country.region}
          </span>

          <h2>{country.name}</h2>

          {country.nativeName && (
            <p className="cp-native-name">
              {country.nativeName}
            </p>
          )}

          <span className="cp-iso">
            {country.iso3}
          </span>
        </div>
      </header>

      <div className="cp-content">
        <div className="cp-heading">
          <div>
            <span className="cp-eyebrow">
              WORLD ATLAS
            </span>

            <h3>{country.name}</h3>
          </div>

          <span className="cp-heading-flag">
            {country.flag}
          </span>
        </div>

        <section className="cp-stats">
          <div className="cp-stat">
            <span>{labels.capital}</span>
            <strong>{country.capital}</strong>
          </div>

          <div className="cp-stat">
            <span>{labels.region}</span>
            <strong>{country.region}</strong>
          </div>

          <div className="cp-stat">
            <span>{labels.language}</span>
            <strong>
              {profile?.officialLanguages?.join(", ") || "—"}
            </strong>
          </div>

          <div className="cp-stat">
            <span>{labels.currency}</span>
            <strong>{profile?.currency || "—"}</strong>
          </div>

          {profile?.population && (
            <div className="cp-stat">
              <span>{labels.population}</span>
              <strong>
                {formatNumber(profile.population.value)}
              </strong>
              <small>
                {profile.population.year} · {profile.population.source}
              </small>
            </div>
          )}

          {profile?.areaKm2 && (
            <div className="cp-stat">
              <span>{labels.area}</span>
              <strong>
                {formatNumber(profile.areaKm2)} km²
              </strong>
            </div>
          )}
        </section>

        <nav className="cp-tabs" aria-label="Country sections">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {labels[tab]}
            </button>
          ))}
        </nav>

        {activeTab === "overview" && (
          <div className="cp-tab-content">
            <section className="cp-section">
              <h3>{labels.about}</h3>

              <p>
                {profile?.overview || labels.noData}
              </p>
            </section>

            <section className="cp-section">
              <h3>{labels.cities}</h3>

              {profile?.cities?.length ? (
                <div className="cp-list">
                  {profile.cities.map((city) => (
                    <div
                      className="cp-list-item"
                      key={city.name}
                    >
                      <span className="cp-item-dot" />
                      <div>
                        <strong>{city.name}</strong>
                        <p>{city.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>{labels.noData}</p>
              )}
            </section>

            <section className="cp-section">
              <h3>{labels.cultureHeritage}</h3>

              {profile?.culture?.length ? (
                <div className="cp-content-grid">
                  {profile.culture.map((item) => (
                    <div
                      className="cp-info-card"
                      key={item.title}
                    >
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p>{labels.noData}</p>
              )}
            </section>
          </div>
        )}

        {activeTab === "history" && (
          <section className="cp-section cp-tab-content">
            <h3>{labels.historicalHighlights}</h3>

            {profile?.history?.length ? (
              <div className="cp-list">
                {profile.history.map((item) => (
                  <div
                    className="cp-list-item"
                    key={item.title}
                  >
                    <span className="cp-item-dot" />
                    <div>
                      <strong>{item.title}</strong>
                      {item.year && (
                        <span className="cp-year">
                          {item.year}
                        </span>
                      )}
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>{labels.noData}</p>
            )}
          </section>
        )}

        {activeTab === "culture" && (
          <section className="cp-section cp-tab-content">
            <h3>{labels.cultureHeritage}</h3>

            {profile?.culture?.length ? (
              <div className="cp-content-grid">
                {profile.culture.map((item) => (
                  <div
                    className="cp-info-card"
                    key={item.title}
                  >
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p>{labels.noData}</p>
            )}

            <h3 className="cp-subheading">
              {labels.traditionalFood}
            </h3>

            {profile?.traditionalFood?.length ? (
              <div className="cp-list">
                {profile.traditionalFood.map((food) => (
                  <div
                    className="cp-list-item"
                    key={food.name}
                  >
                    <span className="cp-item-dot" />
                    <div>
                      <strong>{food.name}</strong>
                      <p>{food.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>{labels.noData}</p>
            )}
          </section>
        )}

        {activeTab === "government" && (
          <section className="cp-section cp-tab-content">
            <h3>{labels.governmentType}</h3>
            <p>
              {profile?.government || labels.noData}
            </p>
          </section>
        )}

        {activeTab === "geography" && (
          <section className="cp-section cp-tab-content">
            <h3>{labels.geography}</h3>

            <div className="cp-info-card">
              <strong>{labels.region}</strong>
              <p>{country.region}</p>
            </div>

            <div className="cp-info-card">
              <strong>{labels.area}</strong>
              <p>
                {profile?.areaKm2
                  ? `${formatNumber(profile.areaKm2)} km²`
                  : labels.noData}
              </p>
            </div>

            <div className="cp-info-card">
              <strong>{labels.coordinates}</strong>
              <p>
                {country.lat.toFixed(2)}°,{" "}
                {country.lng.toFixed(2)}°
              </p>
            </div>
          </section>
        )}

        {activeTab === "economy" && (
          <section className="cp-section cp-tab-content">
            <h3>{labels.economy}</h3>

            <div className="cp-info-card">
              <strong>{labels.currency}</strong>
              <p>{profile?.currency || labels.noData}</p>
            </div>

            <p>{labels.noData}</p>
          </section>
        )}

        {activeTab === "people" && (
          <section className="cp-section cp-tab-content">
            <h3>{labels.famousPeople}</h3>

            {profile?.famousPeople?.length ? (
              <div className="cp-list">
                {profile.famousPeople.map((person) => (
                  <div
                    className="cp-list-item"
                    key={person.name}
                  >
                    <span className="cp-item-dot" />
                    <div>
                      <strong>{person.name}</strong>
                      <p>{person.profession}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>{labels.noData}</p>
            )}

            <h3 className="cp-subheading">
              {labels.historicalEvents}
            </h3>

            {profile?.historicalEvents?.length ? (
              <div className="cp-list">
                {profile.historicalEvents.map((event) => (
                  <div
                    className="cp-list-item"
                    key={`${event.title}-${event.date}`}
                  >
                    <span className="cp-item-dot" />
                    <div>
                      <strong>{event.title}</strong>
                      <span className="cp-year">
                        {event.date}
                      </span>
                      <p>{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>{labels.noData}</p>
            )}
          </section>
        )}
      </div>
    </article>
  );
}
