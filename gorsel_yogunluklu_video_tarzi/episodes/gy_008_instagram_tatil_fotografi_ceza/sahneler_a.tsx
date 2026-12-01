import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, shake, lerp } from "../../motor/anim";
import { Person, INK } from "../../motor/art/Person";
import { Art, Room, Speech, Gavel, Check, Sparkle, Anger, Sweat, M, D } from "../../motor/art/kit";

/** S01: Sahilde Tatil Fotoğrafı Paylaşan Öğretmen -> SORUŞTURMA AÇILDI! */
export const S01Olay: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 13, 10);

  return (
    <Art>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <Room wall="#EFE6D6" floor="#D8C6A6" floorY={665} stripes>
          {/* Solda Instagram Tatil Gönderisi Kartı */}
          <g transform={`translate(325,310) scale(${p0})`}>
            <rect x={-230} y={-210} width={460} height={420} rx={26} fill={C.paper} stroke={INK} strokeWidth={7} />
            <rect x={-230} y={-210} width={460} height={66} rx={20} fill={C.espresso} stroke={INK} strokeWidth={5} />
            <text y={-168} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2.5} fill={C.goldBright}>
              INSTAGRAM · YAZ TATİLİ
            </text>
            {/* Güneş & Deniz illüstrasyonu */}
            <rect x={-198} y={-122} width={396} height={215} rx={16} fill="#DCEEF3" stroke={INK} strokeWidth={4} />
            <circle cx={110} cy={-64} r={36} fill={C.goldBright} stroke={INK} strokeWidth={4} />
            <path d="M-198 28 Q-95 4 0 28 T198 28 V93 H-198 Z" fill={C.teal} stroke={INK} strokeWidth={4} />
            <text y={145} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.espresso}>
              ❤️ 248 BEĞENİ · TATİL ANISI
            </text>
          </g>

          {/* Sağda Öğretmen (Beat 0-1 gülümser, Beat 2 şok!) */}
          <Person
            x={765} y={665} s={0.95 * p0} face={-1}
            top={C.teal} pants="#1F2937" style="cardigan"
            hairStyle="short" glasses mood={p2 > 0.2 ? "shock" : "smile"}
            armF={[lerp(24, 92, p1), 22]}
            armB={[lerp(18, 60, p2), 18]}
          />
          {p2 > 0.2 && <Sweat x={845} y={330} s={0.95 * p2} />}

          {/* Beat 2: SORUŞTURMA AÇILDI! Damgası */}
          {p2 > 0.05 && (
            <g transform={`translate(325,575) rotate(-5) scale(${lerp(2.1, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-260} y={-52} width={520} height={104} rx={20} fill={C.coral} stroke={INK} strokeWidth={7} />
              <text y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={34} letterSpacing={3} fill={C.cream}>
                SORUŞTURMA AÇILDI!
              </text>
            </g>
          )}
        </Room>
      </g>
    </Art>
  );
};

/** S02: Öfkeli Müdür ("İtibarı Sarstın!") -> KINAMA CEZASI (657 m.125/B) */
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

          {/* Müdürün Konuşma Balonu */}
          {p1 > 0.05 && (
            <Speech x={486} y={205} w={680} h={150} tailX={-175} s={p1}>
              <text y={-14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2.5} fill={C.rust}>
                657 SAYILI DMK · MADDE 125/B-d
              </text>
              <text y={36} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.coral}>
                “Hizmet dışında itibarı sarstın!”
              </text>
            </Speech>
          )}

          {/* Beat 2: KINAMA CEZASI Damgası */}
          {p2 > 0.05 && (
            <g transform={`translate(486,495) rotate(-6) scale(${lerp(2.1, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-275} y={-58} width={550} height={116} rx={22} fill={C.coral} stroke={INK} strokeWidth={7} />
              <text y={16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={42} letterSpacing={4} fill={C.cream}>
                KINAMA CEZASI!
              </text>
            </g>
          )}
        </Room>
      </g>
    </Art>
  );
};

/** S03: Öğretmen Susmadı -> İdare Mahkemesi'ne Dava Açtı -> Ne Karar Verdi? */
export const S03Dava: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      {/* Üstte yaygın söz */}
      <g transform={`translate(486,160) scale(${p0})`}>
        <rect x={-355} y={-56} width={710} height={112} rx={22} fill={C.paper} stroke={INK} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.muted}>
          “İdare haklı, ceza kesin kalır...”
        </text>
      </g>

      {/* Ortada kararlı öğretmen + Dava Dilekçesi */}
      <Person
        x={260} y={645} s={0.94 * p1} face={1}
        top={C.teal} pants="#1F2937" style="cardigan"
        hairStyle="short" glasses mood="grin"
        armF={[lerp(18, 86, p1), 20]}
        armB={[20, 14]}
      />

      {p1 > 0.05 && (
        <g transform={`translate(650,400) scale(${p1})`}>
          <rect x={-225} y={-110} width={450} height={220} rx={26} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
          <text y={-32} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={3} fill={C.goldBright}>
            İDARE MAHKEMESİ
          </text>
          <text y={26} textAnchor="middle" fontFamily={D} fontSize={46} fill={C.cream}>
            İPTAL DAVASI!
          </text>
          <text y={74} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={20} fill={C.paperDark}>
            ÖĞRETMEN SUSMADI
          </text>
        </g>
      )}

      {/* Beat 2: Merak Bandı */}
      {p2 > 0.05 && (
        <g transform={`translate(486,690) scale(${lerp(1.25, 1, p2)})`}>
          <rect x={-360} y={-44} width={720} height={88} rx={20} fill={C.goldBright} stroke={INK} strokeWidth={6} />
          <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={28} letterSpacing={3} fill={C.espresso}>
            PEKİ MAHKEME NE KARAR VERDİ?
          </text>
        </g>
      )}
    </Art>
  );
};

/** S04: Ters Köşe! Mahkeme Tokmağı -> CEZA İPTAL EDİLDİ! */
export const S04Karar: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s1 = useSince(1);
  const sh = shake(s1, 13, 10);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        {/* Üstte Tokmak */}
        <g transform={`translate(486,185) scale(${p0})`}>
          <Gavel x={0} y={0} s={1.0} r={lerp(-44, 0, p1)} />
        </g>

        {/* Beat 1: Dev Yeşil CEZA İPTAL EDİLDİ! Kartı */}
        {p1 > 0.05 && (
          <g transform={`translate(486,435) scale(${lerp(1.5, 1, p1)})`} opacity={Math.min(1, p1 * 2)}>
            <rect x={-385} y={-105} width={770} height={210} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
            <Check x={-305} y={0} s={1.35} color={C.goldBright} />
            <Sparkle x={315} y={-50} s={0.9} />
            <text x={32} y={-24} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={3} fill={C.goldBright}>
              İDARE MAHKEMESİ KARARI
            </text>
            <text x={32} y={40} textAnchor="middle" fontFamily={D} fontSize={56} fill={C.cream}>
              CEZA İPTAL EDİLDİ!
            </text>
          </g>
        )}

        {/* Beat 2: Anayasa m. 20 Vurgusu */}
        {p2 > 0.05 && (
          <g transform={`translate(486,655) scale(${p2})`}>
            <rect x={-415} y={-54} width={830} height={108} rx={22} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
            <text y={-8} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={3} fill={C.goldBright}>
              ANAYASA MADDE 20 · ÖZEL HAYATIN GİZLİLİĞİ
            </text>
            <text y={32} textAnchor="middle" fontFamily={D} fontSize={31} fill={C.cream}>
              Öğretmenin de Mesai Dışında Özel Hayatı Vardır!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};
