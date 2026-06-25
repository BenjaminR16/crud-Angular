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
  ngOnInit(): void {
    const token = localStorage.getItem("token")
    if (!token) {
      this.router.navigate(["/login"])
      return
    }

    const decode = jwtDecode<{ nombre: string; email: string; id: number }>(token)
    this.nombre.set(decode.nombre)
    console.log(this.nombre())
    this.email.set(decode.email)
    this.id.set(decode.id)
  }

}
