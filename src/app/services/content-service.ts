import { map, Observable, of, timeout } from "rxjs";
import { Category } from "../models/category";
import { Dish } from "../models/dish";

export class ContentService {

  getCategories(): Observable<Array<Category>> {
    return of([
      { id: 1, name: 'Appetizers' },
      { id: 2, name: 'Main Courses' },
      { id: 3, name: 'Desserts' },
      { id: 4, name: 'Beverages' }
    ]).pipe(
      timeout(1000),
      map(data => Category.createFromArray(data))
    );
  }

  getDishesByCategory(categoryId: number): Observable<Array<Dish>> {
    const dishes: { [key: number]: Array<{ id: number, name: string, description: string, categoryId: number }> } = {
      1: [
        { id: 101, name: 'Bruschetta', description: 'Grilled bread with tomatoes and basil.', categoryId: 1 },
        { id: 102, name: 'Stuffed Mushrooms', description: 'Mushrooms filled with cheese and herbs.', categoryId: 1 }
      ],
      2: [
        { id: 201, name: 'Grilled Salmon', description: 'Salmon fillet with lemon butter sauce.', categoryId: 2 },
        { id: 202, name: 'Chicken Alfredo', description: 'Pasta with creamy Alfredo sauce and chicken', categoryId: 2 }
      ],
      3: [
        { id: 301, name: 'Tiramisu', description: 'Coffee-flavored Italian dessert.', categoryId: 3 },
        { id: 302, name: 'Cheesecake', description: 'Creamy cheesecake with a graham cracker crust.', categoryId: 3 }
      ],
      4: [
        { id: 401, name: 'Lemonade', description: 'Freshly squeezed lemonade.', categoryId: 4 },
        { id: 402, name: 'Iced Tea', description: 'Chilled black tea with lemon.', categoryId: 4 }
      ]
    };
    return of(dishes[categoryId] || []).pipe(
      timeout(1000),
      map(data => Dish.createFromArray(data))
    );
  }
}   