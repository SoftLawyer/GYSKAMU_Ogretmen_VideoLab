import React from "react";
import { C } from "../../motor/tokens";
import { useBeatPop, useSince, shake, lerp } from "../../motor/anim";
import { Person, INK } from "../../motor/art/Person";
import { Art, Room, Speech, Gavel, Check, Sweat, Sparkle, M, D } from "../../motor/art/kit";

/** S01: Cumartesi Veli Toplantısı Duyurusu + 2 Kritik Soru */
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
            HAFTA SONU DUYURUSU
          </text>
          <text y={-48} textAnchor="middle" fontFamily={D} fontSize={64} fill={C.espresso}>CUMARTESİ</text>
          <text y={10} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={24} letterSpacing={1.5} fill={C.rust}>
            VELİ TOPLANTISI!
          </text>
          {p1 > 0.05 && (
            <g transform={`scale(${p1})`}>
              <rect x={-195} y={50} width={390} height={54} rx={14} fill={C.coral} stroke={INK} strokeWidth={4} />
              <text y={84} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={19} fill={C.cream}>
                1. GİTMEYENE CEZA VAR MI?
              </text>
            </g>
          )}
          {p2 > 0.05 && (
            <g transform={`scale(${p2})`}>
              <rect x={-195} y={116} width={390} height={54} rx={14} fill={C.goldBright} stroke={INK} strokeWidth={4} />
              <text y={150} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={19} fill={C.espresso}>
                2. GİDENE EK DERS VAR MI?
              </text>
            </g>
          )}
        </g>

        <Person
          x={765} y={665} s={0.95 * p0} face={-1}
          top={C.teal} pants="#1F2937" style="cardigan"
          hairStyle="short" glasses mood={p1 > 0.2 ? "shock" : "neutral"}
          armF={[lerp(18, 92, p1), 22]}
          armB={[lerp(18, 52, p2), 18]}
        />
        {p1 > 0.2 && <Sweat x={845} y={330} s={0.95 * p1} />}
      </Room>
    </Art>
  );
};

/** S02: MEB Yönetmelikleri -> Resmî Toplantılar Çalışma Günlerinde Yapılır */
export const S02Zorunluluk: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(486,150) scale(${p0})`}>
        <rect x={-360} y={-48} width={720} height={96} rx={22} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
        <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={25} letterSpacing={2.5} fill={C.goldBright}>
          MEB YÖNETMELİKLERİ ÇOK AÇIK
        </text>
      </g>

      {p1 > 0.05 && (
        <g transform={`translate(486,360) scale(${p1})`}>
          <rect x={-390} y={-88} width={780} height={176} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
          <text y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.muted}>
            RESMÎ TOPLANTILAR
          </text>
          <text y={38} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.espresso}>
            Çalışma Günlerinde (Hafta İçi) Yapılır
          </text>
        </g>
      )}

      {p2 > 0.05 && (
        <g transform={`translate(486,595) scale(${lerp(1.3, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-390} y={-88} width={780} height={176} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
          <Check x={-315} y={0} s={1.25} color={C.goldBright} />
          <text x={40} y={-14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2} fill={C.goldBright}>
            CUMARTESİ TOPLANTISI
          </text>
          <text x={40} y={36} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>
            Tamamen Gönüllülük Esaslıdır!
          </text>
        </g>
      )}
    </Art>
  );
};

/** S03: Anayasa m.18 -> Gitmeyene Ceza Verilemez */
export const S03Ceza: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);
  const s2 = useSince(2);
  const sh = shake(s2, 11, 9);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(${sh.x},${sh.y})`}>
        <g transform={`translate(486,155) scale(${p0})`}>
          <rect x={-355} y={-48} width={710} height={96} rx={22} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
          <text y={12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={25} letterSpacing={2.5} fill={C.goldBright}>
            ANAYASA MADDE 18 · ANGARYA YASAĞI
          </text>
        </g>

        {p1 > 0.05 && (
          <g transform={`translate(486,365) scale(${p1})`}>
            <rect x={-390} y={-88} width={780} height={176} rx={26} fill={C.paper} stroke={INK} strokeWidth={6} />
            <text y={-16} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={C.rust}>
              RESEN ÇAĞRI YETKİSİ YOK
            </text>
            <text y={38} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.espresso}>
              Hafta Sonu Toplantıya Zorlanamazsınız!
            </text>
          </g>
        )}

        {p2 > 0.05 && (
          <g transform={`translate(486,595) scale(${lerp(1.4, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
            <rect x={-390} y={-82} width={780} height={164} rx={28} fill={C.teal} stroke={INK} strokeWidth={7} />
            <Check x={-315} y={0} s={1.25} color={C.goldBright} />
            <text x={40} y={14} textAnchor="middle" fontFamily={D} fontSize={38} fill={C.cream}>
              Katılmayana Disiplin Cezası Yok!
            </text>
          </g>
        )}
      </g>
    </Art>
  );
};

/** S04: Kadıköy Cumartesi Veli Toplantısı -> İdare Mahkemesi Davası */
export const S04Dava: React.FC = () => {
  const p0 = useBeatPop(0);
  const p1 = useBeatPop(1);
  const p2 = useBeatPop(2);

  return (
    <Art bg={C.cream}>
      <g transform={`translate(486,155) scale(${p0})`}>
        <rect x={-365} y={-52} width={730} height={104} rx={24} fill={C.paper} stroke={INK} strokeWidth={6} />
        <text y={14} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.espresso}>
          Peki Katılan Öğretmen Ek Ders Alır mı?
        </text>
      </g>

      {p1 > 0.05 && (
        <Speech x={486} y={375} w={760} h={164} tailX={0} s={p1}>
          <text y={-22} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={21} letterSpacing={2} fill={C.teal}>
            İSTANBUL KADIKÖY · GERÇEK DAVA
          </text>
          <text y={28} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.espresso}>
            Öğretmen Cumartesi Toplantıya Katıldı
          </text>
        </Speech>
      )}

      {p2 > 0.05 && (
        <g transform={`translate(486,605) scale(${lerp(1.4, 1, p2)})`} opacity={Math.min(1, p2 * 2)}>
          <rect x={-385} y={-78} width={770} height={156} rx={26} fill={C.espresso} stroke={C.goldBright} strokeWidth={5} />
          <text y={-12} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} letterSpacing={2} fill={C.goldBright}>
            EK DERS TALEBİ REDDEDİLİNCE
          </text>
          <text y={36} textAnchor="middle" fontFamily={D} fontSize={36} fill={C.cream}>
            Dosya İdare Mahkemesi’ne Taşındı!
          </text>
        </g>
      )}
    </Art>
  );
};
