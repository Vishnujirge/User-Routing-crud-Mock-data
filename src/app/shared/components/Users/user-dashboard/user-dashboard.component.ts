import { Component, OnInit } from '@angular/core';
import { Iusers } from 'src/app/shared/model/users';
import { UserService } from 'src/app/shared/service/user.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss'],
})
export class UserDashboardComponent implements OnInit {
  usersArr: Array<Iusers> = [];

  constructor(private _userSerivce: UserService) {}

  ngOnInit(): void {
    this._userSerivce.fetchUsers().subscribe({
      next: (data) => {
        this.usersArr = data;
      },
    });
  }
}
