import { HttpClientModule } from '@angular/common/http';
...
@NgModule({
declarations: [AppComponent],
imports: [
BrowserModule,
IonicModule.forRoot(),
AppRoutingModule,
HttpClientModule
],
bootstrap: [AppComponent]
})
export class AppModule {}
