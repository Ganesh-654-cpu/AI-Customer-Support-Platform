from mongoengine import Document, StringField, DateTimeField
import datetime


class Message(Document):
    ticket_id = StringField(required=True)
    sender_email = StringField(required=True)
    sender_role = StringField(required=True)
    text = StringField(required=True)
    created_at = DateTimeField(default=datetime.datetime.utcnow)

    meta = {
        'collection': 'messages',
        'ordering': ['created_at']
    }

    def __str__(self):
        return f"{self.sender_email}: {self.text[:30]}"