(function(){var a=document.querySelector(".sitenav [aria-current]");if(a)a.parentNode.scrollLeft=a.offsetLeft-60;
var v=new URLSearchParams(location.search).get("q"),q=document.getElementById("q");if(!v||!q||document.body.className==="pg-index")return;
q.value=v;var n=0,stop=false;q.addEventListener("keydown",function(){stop=true;});
var t=setInterval(function(){if(stop||++n>14){clearInterval(t);return;}q.value=v;q.dispatchEvent(new Event("input",{bubbles:true}));if(n===3)q.scrollIntoView({block:"start"});},250);})();