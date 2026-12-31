var $e={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},e=(t="")=>String(t).replace(/[&<>"']/g,a=>$e[a]);function I(t,a,n="vi"){var o,r,s;return t==null?"":typeof t!="object"?String(t):(s=(r=(o=t[a])!=null?o:t[n])!=null?r:Object.values(t)[0])!=null?s:""}var xe={vi:"vi-VN",en:"en-US",ja:"ja-JP",th:"th-TH",ko:"ko-KR",fr:"fr-FR",zh:"zh-CN",id:"id-ID",es:"es-ES",de:"de-DE",pt:"pt-BR",ru:"ru-RU",it:"it-IT",ms:"ms-MY",nl:"nl-NL",sv:"sv-SE",pl:"pl-PL",ar:"ar-AE"},U=t=>{var a;return(a=xe[t])!=null?a:"en-US"};function ke(t,a="1"){if(a==="0.99")return Math.max(.99,Math.ceil(t)-.01);let n=Number(a)||1;return Math.max(n,Math.round(t/n)*n)}function W(t,a){var o,r;if(a.default)return t.basePrice;let n=(r=(o=t.prices)==null?void 0:o[a.id])!=null?r:{mode:"auto"};return n.mode==="hidden"?null:n.mode==="manual"?n.amount:ke(t.basePrice*a.rate,a.rounding)}var Me=new Set(["VND","JPY","KRW","IDR","KHR","LAK"]);function J(t,a){let n={style:"currency",currency:a.currency};return Me.has(a.currency)&&(n.maximumFractionDigits=0),new Intl.NumberFormat(U(a.lang),n).format(t)}function Z(t="/"){let a=t.endsWith("/")?t:`${t}/`;return(n="")=>a+String(n).replace(/^\//,"")}var O=(t="")=>t.startsWith("uploads/")?t:/^([a-z]+:|\/)/i.test(t)?null:`assets/${t}`,R=(t,a)=>{let n=O(a);return n==null?a:t(n)},C=(t="")=>String(t).replace(/\D/g,"");function V(t,a,n=""){switch(t){case"phone":return`tel:${C(a.phone)}`;case"zalo":return`https://zalo.me/${C(a.zalo||a.phone)}`;case"messenger":return`https://m.me/${encodeURIComponent(a.messenger)}`;case"whatsapp":return`https://wa.me/${C(a.whatsapp)}${n?`?text=${encodeURIComponent(n)}`:""}`;case"kakao":return`https://pf.kakao.com/${encodeURIComponent(a.kakao)}/chat`;case"email":return`mailto:${a.email}${n?`?subject=${encodeURIComponent(n)}`:""}`;default:return"#"}}var _=t=>`<script type="application/ld+json">${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script>`,we=["name","phone","product","size","color","version","price","qty","date","address","note","page","market"];function Y(t){if(!t||typeof t!="string")return null;let a;try{a=new URL(t.trim())}catch{return{error:"not-google"}}if(a.hostname==="forms.gle")return{error:"short-link"};let n=a.hostname==="docs.google.com"&&a.pathname.match(/^\/forms\/(?:u\/\d+\/)?d\/e\/([\w-]+)\//);if(!n)return{error:"not-google"};let o={};for(let[r,s]of a.searchParams){if(!/^entry\.\d+$/.test(r))continue;let i=s.trim().replace(/^\{|\}$/g,"").toLowerCase();we.includes(i)&&(o[i]=r)}return Object.keys(o).length?o.phone?{action:`https://docs.google.com/forms/d/e/${n[1]}/formResponse`,fields:o}:{error:"no-phone"}:{error:"no-fields"}}var A={card:"auto, (max-width: 640px) 50vw, 280px",wide:"auto, (max-width: 640px) 100vw, 580px",thumb:"auto, 120px"};var De={ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v2M14 11v2M14 16v2"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M10 3l-2 6 4 12 4-12-2-6"/>',warehouse:'<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',badge:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',radio:'<rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 7V3M10 11h4M10 15h4"/>',mountain:'<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z"/><path d="M8 11.5l1.5 1.5 1.5-1.5"/>',tent:'<path d="M2 20h20"/><path d="M4 20L12 5l8 15"/><path d="M12 12l-3.5 8M12 12l3.5 8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 12 3 15 3c2 0 2.5 3-1.5 7.5M13.5 12c4.5-1 7.5 0 7.5 3 0 2-3 2.5-7.5-1.5M12 13.5c1 4.5 0 7.5-3 7.5-2 0-2.5-3 1.5-7.5M10.5 12C6 13 3 12 3 9c0-2 3-2.5 7.5 1.5"/>',snow:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',droplet:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',zalo:'<path d="M4 5h16v11H9l-5 4z"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 1.8.8"/>',messenger:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3 2.5 2 3.5-3"/>',kakao:'<path d="M12 4C6.5 4 3 7.3 3 11c0 2.4 1.6 4.5 4 5.7L6.5 20l3.6-2.4c.6.1 1.2.1 1.9.1 5.5 0 9-3.3 9-7s-3.5-6.7-9-6.7z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',leaf:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',hand:'<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-2-6.5-4.5L3 12.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',anchor:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M8 11h8M4 13a8 8 0 0 0 16 0"/>',fish:'<path d="M3 12c3-4.5 8-6 12-4.5 2 .8 3.6 2.4 4.5 4.5-.9 2.1-2.5 3.7-4.5 4.5C11 18 6 16.5 3 12z"/><path d="M3 12l-1-3M3 12l-1 3"/><circle cx="15.5" cy="11" r=".8"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 20h6M14 3l-3 7M18 4l-4.5 6"/>',cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',chevron:'<path d="M9 6l6 6-6 6"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9 8 5H5M15 9l1-3h3"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',gauge:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 13l4-5"/><circle cx="12" cy="14" r="1.5"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',wave:'<path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M8 13V5a2 2 0 0 1 4 0M16 13V5a2 2 0 0 0-4 0"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',ruler:'<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',heart:'<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8"/>',chat:'<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 12c-3 0-6 4-6 6.5S8 21 12 19.5 18 21 18 18.5 15 12 12 12z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11M15 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',moto:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h6l3-6h-4l-2-4H9M14.5 11l-3 6M5.5 17l3-6h3"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',flame:'<path d="M12 22c4 0 7-2.7 7-6.7 0-3.6-2.6-6-4.4-8.3-.6 1.9-1.6 3-3.1 3.6C12.6 7.4 11.6 4.3 9 2c0 4-5 6.5-5 13.3C4 19.3 8 22 12 22z"/>',drop2:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',syringe:'<path d="M18 2l4 4M20 4l-4 4M15 5l4 4M17 7 8.5 15.5l-3 .5.5-3L14.5 4.5M6 18l-4 4M10 10l2 2M8 12l2 2"/>',steth:'<path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1M9 14v1a5 5 0 0 0 10 0v-3"/><circle cx="19" cy="10" r="2"/>',cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',chef:'<path d="M7 17h10v4H7zM7 17v-4a4 4 0 0 1-.5-7.8A5 5 0 0 1 12 3a5 5 0 0 1 5.5 2.2A4 4 0 0 1 17 13v4"/>',pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 7c0-1.2 1-1.3 1-2.5M14 7c0-1.2 1-1.3 1-2.5"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M2 15l3-8 3 8a3 3 0 0 1-6 0zM16 15l3-8 3 8a3 3 0 0 1-6 0z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',facebook:'<path d="M15.5 3H14a4 4 0 0 0-4 4v14M6.5 10.5h8"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',printer:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 17v3M16 17v3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',plane:'<path d="M2.5 13.5l7-2.5L14 4.5c.6-.9 2-.9 2.4.1.2.5.1 1-.2 1.4L12.5 12l7 1.5v2.5l-8-.5-2.5 3.5h2v1.5H7L6 18l-3.5-1.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',candle:'<path d="M9 10h6v11H9z"/><path d="M12 10V8M12 3c1.5 1.8 1.5 3.2 0 4.5-1.5-1.3-1.5-2.7 0-4.5z"/>',flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.6 1.4M14.6 8.2a3 3 0 1 1-1 3.6M13.6 11.8a3 3 0 1 1-3.2 0M10.4 11.8a3 3 0 1 1-1-3.6M9.4 8.2A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2-4-2-5-1.5M12 18c2-2 4-2 5-1.5"/>',dove:'<path d="M3 14c3 0 5-1 7-4 1-1.6 2-4 4.5-4 1.6 0 2.5 1 3 2l3.5.5-3.2 1.6C17 14.5 13 18 7 18l-2 3v-3.5C4 17 3 15.8 3 14z"/>',hands:'<path d="M7 20v-4l-3-4V7.5a1.5 1.5 0 0 1 3 0V11M17 20v-4l3-4V7.5a1.5 1.5 0 0 0-3 0V11M7 11l3 3v6M17 11l-3 3v6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 13.5q2-1.4 4 0M3 14l-1-6h2M21 14l1-6h-2"/>',hammer:'<path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-8 8 4 4 8-8M15 5l2-2 4 4-2 2"/>',roller:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3M11 14h2v7h-2z"/>',plug:'<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 0 1-10 0zM12 16v6"/>',tap:'<path d="M4 10h9a4 4 0 0 1 4 4v2M7 10V7h6v3M10 7V4M8 4h4M17 19v2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-3-6-4-6-1.5S10 8 12 8zm0 0c1.5-3 6-4 6-1.5S14 8 12 8z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',panel:'<path d="M4 6h16l-2 12H6z"/><path d="M5 12h14M12 6v12M8.5 6l-1 12M15.5 6l1 12"/>',chip:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',disk:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M17 16h.01"/>'},m=(t,a=20,n="")=>{var o;return`<svg class="i" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${n}>${(o=De[t])!=null?o:""}</svg>`},F=[1,2,3,4,5,6,0],Se=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];function X(t,a){let n=t.map(r=>F.indexOf(r)).sort((r,s)=>r-s);return n.every((r,s)=>s===0||r===n[s-1]+1)&&n.length>2?`${a[F[n[0]]]} \u2013 ${a[F[n.at(-1)]]}`:n.map(r=>a[F[r]]).join(", ")}var ee=t=>t.map(a=>({"@type":"OpeningHoursSpecification",dayOfWeek:a.days.map(n=>Se[n]),opens:a.open,closes:a.close}));function ae(t){var n,o;return(o=(n=new Intl.NumberFormat(U(t.lang),{style:"currency",currency:t.currency}).formatToParts(0).find(r=>r.type==="currency"))==null?void 0:n.value)!=null?o:t.currency}var G=t=>t==="phone"||t==="email"?"":'target="_blank" rel="noopener"',te=t=>`<div class="suggest" id="market-suggest" data-suggest="${e(t.market.suggest)}" hidden>
  <span data-text></span>
  <a class="btn btn--small" data-go href="#">${e(t.market.switch)}</a>
  <button type="button" class="suggest-x" data-close aria-label="${e(t.market.dismiss)}">\xD7</button>
</div>`,ne=(t,a)=>{var n;return`<p class="status" data-open-status data-hours='${e(JSON.stringify(t.hours))}' data-tz="${e((n=t.timezone)!=null?n:"Asia/Ho_Chi_Minh")}" data-open="${e(a.visit.open)}" data-closed="${e(a.visit.closed)}" hidden></p>`},Q={vi:"\u0110\xE1nh gi\xE1 ch\xFAng t\xF4i tr\xEAn Google",en:"Review us on Google",ja:"Google\u3067\u30EC\u30D3\u30E5\u30FC\u3092\u66F8\u304F",ko:"Google\uC5D0 \uD6C4\uAE30 \uB0A8\uAE30\uAE30",zh:"\u5728 Google \u4E0A\u8BC4\u4EF7\u6211\u4EEC",th:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E40\u0E23\u0E32\u0E1A\u0E19 Google",id:"Beri ulasan di Google",es:"Opina sobre nosotros en Google",fr:"Donnez votre avis sur Google",de:"Bewerten Sie uns bei Google",pt:"Avalie-nos no Google",ru:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0442\u0437\u044B\u0432 \u0432 Google"},ze=/^(?:g\.page|g\.co|goo\.gl|maps\.app\.goo\.gl|(?:[a-z0-9-]+\.)*google\.[a-z.]{2,6})$/i,Ne=t=>{var a;try{let n=new URL(String((a=t.googleReview)!=null?a:"").trim());return n.protocol==="https:"&&ze.test(n.hostname)?n.href:""}catch{return""}},oe=(t,a,n,o="btn btn--line")=>{var i;let r=Ne(t);if(!r)return"";let s=typeof a.reviews=="object"&&((i=a.reviews)==null?void 0:i.google)||Q[n]||Q.en;return`<p class="g-review" style="margin:28px 0 0;text-align:center"><a class="${o}" href="${e(r)}" target="_blank" rel="noopener">${m("star",16)} ${e(s)}</a></p>`},H={vi:{count:"{n} \u0111\xE1nh gi\xE1",prev:"\u0110\xE1nh gi\xE1 tr\u01B0\u1EDBc",next:"\u0110\xE1nh gi\xE1 ti\u1EBFp",more:"Xem th\xEAm",less:"Thu g\u1ECDn"},en:{count:"{n} reviews",prev:"Previous reviews",next:"More reviews",more:"Read more",less:"Show less"},ja:{count:"\u30EC\u30D3\u30E5\u30FC{n}\u4EF6",prev:"\u524D\u306E\u30EC\u30D3\u30E5\u30FC",next:"\u6B21\u306E\u30EC\u30D3\u30E5\u30FC",more:"\u7D9A\u304D\u3092\u8AAD\u3080",less:"\u9589\u3058\u308B"},ko:{count:"\uD6C4\uAE30 {n}\uAC1C",prev:"\uC774\uC804 \uD6C4\uAE30",next:"\uB2E4\uC74C \uD6C4\uAE30",more:"\uB354 \uBCF4\uAE30",less:"\uC811\uAE30"},zh:{count:"{n} \u6761\u8BC4\u4EF7",prev:"\u4E0A\u4E00\u7EC4\u8BC4\u4EF7",next:"\u66F4\u591A\u8BC4\u4EF7",more:"\u5C55\u5F00",less:"\u6536\u8D77"},th:{count:"{n} \u0E23\u0E35\u0E27\u0E34\u0E27",prev:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32",next:"\u0E23\u0E35\u0E27\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B",more:"\u0E2D\u0E48\u0E32\u0E19\u0E15\u0E48\u0E2D",less:"\u0E22\u0E48\u0E2D"},id:{count:"{n} ulasan",prev:"Ulasan sebelumnya",next:"Ulasan berikutnya",more:"Selengkapnya",less:"Tutup"},es:{count:"{n} opiniones",prev:"Opiniones anteriores",next:"M\xE1s opiniones",more:"Leer m\xE1s",less:"Ver menos"},fr:{count:"{n} avis",prev:"Avis pr\xE9c\xE9dents",next:"Plus d\u2019avis",more:"Lire la suite",less:"R\xE9duire"},de:{count:"{n} Bewertungen",prev:"Vorherige Bewertungen",next:"Weitere Bewertungen",more:"Weiterlesen",less:"Weniger"},pt:{count:"{n} avalia\xE7\xF5es",prev:"Avalia\xE7\xF5es anteriores",next:"Mais avalia\xE7\xF5es",more:"Ler mais",less:"Mostrar menos"},ru:{count:"\u041E\u0442\u0437\u044B\u0432\u043E\u0432: {n}",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u0437\u044B\u0432\u044B",next:"\u0415\u0449\u0451 \u043E\u0442\u0437\u044B\u0432\u044B",more:"\u0427\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435",less:"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"}},re={vi:"vi-VN",en:"en-US",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",th:"th-TH",id:"id-ID",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-BR",ru:"ru-RU"},se=t=>{var a;return((a=t.reviews)!=null?a:[]).filter(n=>n&&(n.name||n.text)&&!(typeof n.text=="object"&&n.text&&!Object.values(n.text).some(Boolean)&&!n.name))};function ie(t,a){var s,i,c;let n=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String((s=t==null?void 0:t.date)!=null?s:"").trim());if(!n)return"";let o=new Date(Date.UTC(+n[1],+n[2]-1,+((i=n[3])!=null?i:1)));if(Number.isNaN(o.getTime()))return"";let r=new Intl.DateTimeFormat((c=re[a])!=null?c:"en-US",{month:"long",year:"numeric",timeZone:"UTC"}).format(o);return`<time class="rv-date" datetime="${e(t.date)}">${e(r)}</time>`}function Pe(t,a){var i,c;let n=t.filter(p=>p.rating>=1&&p.rating<=5);if(n.length<2)return"";let o=n.reduce((p,g)=>p+Number(g.rating),0)/n.length,r=(i=H[a])!=null?i:H.en,s=new Intl.NumberFormat((c=re[a])!=null?c:"en-US",{minimumFractionDigits:1,maximumFractionDigits:1}).format(o);return`<p class="rv-sum"><span class="rv-sum-star" aria-hidden="true">${m("star",18)}</span><strong>${s}</strong><span>\xB7</span><span>${e(r.count.replace("{n}",String(t.length)))}</span></p>`}function le(t,a,n,o){var i;if(!t.length)return"";let r=(i=H[a])!=null?i:H.en,s=c=>`<button type="button" class="rv-btn" data-rv-${c} aria-label="${e(c==="prev"?r.prev:r.next)}">${m("arrow",18,c==="prev"?'style="transform:scaleX(-1)"':"")}</button>`;return`${Pe(t,a)}<div class="rv" data-rv data-rv-more="${e(r.more)}" data-rv-less="${e(r.less)}">
      <div class="${n} rv-track" tabindex="0">${t.map(o).join("")}</div>
      <div class="rv-nav" hidden>${s("prev")}${s("next")}</div>
    </div>${je}`}var je=`<style>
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
upd()}})()<\/script>`;var ce=(t,a,n)=>t.badge===!1?"":`<a class="made" href="https://kingpes.net/${e(n==="vi"||n==="ja"?n:"en")}/?ref=badge" rel="nofollow" target="_blank">${e(a.footer.madeWith)}</a>`;function de({site:t,markets:a,url:n,abs:o}){var i;let r=(i=a.find(c=>c.default))!=null?i:a[0],s=a.map(c=>({id:c.id,lang:c.lang,country:c.country}));return`<!doctype html>
<html lang="${e(r.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.name)}</title>
<link rel="canonical" href="${o(`${r.id}/`)}">
${a.map(c=>`<link rel="alternate" hreflang="${e(c.lang)}-${e(c.country)}" href="${o(`${c.id}/`)}">`).join(`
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
<body><p>${a.map(c=>`<a href="${n(`${c.id}/`)}">${e(c.country)}</a>`).join(" \xB7 ")}</p></body>
</html>
`}var Ce="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap",pe=8,qe=["kitchen","laundry"],Te=["gas","electric"],Re=t=>String(t!=null?t:"").split(`
`).map(a=>a.trim()).filter(Boolean);function Le(t,a){var n;return((n=t.products)!=null?n:[]).map(o=>{var r;return{...o,variants:((r=o.variants)!=null?r:[]).map(s=>({...s,price:W(s,a)})).filter(s=>s.price!=null)}}).filter(o=>o.variants.length>0).map(o=>({...o,from:Math.min(...o.variants.map(r=>r.price))}))}function Ee({life:t=12,age:a=0,repair:n=0,price:o=0}){t=Math.max(1,Number(t)||12),a=Math.max(0,Number(a)||0),n=Math.max(0,Number(n)||0),o=Math.max(1,Number(o)||1);let r=Math.max(1,t-a),s=n/r,i=o/t,c=n/o,p="repair";return c>.5||s>i*1.1?p="replace":(s>i*.75||a>=t)&&(p="close"),{verdict:p,left:r,perRepair:s,perNew:i,share:c}}function pa({site:t,catalog:a,i18n:n,template:o,basePath:r="/",siteUrl:s=t.domain}){var u,f,l,h,x,w,S,v,M,P,j,q,T;let i=Z(r),c=z=>new URL(i(z),s).href,p=a.markets,g=Y(t.orderForm),d=g&&!g.error?g:null,$=[];for(let z of p){let b=z.lang,D=(f=(u=n[b])!=null?u:n.en)!=null?f:n.vi,N=(h=(l=t.branches)==null?void 0:l[z.id])!=null?h:{},y={...t,contact:{...(x=t.contact)!=null?x:{},...Object.fromEntries(["phone","whatsapp","email","address","mapQuery"].filter(k=>N[k]).map(k=>[k,N[k]]))},hours:(w=N.hours)!=null?w:t.hours,timezone:(S=N.timezone)!=null?S:t.timezone,heroKicker:(v=N.kicker)!=null?v:t.heroKicker,areas:(M=N.areas)!=null?M:t.areas,zones:(P=N.zones)!=null?P:t.zones},L=k=>I(k,b,"en"),ue=Le(a,z),me=(q=(j=y.orderChannels)==null?void 0:j[z.id])!=null?q:["phone"],ge=k=>J(k,z),B=k=>{var E;return k&&Number(k.basePrice)&&(E=W(k,z))!=null?E:0},fe=((T=y.zones)!=null?T:[]).filter(k=>(k==null?void 0:k.id)&&L(k.label)).map(k=>{var E;return{...k,days:((E=k.days)!=null?E:[]).map(Number).filter(K=>K>=0&&K<=6),price:B(k.fee)}}),ve=B(y.serviceCall),be=B(y.saturday),ye={site:y,catalog:a,market:z,markets:p,lang:b,t:D,L,url:i,abs:c,channels:me,money:ge,conv:B,jobs:ue,template:o,gform:d,zones:fe,call:ve,saturday:be};$.push({path:`${z.id}/index.html`,html:Ve(ye)})}return $.push({path:"index.html",html:de({site:t,markets:p,url:i,abs:c})}),$}function Ve(t){var w,S,v,M,P,j,q,T,z,b,D,N;let{site:a,market:n,markets:o,lang:r,t:s,L:i,url:c,abs:p,channels:g}=t,d=`${a.name} \xB7 ${i(a.tagline)}`,$=(w=a.theme)!=null?w:{},u=["primary","ink","bg","surface","soft","accent"].filter(y=>$[y]).map(y=>`--${y}:${$[y]}`).join(";"),f=(S=o.find(y=>y.default))!=null?S:o[0],l=o.map(y=>({id:y.id,lang:y.lang,country:y.country,currency:y.currency,href:c(`${y.id}/`)})),h=(v=a.contact)!=null?v:{},x=a.heroImage||((M=t.jobs[0])==null?void 0:M.image);return`<!doctype html>
<html lang="${e(r)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(d)}</title>
<meta name="description" content="${e(i(a.intro))}">
<link rel="canonical" href="${p(`${n.id}/`)}">
${o.map(y=>`<link rel="alternate" hreflang="${e(y.lang)}-${e(y.country)}" href="${p(`${y.id}/`)}">`).join(`
`)}
<link rel="alternate" hreflang="x-default" href="${p(`${f.id}/`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(d)}">
<meta property="og:description" content="${e(i(a.intro))}">
<meta property="og:url" content="${p(`${n.id}/`)}">
${x?`<meta property="og:image" content="${e(p(O(x)))}">`:""}
<meta property="og:site_name" content="${e(a.name)}">
<meta name="theme-color" content="${e((P=$.primary)!=null?P:"#0E4D64")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${Ce}">
<link rel="stylesheet" href="${c("assets/style.css")}">
<style>:root{${u}}</style>
${_(Ye(t))}${((j=a.faq)!=null?j:[]).length?_(Qe(t)):""}
<script src="${c("assets/site.js")}" defer><\/script>
</head>
<body data-market="${e(n.id)}" data-markets='${e(JSON.stringify(l))}' data-copied="${e(s.copied)}" data-wa="${e(C((q=h.whatsapp)!=null?q:""))}" data-email="${e((T=h.email)!=null?T:"")}" data-tz="${e((z=a.timezone)!=null?z:"America/New_York")}" data-cutoff="${e((b=a.cutoff)!=null?b:"")}" data-lang="${e(r)}" data-store="kp-appl-${e(String((D=a.name)!=null?D:"").toLowerCase().replace(/[^a-z0-9]+/g,"-"))}-${e(n.id)}">
<a class="skip" href="#main">${e(s.skip)}</a>
${te(s)}
${i(a.announcement)?`<p class="announce">${e(i(a.announcement))}</p>`:""}
${Ae(t)}
<main id="main">
${[Be,Oe,Fe,He,Ge,Ie,Ue,We,_e,Ke,Je].map(y=>y(t)).join(`
`)}
</main>
${Ze(t)}
<nav class="dock" aria-label="${e(s.nav.quote)}">
  ${h.phone?`<a class="sos" href="tel:${e(C(h.phone))}">${m("phone",20)}<span>${e(s.hero.callShort)}</span></a>`:`<a href="${e(V(g[0],h))}" ${G(g[0])}>${m(g[0],20)}<span>${e((N=s.via[g[0]])!=null?N:g[0])}</span></a>`}
  <a class="primary" href="#quote">${m("wrench",20)}<span>${e(s.nav.quote)}</span><b class="count" data-count hidden>0</b></a>
</nav>
</body>
</html>
`}function Ae({site:t,market:a,markets:n,t:o,url:r}){var c;let s=(c=t.contact)!=null?c:{},i=[["#services",o.nav.services],["#advisor",o.nav.advisor],["#how",o.nav.how],["#visit",o.nav.contact]];return`<header class="header">
  <div class="wrap bar">
    <a class="brand" href="${r(`${a.id}/`)}">
      ${t.logo?`<img src="${e(R(r,t.logo))}" alt="" width="40" height="40">`:`<span class="brand-mark" aria-hidden="true">${m("wrench",20)}</span>`}
      <span>${e(t.name)}</span>
    </a>
    <nav class="nav" aria-label="Menu">${i.map(([p,g])=>`<a href="${p}">${e(g)}</a>`).join("")}</nav>
    <div class="bar-end">
      ${n.length>1?`<details class="market">
        <summary aria-label="${e(o.market.label)}">${m("globe",16)}<span>${e(a.id.toUpperCase())}<span class="cur"> \xB7 ${e(ae(a))}</span></span></summary>
        <ul>${n.map(p=>`<li><a href="${r(`${p.id}/`)}" hreflang="${e(p.lang)}"${p.id===a.id?' aria-current="true"':""}>${e(p.country)} \xB7 ${e(p.currency)}</a></li>`).join("")}</ul>
      </details>`:""}
      ${s.phone?`<a class="btn btn--sos btn--sm hide-sm" href="tel:${e(C(s.phone))}">${m("phone",16)} ${e(s.phone)}</a>`:""}
      <a class="btn btn--primary btn--sm hide-sm" href="#quote">${m("wrench",16)} ${e(o.nav.quote)} <b class="count" data-count hidden>0</b></a>
      <details class="mnav">
        <summary aria-label="${e(o.nav.openMenu)}">${m("menu",22)}</summary>
        <nav aria-label="Menu">${i.map(([p,g])=>`<a href="${p}">${e(g)}</a>`).join("")}<a href="#quote">${e(o.nav.quote)}</a></nav>
      </details>
    </div>
  </div>
</header>`}var he=(t,a)=>t.map(n=>{var o,r;return(r=(o=a.days[n])==null?void 0:o.slice(0,3))!=null?r:n}).join(" \xB7 ");function Be(t){var u,f,l;let{site:a,t:n,L:o,url:r,zones:s,money:i,call:c}=t,p=(u=a.contact)!=null?u:{},g=a.heroImage,d=n.finder,$=s[0];return`<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-copy">
      ${o(a.heroKicker)?`<p class="kicker">${e(o(a.heroKicker))}</p>`:""}
      <h1>${e(o(a.tagline))}</h1>
      <p class="lead">${e(o(a.intro))}</p>
      <div class="actions">
        <a class="btn btn--primary btn--lg" href="#services">${m("search",20)} ${e(n.hero.browse)}</a>
        ${p.phone?`<a class="btn btn--ghost btn--lg" href="tel:${e(C(p.phone))}">${m("phone",20)} ${e(p.phone)}</a>`:""}
      </div>
      <ul class="ticks">${((f=a.promises)!=null?f:[]).slice(0,3).filter(h=>o(h==null?void 0:h.title)).map(h=>`<li>${m("check",16)} ${e(o(h.title))}</li>`).join("")}</ul>
    </div>
    <div class="hero-side">
      ${g?`<img class="hero-img" src="${e(R(r,g))}" alt="" width="1200" height="900" fetchpriority="high">`:""}
      ${s.length?`<div class="eta" data-finder>
        <p class="eta-title">${m("calendar",20)} ${e(d.title)}</p>
        <label><span>${e(d.zone)}</span><select data-finder-zone>${s.map(h=>`<option value="${e(h.id)}" data-days="${e(h.days.join(" "))}" data-fee="${h.price}">${e(o(h.label))}</option>`).join("")}</select></label>
        <div class="eta-out">
          <p><span>${e(d.days)}</span><b data-finder-days>${e(he($.days,n))}</b></p>
          <p><span>${e(d.next)}</span><b data-finder-next data-none="${e(d.none)}" data-today="${e(d.today)}" data-tomorrow="${e(d.tomorrow)}">\u2014</b></p>
          ${c?`<p><span>${e(d.call)}</span><b>${e(i(c))}</b></p>`:""}
          <p><span>${e(d.trip)}</span><b data-finder-fee data-free="${e(d.free)}">${e($.price?i($.price):d.free)}</b></p>
        </div>
        ${c&&((l=a.serviceCall)==null?void 0:l.waived)!==!1?`<p class="eta-band">${m("check",16)} ${e(d.waived)}</p>`:""}
        <noscript><table class="zt"><tbody>${s.map(h=>`<tr><th scope="row">${e(o(h.label))}</th><td>${e(he(h.days,n))}</td><td>${e(h.price?i(h.price):d.free)}</td></tr>`).join("")}</tbody></table></noscript>
        <p class="eta-note">${e(a.cutoff?d.note.replace("{time}",a.cutoff):d.noteNoCutoff)}</p>
      </div>`:""}
    </div>
  </div>
</section>`}function Oe(t){var f;let{catalog:a,jobs:n,t:o,L:r,url:s,money:i}=t;if(!n.length)return"";let c=((f=a.categories)!=null?f:[]).filter(l=>n.some(h=>h.category===l.id)),p=qe.filter(l=>n.some(h=>h.room===l)),g=Te.filter(l=>n.some(h=>h.fuel===l)),d=(l,h)=>n.filter(x=>x[l]===h).length,$=(l,h,x,w)=>`<label class="ck"><input type="checkbox" name="${l}" value="${e(h)}"><span>${e(x)}</span><small>${w}</small></label>`,u=l=>{var h,x,w;return(w=r((x=((h=a.categories)!=null?h:[]).find(S=>S.id===l))==null?void 0:x.name))!=null?w:""};return`<section class="section" id="services" aria-labelledby="svc-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(o.services.kicker)}</p><h2 id="svc-title" class="h2">${e(o.services.title)}</h2></div><p class="lead">${e(o.services.text)}</p></div>
    ${c.length>1?`<ul class="apps" aria-label="${e(o.filter.appliance)}">${c.map(l=>{var h;return`<li><a href="?type=${e(l.id)}#services" data-quick="${e(l.id)}">${l.image?`<img src="${e(R(s,l.image))}" alt="" width="160" height="120" loading="lazy" sizes="${A.thumb}">`:m((h=l.icon)!=null?h:"gear",26)}<span>${e(r(l.name))}</span></a></li>`}).join("")}</ul>`:""}
    <div class="cat">
      <details class="filters" open data-filters>
        <summary>${m("filter",18)} ${e(o.filter.title)} <span class="fcount" data-fcount hidden></span></summary>
        <form class="fbody" data-filter-form onsubmit="return false">
          <label class="search">${m("search",16)}<input type="search" name="q" placeholder="${e(o.filter.search)}" autocomplete="off"></label>
          ${c.length>1?`<fieldset><legend>${e(o.filter.appliance)}</legend>${c.map(l=>$("cat",l.id,r(l.name),d("category",l.id))).join("")}</fieldset>`:""}
          ${p.length>1?`<fieldset><legend>${e(o.filter.room)}</legend>${p.map(l=>$("room",l,o.filter.rooms[l],d("room",l))).join("")}</fieldset>`:""}
          ${g.length>1?`<fieldset><legend>${e(o.filter.fuel)}</legend>${g.map(l=>$("fuel",l,o.filter.fuels[l],d("fuel",l))).join("")}</fieldset>`:""}
          <fieldset><legend>${e(o.filter.more)}</legend>${$("one","1",o.filter.oneVisit,n.filter(l=>l.oneVisit).length)}</fieldset>
          <button type="reset" class="link" data-reset>${e(o.filter.reset)}</button>
        </form>
      </details>
      <div class="results">
        <div class="res-bar">
          <p data-res-count data-tpl="${e(o.filter.count)}">${e(o.filter.count.replace("{n}",n.length))}</p>
          <label class="sort"><span>${e(o.filter.sort)}</span><select data-sort><option value="">${e(o.filter.sortDefault)}</option><option value="asc">${e(o.filter.sortAsc)}</option><option value="desc">${e(o.filter.sortDesc)}</option></select></label>
        </div>
        <ul class="grid" data-grid>${n.map((l,h)=>{var x,w,S,v;return`<li class="card" id="s-${e(l.id)}" data-i="${h}" data-cat="${e(l.category)}" data-room="${e((x=l.room)!=null?x:"")}" data-fuel="${e((w=l.fuel)!=null?w:"any")}" data-one="${l.oneVisit?1:0}" data-from="${l.from}" data-name="${e(`${r(l.name)} ${r(l.description)} ${(S=r(l.symptoms))!=null?S:""} ${u(l.category)}`.toLowerCase())}">
          <div class="card-img">${l.image?`<img sizes="${A.card}" src="${e(R(s,l.image))}" alt="${e(r(l.name))}" width="600" height="450" loading="lazy">`:""}${r(l.badge)?`<span class="tag">${e(r(l.badge))}</span>`:""}${l.oneVisit?`<span class="rec">${m("check",13)} ${e(o.services.oneVisit)}</span>`:""}</div>
          <div class="card-body">
            <p class="card-cat">${e(u(l.category))}${l.fuel==="gas"||l.fuel==="electric"?` \xB7 ${e(o.filter.fuels[l.fuel])}`:""}</p>
            <h3>${e(r(l.name))}</h3>
            <p class="desc">${e(r(l.description))}</p>
            ${r(l.symptoms)?`<p class="sym">${m("alert",14)} ${e(r(l.symptoms))}</p>`:""}
            <ul class="meta">${r(l.time)?`<li>${m("clock",14)} ${e(r(l.time))}</li>`:""}<li>${e((v=o.filter.rooms[l.room])!=null?v:"")}</li></ul>
            <div class="buy-row" data-item="${e(l.id)}">
              ${l.variants.length>1?`<select class="var" data-var aria-label="${e(r(l.name))}">${l.variants.map((M,P)=>`<option value="${P}" data-price="${M.price}">${e(r(M.label))} \xB7 ${e(i(M.price))}</option>`).join("")}</select>`:""}
              <p class="price"><small>${e(o.services.from)}</small> <b data-price-out>${e(i(l.variants[0].price))}</b></p>
              <button type="button" class="btn btn--line btn--sm btn--full" data-add>${m("plus",16)} <span data-add-label data-added="${e(o.services.added)}">${e(o.services.add)}</span></button>
            </div>
          </div>
        </li>`}).join("")}</ul>
        <p class="empty" data-empty hidden>${e(o.filter.empty)}</p>
      </div>
    </div>
  </div>
</section>`}function Fe(t){var w,S;let{site:a,catalog:n,jobs:o,t:r,L:s,money:i,conv:c}=t,p=(w=a.lifespan)!=null?w:{},g=((S=n.categories)!=null?S:[]).filter(v=>Number(p[v.id])>0);if(!g.length)return"";let d=r.advisor,$=v=>{var M;return c((M=a.newPrice)==null?void 0:M[v])},u=v=>{let M=o.filter(P=>P.category===v);return M.length?Math.round(M.reduce((P,j)=>P+j.from,0)/M.length):0},f=Object.fromEntries(g.map(v=>[v.id,{life:Number(p[v.id]),price:$(v.id),repair:u(v.id)}])),l=g[0],h=f[l.id],x=Ee({life:h.life,age:Math.round(h.life/2),repair:h.repair,price:h.price});return`<section class="section section--soft" id="advisor" aria-labelledby="adv-title">
  <div class="wrap adv">
    <div>
      <p class="kicker">${e(d.kicker)}</p>
      <h2 id="adv-title" class="h2">${e(d.title)}</h2>
      <p class="lead">${e(d.text)}</p>
      <table class="life"><caption>${e(d.lifeTitle)}</caption><tbody>${g.map(v=>`<tr><th scope="row">${e(s(v.name))}</th><td>${e(d.years.replace("{n}",f[v.id].life))}</td>${f[v.id].price?`<td>${e(d.newFrom.replace("{price}",i(f[v.id].price)))}</td>`:"<td></td>"}</tr>`).join("")}</tbody></table>
      <p class="small muted">${e(d.lifeNote)}</p>
    </div>
    <form class="adv-card" data-advisor onsubmit="return false" data-d='${e(JSON.stringify(f))}'>
      <label class="adv-row"><span>${e(d.type)}</span><select name="type">${g.map(v=>`<option value="${e(v.id)}">${e(s(v.name))}</option>`).join("")}</select></label>
      <div class="adv-two">
        <label class="adv-row"><span>${e(d.age)}</span><input type="number" name="age" min="0" max="40" value="${Math.round(h.life/2)}" inputmode="numeric"></label>
        <label class="adv-row"><span>${e(d.repair)}</span><input type="number" name="repair" min="0" step="1" value="${h.repair}" inputmode="decimal"></label>
      </div>
      <label class="adv-row"><span>${e(d.newPrice)}</span><input type="number" name="price" min="1" step="1" value="${h.price||1}" inputmode="decimal"></label>
      <div class="adv-out adv-out--${e(x.verdict)}" aria-live="polite" data-adv-out>
        <p class="adv-kind" data-adv-kind>${e(d.verdicts[x.verdict])}</p>
        <p data-adv-why>${e(d.why[x.verdict])}</p>
        <dl class="adv-nums">
          <div><dt>${e(d.perRepair)}</dt><dd data-adv-pr>${e(i(Math.round(x.perRepair)))}</dd></div>
          <div><dt>${e(d.perNew)}</dt><dd data-adv-pn>${e(i(Math.round(x.perNew)))}</dd></div>
          <div><dt>${e(d.share)}</dt><dd data-adv-sh>${Math.round(x.share*100)}%</dd></div>
        </dl>
      </div>
      <script type="application/json" data-adv-text>${JSON.stringify({verdicts:d.verdicts,why:d.why}).replace(/</g,"\\u003c")}<\/script>
      <a class="btn btn--primary btn--full" href="#services" data-adv-go>${m("wrench",18)} ${e(d.cta)}</a>
      <p class="small muted">${e(d.note)}</p>
    </form>
  </div>
</section>`}function He(t){var M,P,j,q,T,z;let{site:a,jobs:n,t:o,L:r,money:s,channels:i,gform:c,market:p,zones:g,call:d,saturday:$}=t;if(!n.length)return"";let u=o.book,f=o.quote,l=n.map(b=>({id:b.id,name:r(b.name),v:b.variants.map(D=>({label:r(D.label),p:D.price}))})),h=o.orderText.replace(/\{\w+\}/g,"\u2026"),x=c?` data-gform="${e(c.action)}" data-gmap='${e(JSON.stringify(c.fields))}'`:"",w=b=>i.map((D,N)=>{var y,L;return`<button type="submit" class="btn ${b!=null?b:N?"btn--line":"btn--primary"} btn--lg" data-channel="${e(D)}" data-href="${e(V(D,(y=a.contact)!=null?y:{},h))}">${m(D,18)} ${e(D==="phone"?u.call:u.send.replace("{channel}",(L=o.via[D])!=null?L:D))}</button>`}).join(""),S=((M=a.windows)!=null?M:[]).filter(Boolean),v=((P=a.serviceCall)==null?void 0:P.waived)!==!1;return`<section class="section" id="quote" aria-labelledby="quote-title">
  <script type="application/json" id="kp-items">${JSON.stringify(l).replace(/</g,"\\u003c")}<\/script>
  <div class="wrap quote">
    <div class="q-list">
      <p class="kicker">${e(f.kicker)}</p>
      <h2 id="quote-title" class="h2">${e(f.title)}</h2>
      <p class="lead">${e(f.text)}</p>
      <ul class="q-items" data-q-items></ul>
      <p class="q-empty" data-q-empty>${m("wrench",18)} ${e(f.empty)} <a class="link" href="#services">${e(f.browse)}</a></p>
      ${g.length?`<label class="q-zone"><span>${m("pin",16)} ${e(f.zone)}</span><select name="zone" form="book-form" data-q-zone>${g.map(b=>`<option value="${e(b.id)}" data-fee="${b.price}" data-days="${e(b.days.join(" "))}">${e(r(b.label))}${b.price?` \xB7 +${e(s(b.price))}`:""}</option>`).join("")}</select></label>`:""}
      <dl class="sum" data-call="${d}" data-waived="${v?1:0}" data-sat="${$}">
        <div><dt>${e(f.subtotal)}</dt><dd data-sum-sub>${e(s(0))}</dd></div>
        ${d?`<div><dt data-sum-call-label data-waived-text="${e(f.callWaived)}">${e(f.call)}</dt><dd data-sum-call>${e(s(d))}</dd></div>`:""}
        <div><dt>${e(f.trip)}</dt><dd data-sum-trip>${e(s((q=(j=g[0])==null?void 0:j.price)!=null?q:0))}</dd></div>
        ${$?`<div data-sum-sat-row hidden><dt>${e(f.saturday)}</dt><dd data-sum-sat>+${e(s($))}</dd></div>`:""}
        <div class="sum-total"><dt>${e(f.total)}</dt><dd data-sum-total>${e(s(d+((z=(T=g[0])==null?void 0:T.price)!=null?z:0)))}</dd></div>
      </dl>
      <p class="small muted">${e(r(a.priceNote)||f.note)}</p>
    </div>
    <form class="order" id="book-form" data-book-form${x} data-text="${e(o.orderText)}" data-market="${e(`${p.id.toUpperCase()} \xB7 ${p.currency}`)}" data-currency="${e(p.currency)}" data-lang="${e(p.lang)}" novalidate>
      <div class="order-fields">
        <p class="order-title">${m("calendar",20)} ${e(u.title)}</p>
        <div class="fields">
          <label><span>${e(u.date)}</span><input name="date" type="date" data-date></label>
          ${S.length?`<label><span>${e(u.slot)}</span><select name="slot">${S.map(b=>`<option>${e(b)}</option>`).join("")}</select></label>`:""}
          <p class="wide hint" data-date-msg hidden data-off="${e(u.dayOff)}" data-past="${e(u.datePast)}"></p>
          <label><span>${e(u.brand)}</span><input name="brand" maxlength="40" placeholder="${e(u.brandHint)}"></label>
          <label><span>${e(u.model)}</span><input name="model" maxlength="40" placeholder="${e(u.modelHint)}"></label>
          <label><span>${e(u.age)}</span><input name="age" type="number" min="0" max="40" inputmode="numeric"></label>
          <label class="wide"><span>${e(u.address)} *</span><input name="address" autocomplete="street-address" required></label>
          <label><span>${e(u.name)} *</span><input name="name" autocomplete="name" required></label>
          <label><span>${e(u.phone)} *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
          <label class="wide"><span>${e(u.note)}</span><input name="note" placeholder="${e(u.noteHint)}"></label>
          <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        </div>
        <p class="form-err" data-err hidden data-empty-msg="${e(u.needItems)}" data-req-msg="${e(u.required)}">${e(u.required)}</p>
        <div class="buy"><button type="submit" class="btn btn--primary btn--lg btn--full" data-order-submit>${m("calendar",18)} <span>${e(u.submit)}</span></button></div>
        <p class="hint">${m("camera",14)} ${e(u.photo)}</p>
        <noscript><p>${i.map(b=>{var D,N;return`<a href="${e(V(b,(D=a.contact)!=null?D:{},h))}" ${G(b)}>${e((N=o.via[b])!=null?N:b)}</a>`}).join(" \xB7 ")}</p></noscript>
      </div>
      <div class="done${c?"":" done--step"}" data-done hidden tabindex="-1">
        <p class="done-title">${m(c?"check":"arrow",22)} ${e(c?u.done:u.stepTitle)}</p>
        <p>${e(c?u.doneText:u.stepText)}</p>
        <div class="buy">${w(c?"btn--line":void 0)}</div>
        ${c?"":`<button type="button" class="link back" data-edit>${e(u.edit)}</button>`}
      </div>
      <p class="form-msg" role="status" hidden></p>
    </form>
  </div>
</section>`}function Ge({site:t,t:a,L:n,url:o}){let r=Re(n(t.prep));return r.length?`<section class="section section--soft" aria-labelledby="prep-title">
  <div class="wrap idc">
    ${t.prepImage?`<img class="idc-img" src="${e(R(o,t.prepImage))}" alt="" width="600" height="450" loading="lazy" sizes="${A.card}">`:`<div class="idc-icon" aria-hidden="true">${m("doc",40)}</div>`}
    <div>
      <p class="kicker">${e(a.prep.kicker)}</p>
      <h2 id="prep-title" class="h2">${e(a.prep.title)}</h2>
      <p class="lead">${e(a.prep.text)}</p>
    </div>
    <ol class="idc-list">${r.map(s=>`<li>${m("check",16)} ${e(s)}</li>`).join("")}</ol>
  </div>
</section>`:""}function Ie({site:t,t:a,L:n}){var r;let o=((r=t.promises)!=null?r:[]).filter(s=>n(s==null?void 0:s.title));return o.length?`<section class="section section--dark" aria-labelledby="pr-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(a.promises.kicker)}</p><h2 id="pr-title" class="h2">${e(a.promises.title)}</h2></div></div>
    <ul class="promises">${o.map(s=>{var i;return`<li>${m((i=s.icon)!=null?i:"shield",26)}<b>${e(n(s.title))}</b><p>${e(n(s.text))}</p></li>`}).join("")}</ul>
    ${n(t.license)?`<p class="disclaimer">${m("shield",16)} ${e(n(t.license))}</p>`:""}
  </div>
</section>`:""}function Ue({site:t,t:a,L:n}){var r;let o=((r=t.steps)!=null?r:[]).filter(s=>n(s==null?void 0:s.title));return o.length?`<section class="section" id="how" aria-labelledby="steps-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(a.steps.kicker)}</p><h2 id="steps-title" class="h2">${e(a.steps.title)}</h2></div></div>
    <ol class="steps">${o.map((s,i)=>`<li><span class="n">${i+1}</span><b>${e(n(s.title))}</b>${n(s.text)?`<p>${e(n(s.text))}</p>`:""}</li>`).join("")}</ol>
    ${n(t.areas)?`<p class="areas">${m("pin",18)} <span><b>${e(a.steps.areas)}</b> ${e(n(t.areas))}</span></p>`:""}
  </div>
</section>`:""}function We({site:t,t:a,url:n,L:o}){var s;let r=((s=t.album)!=null?s:[]).filter(i=>i==null?void 0:i.image);return r.length?`<section class="section section--soft" id="album" aria-labelledby="album-title">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${e(a.album.kicker)}</p><h2 id="album-title" class="h2">${e(a.album.title)}</h2></div></div>
    <ul class="album" data-album>${r.map((i,c)=>{var p;return`<li${c>=pe?' class="is-more"':""}><a href="${e(R(n,i.image))}" data-zoom="${c}"><img sizes="${A.card}" src="${e(R(n,i.image))}" alt="${e((p=o(i.caption))!=null?p:"")}" width="600" height="450" loading="lazy"></a></li>`}).join("")}</ul>
    ${r.length>pe?`<div class="more"><button type="button" class="btn btn--line" data-album-more hidden>${e(a.album.more)}</button></div>`:""}
    <dialog class="lightbox" data-lightbox aria-label="${e(a.album.title)}">
      <img src="" alt="" data-lb-img>
      <button type="button" class="lb-close" data-lb-close aria-label="${e(a.album.close)}">\u2715</button>
      <button type="button" class="lb-nav lb-prev" data-lb-step="-1" aria-label="${e(a.album.prev)}">${m("chevron",26)}</button>
      <button type="button" class="lb-nav lb-next" data-lb-step="1" aria-label="${e(a.album.next)}">${m("chevron",26)}</button>
    </dialog>
  </div>
</section>`:""}function _e({site:t,t:a,L:n,lang:o}){let r=oe(t,a,o,"btn btn--line"),s=se(t);return t.showReviews===!1||!s.length&&!r?"":`<section class="section" aria-labelledby="rev-title">
  <div class="wrap">
    <div class="sec-head"><div><h2 id="rev-title" class="h2">${e(a.reviews.title)}</h2></div></div>
    ${le(s,o,"reviews",i=>`<figure class="review">
      <p class="stars" aria-label="${e(i.rating)}/5">${Array.from({length:5},(c,p)=>`<span class="${p<i.rating?"on":""}">${m("star",15)}</span>`).join("")}</p>
      <blockquote>${e(n(i.text))}</blockquote>
      <figcaption>${e(i.name)}${n(i.bought)?`<small>${e(n(i.bought))}</small>`:""}${ie(i,o)}</figcaption>
    </figure>`)}${r}
  </div>
</section>`}function Ke({site:t,t:a,L:n}){var r;let o=((r=t.faq)!=null?r:[]).filter(s=>n(s==null?void 0:s.q));return o.length?`<section class="section section--soft" aria-labelledby="faq-title">
  <div class="wrap faq">
    <h2 id="faq-title" class="h2">${e(a.faq.title)}</h2>
    <div>${o.map((s,i)=>`<details${i===0?" open":""}><summary>${e(n(s.q))}</summary><p>${e(n(s.a))}</p></details>`).join("")}</div>
  </div>
</section>`:""}function Je({site:t,t:a,L:n,channels:o}){var c,p,g;let r=(c=t.contact)!=null?c:{},s=encodeURIComponent((p=r.mapQuery)!=null?p:n(r.address)),i=d=>d.length===7?a.visit.everyDay:X(d,a.days);return`<section class="section" id="visit" aria-labelledby="visit-title">
  <div class="wrap visit">
    <div class="visit-info">
      <h2 id="visit-title" class="h2">${e(a.visit.title)}</h2>
      ${ne(t,a)}
      ${((g=t.hours)!=null?g:[]).length?`<table class="hours"><tbody>${t.hours.map(d=>`<tr><th scope="row">${e(i(d.days))}</th><td>${e(d.open)} \u2013 ${e(d.close)}</td></tr>`).join("")}</tbody></table>`:""}
      ${n(r.address)?`<p class="addr">${m("pin",18)} ${e(n(r.address))}</p>`:""}
      <div class="actions">
        ${o.map((d,$)=>{var u;return`<a class="btn ${$?"btn--line":"btn--primary"}" href="${e(V(d,r))}" ${G(d)}>${m(d,18)} ${e((u=a.via[d])!=null?u:d)}</a>`}).join("")}
      </div>
    </div>
    <div class="map"><iframe title="${e(a.visit.title)}" src="https://www.google.com/maps?q=${s}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`}function Ze({site:t,t:a,L:n,market:o}){var i,c;let r=(i=t.contact)!=null?i:{},s=Object.entries((c=t.social)!=null?c:{}).filter(([,p])=>p);return`<footer class="footer">
  <div class="wrap foot">
    <div><p class="foot-name">${e(t.name)}</p><p class="muted">${e(n(t.tagline))}</p>${n(t.license)?`<p class="muted small">${e(n(t.license))}</p>`:""}</div>
    <div><p class="foot-h">${e(a.footer.contact)}</p><ul>
      ${r.phone?`<li>${e(a.footer.hotline)}: <a href="tel:${C(r.phone)}">${e(r.phone)}</a></li>`:""}
      ${r.email?`<li><a href="mailto:${e(r.email)}">${e(r.email)}</a></li>`:""}
      ${n(r.address)?`<li>${e(n(r.address))}</li>`:""}</ul></div>
    ${s.length?`<div><p class="foot-h">${e(a.footer.follow)}</p><ul>${s.map(([p,g])=>`<li><a href="${e(g)}" target="_blank" rel="noopener">${e(p==="tiktok"?"TikTok":p==="youtube"?"YouTube":p[0].toUpperCase()+p.slice(1))}</a></li>`).join("")}</ul></div>`:""}
  </div>
  ${n(t.disclaimer)?`<div class="wrap"><p class="disclaimer">${e(n(t.disclaimer))}</p></div>`:""}
  <div class="wrap foot-bottom${t.badge===!1?" is-solo":""}"><span>\xA9 ${new Date().getFullYear()} ${e(t.name)}</span>${ce(t,a,o.lang)}</div>
</footer>`}function Ye({site:t,market:a,L:n,abs:o,jobs:r}){var c,p,g;let s=(c=t.contact)!=null?c:{},i=t.heroImage||((p=r[0])==null?void 0:p.image);return{"@context":"https://schema.org","@type":"HomeAndConstructionBusiness",name:t.name,url:o(`${a.id}/`),...i?{image:o(O(i))}:{},description:n(t.intro),telephone:s.phone,email:s.email,address:{"@type":"PostalAddress",streetAddress:n(s.address)},areaServed:n(t.areas)||void 0,openingHoursSpecification:ee((g=t.hours)!=null?g:[]),makesOffer:r.slice(0,20).map(d=>({"@type":"Offer",name:n(d.name),price:d.from,priceCurrency:a.currency}))}}var Qe=({site:t,L:a})=>({"@context":"https://schema.org","@type":"FAQPage",mainEntity:t.faq.filter(n=>a(n==null?void 0:n.q)).map(n=>({"@type":"Question",name:a(n.q),acceptedAnswer:{"@type":"Answer",text:a(n.a)}}))});export{Le as jobsFor,pa as renderSite,Ee as repairOrReplace};
