import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from .models import Message


class ChatConsumer(AsyncWebsocketConsumer):

    async def connect(self):
        self.ticket_id = self.scope['url_route']['kwargs']['ticket_id']
        self.room_group_name = f'chat_{self.ticket_id}'

        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):
        data = json.loads(text_data)
        message_text = data['message']
        sender_email = data['sender_email']
        sender_role = data['sender_role']

        # MongoDB me save karo
        await self.save_message(sender_email, sender_role, message_text)

        # Room ke sabhi connected users ko bhejo
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': message_text,
                'sender_email': sender_email,
                'sender_role': sender_role,
            }
        )

    async def chat_message(self, event):
        await self.send(text_data=json.dumps({
            'message': event['message'],
            'sender_email': event['sender_email'],
            'sender_role': event['sender_role'],
        }))

    @database_sync_to_async
    def save_message(self, sender_email, sender_role, text):
        Message(
            ticket_id=self.ticket_id,
            sender_email=sender_email,
            sender_role=sender_role,
            text=text
        ).save()