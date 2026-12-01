// Chatling chatbot (JonMar Assistant), loaded on every page.
(function () {
  var CHATBOT_ID = "9778582592";
  if (CHATBOT_ID.indexOf('PASTE') === 0) return;
  window.chtlConfig = { chatbotId: CHATBOT_ID };
  var s = document.createElement('script');
  s.async = true; s.id = 'chtl-script'; s.type = 'text/javascript';
  s.setAttribute('data-id', CHATBOT_ID);
  s.src = 'https://chatling.ai/js/embed.js';
  document.body.appendChild(s);
})();
