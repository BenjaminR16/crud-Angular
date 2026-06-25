import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { ProfileComponent } from './components/profile/profile.component';
import { PaymentComponent } from './components/payment/payment.component';
import { SuccessComponent } from './components/success/success.component';
import { CancelComponent } from './components/cancel/cancel.component';

export const routes: Routes = [
    {
        path: '',
        children: [
            {
                path: 'login',
                component: LoginComponent
            },
            {
                path: 'profile',
                component: ProfileComponent
            },
            {
                path: 'pagos',
                component: PaymentComponent
            },
            {
                path: 'success',
                component: SuccessComponent,
            },
            {
                path: 'cancel',
                component: CancelComponent,
            },
            {
                path: '**',
                redirectTo: 'login',
            },
        ]
    }
];
