import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NestedTreeControl } from '@angular/cdk/tree';
import { MatTreeNestedDataSource, MatTreeModule } from '@angular/material/tree';

import { TreeDataService, TreeNode } from '../../services/tree-data.service';
import { MatIconModule } from '@angular/material/icon';
import { UsersDataService } from '../../services/users-data.service';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-user-tree',
  standalone: true,
  imports: [
  CommonModule,
  MatTreeModule,
  MatIconModule,
  MatCheckboxModule
]
,
  templateUrl: './user-tree.component.html',
  styleUrls: ['./user-tree.component.css']
})

export class UserTreeComponent implements OnInit {
  @Output() nodeSelected = new EventEmitter<TreeNode>();

  treeControl = new NestedTreeControl<TreeNode>(node => node.children);
  dataSource = new MatTreeNestedDataSource<TreeNode>();

  constructor(
  private treeService: TreeDataService,
  private usersService: UsersDataService
) {}


  ngOnInit(): void {
  this.treeService.getTree().subscribe(data => {
    this.dataSource.data = data;

    // ✅ AUTO-SELECT "ALL" ON LOAD
    const allNode = data.find(node => node.id === 'all');
    if (allNode) {
      this.usersService.selectGroup(allNode.id);
    }
  });
}


  hasChild = (_: number, node: TreeNode) =>
    !!node.children && node.children.length > 0;

  selectNode(node: TreeNode): void {
  console.log('TREE CLICK:', node.id);
  this.usersService.selectGroup(node.id);
}

}
