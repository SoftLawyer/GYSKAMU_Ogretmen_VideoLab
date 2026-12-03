import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, useScene, shake, lerp } from "../../motor/anim";
import { INK } from "../../motor/art/Person";
import { Art, Check, Cross, Sparkle, M, D } from "../../motor/art/kit";

/** S05: Neden Ek Ders Yok? (Açık Hüküm Yok) */
export const S05Gerekce: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 11, 9);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <g transform={`translate(486,145) scale(${p0})`}>
          <rect x={-365} y={-48} width={730} height={96} rx={22} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
          <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={25} letterSpacing={2.5} fill={C.goldBright}>
            MEVZUATTA AÇIK HÜKÜM YOK
          </text>
        </g>

        <g transform={`translate(486,355) scale(${p1})`}>
          <rect x={-395} y={-88} width={790} height={176} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
          <text y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.muted}>
            EK DERS KARARI KAPSAMI
          </text>
          <text y={38} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.espresso}>
            Nöbetçi Boş Dersi İçin Ödeme Maddesi Yok
          </text>
        </g>

        {p2 > 0.05 && (
          <g transform={`translate(486,595) scale(${lerp(1.3, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
            <rect x={-405} y={-92} width={810} height={184} rx={28} fill={C.coral} stroke={INK} strokeWidth={7} />
            <Cross x={-325} y={0} s={1.3} color={C.cream} />
            <text x={36} y={-18} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2} fill={C.goldBright}>
              SONUÇ
            </text>
            <text x={36} y={32} textAnchor="middle" fontFamily={D} fontSize={34} fill={C.cream}>
              Güvenlik / Kendi Dersin = Ek Ders Yok!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};

/** S06: İstisna Şartı (KDK & MEB Görüşü: Ücret Onayı + Fiilen Müfredat İşleme) */
export const S06Istisna: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(486,155) scale(${p0})`}>
        <rect x={-355} y={-48} width={710} height={96} rx={22} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={26} letterSpacing={3} fill={C.goldBright}>
          KDK & MEB GÖRÜŞÜ · İSTİSNA ŞARTI
        </text>
      </g>

      <g transform={`translate(486,365) scale(${p1})`}>
        <rect x={-395} y={-92} width={790} height={184} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
        <text y={-18} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.muted}>
          EK DERS ALABİLMENİN TEK KOŞULU
        </text>
        <text y={38} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.espresso}>
          İdari Görevlendirme & Ücret Onayı
        </text>
      </g>

      {p2 > 0.05 && (
        <g transform={`translate(486,600) scale(${lerp(1.3, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-395} y={-88} width={790} height={176} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
          <Check x={-315} y={0} s={1.3} color={C.goldBright} />
          <text x={36} y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2} fill={C.goldBright}>
            + DERS DEFTERİNİ DOLDURMA
          </text>
          <text x={36} y={38} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.cream}>
            O Dersin Müfredatını Fiilen İşlemek!
          </text>
        </g>
      )}
    </Art>
  );
};

/** S07: Kapanış & Yorum + Zümreye Gönder CTA (@gyskamu_ekys) */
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
        <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={23} letterSpacing={2.5} fill={C.teal}>
          OKULUNUZDAKİ UYGULAMA NE?
        </text>
        <text y={44} textAnchor="middle" fontFamily={D} fontSize={40} fill={C.espresso}>
          Boş derse girince ek ders yazılıyor mu?
        </text>
      </g>

      {p1 > 0.05 && (
        <g transform={`translate(486,410) scale(${p1 * pulse})`}>
          <rect x={-390} y={-95} width={780} height={190} rx={32} fill={C.espresso} stroke={C.goldBright} strokeWidth={6} />
          <text y={-24} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={3} fill={C.goldBright}>
            YORUMLARDA BULUŞALIM
          </text>
          <text y={38} textAnchor="middle" fontFamily={D} fontSize={48} fill={C.cream}>
            Okulundaki Uygulamayı Yaz!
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
            Videoyu Zümrene Gönder!
          </text>
        </g>
      )}
    </Art>
  );
};
