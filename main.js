const form=document.querySelector("form");
const forms=document.querySelector("form select");
const formi=document.querySelector("form input");
const formg=document.querySelector("form #go");
const addbmr=document.querySelector("form #addbm");
const faviconapi="https://www.google.com/s2/favicons";
const defaultbookmark=["https://www.google.com","https://www.youtube.com","https://www.yahoo.co.jp","https://www.bing.com","https://news.yahoo.co.jp","https://news.google.com","https://news.web.nhk","https://chatgpt.com","https://gemini.google.com","https://ja.wikipedia.org","https://www.deepl.com/translator","https://www.google.com/maps","https://earth.google.com","https://www.amazon.co.jp","https://www.rakuten.co.jp","https://kaisenkun.com/tools/web-memo","https://x.com","https://www.instagram.com","https://www.tiktok.com","https://poki.com","https://www.crazygames.com","https://unityroom.com","https://games.yahoo.co.jp","https://tenki.jp","https://weathernews.jp","https://tabelog.com","https://cookpad.com"];
let bm=[];
const dfbm=document.querySelector("#df-bm");
const usrbm=document.querySelector("#bm");
const errmsg=document.querySelector("#errmsg");
const resetbm=document.querySelector("#resetbm");
if(localStorage.getItem("bbu-bm") == null){
    localStorage.setItem("bbu-bm","[]")
}else{
    const raw=localStorage.getItem("bbu-bm");
    bm=raw?JSON.parse(raw):[];
}
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    location.href=forms.value+formi.value;
});
function getIco(domain){
    const url = new URL(faviconapi);
    url.searchParams.set("sz","32");
    url.searchParams.set("domain",domain);
    return url;
}
function getHost(domain){
    const url = new URL(domain);
    return url.hostname;
}
function getnotprtcl(domain){
    const url = domain;
    const withoutProtocol = url.replace(/^https?:\/\//, '');
    return withoutProtocol;
}
function showerr(msg){
    errmsg.textContent=msg;
    setTimeout(()=>{errmsg.textContent="";}, 1000);
}
function savebm(){
    localStorage.setItem("bbu-bm",JSON.stringify(bm))
}
function addbm(){
    if(forms.value==""||formi.value==""){
        showerr("URLが欠けています");
    }else{
        if(bm.includes(forms.value+formi.value)){
            showerr("既に存在します");
        }else{
            bm.push(forms.value+formi.value);
            bmreload();
        }
    }
}
function delbm(val){
    const index = bm.indexOf(val);
    if (index !== -1) {
        bm.splice(index, 1);
    }
    bmreload();
}
function bmreload(){
    savebm();
    usrbm.innerHTML="";
    bm.forEach((item) => {
        nprtcl=getnotprtcl(item);
        icourl=getIco(nprtcl);
        host=getHost(item);
        link=document.createElement("a");
        link.href=item;
        div=document.createElement("div");
        img=document.createElement("img");
        img.src=icourl;
        xbtn=document.createElement("a");
        xbtn.textContent="×";
        xbtn.href=`javascript:delbm("${item}");`;
        div.appendChild(img);
        div.innerHTML+=nprtcl;
        div.appendChild(xbtn);
        link.appendChild(div);
        usrbm.appendChild(link);
    });
}
defaultbookmark.forEach((item) => {
    nprtcl=getnotprtcl(item);
    icourl=getIco(nprtcl);
    host=getHost(item);
    link=document.createElement("a");
    link.href=item;
    div=document.createElement("div");
    img=document.createElement("img");
    img.src=icourl;
    div.appendChild(img);
    div.innerHTML+=nprtcl;
    link.appendChild(div);
    dfbm.appendChild(link);
});
addbmr.addEventListener("click",()=>{
    addbm();
})
resetbm.addEventListener("click",()=>{
    bm=[];
    savebm();
    bmreload();
})
bmreload();