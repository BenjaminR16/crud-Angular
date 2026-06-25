import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import axios from 'axios';

@Injectable({
    providedIn: 'root',
})
export class AxiosService {
    private router = inject(Router)

    api = axios.create({
        baseURL: "http://localhost:3000"
    });



    interceptor() {
        this.api.interceptors.request.use(
            (config) => {
                const token = localStorage.getItem("token");
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error)
            }


        )

        this.api.interceptors.response.use(
            (response) => {
                return response
            },
            (error) => {
                if (error.response && error.response.status === 401) {
                    console.warn("Token inválido o expirado. Redirigiendo al login...")
                    localStorage.removeItem("token")
                    this.router.navigate(['/login'])
                }

                return Promise.reject(error)
            }
        )

    }


}
