/* eslint-disable no-underscore-dangle */

import {
  AfterContentInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ContentChildren,
  Directive,
  ElementRef,
  Input,
  QueryList,
  Renderer2,
  TemplateRef,
  ViewChild,
  ViewEncapsulation,
  HostBinding
} from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import merge from 'lodash.mergewith';

import { BulmaCarouselOptions } from './carousel-options';
import { BULMA_CAROUSEL_DEFAULT_OPTIONS } from './default-options';
import { BulmaCarouselItem } from './carousel-item';

/**
 * Marks an `<ng-template>` inside `<bu-carousel>` as one slide.
 */
@Directive({
  standalone: false,
  selector: 'ng-template[buCarouselSlide]'
})
export class BulmaCarouselSlideDirective {
  @Input() public id = new BulmaCarouselItem().id;

  constructor(public readonly templateRef: TemplateRef<unknown>) {}
}

@Component({
  standalone: false,
  selector: 'bu-carousel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  // host: {
  //   '(keydown.arrowLeft)': 'keyboard && arrowLeft()',
  //   '(keydown.arrowRight)': 'keyboard && arrowRight()',
  //   '(mouseenter)': 'mouseHover = true',
  //   '(mouseleave)': 'mouseHover = false',
  //   '(focusin)': 'focused = true',
  //   '(focusout)': 'focused = false',
  //   '[attr.aria-activedescendant]': `'slide-' + activeId`
  // },
  template: `
    <div
      class="carousel-indicators"
      [class.visually-hidden]="!showNavigationIndicators"
      role="tablist"
    >
      <button
        type="button"
        *ngFor="let slide of slides"
        [class.active]="slide.id === activeId"
        role="tab"
        [attr.aria-labelledby]="slide.id"
        [attr.aria-controls]="slide.id"
        [attr.aria-selected]="slide.id === activeId"
        (click)="focus(); select(slide.id)"
      ></button>
    </div>
    <div class="carousel-inner">
      <div
        *ngFor="let slide of slides; index as idx; count as c"
        class="carousel-item"
        [class.active]="slide.id === activeId"
        [id]="slide.id"
        role="tabpanel"
      >
        <span class="visually-hidden">Slide {{ idx + 1 }} of {{ c }}</span>
        <ng-template [ngTemplateOutlet]="slide.templateRef"></ng-template>
      </div>
    </div>
    <button
      class="carousel-control-prev"
      type="button"
      (click)="arrowLeft()"
      *ngIf="showNavigationArrows"
    >
      <span
        #sliderNavigationPrevious
        class="carousel-control-prev-icon"
        aria-hidden="true"
      ></span>
    </button>
    <button
      class="carousel-control-next"
      type="button"
      (click)="arrowRight()"
      *ngIf="showNavigationArrows"
    >
      <span
        #sliderNavigationNext
        class="carousel-control-next-icon"
        aria-hidden="true"
      ></span>
    </button>
  `,
  styleUrls: ['./carousel.component.scss']
})
export class BulmaCarouselComponent implements AfterContentInit, AfterViewInit {
  @HostBinding('class')
  public class = 'carousel slide';

  @HostBinding('style.display')
  public styleDisplay = 'block';

  @HostBinding('tabIndex')
  public tabIndex = 0;

  @Input() public keyboard = false;

  @Input() public interval = 500;

  @Input() public pauseOnFocus = true;

  @Input() public pauseOnHover = true;

  @Input() public wrap = true;

  @Input() public showNavigationArrows = true;

  @Input() public showNavigationIndicators = true;

  public pause = false;

  @ViewChild('sliderNavigationPrevious')
  public sliderNavigationPrevious?: ElementRef<HTMLElement>;

  @ViewChild('sliderNavigationNext')
  public sliderNavigationNext?: ElementRef<HTMLElement>;

  @ContentChildren(BulmaCarouselSlideDirective)
  public slides!: QueryList<BulmaCarouselSlideDirective>;

  public activeId?: string;

  public get options() {
    return this._options.value;
  }

  @Input()
  public set options(val: BulmaCarouselOptions) {
    // Merge into a new object, so the shared defaults stay as they are.
    this._options.next(merge({}, this._options.value, val));
  }

  private _options: BehaviorSubject<BulmaCarouselOptions> = new BehaviorSubject(
    BULMA_CAROUSEL_DEFAULT_OPTIONS
  );

  constructor(
    private readonly renderer: Renderer2,
    private readonly elementRef: ElementRef<HTMLElement>
  ) {}

  public ngAfterContentInit() {
    const slides = this.slides.toArray();
    const initial = slides[this.options.initialSlide ?? 0] ?? slides[0];
    this.activeId = initial?.id;
  }

  public ngAfterViewInit() {
    this.renderIcon(this.sliderNavigationPrevious, this.options.icons.previous);
    this.renderIcon(this.sliderNavigationNext, this.options.icons.next);
  }

  /** Moves the focus to the carousel, so the keyboard controls apply to it. */
  public focus() {
    this.elementRef.nativeElement.focus();
  }

  /** Shows the slide with the given ID; an unknown ID changes nothing. */
  public select(id: string) {
    if (this.slides.some((slide) => slide.id === id)) {
      this.activeId = id;
    }
  }

  /** Shows the previous slide. */
  public arrowLeft() {
    this.move(-1);
  }

  /** Shows the next slide. */
  public arrowRight() {
    this.move(1);
  }

  private move(step: 1 | -1) {
    const slides = this.slides.toArray();
    const target =
      slides.findIndex((slide) => slide.id === this.activeId) + step;
    const next = this.wrap
      ? slides[(target + slides.length) % slides.length]
      : slides[target];
    if (next) {
      this.activeId = next.id;
    }
  }

  private renderIcon(host: ElementRef<HTMLElement> | undefined, icon: string) {
    if (host) {
      this.renderer.setProperty(host.nativeElement, 'innerHTML', icon);
    }
  }
}
