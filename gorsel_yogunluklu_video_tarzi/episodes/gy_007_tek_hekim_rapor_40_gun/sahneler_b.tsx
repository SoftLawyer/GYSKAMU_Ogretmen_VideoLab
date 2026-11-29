import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, useScene, shake, lerp } from "../../motor/anim";
import { INK } from "../../motor/art/Person";
import { Art, Check, Speech, Sparkle, M, D } from "../../motor/art/kit";

/** S06: 657 DMK m. 125 & m. 94 — Devamsızlık Ceza Merdiveni */
export const S06Cezalar: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 12, 10);

  const items = [
    { p: p1, y: 195, badge: "1–2 GÜN", title: "Aylıktan Kesme Cezası", sub: "657 SAYILI DMK m.125/C", bg: C.paper, fg: C.espresso, bbg: C.gold },
    { p: p1, y: 405, badge: "3–9 GÜN", title: "Kademe İlerlemesi Durdurma", sub: "657 SAYILI DMK m.125/D", bg: C.coralSoft, fg: C.espresso, bbg: C.coral },
    { p: p2, y: 620, badge: "10 GÜN", title: "Memuriyetten Çekilmiş (Müstafi)", sub: "KESİNTİSİZ 10 GÜN · 657 DMK m.94", bg: C.espresso, fg: C.coral, bbg: C.coral },
  ];

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        {items.map((it) => (
          <g key={it.badge} transform={`translate(486,${it.y}) scale(${it.p})`} opacity={Math.min(1, it.p * 2)}>
            <rect x={-390} y={-76} width={780} height={152} rx={24} fill={it.bg} stroke={INK} strokeWidth={6} />
            <rect x={-360} y={-44} width={158} height={88} rx={16} fill={it.bbg} stroke={INK} strokeWidth={4} />
            <text x={-281} y={11} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} fill={it.bbg === C.gold ? C.espresso : C.cream}>
              {it.badge}
            </text>
            <text x={92} y={-10} textAnchor="middle" fontFamily={D} fontSize={35} fill={it.fg}>{it.title}</text>
            <text x={92} y={36} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={20} fill={it.bg === C.espresso ? C.goldBright : C.muted}>
              {it.sub}
            </text>
          </g>
        ))}
        {p0 > 0.05 && p1 < 0.05 && (
          <text x={486} y={400} textAnchor="middle" fontFamily={D} fontSize={68} fill={C.coral}>
            657 SAYILI DMK SONUÇLARI
          </text>
        )}
      </g>
    </Art>
  );
};

/** S07: EKYS Altın İpucu — Doğrudan Sağlık Kurulu (Heyet) Raporları 40 Gün Limitine Dahil Değildir! */
export const S07EkysIpucu: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(486,150) scale(${p0})`}>
        <rect x={-330} y={-48} width={660} height={96} rx={22} fill={C.goldBright} stroke={INK} strokeWidth={6} />
        <Sparkle x={-275} y={0} s={0.9} />
        <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={28} letterSpacing={3} fill={C.espresso}>
          EKYS ALTIN SINAV İPUCU
        </text>
        <Sparkle x={275} y={0} s={0.9} />
      </g>

      <g transform={`translate(486,360) scale(${p1})`}>
        <rect x={-360} y={-95} width={720} height={190} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
        <text y={-20} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={23} fill={C.muted}>
          40 GÜNLÜK LİMİT KİMİ KAPSAR?
        </text>
        <text y={40} textAnchor="middle" fontFamily={D} fontSize={48} fill={C.espresso}>
          Yalnızca Tek Hekim Raporlarını!
        </text>
      </g>

      {p2 > 0.05 && (
        <g transform={`translate(486,605) scale(${lerp(1.3, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-385} y={-95} width={770} height={190} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
          <Check x={-305} y={0} s={1.35} color={C.goldBright} />
          <text x={38} y={-22} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={2.5} fill={C.goldBright}>
            SAĞLIK KURULU (HEYET) RAPORLARI
          </text>
          <text x={38} y={36} textAnchor="middle" fontFamily={D} fontSize={48} fill={C.cream}>
            40 Gün Limitine Dahil Değil!
          </text>
        </g>
      )}
    </Art>
  );
};

/** S08: Rapor Sınırı Bilançosu */
export const S08Bilanco: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 10, 8);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <text x={486} y={102} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={28} letterSpacing={5} fill={C.rust}>
          RAPOR SINIRI BİLANÇOSU
        </text>

        <g transform={`translate(262,375) scale(${p0})`}>
          <rect x={-200} y={-205} width={400} height={395} rx={30} fill={C.teal} stroke={INK} strokeWidth={7} />
          <text y={-10} textAnchor="middle" fontFamily={D} fontSize={132} fill={C.goldBright}>40</text>
          <text y={56} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} letterSpacing={2} fill={C.cream}>GÜN YILLIK SINIR</text>
          <text y={108} textAnchor="middle" fontFamily={M} fontSize={21} fill={C.tealSoft}>TEK HEKİM TOPLAMI</text>
        </g>

        {p1 > 0.05 && (
          <g transform={`translate(710,375) scale(${p1})`}>
            <rect x={-200} y={-205} width={400} height={395} rx={30} fill={C.coral} stroke={INK} strokeWidth={7} />
            <text y={-10} textAnchor="middle" fontFamily={D} fontSize={88} fill={C.cream}>HEYET</text>
            <text y={56} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} letterSpacing={2} fill={C.cream}>41. GÜN ONAYI</text>
            <text y={108} textAnchor="middle" fontFamily={M} fontSize={21} fill={C.coralSoft}>SAĞLIK KURULU ŞART</text>
          </g>
        )}

        {p2 > 0.05 && (
          <g transform={`translate(486,690) scale(${lerp(1.25, 1, p2)})`}>
            <rect x={-385} y={-46} width={770} height={92} rx={20} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
            <text y={11} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={25} fill={C.goldBright}>
              ONAYSIZ 41. GÜN = ÖZÜRSÜZ DEVAMSIZLIK RİSKİ!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};

/** S09: Kapanış — Açıklamayı Mutlaka Oku + Paylaş & Takip Et (Yorumsuz) */
export const S09Kapanis: React.FC = () => {
  const { frame } = useScene();
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const bounce = Math.sin(frame * 0.45) * 6;

  return (
    <Art bg={C.cream}>
      <Speech x={486} y={185} w={770} h={160} tailX={0} s={p0}>
        <text y={-10} textAnchor="middle" fontFamily={D} fontSize={42} fill={C.espresso}>
          Haklarını ve sınırları bil,
        </text>
        <text y={42} textAnchor="middle" fontFamily={D} fontSize={44} fill={C.teal}>
          mağduriyet yaşama!
        </text>
      </Speech>

      {p1 > 0.05 && (
        <g transform={`translate(486,${405 + bounce * 0.4}) scale(${p1})`}>
          <rect x={-375} y={-64} width={750} height={128} rx={26} fill={C.goldBright} stroke={INK} strokeWidth={6} />
          <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={2.5} fill={C.rust}>
            👇 AÇIKLAMAYI MUTLAKA OKU 👇
          </text>
          <text y={36} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.espresso}>
            Tüm Yönetmelik Maddeleri Aşağıda!
          </text>
        </g>
      )}

      {p2 > 0.05 && (
        <g transform={`translate(486,605) scale(${lerp(1.25, 1, p2)})`}>
          <rect x={-365} y={-72} width={730} height={144} rx={26} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
          <Sparkle x={-310} y={0} s={0.95} />
          <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} fill={C.cream}>
            ✈️ ÖĞRETMEN ARKADAŞINA GÖNDER
          </text>
          <text y={38} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={32} letterSpacing={2.5} fill={C.goldBright}>
            + TAKİP ET · @gyskamu
          </text>
          <Sparkle x={310} y={0} s={0.95} />
        </g>
      )}

      <text x={486} y={755} textAnchor="middle" fontFamily={M} fontSize={18} fill={C.muted}>
        Genel bilgilendirme amaçlıdır · Hastalık Raporları Yönetmeliği m.6 & 657 DMK
      </text>
    </Art>
  );
};
