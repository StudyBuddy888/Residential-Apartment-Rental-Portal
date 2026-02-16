import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";

@Injectable({ providedIn: "root" })
export class ApiService {
  private baseUrl = "http://localhost:5000/api";

  constructor(private http: HttpClient) {}

  private authHeaders(): HttpHeaders {
    const token = localStorage.getItem("token");
    return new HttpHeaders({ Authorization: `Bearer ${token || ""}` });
  }

  register(payload: { full_name: string; email: string; password: string }) {
    return this.http.post(`${this.baseUrl}/auth/register`, payload);
  }

  login(payload: { email: string; password: string }) {
    return this.http.post(`${this.baseUrl}/auth/login`, payload);
  }

  getUnits(status?: string) {
    const suffix = status ? `?status=${status}` : "";
    return this.http.get<any[]>(`${this.baseUrl}/units${suffix}`);
  }

  getAmenities() {
    return this.http.get<any[]>(`${this.baseUrl}/amenities`);
  }

  createBooking(payload: { unit_id: number; message?: string }) {
    return this.http.post(`${this.baseUrl}/bookings`, payload, { headers: this.authHeaders() });
  }

  myBookings() {
    return this.http.get<any[]>(`${this.baseUrl}/bookings/me`, { headers: this.authHeaders() });
  }

  adminUnits() {
    return this.http.get<any[]>(`${this.baseUrl}/admin/units`, { headers: this.authHeaders() });
  }

  adminAmenities() {
    return this.http.get<any[]>(`${this.baseUrl}/admin/amenities`, { headers: this.authHeaders() });
  }

  adminBookings() {
    return this.http.get<any[]>(`${this.baseUrl}/admin/bookings`, { headers: this.authHeaders() });
  }

  adminTowers() {
    return this.http.get<any[]>(`${this.baseUrl}/admin/towers`, { headers: this.authHeaders() });
  }

  createTower(payload: { name: string; address: string }) {
    return this.http.post(`${this.baseUrl}/admin/towers`, payload, { headers: this.authHeaders() });
  }

  adminTenants() {
    return this.http.get<any[]>(`${this.baseUrl}/admin/tenants`, { headers: this.authHeaders() });
  }

  adminUpdateBooking(bookingId: number, status: "approved" | "declined") {
    return this.http.patch(`${this.baseUrl}/admin/bookings/${bookingId}`, { status }, { headers: this.authHeaders() });
  }

  occupancyReport() {
    return this.http.get<any>(`${this.baseUrl}/admin/reports/occupancy`, { headers: this.authHeaders() });
  }

  paymentReport() {
    return this.http.get<any>(`${this.baseUrl}/admin/reports/payments/mock`, { headers: this.authHeaders() });
  }
}
