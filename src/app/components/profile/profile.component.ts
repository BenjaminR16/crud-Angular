import { Component, inject, OnInit, signal } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router'
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})


export class ProfileComponent implements OnInit {
  protected userService = inject(UserService)
  protected router = inject(Router)

  nombre = signal<string>('')
  email = signal<string>('')
  id = signal<number>(0)

  // useEffect es igual que ngOnInit
  //ngOnInit esta palabra esta reservada
  async ngOnInit() {
    const token = localStorage.getItem("token")
    if (!token) {
      this.router.navigate(["/login"])
      return
    }

    try {

      const user = await this.userService.profileService()

      this.nombre.set(user.nombre)
      this.email.set(user.email)
      this.id.set(user.id)

    } catch {
      this.router.navigate(['/login'])
    }
  }

}
