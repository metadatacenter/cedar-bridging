import {CedarIconDirective} from './directives/cedar-icon.directive';
import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';
import {TranslatePipe} from '@ngx-translate/core';
import {DashboardComponent} from './pages/dashboard/dashboard.component';
import {MaterialModule} from '../../modules/material-module';
import {HeaderComponent} from "./components/header/header.component";
import { DoiRequesterComponent } from './components/doi-requester/doi-requester.component';
import { CancelComponent } from './components/cancel/cancel.component';
import { DoiSaverComponent } from './components/doi-saver/doi-saver.component';
import {ScrollIntoViewDirective} from './directives/scroll-into-view.directive';

@NgModule({
  imports: [
    CedarIconDirective,
    ScrollIntoViewDirective,
    CommonModule,
    RouterModule,
    TranslatePipe,
    MaterialModule,
  ],
  declarations: [
    DashboardComponent,
    HeaderComponent,
    DoiRequesterComponent,
    CancelComponent,
    DoiSaverComponent,
  ],
  exports: [
    CedarIconDirective,
    CommonModule,
    RouterModule,
    TranslatePipe,
    HeaderComponent,
    DoiRequesterComponent,
    CancelComponent,
    DoiSaverComponent,
  ],
})
export class SharedModule {
}
