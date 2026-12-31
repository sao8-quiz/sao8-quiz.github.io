// node tests/pwa-analytics.mjs — no network or live analytics.
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../common/pwa-analytics.js', import.meta.url), 'utf8');
const storage = () => {
  const entries = new Map();
  return {getItem: k => entries.get(k) ?? null, setItem: (k,v) => entries.set(k,v)};
};
const history = storage();
function open({day=0, mode='standalone', type='navigate', path='/usa/', referrer='',
               local=history, session=storage(), ios=false, visible=true, embedded=false}={}) {
  const events = [];
  const document = Object.assign(new EventTarget(), {
    documentElement:{lang:'en'}, referrer, visibilityState:visible?'visible':'hidden'
  });
  const window = Object.assign(new EventTarget(), {
    gtag: (_,name,params) => {assert.equal(params.send_to,'G-2HFKTQ0J86'); events.push(name);}
  });
  window.top = embedded ? {} : window;
  const context = {
    window, document, navigator:{standalone:ios}, location:{hostname:'sao8-quiz.github.io',pathname:path},
    performance:{getEntriesByType:()=>[{type}]}, sessionStorage:session, localStorage:local,
    Date: class extends Date {constructor(){super(2026,11,25+day,12);}},
    matchMedia:q=>({matches:q==='(display-mode: '+mode+')'})
  };
  runInNewContext(source,context);
  runInNewContext(source,context);
  return {events,document,window};
}
for(const mode of ['browser','fullscreen']){
  const {window,events}=open({mode});
  assert.deepEqual(events,[]);
  window.dispatchEvent(new Event('appinstalled'));
  window.dispatchEvent(new Event('appinstalled'));
  assert.deepEqual(events,['pwa_install']);
}
for(const args of [{type:'reload'},{type:'back_forward'},{referrer:'https://sao8-quiz.github.io/'},{embedded:true},{path:'/usa/install.html'}]){
  assert.deepEqual(open(args).events,[]);
}
const session=storage();
for(const day of [0,1,2,7,30]){
  const {window,events}=open({day,ios:true,mode:'browser',session:day===0?session:storage()});
  window.quizPwaAnswered();
  window.quizPwaAnswered();
  const expected=['pwa_launch','pwa_launch_day',day?'pwa_launch_return':'pwa_first_launch'];
  if([1,7,30].includes(day))expected.push('pwa_launch_d'+day);
  assert.deepEqual(events,[...expected,...expected.map(n=>n.replace('launch','play'))]);
  assert.deepEqual(open({day,path:'/usa-en/'}).events,['pwa_launch']);
}
assert.deepEqual(open({session,path:'/usa/en.html'}).events,[]);
const hidden=open({visible:false,path:'/japan/'});
assert.deepEqual(hidden.events,[]);
hidden.document.visibilityState='visible';
for(let i=0;i<2;i++)hidden.document.dispatchEvent(new Event('visibilitychange'));
assert.deepEqual(hidden.events,['pwa_launch','pwa_launch_day','pwa_first_launch']);
const blocked=open({local:{getItem(){throw Error('storage blocked')}}});
assert.deepEqual(blocked.events,['pwa_launch']);
history.setItem('sao8_own_visit','1');
const own=open();
own.window.dispatchEvent(new Event('appinstalled'));
assert.deepEqual(own.events,[]);
console.log('PWA analytics checks passed');
