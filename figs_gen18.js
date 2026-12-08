/* Dec 8 update: dialect polish - parenthetical Arabic translations inside the Egyptian-dialect
   explanation blocks render faded (opacity .55), per the user's dialect request. Data unchanged. */
(function(){
function patch(){
 if(typeof window.learn!=="function"||window.learn.__genfade)return;
 var o=window.learn;
 var n=function(sid){
  var h=o(sid);
  if(typeof h!=="string")return h;
  return h.replace(/<div class="arb">([\s\S]*?)<\/div>/g,function(m,inner){
   return '<div class="arb">'+inner.replace(/\(([^()\n]*[\u0621-\u064A][^()\n]*)\)/g,'<span class="trfade">($1)</span>')+'</div>';
  });
 };
 n.__genfade=1;window.learn=n;
}
patch();setTimeout(patch,0);setTimeout(patch,800);window.addEventListener("load",patch);
})();
