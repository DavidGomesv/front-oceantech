import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero.component';
import { AboutComponent } from '../../components/about/about.component';
import { PillarsComponent } from '../../components/pillars/pillars.component';
import { ServicesComponent } from '../../components/services/services.component';
import { DifferentialsComponent } from '../../components/differentials/differentials.component';
import { ProjectsComponent } from '../../components/projects/projects.component';
import { PartnersComponent } from '../../components/partners/partners.component';
import { ClientsComponent } from '../../components/clients/clients.component';
import { ContactComponent } from '../../components/contact/contact.component';
import { CtaComponent } from '../../components/cta/cta.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    AboutComponent,
    PillarsComponent,
    ServicesComponent,
    DifferentialsComponent,
    ProjectsComponent,
    PartnersComponent,
    ClientsComponent,
    ContactComponent,
    CtaComponent
  ],
  template: `
    <app-hero></app-hero>
    <app-about></app-about>
    <app-pillars></app-pillars>
    <app-services></app-services>
    <app-differentials></app-differentials>
    <app-projects></app-projects>
    <app-clients></app-clients>
    <app-cta></app-cta>
    <app-contact></app-contact>
  `
})

    // <app-partners></app-partners>
export class HomeComponent {}
