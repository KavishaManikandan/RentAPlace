import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MessageService, MessageDto } from './messages.service';

describe('MessageService', () => {
  let service: MessageService;
  let httpMock: HttpTestingController;
  const api = 'http://localhost:5258/api/messages';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MessageService]
    });

    service = TestBed.inject(MessageService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensures no pending requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch a message thread', () => {
    const mockMessages: MessageDto[] = [
      {
        messageId: 1,
        propertyId: 10,
        senderId: 2,
        recipientId: 3,
        content: 'Hello!',
        createdAt: '2025-09-07T10:00:00Z',
        isRead: false
      },
      {
        messageId: 2,
        propertyId: 10,
        senderId: 3,
        recipientId: 2,
        content: 'Hi!',
        createdAt: '2025-09-07T10:05:00Z',
        isRead: true
      }
    ];

    service.getThread(10, 3).subscribe((messages:any) => {
      expect(messages.length).toBe(2);
      expect(messages[0].content).toBe('Hello!');
    });

    const req = httpMock.expectOne(`${api}/thread?propertyId=10&otherUserId=3`);
    expect(req.request.method).toBe('GET');
    req.flush(mockMessages);
  });

  it('should send a new message', () => {
    const newMessage: MessageDto = {
      messageId: 99,
      propertyId: 10,
      senderId: 2,
      recipientId: 3,
      content: 'Test message',
      createdAt: '2025-09-07T12:00:00Z',
      isRead: false
    };

    service.send(10, 3, 'Test message').subscribe((msg) => {
      expect(msg).toEqual(newMessage);
      expect(msg.content).toBe('Test message');
    });

    const req = httpMock.expectOne(api);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      propertyId: 10,
      recipientId: 3,
      content: 'Test message'
    });

    req.flush(newMessage);
  });
});
