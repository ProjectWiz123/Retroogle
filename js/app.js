function localSearchUrl(query){
  return './results.html?q=' + encodeURIComponent(query || '');
}
document.addEventListener('DOMContentLoaded',()=>{
  const q=document.getElementById('q');
  const searchButton=document.getElementById('searchButton');
  const luckyButton=document.getElementById('luckyButton');
  const searchForm=document.getElementById('homeSearchForm');
  if(searchForm) searchForm.addEventListener('submit',e=>{
    e.preventDefault();
    if(q) location.href=localSearchUrl(q.value);
  });
  if(searchButton) searchButton.addEventListener('click',()=>{
    if(q) location.href=localSearchUrl(q.value);
  });
  if(luckyButton) luckyButton.addEventListener('click',()=>{
    if(q && q.value.trim()) location.href='https://www.google.com/search?btnI=1&q='+encodeURIComponent(q.value.trim());
    else if(q) q.focus();
  });
  const params=new URLSearchParams(location.search);
  const query=params.get('q')||'';
  const resultsQuery=document.getElementById('query') || document.getElementById('resultsQuery');
  const relatedQuery=document.getElementById('relatedQuery');
  if(resultsQuery && !resultsQuery.value) resultsQuery.value=query;
  if(relatedQuery) relatedQuery.textContent=query;
});
