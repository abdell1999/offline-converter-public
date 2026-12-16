var e=function(e,t){return t===void 0&&(t=2),e.toString().padStart(t,`0`)};function t(t,n){n===void 0&&(n={format:`srt`});var r=new Date(0,0,0,0,0,0,t),i=r.getHours(),a=r.getMinutes(),o=r.getSeconds(),s=t-(i*36e5+a*6e4+o*1e3);return e(i)+`:`+e(a)+`:`+e(o)+(n.format===`vtt`?`.`:`,`)+e(s,3)}function n(){return(n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}function r(e){var t=e.match(/^(?:(\d{1,}):)?(\d{2}):(\d{2})[,.](\d{3})$/);if(!t)throw Error(`Invalid SRT or VTT time format: "`+e+`"`);var n=t[1]?parseInt(t[1],10)*36e5:0,r=parseInt(t[2],10)*6e4,i=parseInt(t[3],10)*1e3,a=parseInt(t[4],10);return n+r+i+a}var i=/^((?:\d{1,}:)?\d{2}:\d{2}[,.]\d{3}) --> ((?:\d{1,}:)?\d{2}:\d{2}[,.]\d{3})(?: (.*))?$/;function a(e){var t=i.exec(e);if(!t)throw Error(`Invalid timestamp format`);var n={start:r(t[1]),end:r(t[2])};return t[3]&&(n.settings=t[3]),n}var o=function(e){return e.trim().concat(`
`).replace(/\r\n/g,`
`).replace(/\n{3,}/g,`

`).replace(/^WEBVTT.*\n(?:.*: .*\n)*\n/,``).split(`
`)},s=function(e){return/^\d+$/.test(e.trim())},c=function(e){return i.test(e)},l=function(e,t,n){throw Error(`expected `+e+` at row `+(t+1)+`, but received `+n)};function u(e){var t=o(e),r={expect:`index`,caption:{start:0,end:0,text:``},captions:[]};return t.forEach(function(e,i){if(!(r.expect===`index`&&(r.expect=`timestamp`,s(e)))){if(r.expect===`timestamp`)c(e)||l(`timestamp`,i,e),r.caption=n({},r.caption,a(e)),r.expect=`text`;else if(r.expect===`text`){if(c(t[i+1])){r.expect=`timestamp`,r.captions.push(r.caption),r.caption={start:0,end:0,text:``};return}var o=i===t.length-1,u=s(t[i+1]||``)&&c(t[i+2]);o||u?(r.expect=`index`,r.captions.push(r.caption),r.caption={start:0,end:0,text:``}):r.caption.text=r.caption.text?r.caption.text+`
`+e:e}}}),r.captions}function d(e,n){n===void 0&&(n={format:`srt`});var r=n.format===`vtt`;return(r?`WEBVTT

`:``)+e.map(function(e,i){return(i>0?`
`:``)+[i+1,t(e.start,n)+` --> `+t(e.end,n)+(r&&e.settings?` `+e.settings:``),e.text].join(`
`)}).join(`
`)+`
`}export{u as parse,d as stringify};