import { Component, Inject, OnInit, Signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonText, IonLabel, IonItem, IonSearchbar, IonButtons, IonButton, IonIcon, IonCard, IonCardContent, IonCardHeader, IonChip, IonToggle, IonGrid, IonRow, IonCol } from '@ionic/angular';
import { MenuService } from '../../services/menu.service';
import { Restaurant } from '../../models/restaurant.model';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { moonOutline, sunnyOutline, bicycleOutline, timeOutline, starOutline, locationOutline } from 'ionicons/icons';

// KATA · Sessions 1-2 (consulta la fitxa de la sessió)
//
// 1. Injecta el MenuService i guarda els restaurants en una propietat.
// 2. Mostra'ls a la plantilla amb @for dins d'una ion-list
//    (nom, tipus de cuina, valoració, temps d'entrega i cost d'enviament).
// 3. Mostra quants restaurants hi ha: «6 restaurants».
// 4. Afig una ion-searchbar amb [(ngModel)] que filtre per nom o per cuina.
//    Recorda: [(ngModel)] necessita FormsModule als imports del component.
// 5. Si cap restaurant coincideix, mostra un missatge amb @if / @else.
//
// No toques el MenuService: la pàgina només el fa servir.



@Component({
  selector: 'app-inici',
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonText, IonLabel, IonItem, IonSearchbar, IonButtons, IonButton, IonIcon, IonCard, IonCardContent, IonCardHeader, IonChip, IonToggle, IonGrid, IonRow, IonCol],
  templateUrl: './inici.page.html',
  styleUrl: './inici.page.scss',
})

export class IniciPage implements OnInit {

  darkMode: boolean = true;

  restaurants: Restaurant[] = []
  restaurantsSearched: Restaurant[] = []

  restaurantsCount: number = 0

  searchTerm: string = ''

  cuisines: string[] = []
  selectedCuisine: string | null = null;

  isOpen = false;

  constructor(private menuService: MenuService) {
    addIcons({
      'moon-outline': moonOutline,
      'sunny-outline': sunnyOutline,
      bicycleOutline,
      timeOutline,
      starOutline,
      locationOutline
    });
  }

  ngOnInit(): void {

    this.loadRestaurants();
    this.loadCuisines();

    this.restaurantsSearched = [...this.restaurants];
    this.restaurantsCount = this.restaurantsSearched.length;

    // Inicialitzar el tema fosc
    document.documentElement.classList.remove('ion-palette-light');
    document.documentElement.classList.add('ion-palette-dark');
  }

  loadRestaurants(): void { this.restaurants = this.menuService.getRestaurants() }

  loadCuisines(): void {
    this.cuisines = [...new Set(this.restaurants.map(r => r.cuisine))];
  }

selectCuisine(cuisine: string): void {
  // Si pulsas el que ya estaba seleccionado, se desmarca
  this.selectedCuisine = this.selectedCuisine === cuisine ? null : cuisine;
  this.searchRestaurant();
}

  searchRestaurant(): void {
  const term = this.searchTerm.toLowerCase().trim();

  this.restaurantsSearched = this.restaurants.filter(restaurant => {
    const matchesTerm =
      term === '' ||
      restaurant.name.toLowerCase().includes(term) ||
      restaurant.cuisine.toLowerCase().includes(term);

    const matchesOpen = !this.isOpen || restaurant.isOpen;

    const matchesCuisine =
      !this.selectedCuisine || restaurant.cuisine === this.selectedCuisine;

    return matchesTerm && matchesOpen && matchesCuisine;
  });

  this.restaurantsCount = this.restaurantsSearched.length;
}

  toggleTheme() {
    this.darkMode = !this.darkMode;

    document.documentElement.classList.toggle(
      'ion-palette-dark',
      this.darkMode
    );

    document.documentElement.classList.toggle(
      'ion-palette-light',
      !this.darkMode
    );
  }

}


