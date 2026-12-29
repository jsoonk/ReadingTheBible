const dark=matchMedia("(prefers-color-scheme: dark)"),root=document.documentElement;
const theme=()=>root.setAttribute("data-bs-theme",root.dataset.theme||(dark.matches?"dark":"light"));
theme();dark.addEventListener("change",theme);new MutationObserver(theme).observe(root,{attributeFilter:["data-theme"]});
