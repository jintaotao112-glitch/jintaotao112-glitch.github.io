const $=s=>document.querySelector(s);
const works=[
 [1,'双龙','动画混剪','00:30','守望先锋','保留开场的焦点转移，跟随《Royalty》器乐版的重拍，从近身交锋切到双龙对撞。'],
 [2,'新的曙光','动画混剪','00:38','英雄联盟','跟着《No Rival》的节奏切换速度。用局部留色和人物破框，把视线引向出手的瞬间。'],
 [9,'奶茶侦查学','商业科普动画','01:01','一杯奶茶，四种身价','让一张小票跟着报价展开，再用两条购买路线解释优惠券如何筛选顾客。'],
 [5,'意式咖啡机','电商信息流','00:28','晨间咖啡','从研磨到拉花，用制作一杯咖啡的过程，讲在家做咖啡的乐趣。'],
 [6,'下班十分钟','电商种草','00:33','瑜伽垫','从窗边坐下的片刻切入，把铺垫、拉伸和收纳放进一个下班后的生活场景。'],
 [4,'鲜打果昔机','电商信息流','00:16','早餐喝哪种','无旁白短片。用水果、搅拌和倒杯的动作衔接，让字幕跟着画面交代步骤。'],
 [7,'为什么老茶客都爱喝普洱茶','国风口播','00:59','普洱茶','用茶席、器具和冲泡细节穿插讲述，按口播节奏安排画面，突出关键词。'],
 [3,'神魔大陆','游戏信息流','00:36','传奇手游','战士、道士和法师依次登场，随后切入游戏实战。横屏录制画面与装备图鉴组合成竖屏广告。'],
 [8,'江南入画','城市动画','00:30','杭州','从西湖的水面出发，穿过茶山、雷峰塔和钱塘江畔，在日落时回到湖边。'],
 [15,'橘猫的早八','Vlog','00:41','猫咪','AI 生成 · 戴着香蕉帽的橘猫，从刷牙、赶早课到食堂午饭，记录自己的校园日常。'],
 [14,'云爪星 · 加班的哈士奇','游戏投流','00:25','云爪星','AI 生成 · 云爪星游戏投流短片'],
 [10,'云爪星 · 午后萌宠','游戏投流','00:32','云爪星','AI 生成 · 云爪星游戏投流短片'],
 [11,'云爪星 · 窗边的猫','游戏投流','00:35','云爪星','AI 生成 · 云爪星游戏投流短片'],
 [12,'云爪星 · 猫咪玩家','游戏投流','00:26','云爪星','AI 生成 · 云爪星游戏投流短片'],
 [13,'云爪星 · 猫咪变装秀','游戏投流','00:40','云爪星','AI 生成 · 云爪星游戏投流短片']
].map(([id,name,cat,dur,subject,desc])=>({id,name,cat,dur,subject,desc,ai:subject==='云爪星'||id===15,src:'media/'+id}));
const groups={'全部':()=>true,'游戏':w=>w.cat.startsWith('游戏'),'电商':w=>w.cat.startsWith('电商'),'动画':w=>w.cat.includes('动画'),'口播':w=>w.cat.includes('口播'),'Vlog':w=>w.cat==='Vlog'};
const grid=$('#grid'),player=$('#player'),vid=$('video'),list=$('#list'),filters=$('#filters');
let selected=0,playing,playlist=works;
function showSlide(i){
 selected=i;const w=works[i];
 $('.heroArt').style.backgroundImage='url(media/'+(i===0?'hero':w.id)+'.webp)';
 $('#slideName').textContent=w.subject+' · '+w.name;$('#slideTime').textContent=w.dur;
 $('#heroPlay').innerHTML='<b></b>播放《'+w.name+'》';
 [...$('#dots').children].forEach((e,j)=>{e.classList.toggle('on',i===j);e.setAttribute('aria-pressed',i===j)});
}
works.slice(0,3).forEach((w,i)=>{
 let b=document.createElement('button');b.setAttribute('aria-label','推荐作品 '+w.name);b.onclick=()=>showSlide(i);$('#dots').append(b)
});
showSlide(0);
function play(w,t=0,items=works,process=false){
 playing=w;playlist=items.length>1?items:works;
 if(list.open)list.close();
 $('#title').textContent=w.name;$('#meta').textContent=w.cat+'　/　'+w.dur;$('#desc').textContent=w.desc;
 vid.pause();vid.classList.toggle('vertical',[3,4,5,6,7,10,11,12,13,14].includes(w.id));vid.poster=w.src+'.webp';vid.src=w.src+'.mp4';
 vid.currentTime=t;
 $('#fromPlayer').hidden=!breakdowns[w.id];
 setMode(process);
 if(!player.open)player.showModal();
 if(process){
  vid.poster='media/process'+w.id+'.webp';
  vid.preload='metadata';
  vid.currentTime=breakdowns[w.id][2][0];
  return;
 }
 vid.play().catch(e=>{if(e.name!=='AbortError'&&vid.error)$('#desc').textContent='视频无法播放，请检查浏览器是否支持 MP4。'});
}
$('#heroPlay').onclick=()=>play(works[selected]);
$('#heroProcess').onclick=()=>play(works[selected],0,works,true);
$('#next').onclick=()=>play(playlist[(playlist.indexOf(playing)+1)%playlist.length],0,playlist);
player.onclose=()=>{vid.pause();vid.preload="none";vid.removeAttribute('src');vid.removeAttribute('poster');vid.load()};
for(const d of [player,list]){
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
}
$('#listBtn').onclick=()=>list.showModal();
works.forEach((w,i)=>{
 const r=document.createElement('button');
 r.innerHTML='<img alt="" src="'+w.src+'.webp"><strong>'+w.name+'</strong>'+(w.ai?'<span class="aiList">AI</span>':'')+' <small>'+w.cat+'</small><time>'+w.dur+'</time>';
 r.onclick=()=>play(w);$('#rows').append(r)
});
function render(group='全部'){
 const items=works.filter(groups[group]);
 grid.replaceChildren();$('#total').textContent=items.length+' 部作品';
 for(const w of items){
  let b=document.createElement('button');b.className='card';b.setAttribute('aria-label','播放 '+(w.ai?'AI ':'')+w.name+' '+w.cat+' '+w.dur);
  b.innerHTML='<span class="poster">'+(w.ai?'<span class="aiMark">AI</span>':'')+'<img alt="" src="'+w.src+'.webp"><span class="duration">'+w.dur+'</span></span><span class="capt"><strong>'+(w.id===7?'普洱茶':w.name)+'</strong><em>'+w.cat+'</em></span>';
  b.onclick=()=>play(w,0,items);
  const item=document.createElement('article'),btn=document.createElement('button');
  btn.className='processBtn';btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-label',w.name+'的创作过程');
  btn.innerHTML='创作过程 <span aria-hidden="true">↗</span>';
  btn.onclick=()=>play(w,0,items,true);item.append(b);if(breakdowns[w.id])item.append(btn);else item.className='aiWork';grid.append(item)
 }
 [...filters.children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===group));
}
for(const g of Object.keys(groups)){let b=document.createElement('button');b.textContent=g;b.onclick=()=>render(g);filters.append(b)}
render();

function setMode(process){
 const w=playing,notes=$('#notes'),chap=$('#chapters');
 player.classList.toggle('process',process);notes.hidden=!process;
 player.setAttribute('aria-label',w.name+(process?'创作过程':'视频播放'));
 $('#title').textContent=(process?'创作过程　/　':'')+w.name;
 if(!process)return;
 const [idea,reason,...parts]=breakdowns[w.id];
 $('#noteCat').textContent=w.cat+'　/　'+w.dur;
 $('#idea').textContent=idea;$('#reason').textContent=reason;
 chap.replaceChildren();notes.scrollTop=0;
 parts.forEach(([at,title,detail],i)=>{
  const b=document.createElement('button');
  const stamp='00:'+at.toFixed(2).padStart(5,'0').replace(/\.00$/,'');
  b.dataset.at=at;
  b.innerHTML='<time>▶ '+stamp+'</time><strong>'+title+'</strong><p>'+detail+'</p>';
  b.onclick=()=>{vid.removeAttribute('poster');vid.currentTime=at;vid.play().catch(()=>{});highlight()};
  chap.append(b);
 });
 highlight();
}
function highlight(){
 if($('#notes').hidden)return;
 let active=0;
 const buttons=[...$('#chapters').children];
 buttons.forEach((b,i)=>{if(vid.currentTime+.015>=Number(b.dataset.at))active=i});
 buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===active)));
}
vid.addEventListener('timeupdate',highlight);
$('#fromPlayer').onclick=()=>{vid.pause();setMode(true);highlight()};
function nav(){
 let id='#top';for(const el of document.querySelectorAll('main .block'))if(el.getBoundingClientRect().top<innerHeight*.36)id='#'+el.id;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)id='#about';
 document.querySelectorAll('nav a').forEach(b=>b.classList.toggle('active',b.hash===id))
}
window.addEventListener('scroll',nav,{passive:true});nav();
