import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Customer {
  id?: number;
  name: string;
  email: string;
  phone: string;
  age: number;
}

export interface Policy {
  id?: number;
  policyNumber: string;
  policyType: string;
  status: string;
  startDate: string;
  endDate: string;
  premium?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Customer APIs
  getAllCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers`);
  }

  getCustomerById(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.baseUrl}/customers/${id}`);
  }

  createCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(`${this.baseUrl}/customers`, customer);
  }

  updateCustomer(id: number, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/customers/${id}`, customer);
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/customers/${id}`);
  }

  // Policy APIs
  getAllPolicies(): Observable<Policy[]> {
    return this.http.get<Policy[]>(`${this.baseUrl}/policies`);
  }

  getPoliciesByCustomer(customerId: number): Observable<Policy[]> {
    return this.http.get<Policy[]>(`${this.baseUrl}/policies/customer/${customerId}`);
  }

  createPolicy(customerId: number, policy: Policy): Observable<Policy> {
    return this.http.post<Policy>(`${this.baseUrl}/policies/customer/${customerId}`, policy);
  }

  updatePolicyStatus(id: number, status: string): Observable<Policy> {
    return this.http.put<Policy>(`${this.baseUrl}/policies/${id}/status?status=${status}`, {});
  }

  deletePolicy(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/policies/${id}`);
  }
}
