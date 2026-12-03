import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, shake, lerp } from "../../motor/anim";
import { Person, INK } from "../../motor/art/Person";
import { Art, Room, Speech, Gavel, Cross, Sweat, Sparkle, M, D } from "../../motor/art/kit";

/** S01: Nöbetçi Öğretmen + Boş Ders Sınıfı + Ek Ders Sorusu */
export const S01Olay: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art>
      <Room wall="#EFE6D6" floor="#D8C6A6" floorY={665} stripes>
        {/* Sınıf Tahtası & Nöbetçi Kartı */}
        <g transform={`translate(325,295) scale(${p0})`}>
          <rect x={-240} y={-195} width={480} height={390} rx={24} fill={C.teal} stroke={INK} strokeWidth={7} />
          <rect x={-215} y={-170} width={430} height={58} rx={14} fill={C.espresso} stroke={C.goldBright} strokeWidth={4} />
          <text y={-133} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2.5} fill={C.goldBright}>
            NÖBET GÜNÜ · BOŞ DERS
          </text>
          <text y={-12} textAnchor="middle" fontFamily={D} fontSize={74} fill={C.cream}>BOŞ DERS</text>
          <text y={48} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={1.5} fill={C.goldBright}>
            BRANŞ ÖĞRETMENİ RAPORLU
          </text>
          {p1 > 0.05 && (
            <g transform={`scale(${p1})`}>
              <rect x={-205} y={84} width={410} height={68} rx={16} fill={C.paper} stroke={INK} strokeWidth={5} />
              <text y={125} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={18} fill={C.espresso}>
                SINIFTA DUR + KENDİ DERSİNİ ANLAT
              </text>
            </g>
          )}
        </g>

        {/* Sağda Nöbetçi Öğretmen */}
        <Person
          x={765} y={665} s={0.95 * p0} face={-1}
          top={C.teal} pants="#1F2937" style="cardigan"
          hairStyle="short" glasses mood={p2 > 0.2 ? "shock" : "neutral"}
          armF={[lerp(18, 92, p1), 22]}
          armB={[lerp(18, 52, p2), 18]}
        />

        {/* Beat 2: Ek Ders Soru Rozeti */}
        {p2 > 0.05 && (
          <g transform={`translate(325,570) rotate(-4) scale(${lerp(1.9, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
            <rect x={-245} y={-50} width={490} height={100} rx={20} fill={C.gold} stroke={INK} strokeWidth={7} />
            <text y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={32} letterSpacing={2} fill={C.espresso}>
              EK DERS ÜCRETİ VAR MI?
            </text>
          </g>
        )}
      </Room>
    </Art>
  );
};

/** S02: Sosyal Bilgiler Öğretmeni Boş Müzik Dersinde Kendi Dersini İşledi -> İlçe Reddetti */
export const S02Basvuru: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 12, 10);

  return (
    <Art>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <Room wall="#EFE6D6" floor="#D8C6A6" floorY={665} stripes>
          <Person
            x={235} y={665} s={0.94 * p0} face={1}
            top={C.teal} pants="#1F2937" style="cardigan"
            hairStyle="short" glasses mood={p2 > 0.2 ? "sad" : "neutral"}
            armF={[lerp(18, 76, p1), 20]}
            armB={[18, 18]}
          />
          {p2 > 0.2 && <Sweat x={155} y={335} s={0.9 * p2} />}

          {/* Sağda Dilekçe / Ek Ders Talep Formu */}
          <g transform={`translate(665,335) scale(${p0})`}>
            <rect x={-225} y={-220} width={450} height={440} rx={26} fill={C.paper} stroke={INK} strokeWidth={7} />
            <rect x={-225} y={-220} width={450} height={66} rx={20} fill={C.espresso} stroke={INK} strokeWidth={5} />
            <text y={-178} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.goldBright}>
              TRABZON · ORTAHİSAR
            </text>
            <text y={-78} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.muted}>
              Nöbetçi Sosyal Bilgiler Öğretmeni
            </text>
            {p1 > 0.05 && (
              <g opacity={Math.min(1, p1 * 2)}>
                <rect x={-190} y={-35} width={380} height={110} rx={16} fill={C.cream} stroke={INK} strokeWidth={4} />
                <text y={10} textAnchor="middle" fontFamily={D} fontSize={32} fill={C.espresso}>
                  Boş Müzik Dersinde
                </text>
                <text y={52} textAnchor="middle" fontFamily={D} fontSize={34} fill={C.teal}>
                  Kendi Dersini İşledi
                </text>
              </g>
            )}
            <text y={145} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} fill={C.rust}>
              EK DERS ÜCRETİ TALEBİ
            </text>
          </g>

          {/* Beat 2: REDDEDİLDİ Damgası */}
          {p2 > 0.05 && (
            <g transform={`translate(665,545) rotate(-7) scale(${lerp(2.1, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-215} y={-48} width={430} height={96} rx={18} fill={C.coral} stroke={INK} strokeWidth={7} />
              <text y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={38} letterSpacing={4} fill={C.cream}>
                REDDEDİLDİ!
              </text>
            </g>
          )}
        </Room>
      </g>
    </Art>
  );
};

/** S03: Sendika Konuyu Danıştay'a Taşıdı (Eksik Düzenleme İddiası) */
export const S03Dava: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      {/* Üstte Danıştay Başlık */}
      <g transform={`translate(486,145) scale(${p0})`}>
        <rect x={-330} y={-50} width={660} height={100} rx={24} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={30} letterSpacing={3.5} fill={C.goldBright}>
          DANIŞTAY’DA İPTAL DAVASI
        </text>
      </g>

      {/* Sendika Başvurusu Balonu */}
      {p1 > 0.05 && (
        <Speech x={486} y={375} w={780} h={190} tailX={0} s={p1}>
          <text y={-28} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2} fill={C.muted}>
            2006/11350 SAYILI EK DERS KARARI
          </text>
          <text y={28} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.espresso}>
            “Boş derse giren nöbetçiye ödeme yok!”
          </text>
        </Speech>
      )}

      {/* Beat 2: Eksik Düzenleme İptal İstemi */}
      {p2 > 0.05 && (
        <g transform={`translate(486,615) scale(${lerp(1.4, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-370} y={-72} width={740} height={144} rx={24} fill={C.teal} stroke={INK} strokeWidth={7} />
          <text y={-10} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2.5} fill={C.goldBright}>
            SENDİKA TALEBİ
          </text>
          <text y={38} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>
            “Bu Eksik Düzenleme İptal Edilsin!”
          </text>
        </g>
      )}
    </Art>
  );
};

/** S04: Danıştay 12. Daire Oybirliğiyle Reddetti + İDDK Onadı */
export const S04Karar: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s1 = useSince(1);
  const sh = shake(s1, 13, 10);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        {/* Gavel */}
        <g transform={`translate(486,165) scale(${p0})`}>
          <Gavel x={0} y={0} s={1.35} hit={p1} />
          <Sparkle x={-165} y={-20} s={p0} />
          <Sparkle x={165} y={-20} s={p0} />
        </g>

        {/* Beat 1: DAVANIN REDDİNE */}
        {p1 > 0.05 && (
          <g transform={`translate(486,395) scale(${lerp(1.5, 1, p1)})`} opacity={Math.min(1, p1 * 2)}>
            <rect x={-405} y={-95} width={810} height={190} rx={28} fill={C.coral} stroke={INK} strokeWidth={7} />
            <Cross x={-335} y={0} s={1.2} color={C.cream} />
            <text x={45} y={-22} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={20} letterSpacing={2} fill={C.goldBright}>
              DANIŞTAY 12. DAİRE · E:2020/2122 K:2023/628
            </text>
            <text x={45} y={36} textAnchor="middle" fontFamily={D} fontSize={42} fill={C.cream}>
              Oybirliğiyle DAVANIN REDDİNE!
            </text>
          </g>
        )}

        {/* Beat 2: İDDK Onadı */}
        {p2 > 0.05 && (
          <g transform={`translate(486,625) scale(${p2})`}>
            <rect x={-360} y={-68} width={720} height={136} rx={24} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
            <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2} fill={C.goldBright}>
              DANIŞTAY İDDK · E:2023/2905, K:2025/18
            </text>
            <text y={36} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.cream}>
              Üst Kurul da Ret Kararını Onadı
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};
