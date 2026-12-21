// Keep the original repository, category and URL mapping so existing threads resolve.
for (const box of document.querySelectorAll('.dd-discussion')) {
  const button = box.querySelector('button');
  const theme = () => document.body.dataset.mdColorScheme === 'slate' ? 'dark' : 'light';
  button.onclick = () => {
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.crossOrigin = 'anonymous';
    script.async = true;
    Object.assign(script.dataset, {
      repo: 'DeepSea-Developments/DeepDeck.Ahuyama.fw', repoId: 'R_kgDOHJks1Q',
      category: 'Announcements', categoryId: 'DIC_kwDOHJks1c4CYi_c',
      mapping: 'pathname', strict: '0', reactionsEnabled: '1', emitMetadata: '0',
      inputPosition: 'bottom', theme: theme(), lang: 'en'
    });
    button.disabled = true;
    script.onerror = () => {
      script.remove();
      button.disabled = false;
      button.textContent = 'Retry loading comments';
    };
    script.onload = () => {
      button.remove();
      new MutationObserver(() => {
        box.querySelector('iframe.giscus-frame')?.contentWindow?.postMessage(
          {giscus: {setConfig: {theme: theme()}}}, 'https://giscus.app');
      }).observe(document.body, {attributes:true, attributeFilter:['data-md-color-scheme']});
    };
    box.append(script);
  };
}
