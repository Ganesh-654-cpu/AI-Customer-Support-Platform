from mongoengine import Document, StringField, EmailField, BooleanField, DateTimeField
import datetime
from django.contrib.auth.hashers import make_password, check_password


class User(Document):
    ROLE_CHOICES = ('customer', 'agent', 'admin')

    username = StringField(required=True, unique=True, max_length=50)
    email = EmailField(required=True, unique=True)
    password = StringField(required=True)
    role = StringField(required=True, choices=ROLE_CHOICES, default='customer')
    is_active = BooleanField(default=True)
    created_at = DateTimeField(default=datetime.datetime.utcnow)

    meta = {
        'collection': 'users'
    }

    def set_password(self, raw_password):
        self.password = make_password(raw_password)

    def check_password(self, raw_password):
        return check_password(raw_password, self.password)

    def __str__(self):
        return self.username