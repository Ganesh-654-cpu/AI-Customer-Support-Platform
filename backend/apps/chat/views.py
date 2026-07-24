from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import Message


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_messages(request, ticket_id):
    messages = Message.objects(ticket_id=ticket_id)

    result = []
    for m in messages:
        result.append({
            'id': str(m.id),
            'sender_email': m.sender_email,
            'sender_role': m.sender_role,
            'text': m.text,
            'created_at': m.created_at.isoformat()
        })

    return Response(result, status=status.HTTP_200_OK)