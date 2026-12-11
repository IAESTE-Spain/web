import type { ImageKey } from "./images";
import { coconOrganisers } from "./cocon-team";

/**
 * The national pages' slots that are the same in every language: the
 * photos, each resolved by `image` (an upload's id in the CMS seed, the
 * media document in the web fixtures), and the office's address.
 */
export function pageSlots<T>(image: (key: ImageKey) => T) {
  const hero = (key: ImageKey) => ({ hero: { image: image(key) } });
  return {
    home: {
      ...hero("heroHome"),
      audiences: {
        students: { image: image("audienceStudents") },
        companies: { image: image("audienceCompanies") },
        universities: { image: image("audienceUniversities") },
      },
      cta: { image: image("heroCta") },
    },
    about: { ...hero("heroAbout"), whoWeAre: { image: image("section") } },
    students: hero("heroStudents"),
    join: hero("heroJoin"),
    cocon: {
      ...hero("heroCoCon"),
      workshops: { pageImage: image("coconWorkshops") },
      team: {
        members: coconOrganisers.map(({ photo }) =>
          photo ? { photo: image(photo) } : {},
        ),
      },
      policies: {
        pageImage: image("coconWellbeing"),
        contact: { photo: image("coconLaura") },
      },
    },
    companies: hero("heroCompanies"),
    universities: hero("heroUniversities"),
    contact: {
      office: {
        name: "Secretaría General de IAESTE España",
        address:
          "Universitat Politècnica de València, Edificio 8H\nCamino de Vera s/n\n46022 Valencia\n+34 963 699 480",
        latitude: 39.4809,
        longitude: -0.342,
      },
    },
  };
}
