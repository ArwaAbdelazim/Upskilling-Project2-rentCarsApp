import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadFooterComponent } from './download-footer.component';

describe('DownloadFooterComponent', () => {
  let component: DownloadFooterComponent;
  let fixture: ComponentFixture<DownloadFooterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DownloadFooterComponent]
    });
    fixture = TestBed.createComponent(DownloadFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
