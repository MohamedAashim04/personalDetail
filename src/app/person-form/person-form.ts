import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Personservice } from '../person/services/personservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-person-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './person-form.html',
  styleUrl: './person-form.css',
})
export class PersonForm {


   person: any = {};
  id!: number;

  constructor(
    private service: Personservice,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    if (this.id) {
      this.loadById(this.id);
    }
  }

  loadById(id: number) {
    this.service.getPersonById(id).subscribe({
      next: (res) => {
        console.log('EDIT RESPONSE ', res);

        const row = res.datavalue?.find((x: any) => x.id === id);

        if (!row) return;

        this.person = {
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
        };
      },
      error: (err) => {
        console.error('Edit load failed', err);
      }
    });
  }

  save() {

  const payload = {
    id: this.person.id,
    name: this.person.name,
    email: this.person.email,
    phone: this.person.phone,
    address:
      this.person.address_line1 +
      ' $ ' +
      this.person.street +
      ' $ ' +
      this.person.city +
      ' $ ' +
      this.person.state,
    role: this.person.role,
    department: this.person.department
  };

  if (this.person.id) {
    this.service.updatePerson(payload).subscribe(() => {
      alert('Updated');
      this.router.navigate(['/person']);
    });
  } else {
    if(!payload.name||!payload.email||!payload.phone||!payload.role||!payload.department){
      alert('invalid inputs');
    }else{
    this.service.addPerson(payload).subscribe(() => {
      alert('Inserted');
      this.router.navigate(['/person']);
    });
  }}
}

  clear() {
    this.person = {};
  }
}

//   @Input() person: any = {};
//   @Output() refresh = new EventEmitter<void>();

//   constructor(private service: Personservice,
//               private route: ActivatedRoute,
//               private router: Router
//   ) {}

//   ngOnInit() {
//     this.loadById();
//   }

//   loadById() {
//     this.service.getPersonById(this.person.id).subscribe({
//     next: (res) => {
//       console.log(res,'zz');
//       const data = res.datavalue;
//  this.person = data.map((row: any) => ({          
//           id: row.id,
//           name: row.name,
//           email: row.email,  
//           phone: row.phone,
//           address_line1: row.address_line1,
//           street: row.street,
//           city: row.city,
//           state: row.state,
//           role: row.role,
//           department: row.department
//         }))
//       console.log(this.person,'person');
//       },
      
//     error: (err) => {
//       console.log('Error fetching persons:', err);
//     }});
//   }

  // save() {

  //   // const payload = { 
  //   //   id : this.person.id,
  //   //   name: this.person.name,
  //   //   email: this.person.email,  
  //   //   phone: this.person.phone,
  //   //   address: this.person.address_line1 + ' $ ' + this.person.street + ' $ ' + this.person.city + ' $ ' + this.person.state,
  //   //   role: this.person.role,
  //   //   department: this.person.department 
  //   // };
  //   if (this.person.id) {
  //     this.service.updatePerson(this.person.id).subscribe(() => {
  //       alert('Updated');
  //       this.refresh.emit();
  //       this.person = {};
  //     });
  //   } else {
  //     this.service.addPerson(this.person).subscribe(() => {
  //       alert('Inserted');
  //       this.refresh.emit();
  //       this.person = {};
  //       this.router.navigate(['/']);

  //     });
  //   }
  // }