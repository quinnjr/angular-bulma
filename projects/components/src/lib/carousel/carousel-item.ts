let nextId = 0;

export class BulmaCarouselItem {
  /**
   * ID of the CarouselItem.
   * Defaults to an ID that is unique within the page.
   *
   * @type {string}
   * @memberof CarouselItem
   */
  public id = `bu-carousel-item-${nextId++}`;

  /**
   * Image source value of the CarouselItem/
   *
   * @type {string}
   * @memberof CarouselItem
   */
  public src = '';

  /**
   * Optional caption to include with the CarouselItem.
   *
   * @type {string}
   * @memberof CarouselItem
   */
  public caption?: string;
}
