import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Personservice {
  
   private GRID_API =
    'http://localhost:8089/mvt/DCDesignDataServlet/displaydata';

  private FORM_API =
    'http://localhost:8089/mvt/Dcservice/form';

  constructor(private http: HttpClient) {}

  getPersons(): Observable<any> {
    return this.http.get(
      `${this.FORM_API}?name=person_detail_form&primary=&where=&isbulk=true`
    );
  }
 getPersonById(id: number): Observable<any> {
  return this.http.get(
    `${this.FORM_API}?name=person_detail_form&primary=&where=id=${id}&isbulk=false`
  );
}


  addPerson(body: any) {
    return this.http.post(this.FORM_API, {
      header: { name: 'person_detail_form', function: false },
      body
    });
  }

  updatePerson( body: any) {
    return this.http.put(this.FORM_API, {
      header: { name: 'person_detail_form', function: false },
      body:{
        id: body.id,
        name: body.name,
        email: body.email,
        phone: body.phone,
        address: body.address,
        role: body.role,
        department: body.department
      }
    });
  }

  deletePerson(id: number) {
    return this.http.delete(
      `${this.FORM_API}?name=person_detail_form&primary=${id}&where=&isdeleteall=false`
    );
  }
}
