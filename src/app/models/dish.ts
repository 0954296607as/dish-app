export class Dish {
  constructor(
    public id: number,
    public name: string,
    public description: string,
    public categoryId: number
  ) { }

  public static createFromArray(data: any[]): Dish[] {
    return data.map(item =>
      this.createFromObject(item))
      .filter(item => item !== null) as Dish[];
  }

  public static createFromObject(data: any): Dish | null {
    if (!data) {
      return null;
    }

    return new Dish(
      data.id ?? 0,
      data.name ?? '',
      data.description ?? '',
      data.categoryId ?? 0
    );
  }
}
