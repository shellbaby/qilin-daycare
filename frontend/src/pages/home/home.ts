import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-home-page',
    templateUrl: 'home.html',
    styleUrl: 'home.scss',
    imports: [RouterOutlet],
})
export class HomePage {}
