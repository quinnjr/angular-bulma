import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BulmaCarouselModule } from '.';

import { BulmaCarouselComponent } from './carousel.component';

@Component({
  standalone: false,
  template: `
    <bu-carousel [wrap]="wrap">
      <ng-template buCarouselSlide id="one">One</ng-template>
      <ng-template buCarouselSlide id="two">Two</ng-template>
      <ng-template buCarouselSlide id="three">Three</ng-template>
    </bu-carousel>
  `
})
class HostComponent {
  public wrap = true;
}

describe('CarouselComponent', () => {
  let component: BulmaCarouselComponent;
  let fixture: ComponentFixture<BulmaCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BulmaCarouselModule],
      declarations: [BulmaCarouselComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BulmaCarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('CarouselComponent with slides', () => {
  let fixture: ComponentFixture<HostComponent>;

  const activeText = () =>
    (fixture.nativeElement as HTMLElement).querySelector(
      '.carousel-item.active'
    )?.textContent;

  const click = (selector: string) => {
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>(selector)
      ?.click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BulmaCarouselModule],
      declarations: [HostComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
  });

  it('should start on the first slide and move both ways, wrapping around', () => {
    fixture.detectChanges();
    expect(activeText()).toContain('One');
    click('.carousel-control-next');
    expect(activeText()).toContain('Two');
    click('.carousel-control-prev');
    click('.carousel-control-prev');
    expect(activeText()).toContain('Three');
  });

  it('should stop at the ends when wrap is off', () => {
    fixture.componentInstance.wrap = false;
    fixture.detectChanges();
    click('.carousel-control-prev');
    expect(activeText()).toContain('One');
  });

  it('should select a slide from its indicator', () => {
    fixture.detectChanges();
    click('.carousel-indicators button:last-child');
    expect(activeText()).toContain('Three');
  });
});
