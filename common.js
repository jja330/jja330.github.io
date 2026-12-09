// 공용 도우미 — 계산은 모두 이 브라우저 안에서만 한다(서버로 보내는 것 없음).
function won(n){return Math.round(n).toLocaleString('ko-KR')+'원'}
function num(n){return Number(n).toLocaleString('ko-KR')}
function val(id){var v=document.getElementById(id).value;return Number(String(v).replace(/[^0-9.]/g,''))||0}
function sign(n){return (n>0?'+':n<0?'−':'')+Math.abs(Math.round(n)).toLocaleString('ko-KR')+'원'}
function line(k,v){return '<div class="line"><span>'+k+'</span><b>'+v+'</b></div>'}
