import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class AdminComponent implements OnInit {

  api = "http://localhost:8080/admins";

  admins: any[] = [];

  admin = {
    id: null,
    name: '',
    email: '',
    phone: '',
    role: ''
  };

  isEdit = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getAdmins();
  }

  // ✅ GET ALL
  getAdmins() {
    this.http.get<any[]>(this.api).subscribe(data => {
      this.admins = data;
    });
  }

  // ✅ ADD OR UPDATE
  saveAdmin() {
    if (this.isEdit && this.admin.id) {
      this.http.put(`${this.api}/${this.admin.id}`, this.admin)
        .subscribe(() => {
          this.getAdmins();
          this.resetForm();
        });
    } else {
      this.http.post(this.api, this.admin)
        .subscribe(() => {
          this.getAdmins();
          this.resetForm();
        });
    }
  }

  // ✅ EDIT
  editAdmin(a: any) {
    this.admin = { ...a };
    this.isEdit = true;
  }

  // ✅ DELETE
  deleteAdmin(id: number) {
  if (confirm("Are you sure you want to delete this admin?")) {
    this.http.delete(`${this.api}/${id}`)
      .subscribe(() => {
        this.getAdmins();
      });
  }

  }

  // ✅ RESET
  resetForm() {
    this.admin = {
      id: null,
      name: '',
      email: '',
      phone: '',
      role: ''
    };
    this.isEdit = false;
  }
}