import { Component } from "@angular/core";
import { PruebaComponent } from "./componentes/prueba/prueba.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [PruebaComponent],
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent {
  title = "prueba-app";
}
