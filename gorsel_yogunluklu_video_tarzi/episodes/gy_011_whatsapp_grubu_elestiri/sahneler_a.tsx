import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, shake, lerp } from "../../motor/anim";
import { Person, INK } from "../../motor/art/Person";
import { Art, Room, Speech, Gavel, Check, Sweat, Anger, Sparkle, M, D } from "../../motor/art/kit";

/** S01: WhatsApp Grubu + Ekran Görüntüsü + Disiplin Cezası Damgası */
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
          {/* Solda Telefon / WhatsApp Grubu Kartı */}
          <g transform={`translate(320,320) scale(${p0})`}>
            <rect x={-215} y={-225} width={430} height={450} rx={32} fill={C.paper} stroke={INK} strokeWidth={7} />
            <rect x={-215} y={-225} width={430} height={72} rx={24} fill={C.teal} stroke={INK} strokeWidth={5} />
            <text y={-180} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.goldBright}>
              ÖĞRETMENLER WHATSAPP GRUBU
            </text>
            {/* Mesaj balonları */}
            <rect x={-180} y={-120} width={330} height={72} rx={18} fill={C.cream} stroke={INK} strokeWidth={4} />
            <text x={-15} y={-76} textAnchor="middle" fontFamily={D} fontSize={28} fill={C.espresso}>
              “Yönetim kararları yanlış!”
            </text>
            {p1 > 0.05 && (
              <g transform={`scale(${p1})`}>
                <rect x={-180} y={-20} width={360} height={92} rx={18} fill={C.goldBright} stroke={INK} strokeWidth={5} />
                <text y={18} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={20} fill={C.espresso}>
                  EKRAN GÖRÜNTÜSÜ ALINDI
                </text>
                <text y={50} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={19} fill={C.rust}>
                  İDAREYE TUTANAKLA BİLDİRİLDİ
                </text>
              </g>
            )}
          </g>

          {/* Sağda Öğretmen / Memur */}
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
            <g transform={`translate(320,565) rotate(-5) scale(${lerp(2.0, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-250} y={-50} width={500} height={100} rx={20} fill={C.coral} stroke={INK} strokeWidth={7} />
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

/** S02: 657 m.125/D -> 1 Yıl Kademe Durdurma + Yerel Mahkeme Ret */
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
            armF={[lerp(18, 96, p1), 16]} armB={[18, 14]}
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
                657 SAYILI DMK · MADDE 125/D
              </text>
              <text y={36} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.coral}>
                1 Yıl Kademe İlerlemesini Durdurma!
              </text>
            </Speech>
          )}

          {p2 > 0.05 && (
            <g transform={`translate(486,495) rotate(-5) scale(${lerp(2.0, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-300} y={-54} width={600} height={108} rx={22} fill={C.coral} stroke={INK} strokeWidth={7} />
              <text y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={30} letterSpacing={2} fill={C.cream}>
                YEREL MAHKEME DE REDDETTİ!
              </text>
            </g>
          )}
        </Room>
      </g>
    </Art>
  );
};

/** S03: Temyiz -> Danıştay 12. Daire */
export const S03Temyiz: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(486,165) scale(${p0})`}>
        <rect x={-340} y={-64} width={680} height={128} rx={24} fill={C.paper} stroke={INK} strokeWidth={6} />
        <text y={-10} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.muted}>
          WHATSAPP GRUBU DAVASI
        </text>
        <text y={36} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.espresso}>
          “Ceza Kesinleşti!” Sanılıyordu
        </text>
      </g>

      {p1 > 0.05 && (
        <g transform={`translate(486,390) scale(${p1})`}>
          <rect x={-360} y={-78} width={720} height={156} rx={26} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
          <text y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2.5} fill={C.goldBright}>
            TEMYİZ İNCELEMESİ
          </text>
          <text y={38} textAnchor="middle" fontFamily={D} fontSize={44} fill={C.cream}>
            Danıştay 12. Daire (E:2016/2694)
          </text>
        </g>
      )}

      {p2 > 0.05 && (
        <g transform={`translate(486,605) scale(${lerp(1.4, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-330} y={-64} width={660} height={128} rx={24} fill={C.teal} stroke={INK} strokeWidth={7} />
          <text y={14} textAnchor="middle" fontFamily={D} fontSize={42} fill={C.cream}>
            Yüksek Yargı Ne Karar Verdi?
          </text>
        </g>
      )}
    </Art>
  );
};

/** S04: Danıştay 12. Daire Ret Kararını Bozdu! */
export const S04Karar: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s1 = useSince(1);
  const sh = shake(s1, 13, 10);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <g transform={`translate(486,165) scale(${p0})`}>
          <Gavel x={0} y={0} s={1.35} hit={p1} />
          <Sparkle x={-165} y={-20} s={p0} />
          <Sparkle x={165} y={-20} s={p0} />
        </g>

        {p1 > 0.05 && (
          <g transform={`translate(486,395) scale(${lerp(1.5, 1, p1)})`} opacity={Math.min(1, p1 * 2)}>
            <rect x={-395} y={-95} width={790} height={190} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
            <Check x={-320} y={0} s={1.25} color={C.goldBright} />
            <text x={40} y={-20} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.goldBright}>
              DANIŞTAY 12. DAİRE · K:2019/2648
            </text>
            <text x={40} y={36} textAnchor="middle" fontFamily={D} fontSize={44} fill={C.cream}>
              Ret Kararı BOZULDU!
            </text>
          </g>
        )}

        {p2 > 0.05 && (
          <g transform={`translate(486,620) scale(${p2})`}>
            <rect x={-370} y={-68} width={740} height={136} rx={24} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
            <text y={-10} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2} fill={C.goldBright}>
              10.04.2019 TARİHLİ KARAR
            </text>
            <text y={38} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>
              Cezada Hukuki İsabet Yok!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};
