import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { AdminComponent } from './app/admin/admin';

bootstrapApplication(AdminComponent, {
  providers: [provideHttpClient()]
})
.catch(err => console.error(err));