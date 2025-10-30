import { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
// import BrainLayout from './components/BrainLayout.vue';
import TwoColumnLayout from './components/TwoColumnLayout.vue' // Import component
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // app.component('BrainLayout', BrainLayout);
     app.component('TwoColumnLayout', TwoColumnLayout);
  },
} satisfies Theme;