
import { localization } from '../localization';
import { useLangStore } from '../stores/LangStore';
import { LanguageCode } from '../types/Language';


const postcards = [
  {
    src: '/images/kasna-dolna.webp.jpg',
    title: 'Kąśna Dolna (koło Ciężkowic)',
    titleEn: 'Kąśna Dolna (near Ciężkowice)',
    description: 'Pocztówka przedstawia dawny widok Kąśnej Dolnej, miejscowości położonej w pobliżu Ciężkowic. Jest to pamiątka ukazująca krajobraz i charakter okolicy.',
    descriptionEn: 'The postcard presents an old view of Kąśna Dolna, a village near Ciężkowice. It preserves the landscape and character of the surrounding area.',
  },
  {
    src: '/images/kosciol-ciezkowice.webp.jpg',
    title: 'Kościół w Ciężkowicach',
    titleEn: 'Church in Ciężkowice',
    description: 'Pocztówka przedstawia kościół w Ciężkowicach, będący ważnym elementem lokalnego krajobrazu. Fotografia pozwala zobaczyć, jak świątynia prezentowała się w przeszłości.',
    descriptionEn: 'The postcard shows the church in Ciężkowice, an important feature of the local landscape. The photograph offers a glimpse of how the church looked in the past.',
  },
  {
    src: '/images/rynek-ciezkowice.webp.jpg',
    title: 'Rynek w Ciężkowicach',
    titleEn: 'Market square in Ciężkowice',
    description: 'Pocztówka ukazuje dawny rynek w Ciężkowicach wraz z otaczającą go zabudową. Przedstawiony widok pozwala przyjrzeć się wyglądowi centrum miejscowości w minionych latach.',
    descriptionEn: 'The postcard shows the former market square in Ciężkowice and the buildings surrounding it. The view offers a glimpse of the town centre as it appeared in the past.',
  },
  {
    src: '/images/skala-grunwaldzka.webp.jpg',
    title: 'Skała Grunwaldzka w Ciężkowicach',
    titleEn: 'Grunwald Rock in Ciężkowice',
    description: 'Pocztówka przedstawia Skałę Grunwaldzką, jedną z charakterystycznych formacji skalnych w okolicach Ciężkowic. Na fotografii można dostrzec jej naturalne ukształtowanie oraz otaczającą ją roślinność.',
    descriptionEn: 'The postcard presents Grunwald Rock, one of the distinctive rock formations near Ciężkowice. The photograph shows its natural shape and the surrounding vegetation.',
  },
  {
    src: '/images/kamieniolomy-ciezkowice.webp.jpg',
    title: 'Kamieniołomy w Ciężkowicach',
    titleEn: 'Quarries in Ciężkowice',
    description: 'Pocztówka przedstawia kamieniołomy w Ciężkowicach oraz prace prowadzone w skalistym terenie. Jest interesującym świadectwem dawnego wykorzystania lokalnych zasobów skalnych.',
    descriptionEn: 'The postcard shows the quarries in Ciężkowice and work carried out in the rocky terrain. It provides an interesting glimpse into the former use of local stone resources.',
  },
  {
    src: '/images/skala-czarownica.webp.jpg',
    title: 'Skała Czarownica w Ciężkowicach',
    titleEn: 'Witch Rock in Ciężkowice',
    description: 'Pocztówka ukazuje Skałę Czarownicę, charakterystyczną formację skalną w okolicach Ciężkowic. Jej nietypowy kształt sprawia, że jest jednym z rozpoznawalnych elementów tutejszego krajobrazu.',
    descriptionEn: 'The postcard shows Witch Rock, a distinctive rock formation near Ciężkowice. Its unusual shape makes it one of the recognizable features of the local landscape.',
  },
];


export function HistoryPage() {
  const lang: LanguageCode = useLangStore((store) => store.language);

  return (
    <main className="page article-page">
      <span className="eyebrow">{localization.hist_eb[lang]}</span>
      <h1>{localization.hist_header[lang]}</h1>
      <p>{localization.hist_desc[lang]}</p>

      <section className="article-card">
        <h2>{localization.hist_dates_head[lang]}</h2>
        <ul className="timeline-list">
          <li>
            <strong>1125</strong>
            <span>{localization.hist_date_1125[lang]}</span>
          </li>
          <li>
            <strong>1348</strong>
            <span>{localization.hist_date_1348[lang]}</span>
          </li>
          <li>
            <strong>1934</strong>
            <span>{localization.hist_date_1934[lang]}</span>
          </li>
          <li>
            <strong>1998</strong>
            <span>{localization.hist_date_1998[lang]}</span>
          </li>
          <li>
            <strong>2023</strong>
            <span>{localization.hist_date_2023[lang]}</span>
          </li>
        </ul>
      </section>

      <section className="article-card two-column-text">
        <div>
          <h2>{localization.hist_ff_1[lang]}</h2>
          <p>{localization.hist_ff_1_desc[lang]}</p>
        </div>
        <div>
          <h2>{localization.hist_ff_2[lang]}</h2>
          <p>{localization.hist_ff_2_desc[lang]}</p>
        </div>
      </section>

      <section className="article-card">
        <h2>
          {lang === 'pl'
            ? 'Dawne pocztówki z Ciężkowic'
            : 'Historical postcards of Ciężkowice'}
        </h2>
        <p>
          {lang === 'pl'
            ? 'Archiwalne pocztówki przedstawiające dawne widoki Ciężkowic i okolic.'
            : 'Archival postcards showing historical views of Ciężkowice and its surroundings.'}
        </p>

       
<div className="postcard-gallery">
  {postcards.map((postcard) => (
    <figure className="postcard-item" key={postcard.src}>
      <img
        src={postcard.src}
        alt={lang === 'pl' ? postcard.title : postcard.titleEn}
        loading="lazy"
      />
      <figcaption>
        {lang === 'pl' ? postcard.title : postcard.titleEn}
      </figcaption>
      <p className="postcard-description">
        {lang === 'pl' ? postcard.description : postcard.descriptionEn}
      </p>
    </figure>
  ))}
</div>

        <div className="postcard-source">
  <p>
    {lang === 'pl'
      ? 'Pocztówki udostępnione dzięki uprzejmości właściciela strony: '
      : 'Postcards used with the kind permission of the website owner: '}
    <a
      href="https://widokowki.gorlice.pl/index.php?cat=main"
      target="_blank"
      rel="noreferrer"
    >
      Gorlice i okolice na starej widokówce
    </a>.
  </p>
</div>
      </section>

      <p className="source-note">
        {localization.hist_footer[lang]}
      </p>
    </main>
  );
}
