import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Recipes } from '../recipes/recipes';
import { Users } from './users/users';
import { Managerecipes } from './managerecipes/managerecipes';
import { Feedback } from './feedback/feedback';
import { Downloads } from './downloads/downloads';

const routes: Routes = [
  {path:'',component:Dashboard},
  {path:'recipes',component:Recipes},
  {path:'recipes/:id',component:Managerecipes},
  {path:'downloads',component:Downloads},
  {path:'users',component:Users},
  {path:'feedback',component:Feedback},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
