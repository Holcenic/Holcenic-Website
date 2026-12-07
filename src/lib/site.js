export const lenisRef = { current: null };

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -72, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export const EASE = [0.22, 1, 0.36, 1];

export const IMG = {
  creator: "https://images.unsplash.com/photo-1758272421501-3544e546cb13?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
  creatorAvatar: "https://images.unsplash.com/photo-1758272421501-3544e546cb13?crop=faces&fit=crop&w=160&h=160&q=80",
  fintech: "https://images.unsplash.com/photo-1556742031-c6961e8560b0?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600",
  team: "https://images.unsplash.com/photo-1714976326729-1ffbddfc1c2e?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
};
