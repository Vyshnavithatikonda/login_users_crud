import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  BehaviorSubject,
  combineLatest,
  Observable,
  map,
  shareReplay
} from 'rxjs';
import { TreeDataService } from './tree-data.service';

export interface User {
  id: string;
  name: string;
  description: string;
  type: string;
  parentGroupId: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsersDataService {

  private users$ = new BehaviorSubject<User[]>([]);
  private selectedGroupId$ = new BehaviorSubject<string>('all');
  private loading$ = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    private treeService: TreeDataService
  ) {
    this.loadUsers();
  }

  private loadUsers(): void {
    this.loading$.next(true);

    this.http
      .get<User[]>('http://localhost:3000/users')
      .subscribe(users => {
        this.users$.next(users);
        this.loading$.next(false);
      });
  }

  getLoading(): Observable<boolean> {
    return this.loading$.asObservable();
  }

  selectGroup(groupId: string): void {
    this.selectedGroupId$.next(groupId || 'all');
  }

  getSelectedGroupId(): string {
    return this.selectedGroupId$.value;
  }

  getFilteredUsers(): Observable<User[]> {
    return combineLatest([
      this.users$,
      this.selectedGroupId$,
      this.treeService.getTree()
    ]).pipe(
      map(([users, selectedId, tree]) => {

        if (selectedId === 'all') {
          return users;
        }

        const findNode = (nodes: any[]): any => {
          for (const n of nodes) {
            if (n.id === selectedId) return n;
            if (n.children) {
              const found = findNode(n.children);
              if (found) return found;
            }
          }
          return null;
        };

        const node = findNode(tree);

        if (!node?.children?.length) {
          return users.filter(u => u.parentGroupId === selectedId);
        }

        const collect = (n: any): string[] =>
          n.children
            ? n.children.flatMap((c: any) => collect(c))
            : [n.id];

        const ids = collect(node);

        return users.filter(u => ids.includes(u.parentGroupId));
      })
    );
  }

  addUser(user: User): void {
    this.users$.next([...this.users$.value, user]);
  }

  updateUser(updated: User): void {
    this.users$.next(
      this.users$.value.map(u => u.id === updated.id ? updated : u)
    );
  }

  deleteUser(id: string): void {
    this.users$.next(
      this.users$.value.filter(u => u.id !== id)
    );
  }
}
