from django.urls import path
from . import views

urlpatterns = [
    path('messages/<str:ticket_id>/', views.get_messages, name='get_messages'),
]