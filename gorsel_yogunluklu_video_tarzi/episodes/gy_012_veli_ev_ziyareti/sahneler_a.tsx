import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, shake, lerp } from "../../motor/anim";
import { Person, INK } from "../../motor/art/Person";
import { Art, Room, Speech, Gavel, Check, Cross, Sweat, Anger, Sparkle, M, D } from "../../motor/art/kit";

/** S01: Okul WhatsApp Grubu + En Az 3 Ev Ziyareti + Fotoğraf/Form Baskısı */
export const S01Olay: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art>
      <Room wall="#EFE6D6" floor="#D8C6A6" floorY={665} stripes>
        <g transform={`translate(320,315) scale(${p0})`}>
          <rect x={-225} y={-215} width={450} height={430} rx={30} fill={C.paper} stroke={INK} strokeWidth={7} />
          <rect x={-225} y={-215} width={450} height={68} rx={22} fill={C.teal} stroke={INK} strokeWidth={5} />
          <text y={-172} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.goldBright}>
            OKUL WHATSAPP GRUBU
          </text>
          <text y={-45} textAnchor="middle" fontFamily={D} fontSize={78} fill={C.espresso}>EN AZ 3 EV</text>
          <text y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={2} fill={C.rust}>
            VELİ EV ZİYARETİ ZORUNLU!
          </text>
          {p1 > 0.05 && (
            <g transform={`scale(${p1})`}>
              <rect x={-190} y={56} width={380} height={96} rx={18} fill={C.goldBright} stroke={INK} strokeWidth={5} />
              <text y={96} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={20} fill={C.espresso}>
                + FOTOĞRAF ÇEKİP YÜKLEYİN
              </text>
              <text y={128} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={19} fill={C.rust}>
                + ZİYARET FORMU DOLDURUN
              </text>
            </g>
          )}
        </g>

        <Person
          x={765} y={665} s={0.95 * p0} face={-1}
          top={C.teal} pants="#1F2937" style="cardigan"
          hairStyle="short" glasses mood={p2 > 0.2 ? "shock" : "neutral"}
          armF={[lerp(18, 92, p1), 22]}
          armB={[lerp(18, 52, p2), 18]}
        />

        {p2 > 0.05 && (
          <g transform={`translate(320,575) rotate(-4) scale(${lerp(1.9, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
            <rect x={-235} y={-48} width={470} height={96} rx={20} fill={C.gold} stroke={INK} strokeWidth={7} />
            <text y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={30} letterSpacing={2} fill={C.espresso}>
              ZORLANABİLİR MİSİNİZ?
            </text>
          </g>
        )}
      </Room>
    </Art>
  );
};

/** S02: Proje Kotası + Tutanak Korkusu + Mesai Dışı Ev Gezme */
export const S02Baski: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 11, 9);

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
          {p2 > 0.2 && <Sweat x={840} y={335} s={0.9 * p2} />}

          {p1 > 0.05 && (
            <Speech x={486} y={205} w={680} h={150} tailX={-175} s={p1}>
              <text y={-14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2.5} fill={C.rust}>
                PROJE KOTASI BASKISI
              </text>
              <text y={36} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.coral}>
                “Gezmezsen tutanak tutulur!”
              </text>
            </Speech>
          )}

          {p2 > 0.05 && (
            <g transform={`translate(486,495) rotate(-4) scale(${lerp(2.0, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
              <rect x={-305} y={-52} width={610} height={104} rx={22} fill={C.coral} stroke={INK} strokeWidth={7} />
              <text y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={28} letterSpacing={2} fill={C.cream}>
                MESAİ DIŞI EV ZİYARETİ BASKISI
              </text>
            </g>
          )}
        </Room>
      </g>
    </Art>
  );
};

/** S03: 2002/27 Genelgesi -> 2017/20 ile Yürürlükten Kaldırıldı */
export const S03Genelge: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 12, 10);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <g transform={`translate(486,155) scale(${p0})`}>
          <rect x={-320} y={-48} width={640} height={96} rx={22} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
          <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} letterSpacing={3} fill={C.goldBright}>
            HUKUKİ GERÇEK BAMBAŞKA!
          </text>
        </g>

        {p1 > 0.05 && (
          <g transform={`translate(486,365) scale(${p1})`}>
            <rect x={-385} y={-88} width={770} height={176} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
            <text y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.muted}>
              ESKİ DAYANAK
            </text>
            <text y={38} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.espresso}>
              2002/27 Sayılı Okul-Veli Genelgesi
            </text>
          </g>
        )}

        {p2 > 0.05 && (
          <g transform={`translate(486,595) scale(${lerp(1.4, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
            <rect x={-395} y={-88} width={790} height={176} rx={28} fill={C.coral} stroke={INK} strokeWidth={7} />
            <Cross x={-320} y={0} s={1.25} color={C.cream} />
            <text x={40} y={-14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.goldBright}>
              2017/20 SAYILI GENELGE İLE
            </text>
            <text x={40} y={36} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>
              Yürürlükten Kaldırıldı!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};

/** S04: MEB Resmî Görüş Yazısı (23.11.2018 / 22542465) -> Zorunlu Görev Verilemez! */
export const S04Gorus: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 11, 9);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <g transform={`translate(486,165) scale(${p0})`}>
          <Gavel x={0} y={0} s={1.3} hit={p2} />
          <Sparkle x={-165} y={-20} s={p0} />
          <Sparkle x={165} y={-20} s={p0} />
        </g>

        {p1 > 0.05 && (
          <g transform={`translate(486,385) scale(${p1})`}>
            <rect x={-390} y={-82} width={780} height={164} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
            <text y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.teal}>
              MEB TEMEL EĞİTİM GENEL MÜDÜRLÜĞÜ
            </text>
            <text y={36} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.espresso}>
              23.11.2018 · 22542465 Sayılı Resmî Yazı
            </text>
          </g>
        )}

        {p2 > 0.05 && (
          <g transform={`translate(486,605) scale(${lerp(1.4, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
            <rect x={-400} y={-88} width={800} height={176} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
            <Check x={-325} y={0} s={1.25} color={C.goldBright} />
            <text x={40} y={-14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.goldBright}>
              BAKANLIK GÖRÜŞÜ NET
            </text>
            <text x={40} y={36} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.cream}>
              Zorunlu Ev Ziyareti Görevi Verilemez!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};
