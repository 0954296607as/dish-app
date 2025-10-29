import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Category } from '../../models/category';
import { ContentService } from '../../services/content-service';

@Component({
  selector: 'app-content',
  standalone: true,
  providers: [ContentService],
  templateUrl: './content.html',
  styleUrl: './content.scss',
})
export class Content implements OnInit {

  public categories: Array<Category> = [];
  private categorySubsrcription!: Subscription;

  constructor(private contentService: ContentService) {

  }

  ngOnInit() {
    this.categorySubsrcription = this.contentService.getCategories()
      .subscribe((data: Category[]) => {
        this.categories = data;
      });
  }

  ngDestroy() {
    this.categorySubsrcription?.unsubscribe();
  }

  public onSort(event: any) {
    const selectedCategoryId = Number(event.target.value);
    console.log('Selected Category ID:', selectedCategoryId);
  }
}
