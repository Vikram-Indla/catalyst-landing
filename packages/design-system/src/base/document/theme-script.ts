/** Puts a theme chosen on an earlier visit back before the first paint, so the page never shows the wrong one first. */
export const themeScript = `try{var t=localStorage.getItem("catalyst-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.themeKept="false"}`;
