import { Component } from '@angular/core';
import { Personservice } from '../person/services/personservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-person-grid',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './person-view-form.html',
  styleUrl: './person-view-form.css',
})
export class PersonGrid {

   persons: any[] = [];

  constructor(private service: Personservice,
              private router: Router
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getPersons().subscribe({
    next: (res) => {
      console.log(res,'zz');
      const data = res.datavalue;
 this.persons = data.map((row: any) => ({          
          id: row.id,
          name: row.name,
          email: row.email,  
          phone: row.phone,
          address_line1: row.address_line1,
          street: row.street,
          city: row.city,
          state: row.state,
          role: row.role,
          department: row.department
        }))
      console.log(this.persons,'persons');
      },
      
    error: (err) => {
      console.log('Error fetching persons:', err);
    }});
  }

edit(id: number) {
  this.router.navigate(['/person-form', id]);
  }
  addNew() {  
    this.router.navigate(['/person-form']);
  }

  delete(id: number) {
    if (confirm('Delete record?')) {
      this.service.deletePerson(id).subscribe(() =>
        this.load());
    }
  }
}
