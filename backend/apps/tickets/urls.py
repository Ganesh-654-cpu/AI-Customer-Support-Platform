from django.urls import path
from . import views

urlpatterns = [
    path('create/', views.create_ticket, name='create_ticket'),
    path('list/', views.list_tickets, name='list_tickets'),
    path('update/<str:ticket_id>/', views.update_ticket, name='update_ticket'),
    path('analytics/', views.ticket_analytics, name='ticket_analytics'),
    path('suggestions/<str:ticket_id>/', views.get_reply_suggestions, name='get_reply_suggestions'),
]