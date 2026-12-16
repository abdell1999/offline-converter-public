import{d as e,o as t,s as n}from"./CNSDktmk.js";import{a as r,i,r as a}from"./C92fLG5S.js";var o=`OEBPS/content.opf`,s=new Set([`content.opf`,`nav.xhtml`,`toc.ncx`,`cover.xhtml`,`style.css`]),c={"image/jpeg":`jpg`,"image/png":`png`,"image/gif":`gif`,"image/webp":`webp`,"image/svg+xml":`svg`},l=`body { line-height: 1.4; }
img { max-width: 100%; height: auto; }
`;function u(e){let t=e;try{t=decodeURIComponent(e)}catch{}let n=[];for(let e of t.replace(/\\/g,`/`).split(`/`))e!==``&&e!==`.`&&e!==`..`&&n.push(e);return n.join(`/`)}var d=e=>e.split(`/`).map(encodeURIComponent).join(`/`);function f(e){let t=(...t)=>t.every((t,n)=>e[n]===t);if(t(255,216,255))return`image/jpeg`;if(t(137,80,78,71))return`image/png`;if(t(71,73,70,56))return`image/gif`;if(t(82,73,70,70)&&e[8]===87&&e[9]===69&&e[10]===66&&e[11]===80)return`image/webp`;let n=new TextDecoder().decode(e.slice(0,512)).trimStart();return/^(<\?xml[\s\S]*?)?<svg[\s>]/i.test(n)?`image/svg+xml`:null}function p(e,t,r){return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${e}" lang="${e}">
<head><meta charset="UTF-8"/><title>${n(t)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body>
${r}
</body>
</html>
`}async function m(m,h=new Date){if(m.chapters.length===0)throw Error(`El libro no tiene capítulos`);let{metadata:g}=m,_=r(g.language),v=g.title.trim()||`Sin título`,y=crypto.randomUUID(),b=h.toISOString().replace(/\.\d{3}Z$/,`Z`),x=new Set(s),S=[],C=new Map;for(let e of m.resources){let t=u(e.path);if(!t||C.has(t))continue;let n=t;for(;x.has(n)||/^ch\d+\.xhtml$/.test(n);)n=`res/${n}`;x.add(n),C.set(t,n),S.push({id:`res-${S.length+1}`,path:n,mediaType:e.mediaType,data:e.data})}let w=e=>encodeURIComponent(e),T=m.chapters.map(e=>{let t=new Set;return a(e.html,{claimId:e=>!t.has(e)&&(t.add(e),!0)}),t}),E=(e,t)=>T[t]?.has(e)?t:T.findIndex(t=>t.has(e))>=0?T.findIndex(t=>t.has(e)):void 0,D=e=>`ch${String(e+1).padStart(3,`0`)}.xhtml`,O=e=>t=>{if(t.startsWith(`#`)){if(t===`#`)return t;let n=t.slice(1);try{n=decodeURIComponent(n)}catch{}let r=i(n),a=r?E(r,e):void 0;return a===void 0?null:a===e?`#${w(r)}`:`${D(a)}#${w(r)}`}let n=t.match(/^([^?#]*)([?#].*)?$/);if(!n||/^[a-z][a-z0-9+.-]*:/i.test(t))return t;let r=C.get(u(n[1]));return r?d(r)+(n[2]??``):t},k=m.chapters.map((e,t)=>{let n=`ch${String(t+1).padStart(3,`0`)}`,r=e.title.trim()||String(t+1),i=new Set,o=a(e.html,{rewriteUrl:O(t),claimId:e=>!i.has(e)&&(i.add(e),!0)});return{id:n,href:D(t),title:r,hasSvg:/<svg[\s>]/.test(o),content:p(_,r,o)}}),A=null,j=m.cover;if(j&&!c[j.mediaType]){let e=f(j.data);j=e?{data:j.data,mediaType:e}:void 0}if(j){let e=`cover.${c[j.mediaType]}`;for(;x.has(e);)e=`cover-${e}`;x.add(e),A=e}let M=A?p(_,v,`<div style="text-align:center"><img src="${d(A)}" alt="${n(v)}"/></div>`):null,N=e=>{let t=(e.children??[]).flatMap(N),n=k[e.chapterIndex];if(!n)return t;let r=e.anchor?i(e.anchor):``,a=r?E(r,e.chapterIndex):void 0,o=a===void 0?n.href:`${D(a)}#${w(r)}`;return[{title:e.title.trim()||n.title,href:o,children:t}]},P=(m.toc??[]).flatMap(N);P.length===0&&(P=k.map(e=>({title:e.title,href:e.href,children:[]})));let F=e=>`<ol>
${e.map(e=>`<li><a href="${e.href}">${n(e.title)}</a>${e.children.length?`
${F(e.children)}
`:``}</li>`).join(`
`)}
</ol>`,I=[M?`<li><a epub:type="cover" href="cover.xhtml">Cover</a></li>`:``,`<li><a epub:type="bodymatter" href="${k[0].href}">Start</a></li>`].filter(Boolean).join(`
`),L=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${_}" lang="${_}">
<head><meta charset="UTF-8"/><title>${n(v)}</title></head>
<body>
<nav epub:type="toc" id="toc">
<h1>${n(v)}</h1>
${F(P)}
</nav>
<nav epub:type="landmarks" id="landmarks" hidden="hidden">
<ol>
${I}
</ol>
</nav>
</body>
</html>
`,R=0,z=new Map,B=1,V=(e,t)=>(e.length>0&&(B=Math.max(B,t)),e.map(e=>{let r=z.get(e.href);return r===void 0&&(r=z.size+1,z.set(e.href,r)),`<navPoint id="nav-${++R}" playOrder="${r}"><navLabel><text>${n(e.title)}</text></navLabel><content src="${e.href}"/>${V(e.children,t+1)}</navPoint>`}).join(`
`)),H=V(P,1),U=`<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1" xml:lang="${_}">
<head>
<meta name="dtb:uid" content="urn:uuid:${y}"/>
<meta name="dtb:depth" content="${B}"/>
<meta name="dtb:totalPageCount" content="0"/>
<meta name="dtb:maxPageNumber" content="0"/>
</head>
<docTitle><text>${n(v)}</text></docTitle>
<navMap>
${H}
</navMap>
</ncx>
`,W=function(e){let t=e?.trim();return t&&/^\d{4}(-\d{2}(-\d{2})?)?([T ][\d:.]+(Z|[+-]\d{2}:?\d{2})?)?$/.test(t)?t.replace(` `,`T`):null}(g.date),G=`<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id" xml:lang="${_}">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
${[`<dc:identifier id="book-id">urn:uuid:${y}</dc:identifier>`,`<dc:title>${n(v)}</dc:title>`,...g.authors.filter(e=>e.trim()).map(e=>`<dc:creator>${n(e.trim())}</dc:creator>`),`<dc:language>${n(_)}</dc:language>`,g.publisher?`<dc:publisher>${n(g.publisher)}</dc:publisher>`:``,g.description?`<dc:description>${n(g.description)}</dc:description>`:``,W?`<dc:date>${n(W)}</dc:date>`:``,`<meta property="dcterms:modified">${b}</meta>`,A?`<meta name="cover" content="cover-image"/>`:``].filter(Boolean).join(`
`)}
</metadata>
<manifest>
${[`<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,`<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,`<item id="css" href="style.css" media-type="text/css"/>`,M?`<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>`:``,...k.map(e=>`<item id="${e.id}" href="${e.href}" media-type="application/xhtml+xml"${e.hasSvg?` properties="svg"`:``}/>`),A?`<item id="cover-image" href="${d(A)}" media-type="${n(j.mediaType)}" properties="cover-image"/>`:``,...S.map(e=>`<item id="${e.id}" href="${d(e.path)}" media-type="${n(e.mediaType)}"/>`)].filter(Boolean).join(`
`)}
</manifest>
<spine toc="ncx">
${[M?`<itemref idref="cover"/>`:``,...k.map(e=>`<itemref idref="${e.id}"/>`)].filter(Boolean).join(`
`)}
</spine>
</package>
`,K=await e([{name:`mimetype`,input:`application/epub+zip`},{name:`META-INF/container.xml`,input:t(o)},{name:o,input:G},{name:`OEBPS/nav.xhtml`,input:L},{name:`OEBPS/toc.ncx`,input:U},{name:`OEBPS/style.css`,input:l},...M?[{name:`OEBPS/cover.xhtml`,input:M}]:[],...k.map(e=>({name:`OEBPS/${e.href}`,input:e.content})),...A?[{name:`OEBPS/${A}`,input:j.data}]:[],...S.map(e=>({name:`OEBPS/${e.path}`,input:e.data}))]);return new Uint8Array(await K.arrayBuffer())}export{m as writeEpub};