import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AgGridTestPage } from './ag-grid-test-page/ag-grid-test-page';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AgGridTestPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ag-grid-project');
}
