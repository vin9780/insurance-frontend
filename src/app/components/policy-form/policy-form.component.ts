import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService, Policy } from '../../services/api.service';

@Component({
  selector: 'app-policy-form',
  templateUrl: './policy-form.component.html',
  styleUrls: ['./policy-form.component.css']
})
export class PolicyFormComponent implements OnInit {

  customerId: number = 0;

  policy: Policy = {
    policyNumber: '',
    policyType: 'HEALTH',
    status: 'ACTIVE',
    startDate: '',
    endDate: ''
  };

  constructor(
    private apiService: ApiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.customerId = this.route.snapshot.params['customerId'];
  }

  savePolicy(): void {
    this.apiService.createPolicy(this.customerId, this.policy).subscribe(() => {
      this.router.navigate(['/policies'], { queryParams: { customerId: this.customerId } });
    });
  }

  cancel(): void {
    this.router.navigate(['/policies'], { queryParams: { customerId: this.customerId } });
  }
}
