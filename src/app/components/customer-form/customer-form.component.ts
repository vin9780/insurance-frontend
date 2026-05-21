import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService, Customer } from '../../services/api.service';

@Component({
  selector: 'app-customer-form',
  templateUrl: './customer-form.component.html',
  styleUrls: ['./customer-form.component.css']
})
export class CustomerFormComponent {

  customer: Customer = {
    name: '',
    email: '',
    phone: '',
    age: 0
  };

  constructor(private apiService: ApiService, private router: Router) {}

  saveCustomer(): void {
    this.apiService.createCustomer(this.customer).subscribe(() => {
      this.router.navigate(['/customers']);
    });
  }

  cancel(): void {
    this.router.navigate(['/customers']);
  }
}
