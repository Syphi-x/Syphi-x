import { SvgDefs, Tree, Holly } from "./Decor.jsx";
import Snow from "./Snow.jsx";
import Countdown from "./Countdown.jsx";
import Rsvp from "./Rsvp.jsx";

const MAP_URL =
  "https://www.google.com/maps/place/Hotel+Mar%C3%ADa+Bonita+Chihuahua/@28.6577654,-106.1681212,13z/data=!4m13!1m2!2m1!1sMar%C3%ADa+Bonita!3m9!1s0x86ea439d166d039b:0x13bbfd3358daf421!5m2!4m1!1i2!8m2!3d28.6577654!4d-106.1269225!15sCg1NYXLDrWEgQm9uaXRhWg8iDW1hcsOtYSBib25pdGGSAQVob3RlbJoBJENoZERTVWhOTUc5blMwVkpRMEZuU1VNemNpMUhNSHBuUlJBQuABAPoBBAgAED4!16s%2Fg%2F11kqrqjd7l!5m1!1e2?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";

function Card({ children }) {
  return (
    <div className="w-4/5 border border-[#c9a79c] bg-cream p-2.5">
      <div className="border border-brand px-[22px] py-[30px] text-center">{children}</div>
    </div>
  );
}

const script = "font-vibes leading-tight text-pine m-0";
const gold = "font-playball text-gold my-1.5 text-[34px]";

export default function App() {
  return (
    <>
      <SvgDefs />
      <Snow />
      <main className="mx-auto max-w-[480px] overflow-hidden bg-cream">
        {/* Portada */}
        <section className="stripes relative flex justify-center pb-[150px] pt-14">
          <Card>
            <p className={`${script} text-left text-[30px]`}>El</p>
            <p className="my-1 text-left text-[25px] font-bold uppercase tracking-wide text-brand">Spaconalep</p>
            <p className={`${script} mt-1.5 text-center text-[30px]`}>Te invita a su</p>
            <p className="mb-1 mt-3.5 text-right text-[30px] font-bold uppercase leading-[1.1] tracking-wide text-brand">
              Posada<br />Navideña
            </p>

            <div className="mx-auto my-5 flex size-[170px] items-center justify-center overflow-hidden rounded-full border-[3px] border-brand bg-white">
              <img src="/logo.jpeg" alt="Logo SPACONALEP" className="size-full object-contain" />
            </div>

            <p className={`${script} text-[26px]`}>Miércoles</p>
            <p className={gold}>16</p>
            <p className={`${script} text-[26px]`}>Diciembre</p>
            <p className={`${gold} mt-3.5 !text-[28px]`}>
              15:00<br />–<br />19:00
            </p>
          </Card>
          <Tree className="-left-1.5 bottom-1.5 h-[234px] w-[170px]" />
        </section>

        <Countdown />

        {/* Frase */}
        <section className="relative px-9 py-[60px] text-center font-vibes text-[34px] leading-tight text-deep">
          <span className="corner-tl" />
          <span className="corner-br" />
          <Holly />
          Compartamos juntos la alegría de la navidad en un ambiente de compañerismo y amistad
        </section>

        {/* Dirección */}
        <section className="stripes relative flex justify-center pb-[110px] pt-14">
          <Card>
            <p className={`${script} mt-2.5 text-[30px]`}>
              Sigamos fortaleciendo nuestra gran familia SPACONALEP
            </p>
            <p className="mb-3.5 mt-[30px] text-[22px]">Dirección</p>
            <p className="mb-6 font-vibes text-[28px] leading-tight text-brand">
              Perif. de la Juventud, Colinas del Sol III Etapa, 31110 Chihuahua, Chih.
            </p>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-pine px-7 py-[15px] text-[15px] tracking-wide text-cream no-underline"
            >
              Ver cómo llegar
            </a>
          </Card>
          <Tree className="bottom-2 right-1 h-[165px] w-[120px]" />
        </section>

        <Rsvp />

        <footer className="bg-deep pb-[30px] text-center text-[11px] tracking-[2px] text-cream/90">
          SPACONALEP · POSADA NAVIDEÑA 2026
        </footer>
      </main>
    </>
  );
}
