import { createApp } from '@backstage/frontend-defaults';
import searchPlugin from '@backstage/plugin-search/alpha';
import { navModule } from './modules/nav';
import { homeModule } from './modules/home';

export default createApp({
  features: [searchPlugin, navModule, homeModule],
});
