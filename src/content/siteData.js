export const siteData = {
  companyName: 'Alma Retic Estructuras',
  tagline: 'Estructuras de acero, tinglados y kits metálicos',
  whatsappNumber: '5491125317726',
  whatsappMessage:
    'Hola, quiero una cotización orientativa para un galpón metálico.',
  hero: {
    title: 'Galpones metálicos y estructuras a medida',
    subtitle:
      'Fabricamos y montamos galpones, tinglados y kits metálicos para empresas, campos, depósitos y proyectos industriales.',
    metrics: [
      { value: '2026', label: 'Valores orientativos actualizados' },
      { value: '5 pasos', label: 'Desde la consulta hasta la entrega' },
      { value: '70%', label: 'Referencia del kit sin montaje' },
    ],
  },
  services: [
    {
      index: '01',
      title: 'Galpón cerrado',
      description:
        'Solución completa para depósito, producción o resguardo con cerramiento metálico.',
    },
    {
      index: '02',
      title: 'Tinglado / esqueleto metálico',
      description:
        'Estructuras abiertas para sombra, cobertura, maniobra y ampliaciones productivas.',
    },
    {
      index: '03',
      title: 'Kit metálico sin montaje',
      description:
        'Entrega de estructura lista para obra, ideal para clientes que resuelven el montaje por cuenta propia.',
    },
    {
      index: '04',
      title: 'Montaje llave en mano',
      description:
        'Fabricación, traslado y montaje coordinado para reducir tiempos y simplificar el proyecto.',
    },
    {
      index: '05',
      title: 'Estructuras a medida',
      description:
        'Adaptamos dimensiones, altura y configuración según uso, terreno y requerimientos técnicos.',
    },
  ],
  pricingPerSquareMeter: [
    {
      id: 'closed',
      name: 'Galpón cerrado',
      price: 135000,
      note: 'Hasta 5 m de altura',
      description:
        'Referencia llave en mano para estructura cerrada hasta 5 metros de altura.',
    },
    {
      id: 'skeleton',
      name: 'Tinglado / esqueleto',
      price: 100000,
      note: 'Hasta 5 m de altura',
      description:
        'Referencia llave en mano para estructura abierta o esqueleto metálico.',
    },
  ],
  baseHeightIncluded: 5,
  extraHeightPricePerSquareMeter: 10000,
  kits: [
    {
      name: 'Kit Chico 6x12m',
      size: '6 x 12 metros',
      areaLabel: '72m2',
      skeletonPrice: 7200000,
      closedPrice: 9720000,
    },
    {
      name: 'Kit Medio 10x15m',
      size: '10 x 15 metros',
      areaLabel: '150m2',
      skeletonPrice: 15000000,
      closedPrice: 20250000,
    },
    {
      name: 'Kit Grande 12x20m',
      size: '12 x 20 metros',
      areaLabel: '240m2',
      skeletonPrice: 24000000,
      closedPrice: 32400000,
    },
  ],
  kitNote:
    'El kit sin montaje equivale aproximadamente al 70% del precio llave en mano.',
  kitExample:
    'Ejemplo: Kit Medio cerrado llave en mano: $20.250.000. Kit solo: $14.200.000 aprox.',
  includes: ['Estructura metálica', 'Chapa', 'Montaje', 'Plano'],
  excludes: [
    'Fundaciones',
    'Piso',
    'Zinguería',
    'Canaletas',
    'Aislación',
    'Trámites',
    'Electricidad',
  ],
  gutterNote:
    'Zinguería y canaletas: entre $15.000 y $25.000 por metro lineal aproximadamente.',
  processSteps: [
    'Nos contás medidas y tipo de galpón.',
    'Armamos una cotización orientativa.',
    'Revisamos detalles técnicos.',
    'Fabricamos y montamos.',
    'Entregamos el proyecto terminado.',
  ],
  galleryAlt: [
    'Galpón metálico en proceso de montaje',
    'Estructura metálica urbana con cubierta instalada',
    'Columnas y vigas metálicas durante la obra',
    'Tinglado metálico terminado en entorno natural',
  ],
}
