// Plain module (no hooks) so the server layout can import it; theme.ts holds the client side.
export const THEME_KEY = "theme";

// Runs before first paint: a saved light theme goes on <html> before anything shows.
export const themeScript = `try{if(localStorage.getItem('${THEME_KEY}')==='light'){var h=document.documentElement;h.dataset.theme='light';h.classList.remove('dark')}}catch(e){}`;
