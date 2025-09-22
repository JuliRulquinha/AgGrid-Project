import { Component } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule, ModuleRegistry, themeBalham } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);
import { ColDef } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css'

@Component({
  selector: 'app-ag-grid-test-page',
  imports: [AgGridAngular],
  templateUrl: './ag-grid-test-page.html',

})
export class AgGridTestPage {

  gridOptions = {
    theme: themeBalham
}

  rowData = [
    {make: "Tesla", model: "Model Y", price: 64950, electric: true},
    {make: "Ford", model: "F-Series", price: 33850, electric: false},
    {make: "Tesla", model: "Corolla", price: 29600, electric: false}
  ];

  colDefs: ColDef[] = [
    {field: "make"},
    {field: "model"},
    {field: "price"},
    {field: "electric"}
  ];
}
