var ye={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>ye[a]);function q(t,a,n="vi"){var s,i,r;return t==null?"":typeof t!="object"?String(t):(r=(i=(s=t[a])!=null?s:t[n])!=null?i:Object.values(t)[0])!=null?r:""}var $e={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},E=t=>{var a;return(a=$e[t])!=null?a:"en-US"};function xe(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function V(t,a){var s,i;if(a.default)return t.basePrice;let n=(i=(s=t.prices)==null?void 0:s[a.id])!=null?i:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:xe(t.basePrice*a.rate,a.rounding)}var ke=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function ae(t,a){let n={style:"currency",currency:a.currency};return ke.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(E(a.lang),n).format(t)}function ne(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var T=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,S=(t,a)=>{let n=T(a);return n==null?a:t(n)},D=(t="")=>String(t).replace(/\D/g,"");function A(t,a,n=""){switch(t){case"phone":return`tel:${D(a.phone)}`;case"zalo":return`https://zalo.me/${D(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${D(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var B=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,Me=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function oe(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let s={};for(let[i,r]of a.searchParams){if(!/^entry\.\d+$/.test(i))continue;let o=r.trim().replace(/^\{|\}$/g,"").toLowerCase();Me.includes(o)&&(s[o]=i)}return Object.keys(s).length?s.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:s}:{error:"no-phone"}:{error:"no-fields"}}var we={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},x=(t,a=20,n="")=>{var s;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(s=we[t])!=null?s:""}</svg>`},R=[1,2,3,4,5,6,0];function ie(t,a){let n=t.map(i=>R.indexOf(i)).sort((i,r)=>i-r);return n.every((i,r)=>r===0||i===n[r-1]+1)&&n.length>2?`${a[R[n[0]]]} \u2013 ${a[R[n.at(-1)]]}`:n.map(i=>a[R[i]]).join(", ")}function se(t){var n,s;return(s=(n=new Intl.NumberFormat(E(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(i=>i.type==="currency"))==null?void 0:n.value)!=null?s:t.currency}var le=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',ce=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`;var re={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},De=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,ze=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&De.test(n.hostname)?n.href:""}catch{return""}},pe=(t,a,n,s="btn btn--line")=>{var o;let i=ze(t);if(!i)return"";let r=typeof a.reviews=="object"&&((o=a.reviews)==null?void 0:o.google)||re[n]||re.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${s}" href="${e(i)}" target="_blank" rel="noopener">${x("star",16)} ${e(r)}</a></p>`},L={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},de={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},he=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function ue(t,a){var r,o,d;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((r=t==null?void 0:t.date)!=null?r:"").trim());if(!n)return"";let s=new Date(Date.UTC(+n[1],+n[2]-1,+((o=n[3])!=null?o:1)));if(Number.isNaN(s.getTime()))return"";let i=new Intl.DateTimeFormat((d=de[a])!=null?d:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(s);return`<time class="rv-date" datetime="${e(t.date)}">${e(i)}</time>`}function Se(t,a){var o,d;let n=t.filter(l=>l.rating>=1&&l.rating<=5);if(n.length<2)return"";let s=n.reduce((l,u)=>l+Number(u.rating),0)/n.length,i=(o=L[a])!=null?o:L.en,r=new Intl.NumberFormat((d=de[a])!=null?d:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(s);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${x("star",18)}</span><strong>${r}</strong><span>\xB7</span><span>${e(i.count.replace("{n}",String(t.length)))}</span></p>`}function me(t,a,n,s){var o;if(!t.length)return"";let i=(o=L[a])!=null?o:L.en,r=d=>`<button type="button" class="rv-btn" data-rv-${d} aria-label="${e(d==="prev"?i.prev:i.next)}">${x("arrow",18,d==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Se(t,a)}<div class="rv" data-rv data-rv-more="${e(i.more)}" data-rv-less="${e(i.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(s).join("")}</div>
      <div class="rv-nav" hidden>${r("prev")}${r("next")}</div>
    </div>${Ne}`}var Ne=`<style>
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
upd()}})()<\/script>`;var ge=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function fe({site:t,markets:a,url:n,abs:s}){var o;let i=(o=a.find(d=>d.default))!=null?o:a[0],r=a.map(d=>({id:d.id,lang:d.lang,country:d.country}));return`<!doctype html>
<html lang="${e(i.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${s(`${i.id}/`)}">
${a.map(d=>`<link rel="alternate" hreflang="${e(d.lang)}-${e(d.country)}" href="${s(`${d.id}/`)}">`).join(`
`)}
<script>
(function () {
  var markets = ${JSON.stringify(r)}, root = ${JSON.stringify(n(""))};
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var pick = null;
  prefs.some(function (p) { var parts = p.split('-'); return markets.some(function (m) {
    if ((parts[1] && m.country.toLowerCase() === parts[1]) || m.lang === parts[0]) { pick = m; return true; } return false; }); });
  location.replace(root + (pick || markets[0]).id + '/');
})();
<\/script>
</head>
<body><p>${a.map(d=>`<a href="${n(`${d.id}/`)}">${e(d.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Pe="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;600;800&family=IBM+Plex+Mono:wght@400;600&family=Be+Vietnam+Pro:wght@400;600&display=swap",H=t=>String(t!=null?t:"").split(`
`).map(a=>a.trim()).filter(Boolean),ve={fbumper:"M44 8h112a14 14 0 0 1 14 14v8H30v-8A14 14 0 0 1 44 8z",hood:"M40 34h120v80H40z",roof:"M48 152h104v108H48z",trunk:"M40 300h120v68H40z",rbumper:"M30 372h140v8a14 14 0 0 1-14 14H44a14 14 0 0 1-14-14z",lfender:"M14 40h22v80H14z",rfender:"M164 40h22v80h-22z",lfdoor:"M14 124h22v88H14z",rfdoor:"M164 124h22v88h-22z",lrdoor:"M14 216h22v80H14z",rrdoor:"M164 216h22v80h-22z",lquarter:"M14 300h22v74H14z",rquarter:"M164 300h22v74h-22z"},je=["M44 118h112l-8 30H52z","M52 264h96l8 32H44z"],Ce=[[4,62],[188,62],[4,318],[188,318]];function be(t,a,n,s=0,i=6,r=1){let o=[],d=0,l=0,u=!1;for(let y of t!=null?t:[]){let k=a.find(h=>h.id===y.panel),$=n.find(h=>h.id===y.type);if(!k||!$)continue;let b=Number(k.size)||1,c=Math.round((Number($.rate)||0)*b),p=Math.round((Number($.hours)||0)*b*10)/10;d+=c,l+=p,$.paint&&(u=!0),o.push({panel:k.id,type:$.id,price:c,hours:p})}l=Math.round(l*10)/10;let v=u?Math.round(Number(s)||0):0,m=o.length?Math.max(1,Math.ceil(l/(Number(i)||6))+(u&&Number(r)||0)):0;return{lines:o,labor:d,fee:v,total:d+v,hours:l,days:m,paint:u}}function Te(t,a,n=0){t=Math.max(0,Number(t)||0),a=Math.max(0,Number(a)||0);let s=Math.min(t,a),i=Math.max(0,t-a);return{you:s,ins:i,advice:i<=0?"below":i<(Number(n)||0)?"consider":"claim"}}function rt({site:t,catalog:a,i18n:n,template:s,basePath:i="/",siteUrl:r=t.domain}){let o=ne(i),d=y=>new URL(o(y),r).href,l=a.markets,u=oe(t.orderForm),v=u&&!u.error?u:null,m=l.map(y=>{var g,z,F,O,G,I,U,W,_,K,J,Z,Y,Q,X,ee;let k=y.lang,$=(z=(g=n[k])!=null?g:n.en)!=null?z:n.vi,b=(O=(F=t.branches)==null?void 0:F[y.id])!=null?O:{},c={...t,contact:{...(G=t.contact)!=null?G:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(f=>b[f]).map(f=>[f,b[f]]))},timezone:(I=b.timezone)!=null?I:t.timezone,hours:(U=b.hours)!=null?U:t.hours,heroKicker:(W=b.kicker)!=null?W:t.heroKicker,insurance:{...(_=t.insurance)!=null?_:{},...(K=b.insurance)!=null?K:{}}},p=f=>q(f,k,"en"),h=f=>ae(f,y),M=f=>{var te;return f&&f.basePrice!=null&&(te=V(f,y))!=null?te:0},w=((J=a.products)!=null?J:[]).map(f=>({...f,price:V(f,y)})).filter(f=>f.price!=null&&p(f.name)),N=((Z=c.panels)!=null?Z:[]).filter(f=>ve[f.id]&&p(f.name)),P=((Y=c.damage)!=null?Y:[]).filter(f=>(f==null?void 0:f.id)&&p(f.name)).map(f=>({...f,rate:M(f.rate)})),j=(X=(Q=c.orderChannels)==null?void 0:Q[y.id])!=null?X:["phone"],C={site:c,catalog:a,market:y,markets:l,lang:k,t:$,L:p,url:o,abs:d,money:h,services:w,panels:N,types:P,paintFee:M(c.paintFee),minGap:M((ee=c.insurance)==null?void 0:ee.minGap),channels:j,gform:v,template:s};return{path:`${y.id}/index.html`,html:Re(C)}});return m.push({path:"index.html",html:fe({site:t,markets:l,url:o,abs:d})}),m}function Re(t){var c,p,h,M,w,N,P,j,C;let{site:a,market:n,markets:s,lang:i,t:r,L:o,url:d,abs:l}=t,u=`${a.name} \xB7 ${o(a.tagline)}`,v=(c=a.theme)!=null?c:{},m=["primary","ink","bg","surface","soft","accent"].filter(g=>v[g]).map(g=>`--${g}:${v[g]}`).join(";"),y=(p=s.find(g=>g.default))!=null?p:s[0],k=s.map(g=>({id:g.id,lang:g.lang,country:g.country,currency:g.currency,href:d(`${g.id}/`)})),$=(h=a.contact)!=null?h:{},b={tz:(M=a.timezone)!=null?M:"America/Los_Angeles",hours:((w=a.hours)!=null?w:[]).filter(g=>g==null?void 0:g.open).map(g=>{var z;return{days:((z=g.days)!=null?z:[]).map(Number),from:g.open,to:g.close}})};return`<!doctype html>
<html lang="${e(i)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(u)}</title>
<meta name="description" content="${e(o(a.intro))}">
<link rel="canonical" href="${l(`${n.id}/`)}">
${s.map(g=>`<link rel="alternate" hreflang="${e(g.lang)}-${e(g.country)}" href="${l(`${g.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${l(`${y.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(u)}">
<meta property="og:description" content="${e(o(a.intro))}">
<meta property="og:url" content="${l(`${n.id}/`)}">
${a.heroImage?`<meta property="og:image" content="${e(l(T(a.heroImage)))}">`:""}
<meta property="og:site_name" content="${e(a.name)}">
<meta name="theme-color" content="${e((N=v.bg)!=null?N:"#F2F1ED")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Pe}">
<link rel="stylesheet" href="${d("assets/style.css")}">
<style>:root{${m}}</style>
${B(Ue(t))}${((P=a.faq)!=null?P:[]).length?B(We(t)):""}
<script src="${d("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(k))}' data-copied="${e(r.copied)}" data-wa="${e(D((j=$.whatsapp)!=null?j:""))}" data-email="${e((C=$.email)!=null?C:"")}" data-currency="${e(n.currency)}" data-lang="${e(i)}" data-time='${e(JSON.stringify(b))}'>
<a class="skip" href="#main">${e(r.skip)}</a>
${ce(r)}
${Le(t)}
<main id="main">
${[qe,Ee,Ve,Ae,Be,He,Fe,Oe,Ge].map(g=>g(t)).join(`
`)}
</main>
${Ie(t)}
<nav class="dock" aria-label="${e(r.nav.contact)}">
  ${$.phone?`<a href="tel:${D($.phone)}">${x("phone",20)}<span>${e(r.nav.call)}</span></a>`:`<a href="#estimate">${x("layers",20)}<span>${e(r.nav.estimate)}</span></a>`}
  <a class="primary" href="#book">${x("calendar",20)}<span>${e(r.nav.book)}</span></a>
</nav>
</body>
</html>
`}function Le({site:t,market:a,markets:n,t:s,url:i}){let r=[["#services",s.nav.services],["#estimate",s.nav.estimate],["#claim",s.nav.claim],["#process",s.nav.process],["#book",s.nav.contact]];return`<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="${i(`${a.id}/`)}">${t.logo?`<img src="${e(S(i,t.logo))}" alt="" width="34" height="34">`:'<span class="brand-dot" aria-hidden="true"></span>'}<span>${e(t.name)}</span></a>
    <nav class="nav" aria-label="Menu">${r.map(([o,d])=>`<a href="${o}">${e(d)}</a>`).join("")}</nav>
    <div class="top-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(s.market.label)}">${x("globe",16)}<span>${e(a.id.toUpperCase())} \xB7 ${e(se(a))}</span></summary>
        <ul>${n.map(o=>`<li><a href="${i(`${o.id}/`)}" hreflang="${e(o.lang)}"${o.id===a.id?' aria-current="true"':""}>${e(o.country)} \xB7 ${e(o.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      <a class="btn btn--ink btn--sm hide-sm" href="#book">${e(s.nav.book)}</a>
      <details class="mnav"><summary aria-label="${e(s.nav.openMenu)}">${x("menu",22)}</summary><nav aria-label="Menu">${r.map(([o,d])=>`<a href="${o}">${e(d)}</a>`).join("")}</nav></details>
    </div>
  </div>
</header>`}function qe({site:t,t:a,L:n,url:s}){var r;let i=((r=t.stats)!=null?r:[]).filter(o=>n(o==null?void 0:o.value)).slice(0,4);return`<section class="hero">
  <div class="wrap">
    ${n(t.heroKicker)?`<p class="eyebrow">${e(n(t.heroKicker))}</p>`:""}
    <h1 class="h1">${e(n(t.tagline))}</h1>
    <div class="hero-row">
      ${n(t.intro)?`<p class="lead">${e(n(t.intro))}</p>`:""}
      <div class="actions">
        <a class="btn btn--ink" href="#estimate">${x("layers",18)} ${e(a.hero.estimate)}</a>
        <a class="btn btn--line" href="#book">${x("calendar",18)} ${e(a.hero.book)}</a>
      </div>
    </div>
  </div>
  ${t.heroImage?`<div class="wrap hero-img"><img src="${e(S(s,t.heroImage))}" alt="" width="1600" height="900" fetchpriority="high"></div>`:""}
  ${i.length?`<div class="wrap"><dl class="stats">${i.map(o=>`<div><dt>${e(n(o.label))}</dt><dd>${e(n(o.value))}</dd></div>`).join("")}</dl></div>`:""}
</section>`}function Ee({t,L:a,url:n,money:s,services:i}){if(!i.length)return"";let r=t.svc;return`<section class="section" id="services" aria-labelledby="sv-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(r.kicker)}</p><h2 id="sv-title" class="h2">${e(r.title)}</h2><p class="lead">${e(r.text)}</p></div>
    <ol class="rows">${i.map((o,d)=>`<li class="row${o.image?" has-img":""}">
      <span class="row-n">${String(d+1).padStart(2,"0")}</span>
      <div class="row-main">
        <h3>${e(a(o.name))}${a(o.badge)?` <span class="tag">${e(a(o.badge))}</span>`:""}</h3>
        ${H(a(o.includes)).length?`<p class="muted">${H(a(o.includes)).map(e).join(" \xB7 ")}</p>`:""}
      </div>
      ${o.image?`<img src="${e(S(n,o.image))}" alt="" width="320" height="240" loading="lazy">`:""}
      <div class="row-side"><p class="price"><small>${e(r.priceFrom)}</small> ${e(s(o.price))}</p>${a(o.time)?`<p class="mono">${e(a(o.time))}</p>`:""}<a class="link" href="#book" data-pick="${e(a(o.name))}">${e(r.book)} \u2192</a></div>
    </li>`).join("")}</ol>
  </div>
</section>`}function Ve(t){var b;let{site:a,t:n,L:s,money:i,panels:r,types:o,paintFee:d}=t;if(!r.length||!o.length)return"";let l=n.est,u=((b=a.sample)!=null?b:[]).filter(c=>r.some(p=>p.id===c.panel)&&o.some(p=>p.id===c.type)),v=be(u,r,o,d,a.shopDay,a.cureDays),m=c=>{var p,h;return(h=(p=u.find(M=>M.panel===c))==null?void 0:p.type)!=null?h:""},y=c=>{var p,h;return(h=s((p=r.find(M=>M.id===c))==null?void 0:p.name))!=null?h:c},k=c=>{var p,h;return(h=s((p=o.find(M=>M.id===c))==null?void 0:p.name))!=null?h:c},$={panels:r.map(c=>({id:c.id,n:s(c.name),size:Number(c.size)||1})),types:o.map(c=>({id:c.id,n:s(c.name),rate:c.rate,hours:Number(c.hours)||0,paint:!!c.paint})),fee:d,day:Number(a.shopDay)||6,cure:Number(a.cureDays)||0};return`<section class="section section--rule" id="estimate" aria-labelledby="es-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(l.kicker)}</p><h2 id="es-title" class="h2">${e(l.title)}</h2><p class="lead">${e(l.text)}</p></div>
    <div class="est" data-est data-d='${e(JSON.stringify($))}' data-l='${e(JSON.stringify({hours:l.hoursN,days:l.daysN,empty:l.empty,fee:l.fee,none:l.none}))}'>
      <figure class="car">
        <svg viewBox="0 0 200 420" role="group" aria-label="${e(l.carLabel)}">
          ${Ce.map(([c,p])=>`<rect class="wheel" x="${c}" y="${p}" width="8" height="40" rx="3"/>`).join("")}
          ${je.map(c=>`<path class="glass" d="${c}"/>`).join("")}
          ${r.map(c=>`<path class="pnl${m(c.id)?` is-${e(m(c.id))}`:""}" d="${ve[c.id]}" data-panel="${e(c.id)}" tabindex="0" role="button" aria-pressed="${m(c.id)?"true":"false"}"><title>${e(s(c.name))}</title></path>`).join("")}
          <text x="100" y="80" class="lbl">${e(l.front)}</text><text x="100" y="340" class="lbl">${e(l.rear)}</text>
        </svg>
        <figcaption>
          <ul class="legend">${o.map(c=>`<li><i class="sw is-${e(c.id)}"></i>${e(s(c.name))}</li>`).join("")}</ul>
          <p class="small muted">${e(l.tap)}</p>
        </figcaption>
      </figure>
      <div class="est-side">
        <ul class="plist" data-plist>${r.map(c=>`<li class="prow${m(c.id)?" on":""}" data-row="${e(c.id)}">
          <label><span>${e(s(c.name))}</span><select name="dmg-${e(c.id)}" data-dmg="${e(c.id)}"><option value="">${e(l.none)}</option>${o.map(p=>`<option value="${e(p.id)}"${m(c.id)===p.id?" selected":""}>${e(s(p.name))}</option>`).join("")}</select></label>
          <b class="pprice" data-pprice>${e(v.lines.find(p=>p.panel===c.id)?i(v.lines.find(p=>p.panel===c.id).price):"")}</b>
          <button type="button" class="px" data-off aria-label="${e(l.remove)} \xB7 ${e(s(c.name))}">\xD7</button>
        </li>`).join("")}</ul>
        <p class="empty" data-empty${v.lines.length?" hidden":""}>${e(l.empty)}</p>
        <dl class="tot">
          <div><dt>${e(l.labor)}</dt><dd data-e-labor>${e(i(v.labor))}</dd></div>
          <div><dt>${e(l.fee)}</dt><dd data-e-fee>${e(i(v.fee))}</dd></div>
          <div class="big"><dt>${e(l.total)}</dt><dd data-e-total>${e(i(v.total))}</dd></div>
          <div><dt>${e(l.time)}</dt><dd data-e-time>${e(v.lines.length?`${l.daysN.replace("{n}",v.days)} \xB7 ${l.hoursN.replace("{n}",v.hours)}`:"\u2014")}</dd></div>
        </dl>
        <p class="small muted">${e(s(a.estNote)||l.note)}</p>
        <div class="actions"><a class="btn btn--ink" href="#claim" data-to-claim>${e(l.toClaim)}</a><a class="btn btn--line" href="#book" data-use-est>${e(l.use)}</a></div>
        <noscript><p class="small">${e(l.noJs)}</p></noscript>
      </div>
    </div>
  </div>
</section>`}function Ae(t){var p,h,M;let{site:a,t:n,L:s,money:i,panels:r,types:o,paintFee:d,minGap:l}=t,u=(p=a.insurance)!=null?p:{},v=((h=u.deductibles)!=null?h:[500]).map(Number).filter(w=>w>=0);if(!v.length)return"";let m=n.claim,y=(M=a.sample)!=null?M:[],k=be(y,r,o,d,a.shopDay,a.cureDays).total,$=Number(u.deductible)||v[0],b=Te(k,$,l),c=H(s(u.checklist));return`<section class="section section--ink" id="claim" aria-labelledby="cl-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(m.kicker)}</p><h2 id="cl-title" class="h2">${e(m.title)}</h2><p class="lead">${e(m.text)}</p></div>
    <div class="claim">
      <form class="claim-in" data-claim novalidate data-gap="${l}" data-l='${e(JSON.stringify({below:m.below,consider:m.consider,claim:m.claimIt}))}'>
        <label><span>${e(m.estimate)}</span><input name="est" type="number" min="0" step="1" value="${k}" inputmode="decimal"></label>
        <fieldset><legend>${e(m.deductible)}</legend><div class="chips">${v.map(w=>`<label class="chip"><input type="radio" name="ded" value="${w}"${w===$?" checked":""}><span>${e(i(w))}</span></label>`).join("")}</div></fieldset>
        <p class="small">${e(m.hint)}</p>
      </form>
      <div class="claim-out" aria-live="polite">
        <div class="split" aria-hidden="true"><span class="you" data-c-bar style="width:${k?Math.round(b.you/k*100):100}%"></span></div>
        <dl class="tot tot--dark">
          <div><dt>${e(m.you)}</dt><dd data-c-you>${e(i(b.you))}</dd></div>
          <div><dt>${e(m.ins)}</dt><dd data-c-ins>${e(i(b.ins))}</dd></div>
        </dl>
        <p class="advice advice--${b.advice}" data-c-advice>${e(b.advice==="below"?m.below:b.advice==="consider"?m.consider.replace("{price}",i(l)):m.claimIt)}</p>
        <p class="small">${e(m.note)}</p>
      </div>
      ${c.length?`<div class="claim-steps"><h3 class="h3">${e(m.steps)}</h3><ol>${c.map(w=>`<li>${e(w)}</li>`).join("")}</ol>${s(a.loaner)?`<p class="loaner">${x("key",18)} ${e(s(a.loaner))}</p>`:""}</div>`:""}
    </div>
  </div>
</section>`}function Be({site:t,t:a,L:n}){var i;let s=((i=t.steps)!=null?i:[]).filter(r=>n(r==null?void 0:r.title));return s.length?`<section class="section" id="process" aria-labelledby="st-title">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${e(a.steps.kicker)}</p><h2 id="st-title" class="h2">${e(a.steps.title)}</h2></div>
    <ol class="steps">${s.map((r,o)=>`<li><span class="row-n">${String(o+1).padStart(2,"0")}</span><b>${e(n(r.title))}</b><p class="muted">${e(n(r.text))}</p></li>`).join("")}</ol>
  </div>
</section>`:""}function He({site:t,t:a,L:n,url:s}){var r;let i=((r=t.promises)!=null?r:[]).filter(o=>n(o==null?void 0:o.title));return i.length?`<section class="section section--rule" id="promise" aria-labelledby="pr-title">
  <div class="wrap promise">
    <div><p class="eyebrow">${e(a.promises.kicker)}</p><h2 id="pr-title" class="h2">${e(a.promises.title)}</h2>
      ${t.promiseImage?`<img src="${e(S(s,t.promiseImage))}" alt="" width="800" height="600" loading="lazy">`:""}</div>
    <ul class="plain">${i.map(o=>{var d;return`<li>${x((d=o.icon)!=null?d:"shield",22)}<div><b>${e(n(o.title))}</b><p class="muted">${e(n(o.text))}</p></div></li>`}).join("")}</ul>
  </div>
</section>`:""}function Fe({site:t,t:a,L:n,lang:s}){let i=pe(t,a,s,"btn btn--line"),r=he(t);return t.showReviews===!1||!r.length&&!i?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div>
    ${me(r,s,"reviews",o=>`<figure class="review">
      <p class="stars" aria-label="${e(o.rating)}/5">${Array.from({length:5},(d,l)=>`<span class="${l<o.rating?"on":""}">${x("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(o.text))}</blockquote>
      <figcaption>${e(o.name)}${n(o.bought)?`<small>${e(n(o.bought))}</small>`:""}${ue(o,s)}</figcaption>
    </figure>`)}${i}
  </div>
</section>`}function Oe({site:t,t:a,L:n}){var i;let s=((i=t.faq)!=null?i:[]).filter(r=>n(r==null?void 0:r.q));return s.length?`<section class="section section--rule" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
    <div>${s.map((r,o)=>`<details${o===0?" open":""}><summary>${e(n(r.q))}</summary><p>${e(n(r.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Ge(t){var $,b,c;let{site:a,t:n,L:s,channels:i,gform:r,market:o,services:d}=t,l=n.book,u=($=a.contact)!=null?$:{},v=n.orderText.replace(/\{\w+\}/g,"\u2026"),m=r?` data-gform="${e(r.action)}" data-gmap='${e(JSON.stringify(r.fields))}'`:"",y=p=>i.map((h,M)=>{var w;return`<button type="submit" class="btn ${p!=null?p:M?"btn--line":"btn--ink"}" data-channel="${e(h)}" data-href="${e(A(h,u,v))}">${x(h,18)} ${e(h==="phone"?l.call:l.send.replace("{channel}",(w=n.via[h])!=null?w:h))}</button>`}).join(""),k=((b=a.hours)!=null?b:[]).filter(p=>p==null?void 0:p.open);return`<section class="section" id="book" aria-labelledby="br-title">
  <div class="wrap book">
    <form class="book-form" data-book${m} data-text="${e(n.orderText)}" data-market="${e(`${o.id.toUpperCase()} \xB7 ${o.currency}`)}" novalidate>
      <div class="order-fields">
        <p class="eyebrow">${e(l.kicker)}</p>
        <h2 id="br-title" class="h2">${e(l.title)}</h2>
        <p class="lead">${e(l.text)}</p>
        <p class="cfg" data-cfg hidden><span>${e(l.damage)}</span><b data-cfg-text></b></p>
        <div class="fields">
          <label class="wide"><span>${e(l.service)}</span><select name="service" data-svc><option value="estimate">${e(l.estimateVisit)}</option>${d.map(p=>`<option>${e(s(p.name))}</option>`).join("")}</select></label>
          <label><span>${e(l.day)}</span><select name="day" data-day><option value="">${e(l.dayAsk)}</option></select><noscript><input name="date" type="date"></noscript></label>
          <label><span>${e(l.window)}</span><select name="window">${((c=a.windows)!=null?c:[]).map(p=>`<option>${e(p)}</option>`).join("")}</select></label>
          <label class="wide"><span>${e(l.car)}</span><input name="car" maxlength="80" placeholder="${e(l.carHint)}"></label>
          <label><span>${e(l.insurer)}</span><input name="insurer" maxlength="60" placeholder="${e(l.insurerHint)}"></label>
          <label><span>${e(l.claimNo)}</span><input name="claimNo" maxlength="40"></label>
          <label><span>${e(l.name)} *</span><input name="name" autocomplete="name" required maxlength="80"></label>
          <label><span>${e(l.phone)} *</span><input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>
          <label class="wide"><span>${e(l.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120"></label>
          <label class="wide"><span>${e(l.note)}</span><textarea name="note" rows="3" maxlength="1200" placeholder="${e(l.noteHint)}"></textarea></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="form-err" data-err hidden>${e(l.required)}</p>
        <button type="submit" class="btn btn--ink btn--full" data-order-submit>${x("calendar",18)} ${e(l.submit)}</button>
        <noscript><p>${i.map(p=>{var h;return`<a href="${e(A(p,u,v))}" ${le(p)}>${e((h=n.via[p])!=null?h:p)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${r?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${x(r?"check":"arrow",22)} ${e(r?l.done:l.stepTitle)}</p>
        <p>${e(r?l.doneText:l.stepText)}</p>
        <div class="buy">${y(r?"btn--line":void 0)}</div>
        ${r?"":`<button type="button" class="link back" data-edit>${e(l.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
    <aside class="visit">
      <h3 class="h3">${e(n.visit.title)}</h3>
      <p class="mono" data-open data-l='${e(JSON.stringify({open:n.hero.openNow,closed:n.hero.closedNow,at:n.hero.opensAt}))}'></p>
      <ul class="hrs">${k.map(p=>{var h;return`<li><span>${e(ie(((h=p.days)!=null?h:[]).map(Number),n.days))}</span><b>${e(p.open)}\u2013${e(p.close)}</b></li>`}).join("")}</ul>
      ${s(u.address)?`<p>${x("pin",18)} ${e(s(u.address))}</p>`:""}
      ${u.phone?`<p>${x("phone",18)} <a href="tel:${D(u.phone)}">${e(u.phone)}</a></p>`:""}
      ${u.mapQuery?`<a class="link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.mapQuery)}" target="_blank" rel="noopener">${e(n.visit.directions)} \u2192</a>`:""}
    </aside>
  </div>
</section>`}function Ie({site:t,t:a,L:n,market:s}){var o,d;let i=(o=t.contact)!=null?o:{},r=Object.entries((d=t.social)!=null?d:{}).filter(([,l])=>l);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(n(t.tagline))}</p></div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${i.phone?`<li><a href="tel:${D(i.phone)}">${e(i.phone)}</a></li>`:""}
      ${i.email?`<li><a href="mailto:${e(i.email)}">${e(i.email)}</a></li>`:""}
      ${n(i.address)?`<li>${e(n(i.address))}</li>`:""}</ul></div>
    ${r.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${r.map(([l,u])=>`<li><a href="${e(u)}" target="_blank" rel="noopener">${e(l==="tiktok"?"TikTok":l==="youtube"?"YouTube":l[0].toUpperCase()+l.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${ge(t,a,s.lang)}</div>
</footer>`}function Ue({site:t,market:a,L:n,abs:s,services:i}){var o;let r=(o=t.contact)!=null?o:{};return{"@context":"https://schema.org","@type":"AutoBodyShop",name:t.name,url:s(`${a.id}/`),...t.heroImage?{image:s(T(t.heroImage))}:{},description:n(t.intro),telephone:r.phone,email:r.email,...n(r.address)?{address:n(r.address)}:{},makesOffer:i.map(d=>({"@type":"Offer",name:n(d.name),price:d.price,priceCurrency:a.currency}))}}var We=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{ve as CAR,Te as claimSplit,be as damageQuote,rt as renderSite};
