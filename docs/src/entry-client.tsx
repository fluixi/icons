import './styles.css';
// Tokens as a static stylesheet so the prerendered pages paint with every variable defined.
import '@fluixi-ui/tokens/tokens.css';
import '@fluixi-ui/styles/all.css';
import { startClient } from '@fluixi/core/client';
import App, { appRoutes } from './app.js';

startClient(App, { root: '#root', routes: appRoutes });
