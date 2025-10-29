export class Category {
  constructor(
    public id: number,
    public name: string
  ) { }

  public static createFromArray(data: any[]): Category[] {
    return data.map(item =>
      this.createFromObject(item))
      .filter(item => item !== null) as Category[];
  }

  public static createFromObject(data: any): Category | null {
    if (!data) {
      return null;
    }

    return new Category(data.id ?? 0, data.name ?? '');
  }
}