(function(){
"use strict";
var form=document.getElementById("contact-form"); if(!form)return;
var success=document.querySelector(".form-success");
var status=document.createElement("div");status.className="form-status";status.setAttribute("role","alert");form.parentNode.insertBefore(status,form);
var validators={name:function(v){return v.trim().length>=2;},email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());},phone:function(v){return !v.trim()||/^[0-9+()\s.-]{6,}$/.test(v.trim());},subject:function(v){return v.trim().length>=2;},message:function(v){return v.trim().length>=10;}};
var errors={fr:{name:"Veuillez indiquer votre nom (2 caractères minimum).",email:"Veuillez indiquer une adresse e-mail valide.",phone:"Veuillez indiquer un numéro de téléphone valide.",subject:"Veuillez indiquer un sujet.",message:"Votre message doit contenir au moins 10 caractères."},en:{name:"Please enter your name (at least 2 characters).",email:"Please enter a valid email address.",phone:"Please enter a valid phone number.",subject:"Please enter a subject.",message:"Your message must contain at least 10 characters."}};
function lang(){return window.GBCAMI18n?window.GBCAMI18n.getLanguage():"fr";}
function validate(field){var fn=validators[field.name];if(!fn)return true;var ok=fn(field.value),group=field.closest(".form-group");if(group){group.classList.toggle("has-error",!ok);var e=group.querySelector(".form-error");if(e)e.textContent=errors[lang()][field.name];}field.setAttribute("aria-invalid",ok?"false":"true");return ok;}
form.querySelectorAll("input,textarea").forEach(function(field){field.addEventListener("blur",function(){validate(field);});field.addEventListener("input",function(){if(field.closest(".has-error"))validate(field);});});
form.addEventListener("submit",async function(event){event.preventDefault();status.className="form-status";status.textContent="";if(success)success.classList.remove("is-visible");var fields=form.querySelectorAll("input[name],textarea[name]"),ok=true;fields.forEach(function(f){if(!validate(f))ok=false;});if(!ok){var first=form.querySelector('[aria-invalid="true"]');if(first)first.focus();return;}
var button=form.querySelector('[type="submit"]'),label=button.textContent;button.disabled=true;button.innerHTML='<span class="submit-spinner" aria-hidden="true"></span> '+(lang()==="en"?"Sending…":"Envoi…");
try{var response=await fetch(form.action,{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});if(!response.ok)throw new Error("HTTP "+response.status);if(success){success.classList.add("is-visible");success.scrollIntoView({behavior:"smooth",block:"nearest"});}form.reset();form.querySelectorAll(".form-group").forEach(function(g){g.classList.remove("has-error");});}
catch(err){status.className="form-status is-error is-visible";status.textContent=lang()==="en"?"The message could not be sent. Please try again or contact us by email.":"Le message n’a pas pu être envoyé. Réessayez ou contactez-nous par e-mail.";}
finally{button.disabled=false;button.textContent=lang()==="en"?"Send message":"Envoyer le message";}}
);
})();

