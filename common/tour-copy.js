// Match the source heading, not the slide number: trial, character and study editions differ.
(()=>{
 const lang=new URLSearchParams(location.search).get('lang');
 const area=location.pathname.split('/')[1].split('-')[0];
 if(!['zh-TW','ko','es','pt-BR','fr','de','it','id','vi'].includes(lang))return;
 const script=document.createElement('script');
 script.async=false;
 script.src='../common/tour-'+lang+'.js?v=1';
 document.head.append(script);
 const rendered=new WeakMap();
 let current;
 window.applyTourCopy=node=>{
   const el=node.parentElement, table=window.quizTourCopy?.[area];
   if(!table||!el)return false;
   if(rendered.get(node)===node.data)return true;
   const isHeading=el.id==='mapPrompt'||el.id==='verdictText';
   let value;
   if(el.id==='tourComment'||(el.id==='factText'&&el.closest('.is-tour'))){
     value=current?.[1];
   }else if(isHeading||el.closest('#tourIndexList')){
     const [,prefix,key]=node.data.match(/^(\s*(?:\d+\.\s*)?)([\s\S]*)$/);
     const entry=Object.hasOwn(table,key.trim())?table[key.trim()]:null;
     if(isHeading)current=entry;
     if(entry?.[0])value=prefix+entry[0];
   }
   if(!value)return false;
   rendered.set(node,value);
   if(node.data!==value)node.data=value;
   return true;
 };
})();
