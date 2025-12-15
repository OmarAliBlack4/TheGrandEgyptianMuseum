import { TicketsComponent } from './components/tickets/tickets.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ExhibitsComponent } from './components/exhibits/exhibits.component';
import { ExhibitDetailsComponent } from './components/exhibit-details/exhibit-details.component';
import { EventsComponent } from './components/events/events.component';
import { EventDetailsComponent } from './components/event-details/event-details.component';
import { DashboardExhibitsComponent } from './components/dashboard-exhibits/dashboard-exhibits.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DashboardEventsComponent } from './components/dashboard-events/dashboard-events.component';
import { BookingsComponent } from './components/bookings/bookings.component';

const routes: Routes = [
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {path: 'home', component:HomeComponent},
  {path:'tickets',component: TicketsComponent},
  {path: 'login', component: LoginComponent},
  {path: 'register',component: RegisterComponent},
  {path: 'exhibits', component: ExhibitsComponent},
  {path: 'exhibits/:id',component: ExhibitDetailsComponent},
  {path: 'events',component: EventsComponent},
  {path: 'events/:id',component: EventDetailsComponent},
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: 'exhibits', component: DashboardExhibitsComponent },
      { path: 'events', component: DashboardEventsComponent },
      { path: 'bookings', component: BookingsComponent },
      { path: '', redirectTo: 'exhibits', pathMatch: 'full' }
    ]
  },
  {path: '**', redirectTo: '/home'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
