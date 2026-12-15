(()=>{
  const list=document.querySelector('.recent-grid');
  const modal=document.querySelector('#work-detail');
  if(!list||!modal)return;
  const close=modal.querySelector('.wk-close');
  const stage=modal.querySelector('.wk-stage');
  const text=modal.querySelector('.wk-text');
  const buttons=[...document.querySelectorAll('.wk-filters button')];
  for(const button of buttons)button.addEventListener('click',()=>{
    for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
    for(const card of list.children)card.hidden=button.dataset.filter!=='all'&&card.dataset.kind!==button.dataset.filter;
  });
  const present=card=>{
    const img=card.querySelector('img').cloneNode();
    img.loading='eager';
    img.alt=card.querySelector('h4').textContent;
    stage.replaceChildren(img);


    const heading=card.querySelector('h4').cloneNode(true);
    heading.id='wk-name';
    text.replaceChildren(card.querySelector('.case-kind').cloneNode(true),heading,card.querySelector('.wk-summary').cloneNode(true));
    for(const el of card.querySelector('.wk-extra').children)text.append(el.cloneNode(true));
    const link=card.querySelector('.wk-more');
    if(link)text.append(link.cloneNode(true));
    modal.showModal();
    modal.scrollTop=0;
    close.focus({preventScroll:true});
  };
  list.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(button)present(button.closest('article'));
  });
  modal.addEventListener('click',event=>{
    if(event.target===modal||event.target.closest('.wk-close,a'))modal.close();
  });
})();
