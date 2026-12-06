/* Serves the bundled English data when the reader asks for it, then starts the reader. */
(function(){
  var base=self.location.href.replace(/[^\/]*$/,"");
  var orig=self.fetch.bind(self);
  self.fetch=function(u,o){
    if(String(u).slice(-16)==="/eng.traineddata"){
      return orig(base+"eng-data.json").then(function(r){return r.json();}).then(function(j){
        var bin=atob(j.b64),n=bin.length,a=new Uint8Array(n);
        for(var i=0;i<n;i++)a[i]=bin.charCodeAt(i);
        return new Response(a,{status:200,headers:{"Content-Type":"application/octet-stream"}});
      });
    }
    return orig(u,o);
  };
  importScripts(base+"worker.min.js");
})();
