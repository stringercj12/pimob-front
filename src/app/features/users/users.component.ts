import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {

  users = signal<Array<{ id: string; name: string, email: string, phone: string, role: string, avatarUrl?: string }>>([
    { id: '1', name: 'John Doe', email: 'john@example.com', phone: '(123) 456-7890', role: 'Admin', avatarUrl: '/assets/avatars/john-doe.jpg' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '(098) 765-4321', role: 'User', avatarUrl: '/assets/avatars/jane-smith.jpg' },
  ]);

  createUser() {
    this.users.set([...this.users(), { id: crypto.randomUUID(), name: 'New User', email: '', phone: '', role: 'User' }]);
    console.log("Creating a new user...");
  }
}
