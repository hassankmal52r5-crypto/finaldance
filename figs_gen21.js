/* Generated illustrations (Dec 8 update): photo/tech captions. Replaced figures get the generated caption; kept real photos and radiographs keep the original lecture-slide caption. */
(function(){
var GEN={"photo3_52.webp": 1, "photo4_10.webp": 1, "photo5_5.webp": 1, "photo6_8.webp": 1, "photo8_2.webp": 1, "photo8_3.webp": 1, "tech3_19.webp": 1, "tech3_28.webp": 1, "tech3_30.webp": 1, "tech8_11.webp": 1, "tech11_4.webp": 1, "tech16_4.webp": 1, "photo3_44.webp": 1, "photo8_5.webp": 1, "photo8_6.webp": 1, "photo9_6.webp": 1, "photo9_12.webp": 1, "photo9_16.webp": 1, "tech2_11.webp": 1, "tech4_24.webp": 1, "tech11_11.webp": 1, "tech11_24.webp": 1, "tech16_8.webp": 1, "photo9_4.webp": 1, "photo9_21.webp": 1, "tech12_4.webp": 1, "photo5_19.webp": 1, "photo5_20.webp": 1, "photo5_21.webp": 1, "photo5_22.webp": 1, "tech17_16.webp": 1, "tech17_17.webp": 1, "tech18_4.webp": 1, "tech19_5.webp": 1, "photo1_25.webp": 1, "photo6_5.webp": 1, "tech1_26.webp": 1, "tech1_27.webp": 1, "tech11_27.webp": 1, "tech3_32.webp": 1, "photo10_35.webp": 1, "tech13_39.webp": 1, "tech13_41.webp": 1, "tech15_4.webp": 1, "tech17_21.webp": 1, "tech18_5.webp": 1, "tech19_6.webp": 1, "photo3_55.webp": 1, "tech13_36.webp": 1, "tech17_4.webp": 1, "tech13_40.webp": 1, "tech13_42.webp": 1, "tech4_26.webp": 1, "photo1_7.webp": 1, "photo1_12.webp": 1, "photo1_24.webp": 1, "photo2_22.webp": 1, "photo3_33.webp": 1, "photo3_36.webp": 1, "photo4_2.webp": 1, "photo4_15.webp": 1};
function patch(){
 if(typeof window.picsFor!=="function")return;
 if(window.picsFor.__genpt)return;
 var o=window.picsFor;
 var n=function(sid,i){
  var h=o(sid,i);
  if(typeof h!=="string"||!/^(photo|tech)/.test(sid))return h;
  return h.replace(/<img alt="slide (\d+)" data-f="([^"]+)"><div class="figcap">[^<]*<\/div>/g,function(m,s,f){
   if(!GEN[f])return m;
   return '<img alt="illustration" data-f="'+f+'"><div class="figcap">رسمة توضيحية متولدة · مكان صورة سلايد '+s+' · اضغط للتكبير</div>';
  });
 };
 n.__genpt=1;window.picsFor=n;
}
patch();setTimeout(patch,0);setTimeout(patch,800);window.addEventListener("load",patch);
})();
