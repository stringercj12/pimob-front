import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';

interface Menu {
  title: string;
  label?: string;
  icon?: string;
  active: boolean;
  path: string;
}

const MENU: Menu[] = [
  {
    title: 'home',
    icon: 'ph-squares-four',
    path: '/',
    active: false
  }
]

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {

  router = inject(Router);
  menu: WritableSignal<Menu[]> = signal(MENU);

  ngOnInit() {
    this.router.events.subscribe(() => {
      const currentPath = this.router.url;
      console.log('Current Path:', currentPath);
      this.menu.update(menus =>
        menus.map(menu => ({
          ...menu,
          active: menu.path === currentPath
        }))
      );
    });
  }
}
