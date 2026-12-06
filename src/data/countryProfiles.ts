
import type { Country } from "./countries";

export type CountryProfile = {
  iso3: string;

  overview: string;
  officialLanguages: string[];
  currency: string;
  government: string;

  population?: {
    value: number;
    year: number;
    source: string;
  };

  areaKm2?: number;

  cities: {
    name: string;
    description: string;
  }[];

  culture: {
    title: string;
    description: string;
    image?: string;
  }[];

  history: {
    title: string;
    description: string;
    year?: string;
  }[];

  famousPeople: {
    name: string;
    profession: string;
  }[];

  traditionalFood: {
    name: string;
    description: string;
  }[];

  historicalEvents: {
    title: string;
    date: string;
    description: string;
  }[];

  theme: {
    primary: string;
    secondary: string;
    accent: string;
  };
};

export const countryProfiles: Record<
  string,
  CountryProfile
> = {
  IRN: {
    iso3: "IRN",

    overview:
      "Iran is a country in Western Asia with a long history, diverse landscapes, rich literature and distinctive cultural traditions.",

    officialLanguages: ["Persian"],

    currency: "Iranian rial",

    government:
      "Islamic republic",

    cities: [
      {
        name: "Tehran",
        description: "The capital and largest urban center.",
      },
      {
        name: "Isfahan",
        description: "Known for historic architecture and Safavid heritage.",
      },
      {
        name: "Shiraz",
        description: "Known for Persian poetry and historic gardens.",
      },
      {
        name: "Tabriz",
        description: "A historic city in northwestern Iran.",
      },
      {
        name: "Mashhad",
        description: "A major religious and cultural center.",
      },
    ],

    culture: [
      {
        title: "Persian Architecture",
        description: "Historic mosques, gardens, palaces and intricate tilework.",
      },
      {
        title: "Persian Literature",
        description: "A rich literary tradition with celebrated poets.",
      },
      {
        title: "Handicrafts",
        description: "Carpets, miniature painting and traditional crafts.",
      },
      {
        title: "Music",
        description: "Traditional instruments and regional musical styles.",
      },
    ],

    history: [
      {
        title: "Achaemenid Empire",
        description: "An influential ancient Persian empire.",
        year: "550 BCE",
      },
      {
        title: "Sasanian Empire",
        description: "A major Persian empire before the Islamic conquest.",
        year: "224 CE",
      },
      {
        title: "Safavid Dynasty",
        description: "A dynasty that shaped early modern Iranian identity.",
        year: "1501",
      },
    ],

    famousPeople: [
      {
        name: "Rumi",
        profession: "Poet and mystic",
      },
      {
        name: "Hafez",
        profession: "Poet",
      },
      {
        name: "Avicenna",
        profession: "Physician and philosopher",
      },
      {
        name: "Abbas Kiarostami",
        profession: "Film director",
      },
      {
        name: "Maryam Mirzakhani",
        profession: "Mathematician",
      },
    ],

    traditionalFood: [
      {
        name: "Chelo Kebab",
        description: "Rice served with grilled kebab.",
      },
      {
        name: "Ghormeh Sabzi",
        description: "A traditional herb and bean stew.",
      },
      {
        name: "Fesenjan",
        description: "A stew made with walnuts and pomegranate.",
      },
      {
        name: "Ash Reshteh",
        description: "A thick traditional noodle and legume soup.",
      },
    ],

    historicalEvents: [
      {
        title: "Cyrus the Great establishes the Achaemenid Empire",
        date: "550 BCE",
        description: "The beginning of a major ancient Persian empire.",
      },
      {
        title: "Constitutional Revolution",
        date: "1906",
        description: "A major movement for constitutional government.",
      },
      {
        title: "Islamic Revolution",
        date: "1979",
        description: "A major political transformation in Iran.",
      },
    ],

    theme: {
      primary: "#167C55",
      secondary: "#0D3430",
      accent: "#D5AE62",
    },
  },

  USA: {
    iso3: "USA",

    overview:
      "The United States is a country in North America with a federal system, a diverse population and significant global influence.",

    officialLanguages: [
      "No official language at the federal level",
    ],

    currency: "United States dollar",

    government:
      "Federal presidential constitutional republic",

    cities: [
      {
        name: "Washington, D.C.",
        description: "The national capital and seat of federal government.",
      },
      {
        name: "New York City",
        description: "A major global center for finance, culture and media.",
      },
      {
        name: "Los Angeles",
        description: "A major center for film and entertainment.",
      },
      {
        name: "Chicago",
        description: "Known for architecture and industry.",
      },
      {
        name: "San Francisco",
        description: "Known for technology and its coastal setting.",
      },
    ],

    culture: [
      {
        title: "Architecture",
        description: "A wide range of architectural styles and landmarks.",
      },
      {
        title: "Music",
        description: "Important traditions including jazz, blues and rock.",
      },
      {
        title: "Film",
        description: "A major global film and entertainment industry.",
      },
      {
        title: "Food",
        description: "Regional cuisines shaped by many cultures.",
      },
    ],

    history: [
      {
        title: "Declaration of Independence",
        description: "The colonies declared independence from Great Britain.",
        year: "1776",
      },
      {
        title: "U.S. Constitution",
        description: "The framework of the federal government was established.",
        year: "1787",
      },
      {
        title: "Civil Rights Movement",
        description: "A major movement for racial equality and civil rights.",
        year: "1950s–1960s",
      },
    ],

    famousPeople: [
      {
        name: "Abraham Lincoln",
        profession: "President",
      },
      {
        name: "Martin Luther King Jr.",
        profession: "Civil rights leader",
      },
      {
        name: "Amelia Earhart",
        profession: "Aviation pioneer",
      },
      {
        name: "Mark Twain",
        profession: "Writer",
      },
      {
        name: "Katherine Johnson",
        profession: "Mathematician",
      },
    ],

    traditionalFood: [
      {
        name: "Apple Pie",
        description: "A well-known American dessert.",
      },
      {
        name: "Hamburger",
        description: "A widely recognized American food.",
      },
      {
        name: "Gumbo",
        description: "A traditional dish associated with Louisiana.",
      },
      {
        name: "Barbecue",
        description: "A cooking tradition with many regional styles.",
      },
    ],

    historicalEvents: [
      {
        title: "Declaration of Independence",
        date: "1776",
        description: "The United States declared independence.",
      },
      {
        title: "American Civil War",
        date: "1861–1865",
        description: "A war that transformed the country.",
      },
      {
        title: "Civil Rights Act",
        date: "1964",
        description: "A landmark federal civil rights law.",
      },
    ],

    theme: {
      primary: "#24549A",
      secondary: "#14294A",
      accent: "#C94B58",
    },
  },
};

export function getCountryProfile(
  country: Country
): CountryProfile | undefined {
  return countryProfiles[country.iso3];
}
