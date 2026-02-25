// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';
// import { UserDashboardComponent } from './shared/components/Users/user-dashboard/user-dashboard.component';
// import { UserFormComponent } from './shared/components/Users/user-form/user-form.component';
// import { UserDetailsComponent } from './shared/components/Users/user-details/user-details.component';

// const routes: Routes = [
//   {
//     path: 'user',
//     component: UserDashboardComponent,
//   },
//   {
//     path: '',
//     redirectTo: 'user',
//     pathMatch: 'full',
//   },
//   {
//     path: 'users/addUser',
//     component: UserFormComponent,
//   },
//   {
//     path: 'users/:id',
//     component: UserDetailsComponent,
//   },
//   {
//     path: 'products',
//     // component:ProductDashboardComponent
//   },
//   {
//     path:'products/addProduct',
//     // component:ProductFormComponent
//   },
//   // {
//   //   path: 'products/productId',
//   //   component:ProductDetaisComponent
//   // },
//   {
//     path:'product/productId/edit',
//     // component: ProductFormComponent
//   }


// ];

// @NgModule({
//   imports: [RouterModule.forRoot(routes)],
//   exports: [RouterModule],
// })
// export class AppRoutingModule {}

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserDashboardComponent } from './shared/components/Users/user-dashboard/user-dashboard.component';
import { UserFormComponent } from './shared/components/Users/user-form/user-form.component';
import { UserDetailsComponent } from './shared/components/Users/user-details/user-details.component';

const routes: Routes = [

  // ✅ default route
  { path: '', redirectTo: 'users', pathMatch: 'full' },

  // ✅ USERS FEATURE
  {
    path: 'users',
    children: [
      { path: '', component: UserDashboardComponent },      // /users
      { path: 'add', component: UserFormComponent },        // /users/add
      { path: ':id', component: UserDetailsComponent },     // /users/123
      // { path: ':id/edit', component: UserFormComponent } // edit user
    ]
  },

  // ✅ PRODUCTS (future-ready)
  {
    path: 'products',
    children: [
      // { path: '', component: ProductDashboardComponent },
      // { path: 'add', component: ProductFormComponent },
      // { path: ':id', component: ProductDetailsComponent },
      // { path: ':id/edit', component: ProductFormComponent },
    ]
  },

  // ✅ fallback (optional but pro)
  // { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}