import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MessagesComponent } from './messages.component';
import { OwnerService } from 'src/app/core/owner.service';

describe('MessagesComponent', () => {
  let component: MessagesComponent;
  let fixture: ComponentFixture<MessagesComponent>;
  let ownerServiceSpy: jasmine.SpyObj<OwnerService>;

  beforeEach(async () => {
    ownerServiceSpy = jasmine.createSpyObj('OwnerService', ['getOwnerConversations']);

    await TestBed.configureTestingModule({
      declarations: [MessagesComponent],
      providers: [{ provide: OwnerService, useValue: ownerServiceSpy }]
    }).compileComponents();

    fixture = TestBed.createComponent(MessagesComponent);
    component = fixture.componentInstance;

    spyOn(localStorage, 'getItem').and.returnValue('1'); // mock user id
  });

  it('should load conversations on init', () => {
    const mockConversations = [{ senderId: 2, propertyId: 10, content: 'Hello' }];
    ownerServiceSpy.getOwnerConversations.and.returnValue(of(mockConversations));

    component.ngOnInit();

    expect(ownerServiceSpy.getOwnerConversations).toHaveBeenCalledWith(1);
    expect(component.conversations).toEqual(mockConversations);
  });

  it('should set selected user and property on selecting conversation', () => {
    const convo = { senderId: 5, propertyId: 20, content: 'Test message' };

    component.selectConversation(convo);

    expect(component.selectedUserId).toBe(5);
    expect(component.selectedPropertyId).toBe(20);
  });
});
