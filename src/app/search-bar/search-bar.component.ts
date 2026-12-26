import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auto } from '../auto';

// A-3 : composant search-bar (ng g c search-bar)
@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],   // CommonModule -> *ngFor ; FormsModule -> [(ngModel)]
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {
  // C-2 : @Input -> reçoit la liste autoList envoyée par le père (AppComponent)
  @Input() autos: Auto[] = [];

  // D-1 : @Output -> événement pour envoyer la voiture choisie au père
  @Output() selectAutoEvent = new EventEmitter<Auto>();

  brand: string = '';          // texte saisi dans la zone de recherche
  resultList: Auto[] = [];     // modèles trouvés pour la marque saisie
  searched = false;            // devient true après une recherche (pour le message "No car found")
  brands = ['Alfa Romeo', 'Audi', 'BMW', 'Jaguar', 'Land Rover', 'Mercedes Benz']; // raccourcis

  // C-3 : recherche des voitures de la marque saisie
  searchAutoList(brand: string): void {
    const b = brand.trim().toLowerCase();
    this.searched = b !== '';
    if (b === '') {            // zone vide -> on n'affiche rien
      this.resultList = [];
      return;
    }
    // includes : "mercedes" trouve aussi "Mercedes Benz", "land" trouve "Land Rover"
    this.resultList = this.autos.filter(a => a.brand.toLowerCase().includes(b));
  }

  // D-2 : émet la voiture sélectionnée vers le composant parent
  selectedAuto(auto: Auto): void {
    this.selectAutoEvent.emit(auto);
  }
}
