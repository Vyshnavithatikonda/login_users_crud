import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserTreeComponent } from '../components/user-tree/user-tree.component';
import { UserTableComponent } from '../components/user-table/user-table.component';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [
    CommonModule,
    UserTreeComponent,
    UserTableComponent
  ],
  templateUrl: './users-page.component.html',
  styleUrls: ['./users-page.component.css']
})
export class UsersPageComponent {}
