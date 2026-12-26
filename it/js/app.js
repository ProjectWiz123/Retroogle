function googleSearchUrl(query, lucky=false){
  const q=(query || '').trim();
  return 'https://www.google.com/search?' + (lucky ? 'btnI=1&' : '') + 'q=' + encodeURIComponent(q);
}
document.addEventListener('DOMContentLoaded',()=>{
  const q=document.getElementById('q');
  const searchButton=document.getElementById('searchButton');
  const luckyButton=document.getElementById('luckyButton');
  const searchForm=document.getElementById('homeSearchForm');

  if(searchForm){
    searchForm.addEventListener('submit',event=>{
      event.preventDefault();
      if(q && q.value.trim()) window.location.href=googleSearchUrl(q.value);
      else if(q) q.focus();
    });
  }
  if(searchButton){
    searchButton.addEventListener('click',()=>{
      if(q && q.value.trim()) window.location.href=googleSearchUrl(q.value);
      else if(q) q.focus();
    });
  }
  if(luckyButton){
    luckyButton.addEventListener('click',()=>{
      if(q && q.value.trim()) window.location.href=googleSearchUrl(q.value,true);
      else if(q) q.focus();
    });
  }
});
