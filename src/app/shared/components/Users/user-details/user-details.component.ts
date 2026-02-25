import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iusers } from 'src/app/shared/model/users';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';
import { UserService } from 'src/app/shared/service/user.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss'],
})
export class UserDetailsComponent implements OnInit {
  userId!: string;
  userObj!: Iusers;

  constructor(
    private _activeRout: ActivatedRoute,
    private _userService: UserService,
    private _matDialog: MatDialog,
    // private _routes : Router ,
    private _snackBar: SnackbarService,
  ) {}

  ngOnInit(): void {}

  getData() {
    this.userId = this._activeRout.snapshot.params['id'];

    if (this.userId) {
      this._userService.fetchUserById(this.userId).subscribe({
        next: (data) => {
          this.userObj = data;
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
}
