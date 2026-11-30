export const asset = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export const lessonUrl = (slug: string) => asset(`/aulas/${slug}/`);
