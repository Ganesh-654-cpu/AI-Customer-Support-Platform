from mongoengine import Document, StringField, DateTimeField, ReferenceField
import datetime
from apps.users.models import User


class Ticket(Document):
    STATUS_CHOICES = ('open', 'in_progress', 'resolved', 'closed')
    PRIORITY_CHOICES = ('low', 'medium', 'high', 'urgent')
    CATEGORY_CHOICES = ('billing', 'technical', 'general', 'account')

    title = StringField(required=True, max_length=200)
    description = StringField(required=True)
    status = StringField(choices=STATUS_CHOICES, default='open')
    priority = StringField(choices=PRIORITY_CHOICES, default='medium')
    category = StringField(choices=CATEGORY_CHOICES, default='general')

    customer_email = StringField(required=True)
    customer_username = StringField(required=True)

    assigned_agent_email = StringField(null=True)

    sentiment = StringField(null=True)  # AI se aayega baad me: positive/negative/neutral

    created_at = DateTimeField(default=datetime.datetime.utcnow)
    updated_at = DateTimeField(default=datetime.datetime.utcnow)

    meta = {
        'collection': 'tickets',
        'ordering': ['-created_at']
    }

    def __str__(self):
        return self.title