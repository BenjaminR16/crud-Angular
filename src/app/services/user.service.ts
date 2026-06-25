import { inject, Injectable } from '@angular/core';
import { AxiosService } from './axios.service';

@Injectable({
    providedIn: 'root',
})
export class UserService {
    private axios = inject(AxiosService)

    async loginService(email: string, password: string) {
        const playload = { email, password }
        try {
            const response = await this.axios.api.post(`/users/login`, playload);
            return response.data;
        } catch (e) {
            console.log('Error en login:', e);
            throw e;
        }
    }

    async profileService() {
        try {
            const token = localStorage.getItem("token")
            const response = await this.axios.api.post("/users/profile", {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

            return response.data;
        } catch (e) {
            console.log('Error en profile:', e);
            throw e;
        }
    }

    async createCheckoutSession() {
        try {
            const response = await this.axios.api.post('/create-checkout-session', {});
            return response.data;
        } catch (error) {
            console.error('Error Stripe:', error);
            throw error;
        }
    }
}
