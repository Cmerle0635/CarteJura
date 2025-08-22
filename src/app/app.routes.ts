import { Routes } from '@angular/router';
import { CarteJuraComponent } from './components/carte-jura/carte-jura.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { CarteOsComponent } from './components/carte-os/carte-os.component';

export const routes: Routes = [
    {path: '', component: LandingPageComponent},
    {path: 'carte-jura', component: CarteJuraComponent},
    {path: 'carte-os', component: CarteOsComponent},
];
