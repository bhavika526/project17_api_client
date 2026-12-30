(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))f(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&f(a)}).observe(document,{childList:!0,subtree:!0});function c(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function f(s){if(s.ep)return;s.ep=!0;const n=c(s);fetch(s.href,n)}})();const L="https://jsonplaceholder.typicode.com";class i extends Error{constructor(e,c){super(e),this.status=c,this.name="ApiError"}}async function p(t){try{const e=await fetch(`${L}${t}`);if(!e.ok)throw new i(`API request failed: ${e.statusText}`,e.status);return await e.json()}catch(e){throw e instanceof i?e:new Error("Unable to connect to the API. Please check your internet connection.")}}const l=document.querySelector("#usersBtn"),u=document.querySelector("#postsBtn"),d=document.querySelector("#results"),r=document.querySelector("#status"),m=document.querySelector("#sectionTitle");function h(t){r.textContent=t,d.innerHTML="",l.disabled=!0,u.disabled=!0}function g(){l.disabled=!1,u.disabled=!1}function y(t){const e=t instanceof i||t instanceof Error?t.message:"Something went wrong.";r.textContent=e,r.className="status error"}async function w(){h("Loading users..."),m.textContent="User Details";try{const t=await p("/users");d.innerHTML=t.map(e=>`
      <article class="card">
        <h3>${o(e.name)}</h3>
        <p><strong>Username:</strong> ${o(e.username)}</p>
        <p><strong>Email:</strong> ${o(e.email)}</p>
        <p><strong>Phone:</strong> ${o(e.phone)}</p>
        <p><strong>Website:</strong> ${o(e.website)}</p>
      </article>
    `).join(""),r.textContent=`${t.length} users loaded successfully.`,r.className="status success"}catch(t){y(t)}finally{g()}}async function $(){h("Loading posts..."),m.textContent="Post Details";try{const t=await p("/posts");d.innerHTML=t.map(e=>`
      <article class="card">
        <h3>${o(e.title)}</h3>
        <p>${o(e.body)}</p>
        <small>Post ID: ${e.id} | User ID: ${e.userId}</small>
      </article>
    `).join(""),r.textContent=`${t.length} posts loaded successfully.`,r.className="status success"}catch(t){y(t)}finally{g()}}function o(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}l.addEventListener("click",w);u.addEventListener("click",$);
