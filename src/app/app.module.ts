import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { TicketsComponent } from './components/tickets/tickets.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ExhibitsComponent } from './components/exhibits/exhibits.component';
import { ExhibitDetailsComponent } from './components/exhibit-details/exhibit-details.component';
import { EventsComponent } from './components/events/events.component';
import { EventDetailsComponent } from './components/event-details/event-details.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DashboardExhibitsComponent } from './components/dashboard-exhibits/dashboard-exhibits.component';
import { DashboardEventsComponent } from './components/dashboard-events/dashboard-events.component';
import { BookingsComponent } from './components/bookings/bookings.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    TicketsComponent,
    LoginComponent,
    RegisterComponent,
    ExhibitsComponent,
    ExhibitDetailsComponent,
    EventsComponent,
    EventDetailsComponent,
    DashboardComponent,
    DashboardExhibitsComponent,
    DashboardEventsComponent,
    BookingsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    CommonModule,
    ReactiveFormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
