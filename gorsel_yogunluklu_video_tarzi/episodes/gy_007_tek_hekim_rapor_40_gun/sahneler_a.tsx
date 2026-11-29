import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, shake, lerp } from "../../motor/anim";
import { Person, INK } from "../../motor/art/Person";
import { Art, Room, Check, Cross, Sparkle, Sweat, M, D } from "../../motor/art/kit";

/** S01: 40 -> 41 Gün Rapor Sayacı + Şaşkın Öğretmen + RAPOR GEÇERSİZ Damgası */
export const S01Kanca: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s1 = useSince(1);
  const sh = shake(s1, 12, 10);

  return (
    <Art>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <Room wall="#EFE6D6" floor="#D8C6A6" floorY={665} stripes>
          {/* Solda büyük rapor sayacı kartı */}
          <g transform={`translate(340,315) scale(${p0})`}>
            <rect x={-255} y={-205} width={510} height={410} rx={28} fill={C.paper} stroke={INK} strokeWidth={7} />
            <rect x={-255} y={-205} width={510} height={74} rx={22} fill={C.espresso} stroke={INK} strokeWidth={6} />
            <text y={-158} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={3} fill={C.goldBright}>
              YILLIK TEK HEKİM RAPORU
            </text>
            <text y={18} textAnchor="middle" fontFamily={D} fontSize={148} fill={p1 > 0.2 ? C.coral : C.teal}>
              {p1 > 0.2 ? "41" : "40"}
            </text>
            <text y={86} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={28} letterSpacing={3} fill={C.espresso}>
              GÜN TOPLAM
            </text>
            <text y={142} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} fill={C.coral}>
              {p1 > 0.2 ? "LİMİT AŞILDI! (+1 GÜN)" : "YILLIK ÜST SINIR"}
            </text>
          </g>

          {/* Sağda şaşkın öğretmen (iki kollu) */}
          <Person
            x={770} y={665} s={0.95 * p0} face={-1}
            top={C.teal} pants="#1F2937" style="cardigan"
            hairStyle="short" glasses mood={p1 > 0.2 ? "shock" : "worry"}
            armF={[lerp(18, 92, p1), 22]}
            armB={[lerp(18, 65, p2), 18]}
          />
          {p1 > 0.2 && <Sweat x={850} y={330} s={0.95 * p1} />}

          {/* Beat 2: RAPOR GEÇERSİZ! Damgası */}
          {p2 > 0.05 && (
            <g transform={`translate(340,570) rotate(-5) scale(${lerp(2.0, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-265} y={-52} width={530} height={104} rx={20} fill={C.coral} stroke={INK} strokeWidth={7} />
              <text y={15} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={38} letterSpacing={4} fill={C.cream}>
                RAPOR GEÇERSİZ!
              </text>
            </g>
          )}
        </Room>
      </g>
    </Art>
  );
};

/** S02: Tek Seferde 10 + 10 Gün Kuralı */
export const S02OnGun: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <text x={486} y={96} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} letterSpacing={4} fill={C.rust}>
        HASTALIK RAPORLARI YÖNETMELİĞİ m.6/1
      </text>

      {/* Sol Kutu: İlk Rapor 10 Gün */}
      <g transform={`translate(250,340) scale(${p1})`} opacity={Math.min(1, p1 * 2)}>
        <rect x={-185} y={-150} width={370} height={300} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
        <text y={-62} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={23} fill={C.goldBright}>TEK DEFADA</text>
        <text y={34} textAnchor="middle" fontFamily={D} fontSize={122} fill={C.cream}>10</text>
        <text y={96} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} fill={C.tealSoft}>EN FAZLA GÜN</text>
      </g>

      {/* Artı işareti */}
      {p2 > 0.05 && (
        <text x={486} y={365} textAnchor="middle" fontFamily={D} fontSize={92} fill={C.espresso} opacity={p2}>
          +
        </text>
      )}

      {/* Sağ Kutu: Kontrol Muayenesi +10 Gün */}
      {p2 > 0.05 && (
        <g transform={`translate(722,340) scale(${p2})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-185} y={-150} width={370} height={300} rx={28} fill={C.espresso} stroke={C.goldBright} strokeWidth={7} />
          <text y={-62} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={23} fill={C.goldBright}>KONTROL İLE</text>
          <text y={34} textAnchor="middle" fontFamily={D} fontSize={122} fill={C.goldBright}>+10</text>
          <text y={96} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} fill={C.cream}>UZATMA HAKKI</text>
        </g>
      )}

      {/* Alt Özet */}
      <g transform={`translate(486,620) scale(${p0})`}>
        <rect x={-380} y={-58} width={760} height={116} rx={24} fill={C.paper} stroke={INK} strokeWidth={6} />
        <text y={-6} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2.5} fill={C.muted}>
          TEK HEKİM TEK SEFERDE ÜST SINIR
        </text>
        <text y={40} textAnchor="middle" fontFamily={D} fontSize={44} fill={C.espresso}>
          10 Gün + Kontrol 10 Gün = En Fazla 20 Gün
        </text>
      </g>
    </Art>
  );
};

/** S03: Bir Takvim Yılında 40 Gün Tavanı (Ocak-Aralık Dolum Barı) */
export const S03KirkGun: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 11, 9);
  const fillW = lerp(40, 680, p1);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <g transform={`translate(486,155) scale(${p0})`}>
          <rect x={-360} y={-48} width={720} height={96} rx={22} fill={C.espresso} stroke={C.gold} strokeWidth={5} />
          <text y={13} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={27} letterSpacing={3} fill={C.goldBright}>
            1 TAKVİM YILI (OCAK – ARALIK)
          </text>
        </g>

        {/* İlerleme Barı */}
        <g transform={`translate(486,365) scale(${p0})`}>
          <rect x={-360} y={-68} width={720} height={136} rx={28} fill={C.paper} stroke={INK} strokeWidth={7} />
          <rect x={-340} y={-48} width={fillW} height={96} rx={18} fill={p2 > 0.2 ? C.coral : C.teal} />
          <text y={22} textAnchor="middle" fontFamily={D} fontSize={72} fill={C.cream}>
            40 GÜN TAVAN!
          </text>
        </g>

        {/* Alt Uyarı Bandı */}
        {p2 > 0.05 && (
          <g transform={`translate(486,595) scale(${lerp(1.35, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
            <rect x={-385} y={-74} width={770} height={148} rx={26} fill={C.coral} stroke={INK} strokeWidth={7} />
            <text y={-14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={3} fill={C.goldBright}>
              AİLE HEKİMİ + HASTANE TEK HEKİM TOPLAMI
            </text>
            <text y={42} textAnchor="middle" fontFamily={D} fontSize={48} fill={C.cream}>
              40 GÜNÜ KESİNLİKLE GEÇEMEZ!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};

/** S04: 41. Günde Tek Hekim Raporu Geçersiz -> Resmî Sağlık Kurulu (Heyet) Onayı Şart! */
export const S04HeyetOnayi: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s1 = useSince(1);
  const sh = shake(s1, 12, 10);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        {/* Üst Kart: 41. Gün Tek Hekim Raporu -> Çarpı */}
        <g transform={`translate(486,230) scale(${p0})`}>
          <rect x={-360} y={-110} width={720} height={220} rx={26} fill={C.coralSoft} stroke={C.coral} strokeWidth={7} />
          <text y={-34} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={3} fill={C.coral}>
            41. GÜN VE SONRASI
          </text>
          <text y={26} textAnchor="middle" fontFamily={D} fontSize={48} fill={C.espresso}>
            Tek Hekim Raporu Geçersiz!
          </text>
          {p1 > 0.05 && <Cross x={300} y={-70} s={1.3 * p1} />}
        </g>

        {/* Alt Kart: Resmî Sağlık Kurulu Onayı Şart */}
        {p2 > 0.05 && (
          <g transform={`translate(486,555) scale(${lerp(1.35, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
            <rect x={-380} y={-115} width={760} height={230} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
            <Check x={-305} y={0} s={1.35} color={C.goldBright} />
            <text x={36} y={-32} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={3} fill={C.goldBright}>
              YÖNETMELİK m.6/6 ZORUNLULUĞU
            </text>
            <text x={36} y={26} textAnchor="middle" fontFamily={D} fontSize={48} fill={C.cream}>
              Resmî Sağlık Kurulu Onayı!
            </text>
            <text x={36} y={76} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} fill={C.tealSoft}>
              HEYET VERMELİ VEYA ONAYLAMALI
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};

/** S05: Onaylatmazsan Ne Olur? — Göreve Çağrı & Özürsüz Devamsızlık */
export const S05Devamsizlik: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 11, 9);

  return (
    <Art>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <Room wall="#EFE6D6" floor="#D8C6A6" floorY={665} stripes>
          {/* Solda Müdür Göreve Davet Yazısı Uzatıyor */}
          <Person
            x={230} y={665} s={0.94 * p0} face={1}
            top={C.espresso2} pants="#14110F" style="cardigan"
            hairStyle="gray" mustache mood="angry"
            armF={[lerp(18, 92, p1), 16]}
            armB={[18, 14]}
          />

          {/* Sağda Öğretmen */}
          <Person
            x={755} y={665} s={0.94 * p0} face={-1}
            top={C.teal} pants="#1F2937" style="cardigan"
            hairStyle="short" glasses mood="shock"
            armF={[lerp(18, 72, p2), 20]}
            armB={[18, 14]}
          />

          {/* Üstte Göreve Çağrı Kartı */}
          {p1 > 0.05 && (
            <g transform={`translate(486,210) scale(${p1})`}>
              <rect x={-320} y={-85} width={640} height={170} rx={24} fill={C.paper} stroke={INK} strokeWidth={6} />
              <text y={-18} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={23} letterSpacing={3} fill={C.rust}>
                ONAYSIZ 41. GÜN RAPORU
              </text>
              <text y={36} textAnchor="middle" fontFamily={D} fontSize={44} fill={C.espresso}>
                İzne Çevrilmez · Göreve Çağrılırsın!
              </text>
            </g>
          )}

          {/* Beat 2: ÖZÜRSÜZ DEVAMSIZLIK Damgası */}
          {p2 > 0.05 && (
            <g transform={`translate(486,490) rotate(-6) scale(${lerp(2.0, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-305} y={-58} width={610} height={116} rx={22} fill={C.coral} stroke={INK} strokeWidth={7} />
              <text y={16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={40} letterSpacing={4} fill={C.cream}>
                ÖZÜRSÜZ DEVAMSIZLIK!
              </text>
            </g>
          )}
        </Room>
      </g>
    </Art>
  );
};
