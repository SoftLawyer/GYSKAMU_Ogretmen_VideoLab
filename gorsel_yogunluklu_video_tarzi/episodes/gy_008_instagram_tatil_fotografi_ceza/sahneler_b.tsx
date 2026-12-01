import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, useScene, shake, lerp } from "../../motor/anim";
import { INK } from "../../motor/art/Person";
import { Art, Check, Cross, Speech, Sparkle, M, D } from "../../motor/art/kit";

/** S05: Danıştay & AYM Gerekçesi — Somut Zarar Kanıtlanmadan Ceza Verilemez! */
export const S05Gerekce: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(486,155) scale(${p0})`}>
        <rect x={-355} y={-48} width={710} height={96} rx={22} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} letterSpacing={3} fill={C.goldBright}>
          DANIŞTAY & AYM ÖLÇÜLÜLÜK İLKESİ
        </text>
      </g>

      <g transform={`translate(486,365) scale(${p1})`}>
        <rect x={-385} y={-95} width={770} height={190} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
        <text y={-18} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.muted}>
          SIRADAN TATİL FOTOĞRAFI
        </text>
        <text y={38} textAnchor="middle" fontFamily={D} fontSize={44} fill={C.espresso}>
          Kamu Hizmetini Aksatmaz!
        </text>
      </g>

      {p2 > 0.05 && (
        <g transform={`translate(486,605) scale(${lerp(1.3, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-385} y={-88} width={770} height={176} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
          <Check x={-305} y={0} s={1.3} color={C.goldBright} />
          <text x={36} y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={23} letterSpacing={2.5} fill={C.goldBright}>
            SOYUT İDDİA YETERLİ DEĞİL
          </text>
          <text x={36} y={38} textAnchor="middle" fontFamily={D} fontSize={44} fill={C.cream}>
            Somut Zarar Yoksa Ceza Yok!
          </text>
        </g>
      )}
    </Art>
  );
};

/** S06: Kırmızı Çizgi — Ne Serbest, Ne Ceza? */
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
          HUKUKİ KIRMIZI ÇİZGİ
        </text>

        {/* Sol Kart: Serbest */}
        <g transform={`translate(256,375) scale(${p0})`}>
          <rect x={-200} y={-205} width={400} height={395} rx={30} fill={C.teal} stroke={INK} strokeWidth={7} />
          <Check x={0} y={-105} s={1.4} color={C.goldBright} />
          <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} fill={C.goldBright}>CEZA VERİLEMEZ</text>
          <text y={44} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>Sıradan Tatil</text>
          <text y={96} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>Özel Hayat</text>
          <text y={148} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={19} fill={C.tealSoft}>ANAYASA m.20 & m.26</text>
        </g>

        {/* Sağ Kart: Ceza Geçerli */}
        {p1 > 0.05 && (
          <g transform={`translate(716,375) scale(${p1})`}>
            <rect x={-200} y={-205} width={400} height={395} rx={30} fill={C.coral} stroke={INK} strokeWidth={7} />
            <Cross x={0} y={-105} s={1.4} />
            <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} fill={C.goldBright}>CEZA GEÇERLİ</text>
            <text y={44} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>Hakaret & Suç</text>
            <text y={96} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>Kurum Sırrı</text>
            <text y={148} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={19} fill={C.coralSoft}>657 DMK m.125</text>
          </g>
        )}

        {p2 > 0.05 && (
          <g transform={`translate(486,690) scale(${lerp(1.25, 1, p2)})`}>
            <rect x={-385} y={-44} width={770} height={88} rx={20} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
            <text y={10} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} fill={C.goldBright}>
              SUÇ & HAKARET VARSA DİSİPLİN CEZASI ANINDA GEÇERLİ!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};

/** S07: Kapanış — Açıklamayı Mutlaka Oku + Paylaş & Takip Et (Yorumsuz) */
export const S07Kapanis: React.FC = () => {
  const { frame } = useScene();
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const bounce = Math.sin(frame * 0.45) * 6;

  return (
    <Art bg={C.cream}>
      <Speech x={486} y={185} w={770} h={160} tailX={0} s={p0}>
        <text y={-10} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.espresso}>
          Özel hayatının sınırını bil,
        </text>
        <text y={42} textAnchor="middle" fontFamily={D} fontSize={42} fill={C.teal}>
          haksız cezaya boyun eğme!
        </text>
      </Speech>

      {p1 > 0.05 && (
        <g transform={`translate(486,${405 + bounce * 0.4}) scale(${p1})`}>
          <rect x={-375} y={-64} width={750} height={128} rx={26} fill={C.goldBright} stroke={INK} strokeWidth={6} />
          <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={2.5} fill={C.rust}>
            👇 AÇIKLAMAYI MUTLAKA OKU 👇
          </text>
          <text y={36} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.espresso}>
            Tüm Kanun Maddeleri Aşağıda!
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
        Genel bilgilendirme amaçlıdır · 657 DMK m.8 & m.125/B · Anayasa m.20
      </text>
    </Art>
  );
};
