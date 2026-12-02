import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, shake, lerp } from "../../motor/anim";
import { Person, INK } from "../../motor/art/Person";
import { Art, Room, Speech, Gavel, Check, Sparkle, Anger, Sweat, M, D } from "../../motor/art/kit";

/** S01: 1 Günlük İş Bırakma Eylemi + Disiplin Cezası Damgası */
export const S01Olay: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 12, 10);

  return (
    <Art>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <Room wall="#EFE6D6" floor="#D8C6A6" floorY={665} stripes>
          {/* Solda Sendika Kararı & Takvim Kartı */}
          <g transform={`translate(325,310) scale(${p0})`}>
            <rect x={-230} y={-205} width={460} height={410} rx={26} fill={C.paper} stroke={INK} strokeWidth={7} />
            <rect x={-230} y={-205} width={460} height={68} rx={20} fill={C.teal} stroke={INK} strokeWidth={5} />
            <text y={-162} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2.5} fill={C.goldBright}>
              SENDİKA YETKİLİ KARARI
            </text>
            <text y={-20} textAnchor="middle" fontFamily={D} fontSize={120} fill={C.espresso}>1 GÜN</text>
            <text y={46} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} letterSpacing={2} fill={C.teal}>
              İŞ BIRAKMA EYLEMİ
            </text>
            <text y={118} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={20} fill={C.muted}>
              ÖZLÜK & EKONOMİK HAK TALEBİ
            </text>
          </g>

          {/* Sağda Öğretmen */}
          <Person
            x={765} y={665} s={0.95 * p0} face={-1}
            top={C.teal} pants="#1F2937" style="cardigan"
            hairStyle="short" glasses mood={p2 > 0.2 ? "shock" : "neutral"}
            armF={[lerp(18, 92, p1), 22]}
            armB={[lerp(18, 60, p2), 18]}
          />
          {p2 > 0.2 && <Sweat x={845} y={330} s={0.95 * p2} />}

          {/* Beat 2: DİSİPLİN CEZASI! Damgası */}
          {p2 > 0.05 && (
            <g transform={`translate(325,575) rotate(-5) scale(${lerp(2.1, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-260} y={-52} width={520} height={104} rx={20} fill={C.coral} stroke={INK} strokeWidth={7} />
              <text y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={36} letterSpacing={3} fill={C.cream}>
                DİSİPLİN CEZASI!
              </text>
            </g>
          )}
        </Room>
      </g>
    </Art>
  );
};

/** S02: Öfkeli Müdür ("Grev hakkı yok!") -> Aylıktan Kesme Cezası (657 m.125) */
export const S02Ceza: React.FC = () => {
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
            x={225} y={665} s={0.94 * p0} face={1}
            top={C.espresso2} pants="#14110F" style="cardigan"
            hairStyle="gray" mustache mood="angry"
            armF={[lerp(18, 96, p1), 16]}
            armB={[18, 14]}
          />
          {p1 > 0.2 && <Anger x={135} y={325} s={0.9 * p1} />}

          <Person
            x={760} y={665} s={0.94 * p0} face={-1}
            top={C.teal} pants="#1F2937" style="cardigan"
            hairStyle="short" glasses mood="sad"
            armF={[22, 20]} armB={[22, 20]}
          />

          {p1 > 0.05 && (
            <Speech x={486} y={205} w={680} h={150} tailX={-175} s={p1}>
              <text y={-14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2.5} fill={C.rust}>
                657 SAYILI DMK · MADDE 125/C
              </text>
              <text y={36} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.coral}>
                “Grev hakkı yok, özürsüz gelmedin!”
              </text>
            </Speech>
          )}

          {p2 > 0.05 && (
            <g transform={`translate(486,495) rotate(-6) scale(${lerp(2.1, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-290} y={-58} width={580} height={116} rx={22} fill={C.coral} stroke={INK} strokeWidth={7} />
              <text y={16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={38} letterSpacing={3.5} fill={C.cream}>
                AYLIKTAN KESME!
              </text>
            </g>
          )}
        </Room>
      </g>
    </Art>
  );
};

/** S03: Dosya AYM (2014/4199) ve Danıştay İDDK (E:2009/1063)'ya Taşındı */
export const S03Basvuru: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(486,155) scale(${p0})`}>
        <rect x={-355} y={-52} width={710} height={104} rx={22} fill={C.paper} stroke={INK} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.muted}>
          “Memur eyleme katılamaz, ceza kalır...”
        </text>
      </g>

      <Person
        x={245} y={640} s={0.92 * p1} face={1}
        top={C.teal} pants="#1F2937" style="cardigan"
        hairStyle="short" glasses mood="grin"
        armF={[lerp(18, 86, p1), 20]}
        armB={[20, 14]}
      />

      {p1 > 0.05 && (
        <g transform={`translate(645,390) scale(${p1})`}>
          <rect x={-245} y={-118} width={490} height={236} rx={26} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
          <text y={-48} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2.5} fill={C.goldBright}>
            YÜKSEK YARGI DOSYASI
          </text>
          <text y={8} textAnchor="middle" fontFamily={D} fontSize={44} fill={C.cream}>
            AYM · 2014/4199
          </text>
          <text y={62} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} fill={C.paperDark}>
            DANIŞTAY İDDK · E:2009/1063
          </text>
        </g>
      )}

      {p2 > 0.05 && (
        <g transform={`translate(486,690) scale(${lerp(1.25, 1, p2)})`}>
          <rect x={-370} y={-44} width={740} height={88} rx={20} fill={C.goldBright} stroke={INK} strokeWidth={6} />
          <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={28} letterSpacing={3} fill={C.espresso}>
            PEKİ YÜKSEK YARGI NE KARAR VERDİ?
          </text>
        </g>
      )}
    </Art>
  );
};

/** S04: Ters Köşe! Yüksek Yargı Cezayı Bozdu — Sendikal Eylem Mazeret Sayılır! */
export const S04Karar: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s1 = useSince(1);
  const sh = shake(s1, 13, 10);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <g transform={`translate(486,185) scale(${p0})`}>
          <Gavel x={0} y={0} s={1.0} r={lerp(-44, 0, p1)} />
        </g>

        {p1 > 0.05 && (
          <g transform={`translate(486,435) scale(${lerp(1.5, 1, p1)})`} opacity={Math.min(1, p1 * 2)}>
            <rect x={-390} y={-105} width={780} height={210} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
            <Check x={-305} y={0} s={1.35} color={C.goldBright} />
            <Sparkle x={315} y={-50} s={0.9} />
            <text x={32} y={-24} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={23} letterSpacing={2.5} fill={C.goldBright}>
              AYM 2014/4199 & İDDK K:2013/1998
            </text>
            <text x={32} y={40} textAnchor="middle" fontFamily={D} fontSize={54} fill={C.cream}>
              CEZA İPTAL EDİLDİ!
            </text>
          </g>
        )}

        {p2 > 0.05 && (
          <g transform={`translate(486,655) scale(${p2})`}>
            <rect x={-415} y={-54} width={830} height={108} rx={22} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
            <text y={-8} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2.5} fill={C.goldBright}>
              ANAYASA m.90 & AİHS m.11 ÖRGÜTLENME ÖZGÜRLÜĞÜ
            </text>
            <text y={32} textAnchor="middle" fontFamily={D} fontSize={32} fill={C.cream}>
              Sendika Kararıyla Eylem Mazeret Sayılır!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};
