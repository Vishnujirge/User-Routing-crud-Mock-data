import { Injectable } from '@angular/core';
import { Iusers } from '../model/users';
import { userDetails } from '../const/users';
import { Observable } from 'rxjs/internal/Observable';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  usersArr: Array<Iusers> = userDetails;

  constructor() {}

 fetchUserById(id : string) :Observable<Iusers>{

    let user1 = this.usersArr.find(u =>u.userId === id)!
    return of(user1)
  }
  fetchUsers(): Observable<Iusers[]> {
    return of(this.usersArr);
  }
}
