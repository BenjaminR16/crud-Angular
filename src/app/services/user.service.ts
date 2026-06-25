import { inject, Injectable } from '@angular/core';
import { AxiosService } from './axios.service';

@Injectable({
    providedIn: 'root',
})
export class UserService {
    protected api = inject(AxiosService)

    loginService(email: string, password: string) {
        const playload = { email, password }
        return this.api.api.post(`/users/login`, playload)
            .then((response) => response.data)
            .catch(e => {
                console.log('Error en login:', e)
                throw e
            })
    }

    profileService(email: string) {
        const payload = { email }
        return this.api.api.post(`/users/profile`, payload)
            .then((response) => response.data)
            .catch(e => {
                console.log('Error en profile:', e)
                throw e
            })
    }
}
