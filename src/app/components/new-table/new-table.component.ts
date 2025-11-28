import { Component, Input, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatSort, MatSortModule} from '@angular/material/sort';

@Component({
  selector: 'app-new-table',
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatPaginatorModule, MatSortModule],
  templateUrl: './new-table.component.html',
  styleUrl: './new-table.component.css',
})
export class NewTableComponent {

  @Input()DataForTable: any[];
  @Input()FieldsForTable: String[];
  @Input()Filter: boolean;
  @Input()DataFields: string[];

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  filterValue: string = '';
  dataSource: any;

  applyFilter(event: Event) {
    this.filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = this.filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }

  }

  ngAfterViewInit(): void {
    this.dataSource = new MatTableDataSource(this.DataForTable);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  
  ngOnChanges(): void {
    if (this.DataForTable) {
      this.dataSource.data = this.DataForTable;
      if (this.sort) {
        this.dataSource.sort = this.sort;
      }
    }
  }


  

}
