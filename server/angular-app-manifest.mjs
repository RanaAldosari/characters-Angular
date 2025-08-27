
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/characters-Angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/characters-Angular/home",
    "route": "/characters-Angular"
  },
  {
    "renderMode": 2,
    "route": "/characters-Angular/home"
  },
  {
    "renderMode": 2,
    "route": "/characters-Angular/about"
  },
  {
    "renderMode": 2,
    "route": "/characters-Angular/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 880, hash: '7171ea75b6364e9d4a86b87923e98e8e345d8e501c89d114c190fa0101790336', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1393, hash: 'f79715af4105fb41e5495d24765c6dc8427336a5677056dc84a016d2df5594e8', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'about/index.html': {size: 701344, hash: '715251f16f549cba67f844bc97565168d974f4562cdc20bfb67d84e058c19796', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 701338, hash: '05bdc65fcea253050ee060925be423959ff6c8dce2f7eb9c3ede23a1712731c8', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
