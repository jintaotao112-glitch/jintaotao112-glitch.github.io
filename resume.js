(()=>{
 const viewer=document.querySelector('#reader'),pane=viewer.querySelector('.paperView'),image=pane.querySelector('img');
 const pages=[...document.querySelectorAll('.cvPages button')];
 const [prev,next,smaller,percent,bigger,close]=viewer.querySelectorAll('button');
 let index=0,z=1,opener,scroll;
 function zoom(value,reset=false){
  const x=(pane.scrollLeft+pane.clientWidth/2-image.offsetLeft)/image.offsetWidth||0;
  const y=(pane.scrollTop+pane.clientHeight/2)/image.offsetHeight||0;
  z=Math.min(3,Math.max(.75,value));image.style.width=(z*100)+'%';
  percent.textContent=Math.round(z*100)+'%';smaller.disabled=z<=.75;bigger.disabled=z>=3;
  image.style.cursor=z>=2?'zoom-out':'zoom-in';
  pane.scrollLeft=reset?0:x*image.offsetWidth-pane.clientWidth/2;
  pane.scrollTop=reset?0:y*image.offsetHeight-pane.clientHeight/2;
 }
 function show(n){
  if(n<0||n>=pages.length)return;
  index=n;const src=pages[n].querySelector('img');
  image.src=src.src;image.alt=src.alt;
  viewer.querySelector('#pageNo').textContent=(n+1)+' / '+pages.length;
  prev.disabled=n===0;next.disabled=n===pages.length-1;
  zoom(1,true)
 }
 pages.forEach((el,i)=>el.onclick=()=>{
  opener=el;scroll=window.scrollY;document.body.classList.add('reading');
  viewer.showModal();show(i);close.focus({preventScroll:true})
 });
 prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);
 smaller.onclick=()=>zoom(z-.25);bigger.onclick=()=>zoom(z+.25);percent.onclick=()=>zoom(1);
 image.onclick=e=>{let a=e.offsetX/image.offsetWidth,b=e.offsetY/image.offsetHeight;zoom(z>=2?1:2);pane.scrollLeft=a*image.offsetWidth-pane.clientWidth/2;pane.scrollTop=b*image.offsetHeight-pane.clientHeight/2};
 close.onclick=()=>viewer.close();
 viewer.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1))}};
 viewer.onclick=e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}};
 viewer.onclose=()=>{document.body.classList.remove('reading');opener.focus({preventScroll:true});window.scrollTo({top:scroll,behavior:'instant'})};
})();
