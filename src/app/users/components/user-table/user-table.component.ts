import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { ScrollingModule } from '@angular/cdk/scrolling';

import { UsersDataService, User } from '../../services/users-data.service';
import { UserDialogComponent } from '../user-dialog/user-dialog.component';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [
    CommonModule,
    MatCheckboxModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInputModule,
    ScrollingModule
  ],
  templateUrl: './user-table.component.html',
  styleUrls: ['./user-table.component.css']
})
export class UserTableComponent implements OnInit {

  /** Raw users from service */
  users: User[] = [];

  /** Search text */
  filterText = '';

  /** Loading observable */
  loading$ = this.usersService.getLoading();

  constructor(
    private usersService: UsersDataService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.usersService.getFilteredUsers().subscribe(data => {
      this.users = data;
    });
  }

  // 🔍 SEARCH HANDLER
  applyFilter(event: Event): void {
    this.filterText = (event.target as HTMLInputElement)
      .value
      .toLowerCase();
  }

  // ✅ THIS WAS MISSING — NOW FIXED
  filteredUsers(): User[] {
    if (!this.filterText) {
      return this.users;
    }

    return this.users.filter(u =>
      u.id.toLowerCase().includes(this.filterText) ||
      u.name.toLowerCase().includes(this.filterText) ||
      u.type.toLowerCase().includes(this.filterText) ||
      u.description.toLowerCase().includes(this.filterText)
    );
  }

  // ➕ ADD USER
  add(): void {
    const selectedGroupId = this.usersService.getSelectedGroupId();
    const safeGroupId =
      selectedGroupId && selectedGroupId !== 'all'
        ? selectedGroupId
        : 'sub_ne_1';

    const dialogRef = this.dialog.open(UserDialogComponent, {
      data: {
        user: {
          id: '',
          name: '',
          type: '',
          description: '',
          parentGroupId: safeGroupId
        }
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.usersService.addUser(result);
      }
    });
  }

  // ✏️ EDIT USER
  edit(user: User): void {
    const dialogRef = this.dialog.open(UserDialogComponent, {
      data: { user }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.usersService.updateUser(result);
      }
    });
  }

  // 🗑 DELETE USER
  delete(id: string): void {
    this.usersService.deleteUser(id);
  }
}
