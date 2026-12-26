import { INFEKSI_CASES } from './infeksi.js';
import { KRONIS_CASES } from './kronis.js';
import { REDFLAG_CASES } from './redflag.js';
import { KIA_KULIT_CASES } from './kiaKulitTht.js';
import { TRAUMA_CASES } from './trauma.js';

export const ALL_CASES = [
  ...INFEKSI_CASES,
  ...KRONIS_CASES,
  ...REDFLAG_CASES,
  ...KIA_KULIT_CASES,
  ...TRAUMA_CASES
];

export const CASE_MAP = Object.fromEntries(ALL_CASES.map((c) => [c.id, c]));

export function getCasesForStoryDay(day) {
  return ALL_CASES.filter((c) => c.storyDay === day);
}

export function getCasesByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return ALL_CASES;
  return ALL_CASES.filter((c) => c.category === categoryId);
}

export const STORY_DAYS = [
  {
    day: 1,
    title: 'Hari 1: Orientasi Jaga Pagi',
    subtitle: 'Kasus umum FKTP & pengenalan alur klinik (ISPA, Dispepsia, Hipertensi, Diare Anak, Konjungtivitis, Anemia Bumil).'
  },
  {
    day: 2,
    title: 'Hari 2: Klinik Makin Ramai',
    subtitle: 'Mulai muncul DBD, Faringitis, DM Tipe 2, Asma, Skabies, Luka Bakar & korban Klitih.'
  },
  {
    day: 3,
    title: 'Hari 3: Shift Siaga & Rujukan',
    subtitle: 'Kasus infeksi berat & gawat darurat: Tifoid, Pneumonia, Gout, DSS, Apendisitis & KLL.'
  },
  {
    day: 4,
    title: 'Hari 4: Ujian Jaga Malam Terpadu',
    subtitle: 'Kombinasi berat: Malaria, TB Paru, Stroke, Kejang Demam Kompleks, PEB, KDRT & Begal!'
  }
];
