import { useMemo, useState } from 'react'
import './App.css'
import heroImage from './assets/alma/hero.webp'
import logoImage from './assets/alma/logo-retic.webp'
import galleryOne from './assets/alma/gallery-1.webp'
import galleryTwo from './assets/alma/gallery-2.webp'
import galleryThree from './assets/alma/gallery-3.webp'
import galleryFour from './assets/alma/gallery-4.webp'
import { siteData } from './content/siteData'
import { formatCurrency } from './utils/formatters'

const galleryImages = [galleryOne, galleryTwo, galleryThree, galleryFour]

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

function WhatsAppButton({ className = '', children, number, message }) {
  const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={children}
    >
      {children}
    </a>
  )
}

function App() {
  const [squareMeters, setSquareMeters] = useState(150)
  const [structureType, setStructureType] = useState('closed')
  const [height, setHeight] = useState(5)

  const calculatorResult = useMemo(() => {
    const safeMeters = Number(squareMeters) || 0
    const safeHeight = Number(height) || 0
    const selectedType = siteData.pricingPerSquareMeter.find(
      (item) => item.id === structureType,
    )
    const basePrice = selectedType?.price ?? 0
    const extraMeters = Math.max(safeHeight - siteData.baseHeightIncluded, 0)
    const pricePerSquareMeter =
      basePrice + extraMeters * siteData.extraHeightPricePerSquareMeter
    const total = safeMeters * pricePerSquareMeter

    return {
      total,
      pricePerSquareMeter,
      extraMeters,
      selectedType,
    }
  }, [height, squareMeters, structureType])

  return (
    <div className="page-shell">
      <header className="hero-section">
        <div className="hero-section__backdrop">
          <img
            src={heroImage}
            alt="Estructura metálica instalada por Alma Retic Estructuras"
          />
        </div>

        <div className="container hero-section__content">
          <div className="hero-copy">
            <div className="brand-lockup">
              <img src={logoImage} alt="Logo Alma Retic Estructuras" />
              <div>
                <p>{siteData.companyName}</p>
                <span>{siteData.tagline}</span>
              </div>
            </div>

            <div className="hero-copy__text">
              <span className="eyebrow">Galpones, tinglados y kits 2026</span>
              <h1>{siteData.hero.title}</h1>
              <p>{siteData.hero.subtitle}</p>
            </div>

            <div className="hero-actions">
              <WhatsAppButton
                className="button button--primary"
                number={siteData.whatsappNumber}
                message={siteData.whatsappMessage}
              >
                Consultar por WhatsApp
              </WhatsAppButton>

              <a className="button button--secondary" href="#kits">
                Ver kits y precios
              </a>
            </div>

            <ul className="hero-metrics" aria-label="Datos clave">
              {siteData.hero.metrics.map((metric) => (
                <li key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="hero-panel">
            <span className="hero-panel__label">Valores orientativos 2026</span>
            <ul>
              {siteData.pricingPerSquareMeter.map((item) => (
                <li key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.note}</span>
                  </div>
                  <em>{formatCurrency(item.price)}/m²</em>
                </li>
              ))}
            </ul>
            <p>
              Altura extra: <strong>{formatCurrency(siteData.extraHeightPricePerSquareMeter)}/m²</strong>{' '}
              por cada metro adicional.
            </p>
          </aside>
        </div>
      </header>

      <main>
        <section className="section" id="servicios">
          <div className="container">
            <SectionHeading
              eyebrow="Servicios"
              title="Soluciones metálicas para obra nueva, ampliación o producción"
              description="Diseñamos, fabricamos y montamos estructuras de acero para depósitos, campos, empresas y proyectos a medida."
            />

            <div className="services-grid">
              {siteData.services.map((service) => (
                <article className="service-card" key={service.title}>
                  <span>{service.index}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--accent" id="precios">
          <div className="container">
            <SectionHeading
              eyebrow="Precios orientativos"
              title="Referencias claras para estimar tu inversión"
              description="Los valores publicados son orientativos y pueden variar según medidas finales, altura, ubicación, fundaciones y detalles técnicos."
            />

            <div className="pricing-grid">
              {siteData.pricingPerSquareMeter.map((item) => (
                <article className="pricing-card" key={item.id}>
                  <span className="pricing-card__badge">{item.note}</span>
                  <h3>{item.name}</h3>
                  <strong>{formatCurrency(item.price)}/m²</strong>
                  <p>{item.description}</p>
                </article>
              ))}

              <article className="pricing-card pricing-card--highlight">
                <span className="pricing-card__badge">Altura adicional</span>
                <h3>Recargo por altura extra</h3>
                <strong>
                  +{formatCurrency(siteData.extraHeightPricePerSquareMeter)}/m²
                </strong>
                <p>
                  Se suma por cada metro adicional por encima de los{' '}
                  {siteData.baseHeightIncluded} metros.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="kits">
          <div className="container">
            <SectionHeading
              eyebrow="Kits disponibles"
              title="Opciones listas para cotizar más rápido"
              description="Podés tomar estos kits como base y después ajustar medidas, cerramientos o alcance de montaje."
            />

            <div className="kits-grid">
              {siteData.kits.map((kit) => (
                <article className="kit-card" key={kit.name}>
                  <div className="kit-card__top">
                    <div>
                      <span className="eyebrow">{kit.areaLabel}</span>
                      <h3>{kit.name}</h3>
                    </div>
                    <p>{kit.size}</p>
                  </div>

                  <dl>
                    <div>
                      <dt>Esqueleto</dt>
                      <dd>{formatCurrency(kit.skeletonPrice)}</dd>
                    </div>
                    <div>
                      <dt>Cerrado</dt>
                      <dd>{formatCurrency(kit.closedPrice)}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            <div className="note-panel">
              <p>{siteData.kitNote}</p>
              <strong>{siteData.kitExample}</strong>
            </div>
          </div>
        </section>

        <section className="section section--split" id="incluye">
          <div className="container split-layout">
            <div>
              <SectionHeading
                eyebrow="Alcance"
                title="Qué incluye y qué no incluye la propuesta base"
                description="Así evitamos confusiones y tu cotización arranca con expectativas claras desde el primer contacto."
              />
            </div>

            <div className="include-grid">
              <article className="check-card">
                <h3>Incluye</h3>
                <ul>
                  {siteData.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="check-card check-card--muted">
                <h3>No incluye</h3>
                <ul>
                  {siteData.excludes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="range-card">
                <span className="eyebrow">Adicional estimado</span>
                <h3>Zinguería y canaletas</h3>
                <p>{siteData.gutterNote}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--calculator" id="calculadora">
          <div className="container calculator-layout">
            <div className="formula-card">
              <SectionHeading
                eyebrow="Calculadora rápida"
                title="Una referencia inmediata para vender y presupuestar"
                description="Usá estas fórmulas como guía comercial interna y esta calculadora para dar una respuesta inicial al cliente."
              />

              <div className="formula-boxes">
                <article>
                  <span>Precio de venta</span>
                  <strong>costo / 0.65</strong>
                </article>
                <article>
                  <span>Ganancia</span>
                  <strong>precio de venta - costo</strong>
                </article>
              </div>
            </div>

            <div className="calculator-card">
              <div className="calculator-card__header">
                <span className="eyebrow">Estimador</span>
                <h3>Calculá un valor orientativo</h3>
              </div>

              <div className="form-grid">
                <label>
                  <span>Metros cuadrados</span>
                  <input
                    type="number"
                    min="1"
                    value={squareMeters}
                    onChange={(event) => setSquareMeters(event.target.value)}
                  />
                </label>

                <label>
                  <span>Tipo de estructura</span>
                  <select
                    value={structureType}
                    onChange={(event) => setStructureType(event.target.value)}
                  >
                    {siteData.pricingPerSquareMeter.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  <span>Altura en metros</span>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    value={height}
                    onChange={(event) => setHeight(event.target.value)}
                  />
                </label>
              </div>

              <div className="calculator-result">
                <p>Precio estimado</p>
                <strong>{formatCurrency(calculatorResult.total)}</strong>
                <span>
                  {formatCurrency(calculatorResult.pricePerSquareMeter)}/m² para{' '}
                  {calculatorResult.selectedType?.name?.toLowerCase()}
                </span>
              </div>

              <p className="calculator-note">
                Valor orientativo sujeto a revisión técnica, ubicación, fundaciones,
                cerramientos, disponibilidad y detalles de fabricación.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="proceso">
          <div className="container">
            <SectionHeading
              eyebrow="Proceso de trabajo"
              title="Un recorrido simple desde la consulta hasta la entrega"
              description="Buscamos que el cliente entienda rápido cómo avanzamos y qué esperar en cada etapa."
            />

            <div className="process-grid">
              {siteData.processSteps.map((step, index) => (
                <article className="process-card" key={step}>
                  <span>0{index + 1}</span>
                  <p>{step}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--gallery" id="galeria">
          <div className="container">
            <SectionHeading
              eyebrow="Trabajos reales"
              title="Estructuras fabricadas y montadas por Alma Retic"
              description="Seleccionamos imágenes reales de obra, montaje y terminación para mostrar el tipo de trabajo que realiza la empresa."
            />

            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <figure className="gallery-card" key={image}>
                  <img
                    src={image}
                    alt={siteData.galleryAlt[index]}
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--cta" id="contacto">
          <div className="container">
            <div className="cta-card">
              <span className="eyebrow">Presupuesto</span>
              <h2>Pedí tu presupuesto para tu galpón metálico</h2>
              <p>
                Enviamos una cotización orientativa según medidas, altura y tipo de
                estructura.
              </p>

              <WhatsAppButton
                className="button button--primary"
                number={siteData.whatsappNumber}
                message={siteData.whatsappMessage}
              >
                Consultar por WhatsApp
              </WhatsAppButton>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>{siteData.companyName}</p>
          <span>Galpones metálicos, tinglados, estructuras de acero y kits 2026.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
