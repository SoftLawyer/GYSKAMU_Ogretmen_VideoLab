import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, useScene, shake, lerp } from "../../motor/anim";
import { INK } from "../../motor/art/Person";
import { Art, Check, Cross, Speech, Sparkle, M, D } from "../../motor/art/kit";

/** S05: Anayasa m. 51 Neyi Korur? */
export const S05Kriter: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(486,155) scale(${p0})`}>
        <rect x={-355} y={-48} width={710} height={96} rx={22} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} letterSpacing={3} fill={C.goldBright}>
          ANAYASA MADDE 51 · SENDİKA HAKKI
        </text>
      </g>

      <g transform={`translate(486,365) scale(${p1})`}>
        <rect x={-395} y={-95} width={790} height={190} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
        <text y={-18} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.muted}>
          KORUNAN SENDİKAL EYLEM
        </text>
        <text y={38} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.espresso}>
          Özlük, Ekonomik & Mesleki Hak İçin 1 Gün!
        </text>
      </g>

      {p2 > 0.05 && (
        <g transform={`translate(486,605) scale(${lerp(1.3, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-395} y={-88} width={790} height={176} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
          <Check x={-315} y={0} s={1.3} color={C.goldBright} />
          <text x={36} y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={23} letterSpacing={2.5} fill={C.goldBright}>
            4688 SAYILI KANUN m.18 GÜVENCESİ
          </text>
          <text x={36} y={38} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.cream}>
            Anayasal Koruma Altındadır!
          </text>
        </g>
      )}
    </Art>
  );
};

/** S06: Kırmızı Çizgi (AYM 2014/7668) — Koruma Ne Zaman Kalkar? */
export const S06Sinir: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 11, 9);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <text x={486} y={96} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} letterSpacing={4} fill={C.rust}>
          KIRMIZI ÇİZGİ · AYM 2014/7668
        </text>

        <g transform={`translate(256,375) scale(${p0})`}>
          <rect x={-200} y={-205} width={400} height={395} rx={30} fill={C.teal} stroke={INK} strokeWidth={7} />
          <Check x={0} y={-105} s={1.4} color={C.goldBright} />
          <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} fill={C.goldBright}>KORUMA VAR</text>
          <text y={44} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.cream}>Özlük & Maaş</text>
          <text y={96} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.cream}>1 Günlük Uyarı</text>
          <text y={148} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={19} fill={C.tealSoft}>AYM 2014/4199</text>
        </g>

        {p1 > 0.05 && (
          <g transform={`translate(716,375) scale(${p1})`}>
            <rect x={-200} y={-205} width={400} height={395} rx={30} fill={C.coral} stroke={INK} strokeWidth={7} />
            <Cross x={0} y={-105} s={1.4} />
            <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} fill={C.goldBright}>KORUMA KALKAR</text>
            <text y={44} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.cream}>Salt Siyasi Amaç</text>
            <text y={96} textAnchor="middle" fontFamily={D} fontSize={34} fill={C.cream}>Uzun Süreli Felç</text>
            <text y={148} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={19} fill={C.coralSoft}>AYM 2014/7668</text>
          </g>
        )}

        {p2 > 0.05 && (
          <g transform={`translate(486,690) scale(${lerp(1.25, 1, p2)})`}>
            <rect x={-400} y={-44} width={800} height={88} rx={20} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
            <text y={10} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.goldBright}>
              SİYASİ AMAÇ, ŞİDDET & UZUN AKSAMADA CEZA GEÇERLİ!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};

/** S07: Kapanış — Takip Et + DM'den "SENDİKA" Yaz CTA'sı */
export const S07Kapanis: React.FC = () => {
  const { frame } = useScene();
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const bounce = Math.sin(frame * 0.45) * 6;

  return (
    <Art bg={C.cream}>
      <Speech x={486} y={185} w={790} h={160} tailX={0} s={p0}>
        <text y={-10} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.espresso}>
          İtiraz süresi, ek ders durumu
        </text>
        <text y={42} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.teal}>
          ve tam karar özetini ister misin?
        </text>
      </Speech>

      {/* Beat 1: DM'den SENDİKA Yaz Altın Kartı */}
      {p1 > 0.05 && (
        <g transform={`translate(486,${405 + bounce * 0.4}) scale(${p1})`}>
          <rect x={-395} y={-70} width={790} height={140} rx={26} fill={C.goldBright} stroke={INK} strokeWidth={6} />
          <text y={-14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={2.5} fill={C.rust}>
            📩 TAKİP ET + DM’DEN YAZ
          </text>
          <text y={40} textAnchor="middle" fontFamily={D} fontSize={50} fill={C.espresso}>
            Anahtar Kelime: “SENDİKA”
          </text>
        </g>
      )}

      {/* Beat 2: Tek Sayfalık Rehber + @gyskamu */}
      {p2 > 0.05 && (
        <g transform={`translate(486,605) scale(${lerp(1.25, 1, p2)})`}>
          <rect x={-385} y={-72} width={770} height={144} rx={26} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
          <Sparkle x={-325} y={0} s={0.95} />
          <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} fill={C.cream}>
            📄 TEK SAYFALIK HUKUK REHBERİ HEMEN GELSİN
          </text>
          <text y={38} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={32} letterSpacing={2.5} fill={C.goldBright}>
            + TAKİP ET · @gyskamu
          </text>
          <Sparkle x={325} y={0} s={0.95} />
        </g>
      )}

      <text x={486} y={755} textAnchor="middle" fontFamily={M} fontSize={18} fill={C.muted}>
        Genel bilgilendirme amaçlıdır · AYM 2014/4199 & 2014/7668 · İDDK E:2009/1063
      </text>
    </Art>
  );
};
