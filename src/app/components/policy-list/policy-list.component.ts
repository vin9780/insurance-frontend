import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService, Policy } from '../../services/api.service';

@Component({
  selector: 'app-policy-list',
  templateUrl: './policy-list.component.html',
  styleUrls: ['./policy-list.component.css']
})
export class PolicyListComponent implements OnInit {

  policies: Policy[] = [];
  customerId: number = 0;

  constructor(
    private apiService: ApiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.customerId = params['customerId'];
      if (this.customerId) {
        this.loadPoliciesByCustomer();
      } else {
        this.loadAllPolicies();
      }
    });
  }

  loadAllPolicies(): void {
    this.apiService.getAllPolicies().subscribe(data => {
      this.policies = data;
    });
  }

  loadPoliciesByCustomer(): void {
    this.apiService.getPoliciesByCustomer(this.customerId).subscribe(data => {
      this.policies = data;
    });
  }

  addPolicy(): void {
    this.router.navigate(['/policies/new', this.customerId]);
  }

  cancelPolicy(id: number): void {
    if (confirm('Cancel this policy?')) {
      this.apiService.updatePolicyStatus(id, 'CANCELLED').subscribe(() => {
        this.loadAllPolicies();
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/customers']);
  }
}
