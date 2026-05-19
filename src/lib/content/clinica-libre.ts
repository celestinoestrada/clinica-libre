/**
 * Contenido y assets — Clínica Libre
 * Imágenes no aptas (no usar): pizza/cerveza, reunión corporativa, estudiantes secundaria, oficina grunge
 */

export const IMAGES = {
  logo: {
    /** Copia canónica de `Logo Libre Tratamiento de Adicciones transparente.png` */
    src: "/logo-clinica-libre.png",
    alt: "Clínica Libre — Tratamiento de Adicciones",
  },
  hero: {
    src: "/young-woman-walking-on-the-wooden-pier-at-the-calm-2026-03-19-05-31-33-utc.jpg",
    alt: "Mujer caminando con calma hacia un horizonte sereno, símbolo de un nuevo comienzo",
  },
  humanReality: {
    src: "/hands-of-guy-with-post-traumatic-syndrome-holding-2026-03-24-10-13-24-utc.jpg",
    alt: "Manos entrelazadas en un gesto de contención y apoyo emocional",
  },
  whoWeAre: {
    src: "/group-therapy-mental-help-and-psychologist-suppor-2026-03-25-02-23-46-utc.jpg",
    alt: "Espacio de acompañamiento profesional con ambiente cálido y respetuoso",
  },
  families: {
    src: "/friends-enjoying-relaxing-conversation-in-airy-liv-2026-01-09-07-11-14-utc.jpg",
    alt: "Familia conversando con tranquilidad en un espacio luminoso y acogedor",
  },
} as const;

export type GallerySpace = {
  name: string;
  label: string;
  alt: string;
  src?: string;
  placeholderSlug?: string;
};

export const GALLERY_SPACES: GallerySpace[] = [
  {
    name: "Sala de relajación",
    label: "Bienestar",
    src: "/modern-lounge-and-relaxation-room-in-the-fitness-c-2026-03-24-15-27-22-utc.jpg",
    alt: "Sala moderna de relajación con iluminación cálida y mobiliario cómodo",
  },
  {
    name: "Espacio de calma",
    label: "Introspección",
    src: "/stylish-interior-with-wooden-chair-accessories-a-2026-03-09-22-08-45-utc.jpg",
    alt: "Interior minimalista con silla de madera y luz natural suave",
  },
  {
    name: "Área de descanso",
    label: "Estabilidad",
    src: "/swimming-pool-with-sofa-2026-01-08-06-08-10-utc.jpg",
    alt: "Zona de descanso con agua y sofá en ambiente sereno",
  },
  {
    name: "Hall de bienvenida",
    label: "Acogida",
    src: "/tropical-hotel-lobby-2026-03-19-23-08-12-utc.jpg",
    alt: "Hall amplio y luminoso que transmite calma y hospitalidad",
  },
  {
    name: "Jardín de meditación",
    label: "Naturaleza",
    src: "/woman-relaxing-and-meditating-at-sunset-on-green-h-2026-03-17-08-41-51-utc.jpg",
    alt: "Persona meditando al atardecer en un entorno verde y tranquilo",
  },
  {
    name: "Consultorio privado",
    label: "Privacidad",
    src: "/consultorio-privado-atencion-individual.jpg",
    alt: "Consultorio privado para atención individual con ambiente reservado y tranquilo",
  },
];

export type CareBlock = {
  title: string;
  desc: string;
  tag: string;
  src?: string;
  placeholderSlug?: string;
  alt: string;
};

export const CARE_BLOCKS: CareBlock[] = [
  {
    title: "Evaluación Integral",
    tag: "01",
    desc: "Valoración inicial orientada a comprender las necesidades físicas, emocionales y personales de cada paciente.",
    src: "/people-sitting-in-a-circle-talking-2026-03-25-04-00-54-utc.jpg",
    alt: "Grupo en círculo durante sesión de escucha y acompañamiento",
  },
  {
    title: "Acompañamiento Especializado",
    tag: "02",
    desc: "Seguimiento profesional enfocado en estabilidad emocional y recuperación progresiva.",
    src: "/group-therapy-mental-help-and-psychologist-suppor-2026-03-25-02-23-46-utc.jpg",
    alt: "Profesional acompañando en espacio terapéutico grupal",
  },
  {
    title: "Atención Humana",
    tag: "03",
    desc: "Creemos en el respeto, la empatía y el acompañamiento cercano durante todo el proceso.",
    src: "/hands-of-guy-with-post-traumatic-syndrome-holding-2026-03-24-10-13-24-utc.jpg",
    alt: "Gestos de contención humana y apoyo emocional",
  },
  {
    title: "Integración Familiar",
    tag: "04",
    desc: "La recuperación también implica reconstruir vínculos y fortalecer el entorno emocional.",
    src: "/friends-enjoying-relaxing-conversation-in-airy-liv-2026-01-09-07-11-14-utc.jpg",
    alt: "Familiares conversando en un espacio cálido y luminoso",
  },
];

export const HUMAN_REALITY_CHAPTERS = [
  {
    num: "01",
    title: "No estás solo",
    text: "La adicción no afecta solamente a una persona. Impacta emociones, relaciones, estabilidad y proyectos de vida.",
  },
  {
    num: "02",
    title: "En silencio",
    text: "Muchas personas viven estos procesos con miedo, con incertidumbre, y pensando que ya no existe salida.",
  },
  {
    num: "03",
    title: "Hay salida",
    text: "Pero sí existe. Todavía es posible volver a empezar.",
  },
];

export const TESTIMONIALS = [
  { text: "Volví a sentir esperanza después de muchos años." },
  { text: "Aquí encontré acompañamiento real, no juicio." },
  { text: "La experiencia cambió completamente nuestra vida familiar." },
  { text: "Por primera vez sentí que alguien realmente entendía mi situación." },
];

export const DIFFERENTIATORS = [
  { title: "Atención Integral", desc: "Procesos enfocados en bienestar físico, emocional y mental." },
  { title: "Enfoque Humano", desc: "Acompañamiento cercano y personalizado." },
  { title: "Espacios de Bienestar", desc: "Ambientes diseñados para transmitir calma y estabilidad." },
  { title: "Privacidad y Respeto", desc: "Procesos confidenciales y atención digna." },
];

export const PHILOSOPHY_WORDS = [
  "Humanidad",
  "·",
  "Esperanza",
  "·",
  "Dignidad",
  "·",
  "Libertad",
];

/** Imágenes subidas pero no aptas para la marca — conservar en /public, no referenciar */
export const UNSUITABLE_UPLOADS = [
  "business-team-in-group-meeting-discussing-ideas-in-2026-01-20-08-31-45-utc.jpg",
  "friends-enjoy-pizza-and-beer-indoors-together-2026-01-09-11-08-00-utc.jpg",
  "group-of-multiracial-high-school-students-sitting-2026-01-09-10-13-10-utc.jpg",
  "young-people-working-in-the-grunge-office-2026-01-08-05-45-06-utc.jpg",
] as const;
