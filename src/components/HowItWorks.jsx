import { EXAMPLE_WHATSAPP_NUMBER } from "../lib/contact";

const WA_MESSAGE = "Merhaba, pasta siparişi hakkında bilgi almak istiyorum.";
const WA_URL = `https://wa.me/${EXAMPLE_WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;

const steps = [
  {
    number: "01",
    title: "Fikrinizi paylaşın",
    description: "Kutlama tarihinizi, kişi sayısını ve ilham aldığınız tasarımı iletin.",
    icon: "message",
  },
  {
    number: "02",
    title: "Detayları birlikte seçelim",
    description: "Tema, renk, ölçü ve lezzet tercihlerinizi birlikte netleştirelim.",
    icon: "palette",
  },
  {
    number: "03",
    title: "Pastanız hazırlansın",
    description: "Onayladığınız tasarımı kutlamanıza özel olarak hazırlayalım.",
    icon: "cake",
  },
  {
    number: "04",
    title: "Teslimatı planlayalım",
    description: "Teslimat ya da teslim alma ayrıntılarını önceden konuşalım.",
    icon: "package",
  },
];

const stepIcons = {
  message: (
    <>
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-4 2v-5.5A7.5 7.5 0 1 1 20 11.5Z" />
      <path d="M8 10h8M8 14h5" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.5-3.3 1.7 1.7 0 0 1 1.3-2.8H17a4 4 0 0 0 4-4c0-4.4-4-7.9-9-7.9Z" />
      <circle cx="7.5" cy="11" r=".8" />
      <circle cx="10" cy="7.5" r=".8" />
      <circle cx="15" cy="7.5" r=".8" />
    </>
  ),
  cake: (
    <>
      <path d="M4 13h16v7H4zM4 16h16M8 13V9m4 4V8m4 5V9" />
      <path d="M6 9c0-1 1-2 2-2s2 1 2 2m2-1c0-1 1-2 2-2s2 1 2 2" />
    </>
  ),
  package: (
    <>
      <path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z" />
      <path d="m3 7 9 5 9-5m-9 5v9m-4-15 9 5" />
    </>
  ),
};

function StepIcon({ name }) {
  return (
    <svg
      className="process-step__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {stepIcons[name]}
    </svg>
  );
}

export default function HowItWorks() {
  return (
    <section className="process section-pad" id="siparis" aria-labelledby="process-title">
      <div className="process__layout page-wrap">
        <div className="process__content">
          <div className="section-heading section-heading--left">
            <p className="eyebrow">Siparişten kutlamaya</p>
            <h2 id="process-title">Fikrinizden kutlamanıza.</h2>
            <p>İlk mesajdan teslim gününe kadar her ayrıntıyı birlikte planlayalım.</p>
          </div>

          <ol className="process__steps">
            {steps.map((step) => (
              <li className="process-step" key={step.number}>
                <span className="process-step__number">{step.number}</span>
                <div className="process-step__copy">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <StepIcon name={step.icon} />
              </li>
            ))}
          </ol>

          <a className="button button--whatsapp" href={WA_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp’tan planlayın
            <svg className="process__cta-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.52 3.48A11.78 11.78 0 0 0 12.13 0C5.59 0 .26 5.32.25 11.86c0 2.09.55 4.14 1.59 5.94L.2 24l6.34-1.66a11.9 11.9 0 0 0 5.58 1.42h.01c6.54 0 11.87-5.32 11.87-11.86a11.8 11.8 0 0 0-3.48-8.42ZM12.13 21.75a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.37a9.84 9.84 0 0 1-1.51-5.26c0-5.46 4.45-9.9 9.91-9.9a9.84 9.84 0 0 1 7 2.9 9.85 9.85 0 0 1 2.9 7c-.01 5.45-4.45 9.89-9.91 9.89Zm5.44-7.41c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.91-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
            </svg>
          </a>
        </div>

        <div className="process__gallery" role="group" aria-label="Örnek pasta tasarımları">
          <div className="process-photo process-photo--main">
            <img src="/images/cake-sample-01.jpg" alt="Özel tasarım butik pasta örneği" loading="lazy" />
          </div>
          <div className="process-photo">
            <img src="/images/cake-sample-05.jpg" alt="Çikolatalı pasta dilimi" loading="lazy" />
          </div>
          <div className="process-photo">
            <img src="/images/cake-sample-06.jpg" alt="Fındıklı çikolatalı cupcake" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
