var Ce={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>Ce[a]);function A(t,a,n="vi"){var i,r,s;return t==null?"":typeof t!="object"?String(t):(s=(r=(i=t[a])!=null?i:t[n])!=null?r:Object.values(t)[0])!=null?s:""}var Re={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},R=t=>{var a;return(a=Re[t])!=null?a:"en-US"};function Le(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function le(t,a){var i,r;if(a.default)return t.basePrice;let n=(r=(i=t.prices)==null?void 0:i[a.id])!=null?r:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:Le(t.basePrice*a.rate,a.rounding)}function ce(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var L=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,C=(t,a)=>{let n=L(a);return n==null?a:t(n)},N=(t="")=>String(t).replace(/\D/g,"");function O(t,a,n=""){switch(t){case"phone":return`tel:${N(a.phone)}`;case"zalo":return`https://zalo.me/${N(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${N(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var F=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,qe=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function pe(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let i={};for(let[r,s]of a.searchParams){if(!/^entry\.\d+$/.test(r))continue;let o=s.trim().replace(/^\{|\}$/g,"").toLowerCase();qe.includes(o)&&(i[o]=r)}return Object.keys(i).length?i.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:i}:{error:"no-phone"}:{error:"no-fields"}}var Ee={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},v=(t,a=20,n="")=>{var i;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(i=Ee[t])!=null?i:""}</svg>`},q=[1,2,3,4,5,6,0];function he(t,a){let n=t.map(r=>q.indexOf(r)).sort((r,s)=>r-s);return n.every((r,s)=>s===0||r===n[s-1]+1)&&n.length>2?`${a[q[n[0]]]} \u2013 ${a[q[n.at(-1)]]}`:n.map(r=>a[q[r]]).join(", ")}function ue(t){var n,i;return(i=(n=new Intl.NumberFormat(R(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:n.value)!=null?i:t.currency}var me=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',ge=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var de={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},Ve=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Be=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&Ve.test(n.hostname)?n.href:""}catch{return""}},fe=(t,a,n,i="btn btn--line")=>{var o;let r=Be(t);if(!r)return"";let s=typeof a.reviews=="object"&&((o=a.reviews)==null?void 0:o.google)||de[n]||de.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${i}" href="${e(r)}" target="_blank" rel="noopener">${v("star",16)} ${e(s)}</a></p>`},E={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},ve={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},be=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function ye(t,a){var s,o,l;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((s=t==null?void 0:t.date)!=null?s:"").trim());if(!n)return"";let i=new Date(Date.UTC(+n[1],+n[2]-1,+((o=n[3])!=null?o:1)));if(Number.isNaN(i.getTime()))return"";let r=new Intl.DateTimeFormat((l=ve[a])!=null?l:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(i);return`<time class="rv-date" datetime="${e(t.date)}">${e(r)}</time>`}function Ae(t,a){var o,l;let n=t.filter(c=>c.rating>=1&&c.rating<=5);if(n.length<2)return"";let i=n.reduce((c,m)=>c+Number(m.rating),0)/n.length,r=(o=E[a])!=null?o:E.en,s=new Intl.NumberFormat((l=ve[a])!=null?l:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(i);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${v("star",18)}</span><strong>${s}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(t.length)))}</span></p>`}function $e(t,a,n,i){var o;if(!t.length)return"";let r=(o=E[a])!=null?o:E.en,s=l=>`<button type="button" class="rv-btn" data-rv-${l} aria-label="${e(l==="prev"?r.prev:r.next)}">${v("arrow",18,l==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Ae(t,a)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(i).join("")}</div>
      <div class="rv-nav" hidden>${s("prev")}${s("next")}</div>
    </div>${Oe}`}var Oe=`<style>
.rv{--rv-gap:20px}
.rv>.rv-track.rv-track{display:grid;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:calc((100% - 2 * var(--rv-gap)) / 3);gap:var(--rv-gap);overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;padding:2px;margin:-2px}
.rv>.rv-track::-webkit-scrollbar{display:none}
.rv>.rv-track>*{scroll-snap-align:start;min-width:0;margin:0}
.rv>.rv-track>*>figcaption{margin-top:auto}
.rv>.rv-track blockquote{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;line-clamp:4;overflow:hidden}
.rv.rv-x>.rv-track.rv-track{align-items:start}
.rv>.rv-track .rv-open blockquote{-webkit-line-clamp:unset;line-clamp:unset;overflow:visible}
.rv-more{align-self:flex-start;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:13px;font-weight:600;text-decoration:underline;cursor:pointer;opacity:.75}
.rv-date{display:block;margin-top:2px;font-size:12px;font-weight:400;opacity:.65}
.rv-nav{display:flex;justify-content:center;gap:12px;margin-top:22px}
.rv-nav[hidden]{display:none}
.rv-btn{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:1.5px solid currentColor;background:transparent;color:inherit;cursor:pointer}
.rv-btn:disabled{opacity:.3;cursor:default}
.rv-sum{display:flex;align-items:center;justify-content:flex-start;gap:8px;margin:-8px 0 24px;font-size:15px}
.h2.center~.rv-sum{justify-content:center}
.rv-sum-star{display:inline-flex;color:#E3A72F}.rv-sum-star svg{fill:currentColor}
@media (max-width:960px){.rv>.rv-track.rv-track{grid-auto-columns:calc((100% - var(--rv-gap)) / 2)}}
@media (max-width:640px){.rv{--rv-gap:14px}.rv>.rv-track.rv-track{grid-auto-columns:86%}}
</style><script>(()=>{for(const rv of document.querySelectorAll('[data-rv]')){if(rv.dataset.ready)continue;rv.dataset.ready=1;const t=rv.querySelector('.rv-track'),nav=rv.querySelector('.rv-nav'),p=rv.querySelector('[data-rv-prev]'),n=rv.querySelector('[data-rv-next]');
const step=()=>{const c=t.children[0];return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(t).columnGap||0):t.clientWidth};
const upd=()=>{const max=t.scrollWidth-t.clientWidth-2;nav.hidden=max<=0;p.disabled=t.scrollLeft<=2;n.disabled=t.scrollLeft>=max};
p.onclick=()=>t.scrollBy({left:-step(),behavior:'smooth'});n.onclick=()=>t.scrollBy({left:step(),behavior:'smooth'});
t.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
for(const c of t.children){const q=c.querySelector('blockquote');if(!q||q.scrollHeight<=q.clientHeight+2)continue;const b=document.createElement('button');b.type='button';b.className='rv-more';b.textContent=rv.dataset.rvMore;b.setAttribute('aria-expanded','false');b.onclick=()=>{const o=c.classList.toggle('rv-open');rv.classList.toggle('rv-x',!!t.querySelector('.rv-open'));b.textContent=o?rv.dataset.rvLess:rv.dataset.rvMore;b.setAttribute('aria-expanded',String(o))};q.after(b)}
upd()}})()<\/script>`;var xe=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function ke({site:t,markets:a,url:n,abs:i}){var o;let r=(o=a.find(l=>l.default))!=null?o:a[0],s=a.map(l=>({id:l.id,lang:l.lang,country:l.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${i(`${r.id}/`)}">
${a.map(l=>`<link rel="alternate" hreflang="${e(l.lang)}-${e(l.country)}" href="${i(`${l.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(s)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${a.map(l=>`<a href="${n(`${l.id}/`)}">${e(l.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Fe="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;700&family=Be+Vietnam+Pro:wght@400;600&display=swap",V=t=>String(t!=null?t:"").split(`
`).map(a=>a.trim()).filter(Boolean),Me=2.54;function He(t,a){var M;let n=(M=a.sizes)!=null?M:{},i=(t!=null?t:[]).map(g=>{var x,j,w;let f=(x=n[g.size])!=null?x:{},$=((j=g.hazards)!=null?j:[]).reduce((P,S)=>{var p;return P*(Number((p=a.hazards)==null?void 0:p[S])||1)},1)*(Number((w=a.access)==null?void 0:w[g.access])||1),y=g.job==="trim"?Number(f.trim)||0:g.job==="remove"&&Number(f.remove)||0,b=Math.round(y*$*(g.job==="stump"?1:Number(a.debris)||1)),k=g.job==="stump"||g.job==="remove"&&g.grind,d=Math.max(0,Number(g.dia)||0),u=k&&d>0?Math.round(Math.max(Number(a.stumpMin)||0,d*(Number(a.perDia)||0))):0,z=(g.job==="stump"?0:(Number(f.hours)||0)*(g.job==="trim"?.6:1)*$)+(u?.5+d/(Number(a.diaPerHour)||24):0);return{work:b,stump:u,total:b+u,hours:z}}),r=i.reduce((g,f)=>g+f.work,0),s=i.reduce((g,f)=>g+f.stump,0),o=r+s,l=Math.round(o*(Number(a.emergency)||1)),c=g=>Math.round(g/10)*10,m=Math.round(i.reduce((g,f)=>g+f.hours,0)*10)/10;return{lines:i,work:r,stump:s,subtotal:o,total:l,low:c(l*.9),high:c(l*1.15),hours:m,days:l>0?Math.max(1,Math.ceil(m/(Number(a.crewDay)||8))):0}}var bt=t=>t<=0?"none":t<3?"low":t<6?"medium":"high";function yt({site:t,catalog:a,i18n:n,template:i,basePath:r="/",siteUrl:s=t.domain}){let o=ce(r),l=f=>new URL(o(f),s).href,c=a.markets,m=pe(t.orderForm),M=m&&!m.error?m:null,g=c.map(f=>{var H,G,I,U,W,_,K,J,Z,Y,Q,X,ee,te,ae,ne,oe,re;let $=f.lang,y=(G=(H=n[$])!=null?H:n.en)!=null?G:n.vi,b=(U=(I=t.branches)==null?void 0:I[f.id])!=null?U:{},k={...t,contact:{...(W=t.contact)!=null?W:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(h=>b[h]).map(h=>[h,b[h]]))},timezone:(_=b.timezone)!=null?_:t.timezone,hours:(K=b.hours)!=null?K:t.hours,heroKicker:(J=b.kicker)!=null?J:t.heroKicker,permits:(Z=b.permits)!=null?Z:t.permits,license:(Y=b.license)!=null?Y:t.license,storm:(Q=b.storm)!=null?Q:t.storm},d=h=>A(h,$,"en"),u=new Intl.NumberFormat(R($),{style:"currency",currency:f.currency,maximumFractionDigits:0}),z=h=>u.format(h),x=f.units==="m",j=x?Me:1,w=h=>{var D;return h&&Number(h.basePrice)>0&&(D=le(h,f))!=null?D:0},P=h=>Math.round(w(h)/j*100)/100,S=h=>new Intl.NumberFormat($).format(h),p=(X=k.trees)!=null?X:{},T=h=>x?`${S(Math.round(h*.3048))} m`:`${S(h)} ft`,De=((ee=p.sizes)!=null?ee:[]).filter(h=>d(h.name)).map((h,D,Pe)=>{var ie;let se=Number(h.upTo)||0,Te=Number((ie=Pe[D-1])==null?void 0:ie.upTo)||0;return{id:h.id,n:d(h.name),range:se?y.est.upTo.replace("{h}",T(se)):y.est.over.replace("{h}",T(Te)),trim:w(h.trim),remove:w(h.remove),hours:Number(h.hours)||0}}),B=h=>(h!=null?h:[]).filter(D=>d(D.name)).map(D=>({id:D.id,n:d(D.name),factor:Number(D.factor)||1,lines:!!D.lines})),ze={sizes:De,hazards:B(p.hazards),access:B(p.access),debris:B(p.debris),perDia:P((te=p.stump)==null?void 0:te.perInch),stumpMin:w((ae=p.stump)==null?void 0:ae.min),diaPerHour:x?24*Me:24,emergency:Number(p.emergency)||1.5,crewDay:Number(p.crewDay)||8,du:x?"cm":"in",dia0:x?45:18,diaMax:x?250:100},Ne=((ne=a.products)!=null?ne:[]).map(h=>({...h,price:w(h)})).filter(h=>d(h.name)),Se=(re=(oe=k.orderChannels)==null?void 0:oe[f.id])!=null?re:["phone"],je={site:k,catalog:a,market:f,markets:c,lang:$,t:y,L:d,url:o,abs:l,money:z,nf:S,services:Ne,est:ze,channels:Se,gform:M,template:i};return{path:`${f.id}/index.html`,html:Ge(je)}});return g.push({path:"index.html",html:ke({site:t,markets:c,url:o,abs:l})}),g}function Ge(t){var k,d,u,z,x,j,w,P,S;let{site:a,market:n,markets:i,lang:r,t:s,L:o,url:l,abs:c}=t,m=`${a.name} \xB7 ${o(a.tagline)}`,M=(k=a.theme)!=null?k:{},g=["primary","ink","bg","surface","soft","accent"].filter(p=>M[p]).map(p=>`--${p}:${M[p]}`).join(";"),f=(d=i.find(p=>p.default))!=null?d:i[0],$=i.map(p=>({id:p.id,lang:p.lang,country:p.country,currency:p.currency,href:l(`${p.id}/`)})),y=(u=a.contact)!=null?u:{},b={tz:(z=a.timezone)!=null?z:"America/New_York",hours:((x=a.hours)!=null?x:[]).filter(p=>p==null?void 0:p.open).map(p=>{var T;return{days:((T=p.days)!=null?T:[]).map(Number),from:p.open,to:p.close}})};return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(m)}</title>
<meta name="description" content="${e(o(a.intro))}">
<link rel="canonical" href="${c(`${n.id}/`)}">
${i.map(p=>`<link rel="alternate" hreflang="${e(p.lang)}-${e(p.country)}" href="${c(`${p.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${c(`${f.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(m)}">
<meta property="og:description" content="${e(o(a.intro))}">
<meta property="og:url" content="${c(`${n.id}/`)}">
${a.heroImage?`<meta property="og:image" content="${e(c(L(a.heroImage)))}">`:""}
<meta property="og:site_name" content="${e(a.name)}">
<meta name="theme-color" content="${e((j=M.bg)!=null?j:"#0E1411")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Fe}">
<link rel="stylesheet" href="${l("assets/style.css")}">
<style>:root{${g}}</style>
${F(ot(t))}${((w=a.faq)!=null?w:[]).length?F(rt(t)):""}
<script src="${l("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify($))}' data-copied="${e(s.copied)}" data-wa="${e(N((P=y.whatsapp)!=null?P:""))}" data-email="${e((S=y.email)!=null?S:"")}" data-currency="${e(n.currency)}" data-lang="${e(r)}" data-time='${e(JSON.stringify(b))}'>
<a class="skip" href="#main">${e(s.skip)}</a>
${ge(s)}
${Ie(t)}
<main id="main">
${[Ue,We,_e,Ze,Ye,Qe,Xe,et,tt,at].map(p=>p(t)).join(`
`)}
</main>
${nt(t)}
<nav class="dock" aria-label="${e(s.nav.contact)}">
  ${y.phone?`<a href="tel:${N(y.phone)}">${v("phone",20)}<span>${e(s.nav.call)}</span></a>`:`<a href="#estimate">${v("layers",20)}<span>${e(s.nav.estimate)}</span></a>`}
  <a class="primary" href="#book">${v("calendar",20)}<span>${e(s.nav.book)}</span></a>
</nav>
</body>
</html>
`}function Ie({site:t,market:a,markets:n,t:i,url:r}){let s=[["#services",i.nav.services],["#estimate",i.nav.estimate],["#risk",i.nav.risk],["#permits",i.nav.permits],["#book",i.nav.contact]];return`<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${r(`${a.id}/`)}">${t.logo?`<img src="${e(C(r,t.logo))}" alt="" width="36" height="36">`:`<span class="mark" aria-hidden="true">${v("leaf",18)}</span>`}<span>${e(t.name)}</span></a>
    <nav class="nav" aria-label="Menu">${s.map(([o,l])=>`<a href="${o}">${e(l)}</a>`).join("")}</nav>
    <div class="top-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(i.market.label)}">${v("globe",15)}<span>${e(a.id.toUpperCase())} \xB7 ${e(ue(a))}</span></summary>
        <ul>${n.map(o=>`<li><a href="${r(`${o.id}/`)}" hreflang="${e(o.lang)}"${o.id===a.id?' aria-current="true"':""}>${e(o.country)} \xB7 ${e(o.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--gold btn--sm hide-sm" href="#book">${e(i.nav.book)}</a>
      <details class="mnav"><summary aria-label="${e(i.nav.openMenu)}">${v("menu",22)}</summary><nav aria-label="Menu">${s.map(([o,l])=>`<a href="${o}">${e(l)}</a>`).join("")}</nav></details>
    </div>
  </div>
</header>`}function Ue({site:t,t:a,L:n,url:i}){var o,l;let r=(o=t.contact)!=null?o:{},s=((l=t.stats)!=null?l:[]).filter(c=>n(c==null?void 0:c.value)).slice(0,4);return`<section class="hero"${t.heroImage?` style="--hero:url('${e(C(i,t.heroImage))}')"`:""}>
  <div class="wrap hero-in">
    ${n(t.heroKicker)?`<p class="eyebrow">${e(n(t.heroKicker))}</p>`:""}
    <h1 class="h1">${e(n(t.tagline))}</h1>
    ${n(t.intro)?`<p class="lead">${e(n(t.intro))}</p>`:""}
    <div class="actions">
      <a class="btn btn--gold" href="#estimate">${v("layers",18)} ${e(a.hero.estimate)}</a>
      <a class="btn btn--line" href="#book">${v("calendar",18)} ${e(a.hero.book)}</a>
    </div>
    ${r.phone?`<p class="sos"><span class="pulse" aria-hidden="true"></span>${e(a.hero.storm)} <a href="tel:${N(r.phone)}">${e(r.phone)}</a></p>`:""}
  </div>
  ${s.length?`<div class="wrap"><dl class="stats">${s.map(c=>`<div><dd>${e(n(c.value))}</dd><dt>${e(n(c.label))}</dt></div>`).join("")}</dl></div>`:""}
</section>`}function We({t,L:a,url:n,money:i,services:r}){if(!r.length)return"";let s=t.svc;return`<section class="section" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(s.kicker)}</p><h2 id="sv-title" class="h2">${e(s.title)}</h2><p class="lead">${e(s.text)}</p></div>
    <div class="cards">${r.map(o=>`<article class="card">
      ${o.image?`<img src="${e(C(n,o.image))}" alt="" width="600" height="420" loading="lazy">`:""}
      <div class="card-b">
        <h3 class="h3">${e(a(o.name))}${a(o.badge)?` <span class="tag">${e(a(o.badge))}</span>`:""}</h3>
        ${V(a(o.includes)).length?`<ul class="ticks">${V(a(o.includes)).map(l=>`<li>${v("check",15)}${e(l)}</li>`).join("")}</ul>`:""}
        ${o.price?`<p class="price"><small>${e(s.fromP)}</small> ${e(i(o.price))}</p>`:""}
      </div>
    </article>`).join("")}</div>
  </div>
</section>`}function we(t,a){let{t:n,money:i,est:r}=t,s=n.est;return`<fieldset class="tree" data-tree>
    <legend><span data-tree-no>${e(s.tree.replace("{n}",a))}</span><button type="button" class="link rm" data-tree-rm hidden>${e(s.rm)}</button></legend>
    <div class="jobs">${[["trim",s.jobTrim],["remove",s.jobRemove],["stump",s.jobStump]].map(([o,l],c)=>`<label class="chip"><input type="radio" name="job-${a}" value="${o}"${c===0?" checked":""} data-job><span>${e(l)}</span></label>`).join("")}</div>
    <label class="fld" data-size-wrap><span>${e(s.size)}</span><select name="size-${a}" data-size>${r.sizes.map((o,l)=>`<option value="${e(o.id)}"${l===1?" selected":""}>${e(o.n)} \xB7 ${e(o.range)}</option>`).join("")}</select></label>
    <label class="check" data-grind-wrap><input type="checkbox" name="grind-${a}" data-grind><span>${e(s.grind)}</span></label>
    <label class="fld" data-dia-wrap hidden><span>${e(s.dia)} (${e(r.du)})</span><input type="number" name="dia-${a}" min="1" max="${r.diaMax}" step="1" value="${r.dia0}" inputmode="numeric" data-dia></label>
    ${r.hazards.length?`<div class="hz">${r.hazards.map(o=>`<label class="check"><input type="checkbox" name="hz-${a}" value="${e(o.id)}" data-hz${o.lines?" data-lines":""}><span>${e(o.n)}</span></label>`).join("")}</div>`:""}
    ${r.access.length?`<label class="fld"><span>${e(s.access)}</span><select name="access-${a}" data-access>${r.access.map(o=>`<option value="${e(o.id)}">${e(o.n)}</option>`).join("")}</select></label>`:""}
    <p class="tree-sum"><span data-tree-work>${e(i(0))}</span></p>
  </fieldset>`}function _e(t){var f,$,y,b,k,d;let{site:a,t:n,L:i,money:r,est:s}=t;if(!s.sizes.length)return"";let o=n.est,l=[{job:"trim",size:($=(f=s.sizes[1])==null?void 0:f.id)!=null?$:s.sizes[0].id,hazards:[],access:(y=s.access[0])==null?void 0:y.id}],c=Je(s,(k=(b=s.debris[0])==null?void 0:b.factor)!=null?k:1,!1),m=He(l,c),M={...s,sizes:s.sizes.map(u=>({id:u.id,n:u.n,trim:u.trim,remove:u.remove,hours:u.hours}))},g={tree:o.tree,days:o.daysN,hours:o.hoursN,range:o.range,lines:o.linesNote,jobs:{trim:o.jobTrim,remove:o.jobRemove,stump:o.jobStump},stump:o.stumpLine,max:o.max};return`<section class="section section--deep" id="estimate" aria-labelledby="es-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(o.kicker)}</p><h2 id="es-title" class="h2">${e(o.title)}</h2><p class="lead">${e(o.text)}</p></div>
    <form class="est" data-est data-d='${e(JSON.stringify(M))}' data-l='${e(JSON.stringify(g))}' novalidate onsubmit="return false">
      <div class="est-trees">
        <div data-trees>${we(t,1)}</div>
        <template data-tree-tpl>${we(t,0)}</template>
        <button type="button" class="btn btn--line btn--full" data-tree-add>${v("layers",18)} ${e(o.add)}</button>
      </div>
      <div class="est-side">
        ${s.debris.length?`<fieldset><legend>${e(o.debris)}</legend><div class="opts">${s.debris.map((u,z)=>`<label class="opt"><input type="radio" name="debris" value="${e(u.id)}"${z===0?" checked":""}><span>${e(u.n)}${u.factor<1?` <small>\u2212${Math.round((1-u.factor)*100)}%</small>`:""}</span></label>`).join("")}</div></fieldset>`:""}
        <label class="check"><input type="checkbox" name="emergency" data-emergency><span>${e(o.emergency.replace("{n}",Math.round((s.emergency-1)*100)))}</span></label>
        <div class="receipt" aria-live="polite">
          <ul class="rlines" data-r-lines><li><span>${e(o.tree.replace("{n}",1))} \xB7 ${e(o.jobTrim)}</span><b>${e(r(m.lines[0].total))}</b></li></ul>
          <dl>
            <div><dt>${e(o.work)}</dt><dd data-r-work>${e(r(m.work))}</dd></div>
            <div><dt>${e(o.stumps)}</dt><dd data-r-stump>${e(r(m.stump))}</dd></div>
            <div class="big"><dt>${e(o.total)}</dt><dd data-r-range>${e(o.range.replace("{low}",r(m.low)).replace("{high}",r(m.high)))}</dd></div>
            <div><dt>${e(o.time)}</dt><dd data-r-time>${e(`${o.hoursN.replace("{n}",Ke(m.hours))} \xB7 ${o.daysN.replace("{n}",m.days)}`)}</dd></div>
          </dl>
          <p class="warn" data-r-msg hidden></p>
          <p class="small muted">${e(i((d=a.trees)==null?void 0:d.note)||o.note)}</p>
          <a class="btn btn--gold btn--full" href="#book" data-use-est>${e(o.use)}</a>
        </div>
        <noscript><p class="small">${e(o.noJs)}</p></noscript>
      </div>
    </form>
  </div>
</section>`}var Ke=t=>String(Math.round(t*10)/10),Je=(t,a,n)=>({sizes:Object.fromEntries(t.sizes.map(i=>[i.id,i])),perDia:t.perDia,stumpMin:t.stumpMin,diaPerHour:t.diaPerHour,hazards:Object.fromEntries(t.hazards.map(i=>[i.id,i.factor])),access:Object.fromEntries(t.access.map(i=>[i.id,i.factor])),debris:a,emergency:n?t.emergency:1,crewDay:t.crewDay});function Ze({site:t,t:a,L:n}){var o;let i=((o=t.risk)!=null?o:[]).filter(l=>n(l==null?void 0:l.name));if(!i.length)return"";let r=a.risk,s={none:r.none,low:r.low,medium:r.medium,high:r.high,levels:{low:r.lvLow,medium:r.lvMedium,high:r.lvHigh}};return`<section class="section" id="risk" aria-labelledby="rk-title">
  <div class="wrap risk">
    <div><p class="eyebrow">${e(r.kicker)}</p><h2 id="rk-title" class="h2">${e(r.title)}</h2><p class="lead">${e(r.text)}</p></div>
    <form class="risk-box" data-risk data-l='${e(JSON.stringify(s))}' onsubmit="return false">
      <ul class="signs">${i.map(l=>`<li><label class="check"><input type="checkbox" value="${Number(l.w)||1}" data-sign><span>${e(n(l.name))}</span></label></li>`).join("")}</ul>
      <div class="meter" data-meter="none"><span></span><span></span><span></span></div>
      <p class="verdict" data-verdict aria-live="polite"><b data-lv></b> <span data-advice>${e(r.none)}</span></p>
      <a class="btn btn--line" href="#book" data-risk-book>${e(r.book)}</a>
    </form>
  </div>
</section>`}function Ye({site:t,t:a,L:n,url:i}){var o;let r=(o=t.contact)!=null?o:{},s=V(n(t.storm));return!s.length&&!r.phone?"":`<section class="section section--storm"${t.stormImage?` style="--storm:url('${e(C(i,t.stormImage))}')"`:""} aria-labelledby="sm-title">
  <div class="wrap storm">
    <div><p class="eyebrow">${e(a.storm.kicker)}</p><h2 id="sm-title" class="h2">${e(a.storm.title)}</h2>
      ${s.length?`<ol class="nums">${s.map(l=>`<li>${e(l)}</li>`).join("")}</ol>`:""}</div>
    ${r.phone?`<a class="call-big" href="tel:${N(r.phone)}">${v("phone",26)}<span><small>${e(a.storm.call)}</small>${e(r.phone)}</span></a>`:""}
  </div>
</section>`}function Qe({site:t,t:a,L:n}){let i=V(n(t.permits));if(!i.length)return"";let r=a.permits;return`<section class="section section--rule" id="permits" aria-labelledby="pm-title">
  <div class="wrap article">
    <header><p class="eyebrow">${e(r.kicker)}</p><h2 id="pm-title" class="h2">${e(r.title)}</h2><p class="muted">${e(r.text)}</p></header>
    <ul class="plain">${i.map(s=>`<li>${v("doc",20)}<span>${e(s)}</span></li>`).join("")}</ul>
  </div>
</section>`}function Xe({site:t,t:a,L:n}){var r;let i=((r=t.steps)!=null?r:[]).filter(s=>n(s==null?void 0:s.title));return i.length?`<section class="section" id="process" aria-labelledby="st-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(a.steps.kicker)}</p><h2 id="st-title" class="h2">${e(a.steps.title)}</h2></div>
    <ol class="steps">${i.map((s,o)=>`<li><span class="pg">${String(o+1).padStart(2,"0")}</span><b>${e(n(s.title))}</b><p class="muted">${e(n(s.text))}</p></li>`).join("")}</ol>
  </div>
</section>`:""}function et({site:t,t:a,L:n,lang:i}){let r=fe(t,a,i,"btn btn--line"),s=be(t);return t.showReviews===!1||!s.length&&!r?"":`<section class="section section--deep" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div>
    ${$e(s,i,"reviews",o=>`<figure class="review">
      <p class="stars" aria-label="${e(o.rating)}/5">${Array.from({length:5},(l,c)=>`<span class="${c<o.rating?"on":""}">${v("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(o.text))}</blockquote>
      <figcaption>${e(o.name)}${n(o.bought)?`<small>${e(n(o.bought))}</small>`:""}${ye(o,i)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function tt({site:t,t:a,L:n}){var r;let i=((r=t.faq)!=null?r:[]).filter(s=>n(s==null?void 0:s.q));return i.length?`<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
    <div>${i.map((s,o)=>`<details${o===0?" open":""}><summary>${e(n(s.q))}</summary><p>${e(n(s.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function at(t){var y,b,k;let{site:a,t:n,L:i,channels:r,gform:s,market:o,services:l}=t,c=n.book,m=(y=a.contact)!=null?y:{},M=n.orderText.replace(/\{\w+\}/g,"\u2026"),g=s?` data-gform="${e(s.action)}" data-gmap='${e(JSON.stringify(s.fields))}'`:"",f=d=>r.map((u,z)=>{var x;return`<button type="submit" class="btn ${d!=null?d:z?"btn--line":"btn--gold"}" data-channel="${e(u)}" data-href="${e(O(u,m,M))}">${v(u,18)} ${e(u==="phone"?c.call:c.send.replace("{channel}",(x=n.via[u])!=null?x:u))}</button>`}).join(""),$=((b=a.hours)!=null?b:[]).filter(d=>d==null?void 0:d.open);return`<section class="section" id="book" aria-labelledby="br-title">
  <div class="wrap book">
    <form class="book-form" data-book${g} data-text="${e(n.orderText)}" data-market="${e(`${o.id.toUpperCase()} \xB7 ${o.currency}`)}" novalidate>
      <div class="order-fields">
        <p class="eyebrow">${e(c.kicker)}</p>
        <h2 id="br-title" class="h2">${e(c.title)}</h2>
        <p class="lead">${e(c.text)}</p>
        <p class="cfg" data-cfg hidden><span>${e(c.plan)}</span><b data-cfg-text></b></p>
        <div class="fields">
          <label class="wide"><span>${e(c.service)}</span><select name="service" data-service>${l.map(d=>`<option>${e(i(d.name))}</option>`).join("")}<option>${e(c.other)}</option></select></label>
          <label><span>${e(c.day)}</span><select name="day" data-day><option value="">${e(c.dayAsk)}</option></select><noscript><input name="date" type="date"></noscript></label>
          <label><span>${e(c.window)}</span><select name="window">${((k=a.windows)!=null?k:[]).map(d=>`<option>${e(d)}</option>`).join("")}</select></label>
          <label class="wide"><span>${e(c.address)} *</span><input name="site" maxlength="120" required autocomplete="street-address" placeholder="${e(c.addressHint)}"></label>
          <label><span>${e(c.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label><span>${e(c.phone)} *</span><input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>
          <label class="wide"><span>${e(c.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
          <label class="wide"><span>${e(c.note)}</span><textarea name="note" rows="3" maxlength="1200" placeholder="${e(c.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="form-err" data-err hidden>${e(c.required)}</p>
        <button type="submit" class="btn btn--gold btn--full" data-order-submit>${v("calendar",18)} ${e(c.submit)}</button>
        <noscript><p>${r.map(d=>{var u;return`<a href="${e(O(d,m,M))}" ${me(d)}>${e((u=n.via[d])!=null?u:d)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${s?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${v(s?"check":"arrow",22)} ${e(s?c.done:c.stepTitle)}</p>
        <p>${e(s?c.doneText:c.stepText)}</p>
        <div class="buy">${f(s?"btn--line":void 0)}</div>
        ${s?"":`<button type="button" class="link back" data-edit>${e(c.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
    <aside class="visit">
      <h3 class="h3">${e(n.visit.title)}</h3>
      <p class="mono" data-open data-l='${e(JSON.stringify({open:n.visit.openNow,closed:n.visit.closedNow,at:n.visit.opensAt}))}'></p>
      <ul class="hrs">${$.map(d=>{var u;return`<li><span>${e(he(((u=d.days)!=null?u:[]).map(Number),n.days))}</span><b>${e(d.open)}\u2013${e(d.close)}</b></li>`}).join("")}</ul>
      ${i(m.address)?`<p>${v("pin",18)} ${e(i(m.address))}</p>`:""}
      ${m.phone?`<p>${v("phone",18)} <a href="tel:${N(m.phone)}">${e(m.phone)}</a></p>`:""}
      ${i(a.license)?`<p>${v("shield",18)} ${e(i(a.license))}</p>`:""}
    </aside>
  </div>
</section>`}function nt({site:t,t:a,L:n,market:i}){var o,l;let r=(o=t.contact)!=null?o:{},s=Object.entries((l=t.social)!=null?l:{}).filter(([,c])=>c);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(n(t.tagline))}</p>${n(t.license)?`<p class="small muted">${e(n(t.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${r.phone?`<li><a href="tel:${N(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${n(r.address)?`<li>${e(n(r.address))}</li>`:""}</ul></div>
    ${s.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${s.map(([c,m])=>`<li><a href="${e(m)}" target="_blank" rel="noopener">${e(c==="youtube"?"YouTube":c[0].toUpperCase()+c.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${xe(t,a,i.lang)}</div>
</footer>`}function ot({site:t,market:a,L:n,abs:i,services:r}){var o;let s=(o=t.contact)!=null?o:{};return{"@context":"https://schema.org","@type":"HomeAndConstructionBusiness",name:t.name,url:i(`${a.id}/`),...t.heroImage?{image:i(L(t.heroImage))}:{},description:n(t.intro),telephone:s.phone,email:s.email,...n(s.address)?{address:n(s.address)}:{},makesOffer:r.filter(l=>l.price).map(l=>({"@type":"Offer",name:n(l.name),price:l.price,priceCurrency:a.currency}))}}var rt=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{yt as renderSite,bt as riskLevel,He as treeQuote};
