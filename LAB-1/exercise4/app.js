 const heading=document.querySelector("#title");
 heading.textContent="JavaScript changed me !";

 const intro=document.querySelector(".intro");
intro.textContent="This sentence was changed by app.js.";  

const link=document.querySelector("#link");
link.setAttribute("href","https://developer.mozilla.org");
link.textContent="Go to MDN";

const box=document.querySelector(".box");
box.classList.add("highlight");
box.style.borderRadius="12px";

const nameField=document.querySelector("#nameField");
const output=document.querySelector("#output");
output.textContent=`Hello,${nameField.value}`;
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
