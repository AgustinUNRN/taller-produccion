

class Page {
  size: number = 30;
  totalElements: number = 20;
  totalPages: number = 0;
  number: number = 0;
  first: boolean = true;
  last: boolean = true;
  empty: boolean = true;
}

export class PageRequest {
  content: any [] = [];
  page: Page = new Page();
}
