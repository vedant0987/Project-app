import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],  // must import RouterModule for router-outlet
  templateUrl: './app.component.html',  // point to external HTML
})
export class AppComponent {}
