// OTOMATİK ÜRETİLDİ — araclar/kaydet.py. Elle düzenleme.
import type { Episode, Timeline } from "./types";
import type React from "react";
import ep0 from "../episodes/gy_001_mazeret_izni/episode.json";
import tl0 from "../episodes/gy_001_mazeret_izni/timeline.json";
import { art as art0 } from "../episodes/gy_001_mazeret_izni/art";
import ep1 from "../episodes/gy_002_ogretmenler_gunu/episode.json";
import tl1 from "../episodes/gy_002_ogretmenler_gunu/timeline.json";
import { art as art1 } from "../episodes/gy_002_ogretmenler_gunu/art";
import ep2 from "../episodes/gy_003_ders_programi_mobbing/episode.json";
import tl2 from "../episodes/gy_003_ders_programi_mobbing/timeline.json";
import { art as art2 } from "../episodes/gy_003_ders_programi_mobbing/art";
import ep3 from "../episodes/gy_004_uc_ay_tatil_efsanesi/episode.json";
import tl3 from "../episodes/gy_004_uc_ay_tatil_efsanesi/timeline.json";
import { art as art3 } from "../episodes/gy_004_uc_ay_tatil_efsanesi/art";
import ep4 from "../episodes/gy_005_sinifta_kamera_mobbing/episode.json";
import tl4 from "../episodes/gy_005_sinifta_kamera_mobbing/timeline.json";
import { art as art4 } from "../episodes/gy_005_sinifta_kamera_mobbing/art";
import ep5 from "../episodes/gy_006_kariyer_basamaklari_maas_farki/episode.json";
import tl5 from "../episodes/gy_006_kariyer_basamaklari_maas_farki/timeline.json";
import { art as art5 } from "../episodes/gy_006_kariyer_basamaklari_maas_farki/art";
import ep6 from "../episodes/gy_007_tek_hekim_rapor_40_gun/episode.json";
import tl6 from "../episodes/gy_007_tek_hekim_rapor_40_gun/timeline.json";
import { art as art6 } from "../episodes/gy_007_tek_hekim_rapor_40_gun/art";
import ep7 from "../episodes/gy_008_instagram_tatil_fotografi_ceza/episode.json";
import tl7 from "../episodes/gy_008_instagram_tatil_fotografi_ceza/timeline.json";
import { art as art7 } from "../episodes/gy_008_instagram_tatil_fotografi_ceza/art";
import ep8 from "../episodes/gy_009_sendikal_eylem_disiplin_cezasi/episode.json";
import tl8 from "../episodes/gy_009_sendikal_eylem_disiplin_cezasi/timeline.json";
import { art as art8 } from "../episodes/gy_009_sendikal_eylem_disiplin_cezasi/art";
import ep9 from "../episodes/gy_010_nobetci_ogretmen_bos_ders/episode.json";
import tl9 from "../episodes/gy_010_nobetci_ogretmen_bos_ders/timeline.json";
import { art as art9 } from "../episodes/gy_010_nobetci_ogretmen_bos_ders/art";
import ep10 from "../episodes/gy_011_whatsapp_grubu_elestiri/episode.json";
import tl10 from "../episodes/gy_011_whatsapp_grubu_elestiri/timeline.json";
import { art as art10 } from "../episodes/gy_011_whatsapp_grubu_elestiri/art";
import ep11 from "../episodes/gy_012_veli_ev_ziyareti/episode.json";
import tl11 from "../episodes/gy_012_veli_ev_ziyareti/timeline.json";
import { art as art11 } from "../episodes/gy_012_veli_ev_ziyareti/art";
import ep12 from "../episodes/gy_013_anket_ve_eba_gorevleri/episode.json";
import tl12 from "../episodes/gy_013_anket_ve_eba_gorevleri/timeline.json";
import { art as art12 } from "../episodes/gy_013_anket_ve_eba_gorevleri/art";
import ep13 from "../episodes/gy_014_hafta_sonu_veli_toplantisi/episode.json";
import tl13 from "../episodes/gy_014_hafta_sonu_veli_toplantisi/timeline.json";
import { art as art13 } from "../episodes/gy_014_hafta_sonu_veli_toplantisi/art";
export const EPISODES: { id: string; ep: Episode; tl: Timeline; art: Record<string, React.FC> }[] = [
  { id: "gy-001", ep: ep0 as Episode, tl: tl0 as unknown as Timeline, art: art0 as Record<string, React.FC> },
  { id: "gy-002", ep: ep1 as Episode, tl: tl1 as unknown as Timeline, art: art1 as Record<string, React.FC> },
  { id: "gy-003", ep: ep2 as Episode, tl: tl2 as unknown as Timeline, art: art2 as Record<string, React.FC> },
  { id: "gy-004", ep: ep3 as Episode, tl: tl3 as unknown as Timeline, art: art3 as Record<string, React.FC> },
  { id: "gy-005", ep: ep4 as Episode, tl: tl4 as unknown as Timeline, art: art4 as Record<string, React.FC> },
  { id: "gy-006", ep: ep5 as Episode, tl: tl5 as unknown as Timeline, art: art5 as Record<string, React.FC> },
  { id: "gy-007", ep: ep6 as Episode, tl: tl6 as unknown as Timeline, art: art6 as Record<string, React.FC> },
  { id: "gy-008", ep: ep7 as Episode, tl: tl7 as unknown as Timeline, art: art7 as Record<string, React.FC> },
  { id: "gy-009", ep: ep8 as Episode, tl: tl8 as unknown as Timeline, art: art8 as Record<string, React.FC> },
  { id: "gy-010", ep: ep9 as Episode, tl: tl9 as unknown as Timeline, art: art9 as Record<string, React.FC> },
  { id: "gy-011", ep: ep10 as Episode, tl: tl10 as unknown as Timeline, art: art10 as Record<string, React.FC> },
  { id: "gy-012", ep: ep11 as Episode, tl: tl11 as unknown as Timeline, art: art11 as Record<string, React.FC> },
  { id: "gy-013", ep: ep12 as Episode, tl: tl12 as unknown as Timeline, art: art12 as Record<string, React.FC> },
  { id: "gy-014", ep: ep13 as Episode, tl: tl13 as unknown as Timeline, art: art13 as Record<string, React.FC> },
];
