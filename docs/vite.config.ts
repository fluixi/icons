// @fluixi/start owns the build plugins; the framework packages resolve to their built output.
export default {
  resolve: { conditions: ['browser', 'import', 'default'] },
  // fluixi-ui packages import their stylesheets and the icon packages ship .jsx: the server
  // render bundles them instead of loading them from node_modules.
  ssr: { noExternal: [/^@fluixi-ui\//, /^@fluixi-icons\//] },
};
