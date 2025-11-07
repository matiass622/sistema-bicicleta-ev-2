import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarBicicletaComponent } from './registrar-bicicleta.component';

describe('RegistrarBicicletaComponent', () => {
  let component: RegistrarBicicletaComponent;
  let fixture: ComponentFixture<RegistrarBicicletaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarBicicletaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarBicicletaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
