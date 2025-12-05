import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-prueba",
  standalone: true,
  imports: [],
  templateUrl: "./prueba.component.html",
  styleUrls: ["./prueba.component.css"],
})
export class PruebaComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {
    console.log("Prueba funciona");
  }
}
