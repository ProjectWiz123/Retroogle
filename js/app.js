function googleSearchUrl(query){return 'https://www.google.com/search?q='+encodeURIComponent(query||'');}
document.addEventListener('DOMContentLoaded',()=>{
  const q=document.getElementById('q');
  const searchButton=document.getElementById('searchButton');
  const luckyButton=document.getElementById('luckyButton');
  if(searchButton) searchButton.addEventListener('click',()=>{if(q) location.href=googleSearchUrl(q.value)});
  if(luckyButton) luckyButton.addEventListener('click',()=>{if(q) location.href='https://www.google.com/search?btnI=1&q='+encodeURIComponent(q.value||'')});
  const form=document.getElementById('accountsRedirectForm');
  if(form) form.addEventListener('submit',e=>{e.preventDefault();location.href='https://accounts.google.com/'});
  const params=new URLSearchParams(location.search);
  const query=params.get('q')||'';
  const resultsQuery=document.getElementById('resultsQuery');
  const openLink=document.getElementById('openGoogleSearch');
  if(resultsQuery) resultsQuery.value=query;
  if(openLink) openLink.href=googleSearchUrl(query);
});
