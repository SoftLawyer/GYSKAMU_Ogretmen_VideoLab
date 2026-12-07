import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, useScene, shake, lerp } from "../../motor/anim";
import { INK } from "../../motor/art/Person";
import { Art, Gavel, Check, Sparkle, M, D } from "../../motor/art/kit";

/** S05: İstanbul 14. İdare Mahkemesi -> Ek Ders Faiziyle Ödensin! */
export const S05Karar: React.FC = () => {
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
            <rect x={-400} y={-95} width={800} height={190} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
            <Check x={-325} y={0} s={1.25} color={C.goldBright} />
            <text x={40} y={-20} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.goldBright}>
              İSTANBUL 14. İDARE MAHKEMESİ
            </text>
            <text x={40} y={36} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.cream}>
              İdarenin Reddini İPTAL ETTİ!
            </text>
          </g>
        )}

        {p2 > 0.05 && (
          <g transform={`translate(486,620) scale(${p2})`}>
            <rect x={-390} y={-68} width={780} height={136} rx={24} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
            <text y={-10} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.goldBright}>
              TOPLANTI DERS SAATİ SAYILDI
            </text>
            <text y={36} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.cream}>
              Ek Ders Faiziyle Ödensin!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};

/** S06: Uygulamada Ne Yapmalı? (Dilekçe + Yargı Yolu) */
export const S06Yol: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(486,155) scale(${p0})`}>
        <rect x={-385} y={-52} width={770} height={104} rx={24} fill={C.paper} stroke={INK} strokeWidth={6} />
        <text y={14} textAnchor="middle" fontFamily={D} fontSize={34} fill={C.espresso}>
          Hafta Sonu Katılmak Zorunda Değilsiniz
        </text>
      </g>

      {p1 > 0.05 && (
        <g transform={`translate(486,375) scale(${p1})`}>
          <rect x={-390} y={-88} width={780} height={176} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
          <text y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.teal}>
            AMA ÖĞRENCİ YARARI İÇİN KATILDIYSANIZ
          </text>
          <text y={38} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.espresso}>
            Harcadığınız Emek Karşılıksız Kalmaz!
          </text>
        </g>
      )}

      {p2 > 0.05 && (
        <g transform={`translate(486,600) scale(${lerp(1.3, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-390} y={-82} width={780} height={164} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
          <Check x={-315} y={0} s={1.25} color={C.goldBright} />
          <text x={40} y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.goldBright}>
            HAK ARAMA YOLU
          </text>
          <text x={40} y={36} textAnchor="middle" fontFamily={D} fontSize={34} fill={C.cream}>
            Yazılı Dilekçe + İdare Mahkemesi!
          </text>
        </g>
      )}
    </Art>
  );
};

/** S07: Kapanış & Kaydet + Zümreye Gönder CTA (@gyskamu_ekys) */
export const S07Kapanis: React.FC = () => {
  const { frame } = useScene();
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const pulse = 1 + Math.sin(frame / 7) * 0.025;

  return (
    <Art bg={C.cream}>
      <Sparkle x={150} y={145} s={p0 * 1.3} />
      <Sparkle x={820} y={155} s={p0 * 1.15} />
      <Sparkle x={835} y={640} s={p2 * 1.2} />

      <g transform={`translate(486,185) scale(${p0})`}>
        <rect x={-370} y={-78} width={740} height={156} rx={28} fill={C.paper} stroke={INK} strokeWidth={7} />
        <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2} fill={C.teal}>
          SENİN OKULUNDA DURUM NE?
        </text>
        <text y={44} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.espresso}>
          Veli Toplantıları Hafta Sonu mu?
        </text>
      </g>

      {p1 > 0.05 && (
        <g transform={`translate(486,410) scale(${p1 * pulse})`}>
          <rect x={-390} y={-95} width={780} height={190} rx={32} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
          <text y={-24} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={3} fill={C.goldBright}>
            YORUMLARDA PAYLAŞ
          </text>
          <text y={38} textAnchor="middle" fontFamily={D} fontSize={48} fill={C.cream}>
            Bu Videoyu Kaydet!
          </text>
        </g>
      )}

      {p2 > 0.05 && (
        <g transform={`translate(486,625) scale(${lerp(1.4, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-350} y={-64} width={700} height={128} rx={26} fill={C.teal} stroke={INK} strokeWidth={6} />
          <text y={-8} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2.5} fill={C.goldBright}>
            @gyskamu_ekys · TAKİP ET
          </text>
          <text y={40} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>
            Zümre Arkadaşına Gönder!
          </text>
        </g>
      )}
    </Art>
  );
};
