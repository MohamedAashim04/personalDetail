import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Personservice } from '../person/services/personservice';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private router:Router,
              private ps:Personservice
  ){}

persons: any[] = [];


  userid:string='';
  password:string='';
  errormsg='';

//    ngOnInit() {
//     this.load();
//   }

//   load() {
//     this.ps.getPersons().subscribe({
//     next: (res) => {
//       console.log(res);
//       const data = res.datavalue;
//  this.persons = data.map((row: any) => ({          
         
//           name: row.name
//         }))
//       console.log(this.persons,'persons');
//       },
      
//     error: (err) => {
//       console.log('Error fetching persons:', err);
//     }});
//   }
  


  login(){

  //   const propertyname=this.persons.find(
  // pn => pn.name===this.userid
  // );
     
  //   const validID = propertyname.name;
  //   const validpassword = propertyname.name +'123';

  const validID='admin';
  const validpassword='cy1334';

    if(!this.userid || !this.password){
      this.errormsg = 'USER ID AND PASSWORD IS MUST REQUIRED';
      return
    }
    if(this.userid===validID && this.password===validpassword){
         alert('Welcome '+ this.userid);
         this.router.navigate(['/person']);
    }else{
      this.errormsg='INVALID CRIDENTIAL';
    }


  }

}
