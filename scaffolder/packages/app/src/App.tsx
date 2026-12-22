import { createApp } from '@backstage/frontend-defaults';
import scaffolderPlugin from '@backstage/plugin-scaffolder/alpha';
import { navModule } from './modules/nav';
import { homeModule } from './modules/home';

export default createApp({
  features: [scaffolderPlugin, navModule, homeModule],
});
