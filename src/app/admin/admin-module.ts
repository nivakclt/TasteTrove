import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { Downloads } from './downloads/downloads';
import { Recipes } from './recipes/recipes';
import { Managerecipes } from './managerecipes/managerecipes';
import { Feedback } from './feedback/feedback';
import { Users } from './users/users';
import { Sidebar } from './sidebar/sidebar';

@NgModule({
  declarations: [Dashboard, Downloads, Recipes, Managerecipes, Feedback, Users, Sidebar],
  imports: [CommonModule, AdminRoutingModule],
})
export class AdminModule {}
