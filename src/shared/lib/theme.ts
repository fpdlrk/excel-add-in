export type ThemeName = "blue" | "dark" | "white" | "pink" | "purple";

export const setTheme = (theme: ThemeName) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
};

export const initTheme = (defaultTheme: ThemeName = "blue") => {
  const saved = (localStorage.getItem("theme") as ThemeName) || defaultTheme;
  setTheme(saved);
};
