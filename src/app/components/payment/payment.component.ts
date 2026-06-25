import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-payment',
  imports: [],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css',
})
export class PaymentComponent {

  private userService = inject(UserService);

  loading = false;

  async pay() {
    this.loading = true;

    try {
      const res = await this.userService.createCheckoutSession();

      window.location.href = res.url;

    } catch (err) {
      console.error(err);
    } finally {
      this.loading = false;
    }
  }
}