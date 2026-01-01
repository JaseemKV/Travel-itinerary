import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {

  selectedCountry: string = '';

  countries: string[] = ['India', 'Dubai', 'France'];

  itineraries = [
    { country: 'India', place: 'Goa', food: 'Seafood & Local', sports: 'Water Sports', hotel: 'Taj Resort', flight: 'Round Trip Included', cost: 25000, selected:false },
    { country: 'India', place: 'Manali', food: 'North Indian', sports: 'Skiing & Trekking', hotel: 'SnowPeak Resort', flight: 'Not Included', cost: 18000, selected:false },
    { country: 'Dubai', place: 'Dubai City Tour', food: 'Arabic + Indian Mix', sports: 'Desert Safari', hotel: 'Burj View Hotel', flight: 'Included', cost: 65000, selected:false },
    { country: 'France', place: 'Paris', food: 'French Cuisine', sports: 'City Tour & Cruise', hotel: 'Eiffel View Hotel', flight: 'Included', cost: 90000, selected:false },
  ];

  displayedItineraries: any[] = [];

  loadPackages() {
    this.displayedItineraries = this.itineraries.filter(i => i.country === this.selectedCountry);
  }

  addToCart(item:any){
    const cart=JSON.parse(localStorage.getItem('cart')||'[]');
    cart.push(item);
    localStorage.setItem('cart',JSON.stringify(cart));
    alert("Added to Cart!");
  }

  compareSelected(){
    const selected=this.displayedItineraries.filter(i=>i.selected);

    if(selected.length<2) return alert("Select at least 2 packages");
    if(selected.length>2) return alert("Only 2 allowed");

    localStorage.setItem("compare",JSON.stringify(selected));
    window.location.href="/compare";
  }
}
