import { Component, OnInit, inject} from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { CommonModule} from '@angular/common';
import { Observable, catchError, finalize, map, of, tap, timeout} from 'rxjs';
import { AccountService } from '../../services/account.service';
import { Department } from '../../models/department';
//import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [MatTableModule, CommonModule],
  templateUrl: './accounts.html',
  styleUrl: './accounts.css',
  providers: [AccountService],
})
export class Accounts implements OnInit {

    displayedColumns: string[] = ['Id', 'Name', 'Type', 'Code', 'Phone', 'Description', 'CreatedAt' ];
    //dataSource: any;
    //dataSource$!: Observable<Department[]>;
    
    //ds$ = of<Department[]>([]);
    loading = true;
    error: string | null = null;
    //
    private accountSvc = inject(AccountService);
    depts: Department[] = [];

    //constructor(private accountSvc: AccountService) {
      //}

    ngOnInit(): void {
      this.loadDepartments();
    }

    async loadDepartments() {
      await this.accountSvc.getAllDepartments().pipe(
        map((depts) => depts.slice(0, 100)) // Limit to first 100 items
      ).subscribe({
        next: (rsp) => {
          this.depts = rsp;
        },
        error: (err) => {
          this.error = err || 'An error occurred while fetching departments.';
        },
        complete: () => {
          this.loading = false;
        }
    });
    }
}

