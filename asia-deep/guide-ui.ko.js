(function(){'use strict';
window.deepGuideHelp="<h2>게임 방법</h2><h3>지도 퀴즈와 학습</h3><ul><li><b>퀴즈</b> · 무작위, 지역순, 윤곽, 국기 중에서 골라 보세요. 지도에서 표시된 곳이나 그림에 맞는 이름을 눌러요.</li><li><b>학습</b> · 가나다순으로 위치를 익히거나 틀린 문제를 복습해요.</li><li><b>찾기</b> · 지역을 고른 후 지도에서 문제에 나온 나라를 눌러요. Lv.1은 빨간색 힌트, Lv.2는 같은 지역 안에서 선택, Lv.3은 지도 전체에서 찾기예요. Lv.4는 단 한 번만 선택할 수 있어요.</li></ul><h3>딥과 여행하기</h3><p>딥을 누르면 표정이 바뀌고, 길게 눌러 옮기면 다시 걸어와요. 퀴즈 도중 딥이 여행을 떠나면 특별한 장면을 찾아보세요. 발견한 장면은 여행 메뉴에서 다시 볼 수 있어요.</p><p>👗 의상 메뉴에서 옷을 갈아입혀 보세요. 누적 정답 수에 따라 옷이 늘어나요. 정식판에서 30개 국가와 지역을 모두 완료하면 비밀 의상이 열려요.</p><h3>화면 버튼</h3><ul><li>ON / OFF · 딥 표시 전환</li><li>🔊 소리와 정답 효과음 선택</li><li>🌓 자동, 밝게, 어둡게 전환</li><li>📖 도감에서 모은 지식 보기</li><li>🔄 현재 모드 다시 시작</li><li>🗑️ 진행 기록 삭제</li><li>🔍 지도 확대와 축소. 두 손가락으로 확대해서 작은 섬도 찾아보세요.</li><li>🔒 정식판 구매 후 코드로 잠금 해제</li></ul><h3>🎬 자동 해설</h3><p>☰ 주제에서 원하는 항목을 고르세요. ⏮과 ⏭으로 이동하고 ⏸과 ▶로 멈추거나 계속 볼 수 있어요. ⏱으로 속도를 바꿔요.</p><h3>타이틀 화면</h3><p><span data-deep-travel-help></span> 딥을 눌러 자세를 바꾸거나 정식판 배지로 의상을 바꿔 보세요.</p><div id=\"deepInstallSection\"><h3>홈 화면이나 PC에 추가하기</h3><p>Safari 또는 Chrome에서 <a href=\"./ko.html\" target=\"_blank\" rel=\"noopener noreferrer\">한국어 게임 페이지</a>를 열어 주세요. 앱 안에서 보고 있다면 아래 주소를 복사해 브라우저에 붙여 넣으세요.</p><button id=\"mapHelpInstall\" class=\"map-help-install\" type=\"button\">📱 홈 화면에 추가</button><p id=\"mapHelpInstallStatus\" role=\"status\" hidden></p><p id=\"mapHelpInstallFallback\" hidden>PC에서는 브라우저 메뉴에서 바로가기를 만들 수도 있어요.</p><button id=\"mapHelpCopyUrl\" class=\"map-help-install map-help-copy\" type=\"button\">📋 게임 주소 복사</button><p id=\"mapHelpCopyStatus\" role=\"status\" hidden></p><input id=\"mapHelpCopyField\" class=\"map-help-copy-field\" type=\"url\" aria-label=\"게임 주소\" readonly value=\"https://sao8-quiz.github.io/asia-deep/ko.html\" hidden><p><b>iPhone · Safari</b></p><ol><li>공유 버튼을 누르세요.</li><li>‘홈 화면에 추가’를 선택한 후 ‘추가’를 누르세요.</li></ol><p><b>Android · Chrome</b></p><p>⋮ 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 선택하세요.</p><p><b>PC · Chrome / Edge</b></p><p>주소 표시줄의 설치 아이콘이나 브라우저 메뉴에서 설치를 선택하세요.</p><p>브라우저 데이터를 지우면 기록이 사라질 수 있어요. 구매한 코드는 따로 보관하세요.</p></div><h3>기록과 설정</h3><p>딥 버전의 모든 기록과 설정을 지울 때만 사용하세요. 정식판 코드를 다시 입력해야 해요.</p><button id=\"deepFullReset\" class=\"map-help-install deep-danger\" type=\"button\">전체 초기화</button>";
window.deepGuideInstall="<h2>설치 방법</h2><div id=\"deepInstallSection\"><h3>홈 화면이나 PC에 추가하기</h3><p>Safari 또는 Chrome에서 <a href=\"./ko.html\" target=\"_blank\" rel=\"noopener noreferrer\">한국어 게임 페이지</a>를 열어 주세요. 앱 안에서 보고 있다면 아래 주소를 복사해 브라우저에 붙여 넣으세요.</p><button id=\"mapHelpInstall\" class=\"map-help-install\" type=\"button\">📱 홈 화면에 추가</button><p id=\"mapHelpInstallStatus\" role=\"status\" hidden></p><p id=\"mapHelpInstallFallback\" hidden>PC에서는 브라우저 메뉴에서 바로가기를 만들 수도 있어요.</p><button id=\"mapHelpCopyUrl\" class=\"map-help-install map-help-copy\" type=\"button\">📋 게임 주소 복사</button><p id=\"mapHelpCopyStatus\" role=\"status\" hidden></p><input id=\"mapHelpCopyField\" class=\"map-help-copy-field\" type=\"url\" aria-label=\"게임 주소\" readonly value=\"https://sao8-quiz.github.io/asia-deep/ko.html\" hidden><p><b>iPhone · Safari</b></p><ol><li>공유 버튼을 누르세요.</li><li>‘홈 화면에 추가’를 선택한 후 ‘추가’를 누르세요.</li></ol><p><b>Android · Chrome</b></p><p>⋮ 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 선택하세요.</p><p><b>PC · Chrome / Edge</b></p><p>주소 표시줄의 설치 아이콘이나 브라우저 메뉴에서 설치를 선택하세요.</p><p>브라우저 데이터를 지우면 기록이 사라질 수 있어요. 구매한 코드는 따로 보관하세요.</p></div>";
const css="#deepPanel[data-key=\"help\"]{top:5%;bottom:39%;max-height:none}#deepPanel[data-key=\"install\"]{top:5%;bottom:33.7%;max-height:none}\n#deepPanel[data-key=\"help\"],#deepPanel[data-key=\"install\"]{font:550 clamp(12px,3.3cqw,18px)/1.5 system-ui,sans-serif}\n#deepPanel h3{border-bottom:1px solid #a97c58;padding-bottom:.1em}\n#deepPanel ul,#deepPanel ol{padding-left:1.4em;margin:.35em 0 .7em}#deepPanel li{margin:.25em 0}\n#deepPanel .map-help-list{padding:0;list-style:none}\n#deepPanel .map-help-list li{display:grid;grid-template-columns:minmax(3.7em,22%) 1fr;align-items:start;gap:.6em;margin:.45em 0}\n#deepPanel .map-help-icon{display:flex;align-items:center;justify-content:center;min-height:1.85em;padding:.15em .2em;box-sizing:border-box;border:1px solid #a98c63;border-radius:6px;background:#071b55;color:#fff1ce;font-size:.95em;font-weight:800;line-height:1.15;text-align:center}\n#deepPanel .map-help-install{display:block;width:100%;box-sizing:border-box;padding:.65em;margin:.6em 0;border:1px solid #ffe39a;border-radius:7px;background:linear-gradient(#b58437,#62451c);color:#fff9dd;font:800 1em system-ui;cursor:pointer;touch-action:manipulation}\n#deepPanel .map-help-copy{background:transparent;color:inherit;border-color:currentColor}#deepPanel .map-help-copy.copied{background:#116052;color:#fff;border-color:#8ff1d5}#deepPanel .map-help-copy-field{display:block;width:100%;box-sizing:border-box;padding:.55em;border-radius:6px;font:inherit;font-size:max(16px,.9em);background:#fff;color:#222}\n#deepPanel .map-help-home-icon{display:block;width:clamp(72px,24cqw,132px);height:auto;margin:0 auto .5em;border-radius:22%;box-shadow:0 3px 10px #14091e88}\n#deepPanel .deep-danger{background:linear-gradient(#743749,#4c1b2a);border-color:#e1a3aa;color:#fff0e8}\n#deepPanel [hidden]{display:none!important}";const style=document.createElement('style');style.id='deep-guide-style';style.textContent=css;document.head.appendChild(style);
let pending=null,installed=false;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true||installed;
const desktop=()=>!(navigator.userAgentData?.mobile===true||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||'')||(/Macintosh/i.test(navigator.userAgent||'')&&navigator.maxTouchPoints>1));
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pending=e;const s=document.getElementById('mapHelpInstallStatus');if(s&&!s.hidden&&desktop())s.textContent='Ready to install. Please press the button.';});
window.addEventListener('appinstalled',()=>{installed=true;pending=null;const b=document.getElementById('mapHelpInstall'),s=document.getElementById('mapHelpInstallStatus'),f=document.getElementById('mapHelpInstallFallback');if(b)b.hidden=true;if(f)f.hidden=true;if(s){s.hidden=false;s.textContent='Installation complete.';}});
window.deepBindInstall=function(){
const b=document.getElementById('mapHelpInstall'),s=document.getElementById('mapHelpInstallStatus'),f=document.getElementById('mapHelpInstallFallback'),copy=document.getElementById('mapHelpCopyUrl'),field=document.getElementById('mapHelpCopyField'),cs=document.getElementById('mapHelpCopyStatus');
if(!b||!s)return;
const say=msg=>{s.textContent=msg;s.hidden=false;};
if(desktop())b.textContent='💻 PC에 설치';
if(f)f.hidden=!desktop()||standalone();
if(standalone()){b.hidden=true;say('이미 설치되어 있어요.');}
b.onclick=async()=>{if(standalone()||b.disabled)return;if(pending){const e=pending;pending=null;b.disabled=true;try{await e.prompt();const choice=await e.userChoice;if(!installed)say(choice.outcome==='accepted'?'설치를 요청했어요.':'설치가 취소됐어요.');return;}catch(e){}finally{b.disabled=false;}}if(desktop()&&f)f.hidden=false;say(desktop()?'설치 창이 열리지 않으면 잠시 후 다시 누르거나 Chrome 또는 Edge 메뉴에서 설치하세요.':'아래에서 브라우저에 맞는 방법을 확인하세요.');};
if(copy&&field&&cs){
  const label=copy.textContent;
  let resetTimer;
  function resetLabel(){
    copy.classList.remove('copied');
    copy.textContent=label;
  }
  copy.onclick=async()=>{
    clearTimeout(resetTimer);
    resetLabel();
    cs.hidden=true;
    let done=false;
    try{
      if(navigator.clipboard?.writeText){
        await navigator.clipboard.writeText(field.value);
        done=true;
      }
    }catch(e){}
    if(!done){
      field.hidden=false;
      field.focus();
      field.select();
      try{done=document.execCommand('copy');}catch(e){}
    }
    field.hidden=done;
    if(done){
      copy.textContent='✓ 복사 완료';
      copy.classList.add('copied');
      resetTimer=setTimeout(resetLabel,3000);
    }
    cs.textContent=done?'주소를 복사했어요. Safari 또는 Chrome 주소창에 붙여 넣으세요.':'주소를 길게 눌러 복사하세요.';
    cs.hidden=false;
  };
}
};
})();