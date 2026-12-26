// B-2 : interface Auto (créée avec : ng g interface auto)
// Les champs correspondent exactement au fichier auto-list.txt du prof
export interface Auto {
  id: number;
  brand: string;        // marque
  model: string;        // modèle
  price: number;        // prix (DNT)
  power: number;        // puissance (CV)
  photo: string;        // nom de l'image dans public/photos
  availability: number; // nombre d'unités disponibles
  description: string;
}
