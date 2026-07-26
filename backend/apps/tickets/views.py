from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
import datetime

from .models import Ticket
from .serializers import TicketCreateSerializer, TicketUpdateSerializer
from apps.ai_engine.sentiment import analyze_sentiment
from apps.ai_engine.classifier import classify_category
from apps.ai_engine.reply_suggester import suggest_replies
from django.core.mail import send_mail
from django.conf import settings


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_ticket(request):
    serializer = TicketCreateSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    data = serializer.validated_data

    token_payload = request.auth.payload
    customer_email = token_payload.get('email')
    customer_username = token_payload.get('username', customer_email)

    # AI se sentiment detect karna (description ke basis par)
    detected_sentiment = analyze_sentiment(data['description'])

    # AI se category detect karna (title + description ke basis par)
    detected_category = classify_category(data['title'] + ' ' + data['description'])

    ticket = Ticket(
        title=data['title'],
        description=data['description'],
        category=detected_category,
        priority=data.get('priority', 'medium'),
        customer_email=customer_email,
        customer_username=customer_email,
        sentiment=detected_sentiment
    )
    ticket.save()

    # Customer ko confirmation email bhejo
    try:
        send_mail(
            subject=f'Ticket Created: {ticket.title}',
            message=(
                f'Hi,\n\n'
                f'Your support ticket has been created successfully.\n\n'
                f'Title: {ticket.title}\n'
                f'Priority: {ticket.priority}\n'
                f'Category: {ticket.category}\n'
                f'Status: {ticket.status}\n\n'
                f'Our team will get back to you soon.\n\n'
                f'Thank you,\nAI Support Team'
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[customer_email],
            fail_silently=True,
        )
    except Exception as e:
        print(f"Email sending failed: {e}")

    return Response({
        'message': 'Ticket created successfully',
        'ticket_id': str(ticket.id),
        'title': ticket.title,
        'status': ticket.status,
        'sentiment': ticket.sentiment,
        'category': ticket.category
    }, status=status.HTTP_201_CREATED)



@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_tickets(request):
    token_payload = request.auth.payload
    role = token_payload.get('role')
    email = token_payload.get('email')

    if role == 'customer':
        tickets = Ticket.objects(customer_email=email)
    else:
        tickets = Ticket.objects.all()

    # Filters (query params se aate hain)
    status_filter = request.GET.get('status')
    priority_filter = request.GET.get('priority')
    category_filter = request.GET.get('category')
    sentiment_filter = request.GET.get('sentiment')
    search_query = request.GET.get('search')

    if status_filter:
        tickets = tickets.filter(status=status_filter)
    if priority_filter:
        tickets = tickets.filter(priority=priority_filter)
    if category_filter:
        tickets = tickets.filter(category=category_filter)
    if sentiment_filter:
        tickets = tickets.filter(sentiment=sentiment_filter)
    if search_query:
        tickets = tickets.filter(title__icontains=search_query)

    result = []
    for t in tickets:
        result.append({
            'id': str(t.id),
            'title': t.title,
            'description': t.description,
            'status': t.status,
            'priority': t.priority,
            'category': t.category,
            'customer_email': t.customer_email,
            'sentiment': t.sentiment,
            'created_at': t.created_at.isoformat()
        })

    return Response(result, status=status.HTTP_200_OK)

@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def update_ticket(request, ticket_id):
    try:
        ticket = Ticket.objects.get(id=ticket_id)
    except Ticket.DoesNotExist:
        return Response({'error': 'Ticket not found'}, status=status.HTTP_404_NOT_FOUND)

    serializer = TicketUpdateSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    data = serializer.validated_data

    for key, value in data.items():
        setattr(ticket, key, value)

    ticket.updated_at = datetime.datetime.utcnow()
    ticket.save()

    return Response({'message': 'Ticket updated successfully'}, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def ticket_analytics(request):
    token_payload = request.auth.payload
    role = token_payload.get('role')
    email = token_payload.get('email')

    if role == 'customer':
        tickets = Ticket.objects(customer_email=email)
    else:
        tickets = Ticket.objects.all()

    total = tickets.count()

    # Status breakdown
    status_counts = {'open': 0, 'in_progress': 0, 'resolved': 0, 'closed': 0}
    for t in tickets:
        if t.status in status_counts:
            status_counts[t.status] += 1

    # Sentiment breakdown
    sentiment_counts = {'positive': 0, 'neutral': 0, 'negative': 0}
    for t in tickets:
        if t.sentiment in sentiment_counts:
            sentiment_counts[t.sentiment] += 1

    # Category breakdown
    category_counts = {'billing': 0, 'technical': 0, 'general': 0, 'account': 0}
    for t in tickets:
        if t.category in category_counts:
            category_counts[t.category] += 1

    # Priority breakdown
    priority_counts = {'low': 0, 'medium': 0, 'high': 0, 'urgent': 0}
    for t in tickets:
        if t.priority in priority_counts:
            priority_counts[t.priority] += 1

    return Response({
        'total': total,
        'status_breakdown': status_counts,
        'sentiment_breakdown': sentiment_counts,
        'category_breakdown': category_counts,
        'priority_breakdown': priority_counts,
    }, status=status.HTTP_200_OK)
    
    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_reply_suggestions(request, ticket_id):
    try:
        ticket = Ticket.objects.get(id=ticket_id)
    except Ticket.DoesNotExist:
        return Response({'error': 'Ticket not found'}, status=status.HTTP_404_NOT_FOUND)

    suggestions = suggest_replies(ticket.category, ticket.sentiment, ticket.priority)

    return Response({'suggestions': suggestions}, status=status.HTTP_200_OK)