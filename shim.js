/* Pengganti window.claude untuk hosting biasa (GitHub Pages) */
(function(){
  var C=(window.JT_CONFIG&&window.JT_CONFIG.firebase)||{},on=!!(C.apiKey&&C.projectId);
  var base=on?"https://firestore.googleapis.com/v1/projects/"+encodeURIComponent(C.projectId)+"/databases/(default)/documents/jtportal/":"";
  function url(path){return base+encodeURIComponent(path.replace(/\//g,"__"))+"?key="+encodeURIComponent(C.apiKey)}
  var db={doc:function(path){return{
    get:function(){return fetch(url(path)).then(function(r){
      if(r.status===404)return{exists:false,data:function(){return null}};
      if(!r.ok)throw new Error("db "+r.status);
      return r.json().then(function(j){var f=j.fields||{};var d={json:f.json&&f.json.stringValue,ts:f.ts&&+(f.ts.integerValue||f.ts.doubleValue||0)};return{exists:true,data:function(){return d}}})})},
    set:function(o){return fetch(url(path),{method:"PATCH",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({fields:{json:{stringValue:String(o.json)},ts:{integerValue:String(Math.round(+o.ts||Date.now()))}}})}).then(function(r){if(!r.ok)throw new Error("db "+r.status)})}}}};
  var user={id:function(){return Promise.resolve("shared")},isOwner:function(){return Promise.resolve(true)},canEdit:function(){return Promise.resolve(true)},can:function(){return true},me:function(){return Promise.resolve({id:"shared"})}};
  var dl={save:function(o){return new Promise(function(res,rej){try{
    var b=o.data instanceof Blob?o.data:new Blob([o.data]),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=o.filename||"file";
    document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);res({})}catch(e){rej(e)}})}};
  window.claude={use:function(n){return Promise.resolve(n==="db"?(on?db:null):n==="user"?user:n==="downloads"?dl:null)}};
})();
