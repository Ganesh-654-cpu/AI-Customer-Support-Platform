from rest_framework import serializers


class TicketCreateSerializer(serializers.Serializer):
    title = serializers.CharField(max_length=200)
    description = serializers.CharField()
    category = serializers.ChoiceField(
        choices=['billing', 'technical', 'general', 'account'],
        default='general'
    )
    priority = serializers.ChoiceField(
        choices=['low', 'medium', 'high', 'urgent'],
        default='medium'
    )


class TicketUpdateSerializer(serializers.Serializer):
    status = serializers.ChoiceField(
        choices=['open', 'in_progress', 'resolved', 'closed'],
        required=False
    )
    priority = serializers.ChoiceField(
        choices=['low', 'medium', 'high', 'urgent'],
        required=False
    )
    assigned_agent_email = serializers.EmailField(required=False)