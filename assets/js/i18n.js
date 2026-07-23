(function(){
"use strict";
var translations = {
"Accueil":"Home","À propos":"About us","Nos activités":"Our activities","Infrastructures":"Infrastructure","Galerie":"Gallery","Contact":"Contact","Nous contacter":"Contact us",
"Navigation":"Navigation","Tous droits réservés.":"All rights reserved.","Nos coordonnées":"Our details","Informations de contact":"Contact information","Adresse":"Address","Téléphones":"Phone numbers","Téléphone":"Phone","E-mail":"Email",
"Restons en contact":"Let's stay in touch","Formulaire":"Contact form","Envoyez-nous un message":"Send us a message","Nos équipes vous répondront dans les meilleurs délais.":"Our team will reply as soon as possible.","Nom complet *":"Full name *","Sujet *":"Subject *","Message *":"Message *","Envoyer le message":"Send message",
"Votre message a bien été envoyé. Merci de nous avoir contactés — nous reviendrons vers vous rapidement.":"Your message has been sent. Thank you for contacting us — we will get back to you shortly.",
"La qualité camerounaise au cœur du commerce international du cacao et du café.":"Cameroonian quality at the heart of international cocoa and coffee trade.",
"Production de cacao":"Cocoa production","Achat de cacao & café":"Cocoa & coffee purchasing","Séchage & tri":"Drying & sorting","Négoce & logistique":"Trading & logistics",
"Découvrir GBCAM":"Discover GBCAM","En savoir plus":"Learn more","Voir nos activités":"Explore our activities","Découvrir la galerie":"Explore the gallery","Notre histoire":"Our story","Notre mission":"Our mission","Notre vision":"Our vision","Nos valeurs":"Our values","Nos engagements":"Our commitments","Notre savoir-faire":"Our expertise","Qualité":"Quality","Traçabilité":"Traceability","Durabilité":"Sustainability","Professionnalisme":"Professionalism","Innovation":"Innovation","Le mot du Directeur Général":"A word from the Managing Director","Directeur Général":"Managing Director",
"Production":"Production","Achat":"Purchasing","Séchage":"Drying","Tri":"Sorting","Conditionnement":"Packaging","Transport":"Transport","Export":"Export","Cacao":"Cocoa","Café":"Coffee","Logistique":"Logistics","Toutes":"All","Photos":"Photos","Vidéos":"Videos","Chargement":"Loading","Équipe":"Team","Bureaux":"Offices","Plantation de cacao":"Cocoa plantation","Récolte du cacao":"Cocoa harvest","Cabosses de cacao":"Cocoa pods","Entrepôt GBCAM":"GBCAM warehouse","Nos infrastructures":"Our infrastructure","Capacités opérationnelles":"Operational capabilities"
};
var originals = new WeakMap();
function translateText(lang){
 document.documentElement.lang=lang;
 document.querySelectorAll('body *:not(script):not(style):not(textarea)').forEach(function(el){
  Array.prototype.forEach.call(el.childNodes,function(node){
   if(node.nodeType!==3 || !node.nodeValue.trim()) return;
   if(!originals.has(node)) originals.set(node,node.nodeValue);
   var source=originals.get(node), trimmed=source.trim();
   if(lang==='en'){
    var clean=trimmed.replace(/[«»]/g,'').trim();
    var translated=translations[trimmed] || translations[clean];
    if(translated) node.nodeValue=source.replace(trimmed,translated);
   } else node.nodeValue=source;
  });
 });
 document.querySelectorAll('.lang-btn').forEach(function(b){b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',b.dataset.lang===lang?'true':'false');});
 document.title = lang==='en' ? document.title.replace('Accueil','Home').replace('À propos','About us').replace('Nos activités','Our activities').replace('Galerie','Gallery') : (document.documentElement.dataset.originalTitle || document.title);
}
document.addEventListener('DOMContentLoaded',function(){
 document.documentElement.dataset.originalTitle=document.title;
 var nav=document.querySelector('.main-nav');
 if(nav){var box=document.createElement('div');box.className='lang-switcher';box.setAttribute('aria-label','Language / Langue');box.innerHTML='<button class="lang-btn" type="button" data-lang="fr">FR</button><button class="lang-btn" type="button" data-lang="en">EN</button>';nav.appendChild(box);box.addEventListener('click',function(e){if(e.target.dataset.lang){localStorage.setItem('gbcam-language',e.target.dataset.lang);translateText(e.target.dataset.lang);}});}
 translateText(localStorage.getItem('gbcam-language')||'fr');
});
window.GBCAMI18n={getLanguage:function(){return localStorage.getItem('gbcam-language')||'fr';},translate:translateText};
})();

