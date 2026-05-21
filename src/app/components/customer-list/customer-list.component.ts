import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService, Customer } from '../../services/api.service';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.css']
})
export class CustomerListComponent implements OnInit {

  customers: Customer[] = [];

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.apiService.getAllCustomers().subscribe(data => {
      this.customers = data;
    });
  }

  addCustomer(): void {
    this.router.navigate(['/customers/new']);
  }

  viewPolicies(customerId: number): void {
    this.router.navigate(['/policies'], { queryParams: { customerId } });
  }

  deleteCustomer(id: number): void {
    if (confirm('Are you sure you want to delete this customer?')) {
      this.apiService.deleteCustomer(id).subscribe(() => {
        this.loadCustomers();
      });
    }
  }
}
