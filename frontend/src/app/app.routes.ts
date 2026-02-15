import { Routes } from '@angular/router';
import { PricingList } from './components/pricing-list/pricing-list';
import { PricingUpload } from './components/pricing-upload/pricing-upload';
import { PricingEdit } from './components/pricing-edit/pricing-edit';

export const routes: Routes = [
    { path: '', redirectTo: 'pricing', pathMatch: 'full' },
    { path: 'pricing', component: PricingList },
    { path: 'upload', component: PricingUpload },
    { path: 'edit/:id', component: PricingEdit },
];
