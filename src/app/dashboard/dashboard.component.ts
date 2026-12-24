import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Sport } from "../sport";
import { SportService } from "../sport.service";

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  sports: Sport[] = [];

  constructor(private sportService:SportService) { }


  ngOnInit() {
    this.getSports();
  }

  getSports():void {
    this.sportService.getSports().subscribe(sports => this.sports = sports.slice(1,5))
  }

}
