const LANG = "en";

export const apiRoute = {
  characters: {
    all: `/characters/${LANG}`,
    byId: (id: string | number) => `/characters/${LANG}/${id}`,
    byCrew: (crewId: string | number) => `/characters/${LANG}/crew/${crewId}`,
    search: `/characters/${LANG}/search`,
  },
  crews: {
    all: `/crews/${LANG}`,
    byId: (id: string | number) => `/crews/${LANG}/${id}`,
    yonko: `/crews/${LANG}/yonko`,
  },
  fruits: {
    all: `/fruits/${LANG}`,
  },
  boats: {
    all: `/boats/${LANG}`,
    byCrew: (crewId: string | number) => `/boats/${LANG}/crew/${crewId}`,
  },
  hakis: {
    byCharacter: (characterId: string | number) =>
      `/hakis/${LANG}/character/${characterId}`,
  },
} as const;
