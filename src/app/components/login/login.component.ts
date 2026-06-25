import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  protected userService = inject(UserService);
  protected router = inject(Router);

  remember = false;
  error = signal('');
  loading = false;

  formulario = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
    remember: new FormControl(false)
  });

  setLoading(state: boolean) {
    this.loading = state;

    if (state) {
      this.formulario.disable();
    } else {
      this.formulario.enable();
    }
  }

  async onSubmit(): Promise<void> {
    const email = this.formulario.value.email ?? '';
    const password = this.formulario.value.password ?? '';

    if (!email.trim() || !password.trim()) {
      this.error.set('Por favor completa todos los campos.');
      return;
    }

    this.setLoading(true)
    this.error.set('');

    try {
      const response = await this.userService.loginService(email, password);
      console.log('Respuesta del login:', response);
      console.log('usuario', response.user?.nombre);

      if (response.token) {
        localStorage.setItem('token', response.token);

        if (this.remember) {
          localStorage.setItem('email', email);
        }
        this.router.navigate(['/profile']);
      } else {
        this.error.set('No se recibió token del servidor.')
      }
    } catch (err: any) {
      console.log(err);
      this.error.set(err?.error?.message || 'Error en el login');
    } finally {
      this.setLoading(false)
    }
  }
}