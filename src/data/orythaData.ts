export interface Partner {
  turn: number;
  name: string;
  role: string;
  cedula: string;
  quotas: string;
  capital: string;
  address: string;
  topic: string;
  script: string;
}

export interface EstatutoTitle {
  code: string;
  title: string;
  summary: string;
}

export interface ActaPoint {
  label: string;
  description: string;
}

export interface RoadmapStep {
  stepCode: string;
  title: string;
  description: string;
  footerLabel: string;
  footerValue: string;
  accent: 'primary' | 'tertiary' | 'secondary' | 'success';
  iconName: 'verified' | 'receipt' | 'gavel' | 'landmark';
}

export interface TaxObligation {
  name: string;
  detail: string;
  rate: string;
  highlight?: boolean;
}

export interface ChamberPillar {
  title: string;
  description: string;
}

export type ProductCategory = 'Todos' | 'Cuidado Facial' | 'Maquillaje Mineral';

export interface Product {
  id: string;
  name: string;
  cartName: string;
  kicker: string;
  category: Exclude<ProductCategory, 'Todos'>;
  description: string;
  ingredients: string;
  volume: string;
  price: number;
  imageUrl: string;
  imageAlt: string;
  kickerTone: 'tertiary' | 'secondary' | 'primary';
}

export const BRAND_IMAGES = {
  hero: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDto5u0U3dXj83NHtnG_k09MkHBzOJa3aiAb3LKHSDEAFtX5F3CZnBv7iQhEm0eJj1aOjkdMzdqtRBjmTiSwT1vBWhllo5VU2Xm7qT91ntBxzOvSkfKirfz-SlXnlRO1TxzIy5CUxNPffrjBpuujJZY8Z2omnJg2izuNqfjqBRyKhi_qmwzeyWhrW15x3Lb3Q6DNC5o6sxOZzjstL5iH8yuZtUlfL7RkthcfJ607zhJoAfzfnABhPaoTw',
    alt: 'ORYTHA Dominican Republic — Beauty Born From Earth con Serum Iluminador, Ámbar y Larimar',
  },
  logoShowcase: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrAHds9QfAJvTCn_Oi2jlmpZgjK883x5m54Ql7yq1lm21NvIAtI8Y8OMsQPukV-mVrbDVJBeM2Ll6H6x9QyDnwrl-N9Rf8iViFUIznYmlK6tkKdqBP0WBCis78k-2eHXFKUCNyf12pYd3MG4J25bfuUoZysy_UKNmn2e_IduBK03HGspF1i2RQ4gNXJJCoiZpkQMbeKI5QR6CarT3ulZyVbSTvjCTb5c7HRcvl_zW1LL_QPcmLwZeORJl-s',
    alt: 'Logotipo oficial ORYTHA Dominican Republic con ilustración botánica dorada y flor de cayena',
  },
  galleryElixir: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrCmIuXZI7QPQ1BZvObUydgl8XTpEkbPAm4ujKcSJUu-H0REouQw66upR23SMfC6nuKZDTOihfFnJ2mpWSmfxrDnLrFJBrNwNyp_Tn79k6WfLgrB2Vh0qayQHe9Y89Upu9xfSylX1B1ycp8xKJp08j__8m8G_nvt_XHWbFV0BAKug_r6N4ZaAFPz1BFQRl5Z6NQP_BhmYXrDhuJZ8RTc3ONMv_RADEvifHmj0GxPeEjrUr6jjl3AQH5wfbM',
    alt: 'Elixir de Luz Dominicana, Ritual de Belleza Natural, Colección Botánica Esencial y Tesoros de la Tierra Dominicana',
  },
  galleryFuente: {
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrCL09InPYnHPCtoA2Xo_824zCP2TUxMTpO5yothSW5qVSmASs-WvY2gtuVoaLHUgaWxKYr7Fh6j61iVmlh1-uzzPRKWr8ibB7X9e09sKlipQANR53sA3ELffoGFC7DaDygWzhCkjpFS3JQvarRMGBBUco0OT8iPSMWnZzJXyBUz_By2rEjj_yHtwITmSDsCeEj0uIUULs-B4t0hJnf9kjUp9IZa2sGJKU0B4_Zpk-aVs0_2gd2cpVdRlw',
    alt: 'La Fuente Natural, El Arte de la Belleza, La Colección Esencial y Belleza Auténtica ORYTHA',
  },
};

export const PARTNERS: Partner[] = [
  {
    turn: 1,
    name: 'Darlyn Jiménez Ferreras',
    role: 'Presidente y Gerente Designado',
    cedula: '402-1250506-5',
    quotas: '1,000 (Nros. 1 a 1,000)',
    capital: 'RD$ 100,000.00 (20%)',
    address: 'Calle Fabroyan, Azua',
    topic: 'Tema: Constitución, Visión de Marca, Objeto Social y Gerencia (Arts. 1–5, 13–18 y 35)',
    script:
      'Abre la presentación explicando el nacimiento de ORYTHA BEAUTY, S.R.L. en Azua de Compostela, la protección del nombre comercial ante ONAPI, el objeto social cosmético y las facultades legales del Gerente y Apoderado Especial.',
  },
  {
    turn: 2,
    name: 'Crishanny Shazel Núñez Peña',
    role: 'Secretaria de la Asamblea',
    cedula: '402-1042039-0',
    quotas: '1,000 (Nros. 1,001 a 2,000)',
    capital: 'RD$ 100,000.00 (20%)',
    address: 'Sector La Colonia, Azua',
    topic: 'Tema: Capital Social, Cuotas, Cesión y Responsabilidad Limitada (Título II, Arts. 6–12)',
    script:
      'Detalla cómo se integra el capital social de RD$ 500,000.00 en 5,000 cuotas indivisibles, el derecho de preferencia de 30 días en cesiones a terceros y cómo la S.R.L. limita la responsabilidad de cada socio a su aporte.',
  },
  {
    turn: 3,
    name: 'Esmailin Corporán Jáquez Silverio',
    role: 'Socio(a) Fundador(a)',
    cedula: '010-0118774-7',
    quotas: '1,000 (Nros. 2,001 a 3,000)',
    capital: 'RD$ 100,000.00 (20%)',
    address: 'Sector El Simón, Azua',
    topic: 'Tema: Asambleas Generales, Quórum, Mayorías y Libros Sociales (Título IV, Arts. 20–25)',
    script:
      'Explica la diferencia entre Asamblea Ordinaria Anual y Extraordinaria, los plazos de convocatoria de 15 días, la validez de reuniones virtuales y la obligación de llevar el libro de actas y el Registro de Socios.',
  },
  {
    turn: 4,
    name: 'Félix Manuel Cordero',
    role: 'Socio Fundador',
    cedula: '010-0088514-3',
    quotas: '1,000 (Nros. 3,001 a 4,000)',
    capital: 'RD$ 100,000.00 (20%)',
    address: 'Sector La Bombita, Azua',
    topic: 'Tema: Proceso ante DGII, Impuestos Pagados, RNC 7028416120 y Reserva Legal (Título V, Arts. 26–30)',
    script:
      'Presenta el pago del impuesto del 1% de constitución (RD$ 5,000.00), la obtención del RNC 7028416120 y NCF, las obligaciones fiscales (ITBIS 18%, ISR 27%, IR-2) y la Reserva Legal del 5% hasta alcanzar el 10% del capital.',
  },
  {
    turn: 5,
    name: 'Carmen Julia Mejía Jiménez',
    role: 'Socia Fundadora',
    cedula: '010-0065168-5',
    quotas: '1,000 (Nros. 4,001 a 5,000)',
    capital: 'RD$ 100,000.00 (20%)',
    address: 'Los Multifamiliares, Azua',
    topic: 'Tema: Cámara de Comercio sin Objeciones, Solución de Controversias (CRC) y Cierre Comercial (Títulos VI–VII)',
    script:
      'Cierra explicando cómo se evitó toda objeción en la Cámara de Comercio, la mediación ante el CRC (Art. 34), las reglas de disolución y liquidación, e invita al público a probar la Colección Botánica ORYTHA.',
  },
];

export const ESTATUTOS_TITLES: EstatutoTitle[] = [
  {
    code: 'TÍTULO I · ARTS. 1–5',
    title: 'Constitución, Domicilio y Objeto',
    summary:
      'S.R.L. bajo nombre comercial ORYTHA, domicilio en Azua de Compostela, duración indefinida y objeto cosmético, digital y de marcas.',
  },
  {
    code: 'TÍTULO II · ARTS. 6–12',
    title: 'Capital y Cuotas Sociales',
    summary:
      'RD$ 500,000.00 en 5,000 cuotas de RD$ 100.00 pagadas al 100%. Derecho de preferencia de 30 días y responsabilidad limitada al aporte.',
  },
  {
    code: 'TÍTULO III · ARTS. 13–19',
    title: 'Administración y Gerencia',
    summary:
      'Gerente con amplios poderes bancarios, contractuales y sanitarios (Art. 15), con límites de autorización previa (Art. 16) y no competencia.',
  },
  {
    code: 'TÍTULO IV · ARTS. 20–25',
    title: 'Asambleas Generales',
    summary:
      'Ordinaria anual dentro de 120 días; Extraordinaria con mayoría de 3/4 partes. Convocatoria con 15 días de antelación y validez virtual.',
  },
  {
    code: 'TÍTULO V · ARTS. 26–30',
    title: 'Ejercicio Social y Beneficios',
    summary:
      'Año fiscal 1 enero – 31 diciembre. Declaración ante DGII (Art. 27) y Reserva Legal obligatoria del 5% anual hasta alcanzar el 10% del capital.',
  },
  {
    code: 'TÍTULOS VI–VII · ARTS. 31–37',
    title: 'Disolución y Disposiciones',
    summary:
      'Liquidación ordenada, mediación ante el CRC de la Cámara de Comercio (Art. 34) y poder especial de registro a Darlyn Jiménez Ferreras (Art. 35).',
  },
];

export const ACTA_POINTS: ActaPoint[] = [
  {
    label: 'PUNTO PRIMERO',
    description:
      'Aprobar la constitución como Sociedad de Responsabilidad Limitada: ORYTHA BEAUTY, S.R.L. (nombre comercial ORYTHA).',
  },
  {
    label: 'PUNTO SEGUNDO',
    description:
      'Aprobar íntegramente los Estatutos Sociales firmados el 10 de agosto de 2026, leídos artículo por artículo.',
  },
  {
    label: 'PUNTO TERCERO',
    description:
      'Verificar la suscripción y pago total de RD$ 500,000.00 en 5,000 cuotas sociales (1,000 cuotas por cada socio).',
  },
  {
    label: 'PUNTO CUARTO',
    description:
      'Designar como Gerente a Darlyn Jiménez Ferreras (Cédula 402-1250506-5), quien aceptó el cargo sin incompatibilidades.',
  },
  {
    label: 'PUNTOS QUINTO Y SEXTO',
    description:
      'Prescindir de Comisario de Cuentas en esta etapa inicial y autorizar apertura de cuentas bancarias en Azua de Compostela.',
  },
  {
    label: 'PUNTO SÉPTIMO',
    description:
      'Otorgar poder especial a Darlyn Jiménez Ferreras para gestionar el Registro Mercantil, DGII y ONAPI.',
  },
];

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    stepCode: 'PASO 1 · ONAPI',
    title: 'Marca en ONAPI',
    description:
      'Registro del nombre comercial ORYTHA y signos distintivos ante la Oficina Nacional de la Propiedad Industrial.',
    footerLabel: 'Tasa oficial',
    footerValue: 'RD$ 4,755.00',
    accent: 'primary',
    iconName: 'verified',
  },
  {
    stepCode: 'PASO 2 · DGII (1%)',
    title: 'Impuesto 1% DGII',
    description:
      'Pago obligatorio del 1% del capital social en Impuestos Internos antes de depositar en Cámara de Comercio.',
    footerLabel: '1% de RD$ 500k',
    footerValue: 'RD$ 5,000.00',
    accent: 'tertiary',
    iconName: 'receipt',
  },
  {
    stepCode: 'PASO 3 · CÁMARA',
    title: 'Registro Mercantil',
    description:
      'Depósito en la Cámara de Comercio de Azua de Estatutos, Acta Constitutiva, Nómina, cédulas y recibo DGII del 1%.',
    footerLabel: 'Estado',
    footerValue: 'Sin objeciones',
    accent: 'success',
    iconName: 'gavel',
  },
  {
    stepCode: 'PASO 4 · DGII RNC',
    title: 'RNC y Comprobantes NCF',
    description:
      'Inscripción en el Registro Nacional de Contribuyentes (RNC 7028416120) y alta de NCF para facturar legalmente.',
    footerLabel: 'RNC Activo',
    footerValue: '7028416120',
    accent: 'secondary',
    iconName: 'landmark',
  },
];

export const DGII_TAXES: TaxObligation[] = [
  {
    name: 'Impuesto de Constitución (Pago Inicial)',
    detail: '1% sobre RD$ 500,000.00 de capital social',
    rate: 'RD$ 5,000.00',
    highlight: true,
  },
  {
    name: 'ITBIS (Transferencias de Bienes)',
    detail: 'Declaración mensual IT-1 en cada venta',
    rate: '18%',
  },
  {
    name: 'ISR Corporativo (Declaración IR-2)',
    detail: 'Sobre renta neta anual + Anticipos mensuales',
    rate: '27%',
  },
  {
    name: 'Activos y Formatos 606/607',
    detail: 'Envío mensual de compras/ventas + 1% activos',
    rate: '1% anual',
  },
];

export const CHAMBER_PILLARS: ChamberPillar[] = [
  {
    title: 'Consistencia exacta de datos:',
    description:
      'Nombres, cédulas y domicilios de los 5 socios idénticos en Estatutos, Acta y Nómina.',
  },
  {
    title: 'Capital 100% suscrito y pagado:',
    description:
      'Cumpliendo el Art. 7 con 5,000 cuotas indivisibles de RD$ 100.00 c/u y recibo del 1% DGII adjunto.',
  },
  {
    title: 'Objeto social claro y lícito:',
    description:
      'Art. 4 redactado con actividades específicas de cosmética, comercio electrónico y registros sanitarios.',
  },
  {
    title: 'Aceptación formal del Gerente:',
    description:
      'Declaración expresa de Darlyn Jiménez Ferreras de no estar afectado por inhabilidad legal (Punto 4 del Acta).',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'serum',
    name: 'Serum Iluminador',
    cartName: 'Serum Iluminador ORYTHA',
    kicker: 'ELIXIR ESTRELLA',
    category: 'Cuidado Facial',
    description:
      'Ámbar dominicano y extractos de larimar para luminosidad inmediata y firmeza.',
    ingredients: 'Resina de Ámbar, Mineral de Larimar, Vitamina C Botánica',
    volume: '30 ml · Vidrio esmerilado',
    price: 1850,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAZCumQ49Yyc_K9jt2WuVlKjIKW2e_hEhbMdDAStDd6L9wa1ziYSAYApsGkkdQL7rGooGS2ACOgFbVhlA93_jPj2KMbriI5cFpZgC2P62wJA5q5XKnvbeAfYqF_At_4w4Bgxftn5Jv1a_gT-2zIFtvACINiO6YR-Dz2wWglamyzpO5ZcmUzu-M7axzn-_rJUzaItN-5m7EAatBECRaRNSIyUz_xtGI5A8n2bo4lo8ZTT4yaVmsxnm_spr0',
    imageAlt: 'Serum Iluminador ORYTHA con Ámbar y Larimar',
    kickerTone: 'tertiary',
  },
  {
    id: 'tonico',
    name: 'Tónico Facial Botánico',
    cartName: 'Tónico Facial Botánico',
    kicker: 'EQUILIBRIO MINERAL',
    category: 'Cuidado Facial',
    description:
      'Refresca, tonifica y prepara la piel con aguas florales y oligoelementos naturales.',
    ingredients: 'Hidrolato de Cayena, Agua Termal Mineral, Aloe Dominicano',
    volume: '120 ml · Tapa de bambú',
    price: 1250,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCmIuXZI7QPQ1BZvObUydgl8XTpEkbPAm4ujKcSJUu-H0REouQw66upR23SMfC6nuKZDTOihfFnJ2mpWSmfxrDnLrFJBrNwNyp_Tn79k6WfLgrB2Vh0qayQHe9Y89Upu9xfSylX1B1ycp8xKJp08j__8m8G_nvt_XHWbFV0BAKug_r6N4ZaAFPz1BFQRl5Z6NQP_BhmYXrDhuJZ8RTc3ONMv_RADEvifHmj0GxPeEjrUr6jjl3AQH5wfbM',
    imageAlt: 'Tónico Facial Botánico ORYTHA',
    kickerTone: 'secondary',
  },
  {
    id: 'crema',
    name: 'Crema Hidratante',
    cartName: 'Crema Hidratante ORYTHA',
    kicker: 'NUTRICIÓN PROFUNDA',
    category: 'Cuidado Facial',
    description:
      'Fórmula sedosa con mantecas botánicas que sella la hidratación todo el día.',
    ingredients: 'Manteca de Cacao Orgánico, Aceite de Moringa, Ceramidas Vegetales',
    volume: '50 ml · Vidrio reciclable',
    price: 1650,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCL09InPYnHPCtoA2Xo_824zCP2TUxMTpO5yothSW5qVSmASs-WvY2gtuVoaLHUgaWxKYr7Fh6j61iVmlh1-uzzPRKWr8ibB7X9e09sKlipQANR53sA3ELffoGFC7DaDygWzhCkjpFS3JQvarRMGBBUco0OT8iPSMWnZzJXyBUz_By2rEjj_yHtwITmSDsCeEj0uIUULs-B4t0hJnf9kjUp9IZa2sGJKU0B4_Zpk-aVs0_2gd2cpVdRlw',
    imageAlt: 'Crema Hidratante Luminescence ORYTHA',
    kickerTone: 'primary',
  },
  {
    id: 'polvo',
    name: 'Polvo Suelto Mineral',
    cartName: 'Polvo Suelto Mineral',
    kicker: 'MAQUILLAJE MINERAL',
    category: 'Maquillaje Mineral',
    description:
      'Acabado aterciopelado que unifica el tono, controla el brillo y cuida tu piel.',
    ingredients: 'Mica Purificada, Arcilla Blanca del Sur, Óxidos Minerales',
    volume: '20 g · Tamiz dosificador',
    price: 1450,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDo0Mh7bYTe7ReWjCf4J_C72u6MJSvO1vXYhktrrcDFTwTuOUZfRi1cjb1d9APsyV43TFj2DKhacnmqAOam96cQdfm78kqFREJgrky7fieT5yTeBIOCIvORos41SQ2gu6ztIPn0BXuyRFcYvCFom_8HeiLF9Vb1Nf3sFTkhdfVuiFq8tGBY-RSbSzjXvHK-IREgtxiZIQKl5RDtNUCD6IxGflBI4gHvJgwVgLWXP-qust7wQ-yQ1uaE9qU',
    imageAlt: 'Polvo Suelto Mineral ORYTHA',
    kickerTone: 'tertiary',
  },
];

export function formatRD(value: number): string {
  return (
    'RD$ ' +
    value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
