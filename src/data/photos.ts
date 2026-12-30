import type { StaticImageData } from "next/image";
import type { Text } from "@/lib/i18n";
import archive from "../../public/images/archive-library.jpg";
import cloisters from "../../public/images/cloisters.jpg";
import collegeTower from "../../public/images/college-tower.jpg";
import libraryAisle from "../../public/images/library-aisle.jpg";
import rotunda from "../../public/images/rotunda.jpg";

export type Photo = {
  src: StaticImageData;
  alt: Text;
  title: string;
  author: string;
  source: string;
};

/** All photographs are CC BY 2.0: the credit shown on /photo-credits must stay. */
export const photos = {
  cloisters: {
    src: cloisters,
    alt: {
      id: "Cahaya matahari menembus lengkungan batu di selasar universitas",
      en: "Sunlight falling through the vaulted stone arches of a university cloister",
    },
    title: "Glasgow Harbour and University",
    author: "Jordanhill School D&T Dept",
    source: "https://www.flickr.com/photos/designandtechnologydepartment/3898918731",
  },
  collegeTower: {
    src: collegeTower,
    alt: {
      id: "Menara batu bergaya gotik di bawah langit biru",
      en: "Gothic stone tower rising above a chapel gable under a pale blue sky",
    },
    title: "dsc_0083.nef",
    author: "ben_osteen",
    source: "https://www.flickr.com/photos/ben_on_the_move/3471879228",
  },
  rotunda: {
    src: rotunda,
    alt: {
      id: "Pilar putih dan kubah gedung universitas di bawah langit biru",
      en: "White columns and dome of a university rotunda against a deep blue sky",
    },
    title: "Rotunda in Fall",
    author: "terren in Virginia",
    source: "https://www.flickr.com/photos/8136496@N05/1849131201",
  },
  archive: {
    src: archive,
    alt: {
      id: "Lorong panjang berisi buku di perpustakaan universitas",
      en: "A long corridor of bound volumes in a university library",
    },
    title: "Wroclaw University Library digitizing rare archival texts",
    author: "j_cadmus",
    source: "https://www.flickr.com/photos/97810305@N08/9401451269",
  },
  libraryAisle: {
    src: libraryAisle,
    alt: {
      id: "Lorong di antara rak buku perpustakaan",
      en: "An aisle between full library shelves leading toward the light",
    },
    title: "14",
    author: "Cofrin Library",
    source: "https://www.flickr.com/photos/cofrin_library/4093454459",
  },
} satisfies Record<string, Photo>;
