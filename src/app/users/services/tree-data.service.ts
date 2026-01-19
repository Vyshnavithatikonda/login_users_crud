import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';

export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
}

@Injectable({
  providedIn: 'root'
})
export class TreeDataService {

  /** Cache tree data for all subscribers */
  private tree$!: Observable<TreeNode[]>;

  constructor(private http: HttpClient) {}

  /**
   * Load tree ONCE and replay to all subscribers
   * This is critical for performance + correctness
   */
  getTree(): Observable<TreeNode[]> {
    if (!this.tree$) {
      this.tree$ = this.http
        .get<TreeNode[]>('assets/data/tree.json')
        .pipe(
          // 👇 ensures one HTTP call, many subscribers
          shareReplay(1)
        );
    }

    return this.tree$;
  }
}
