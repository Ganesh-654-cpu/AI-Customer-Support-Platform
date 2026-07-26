from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from mongoengine.errors import NotUniqueError

from .models import User
from .serializers import UserSignupSerializer, UserLoginSerializer


@api_view(['POST'])
def signup(request):
    serializer = UserSignupSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    data = serializer.validated_data

    try:
        user = User(
            username=data['username'],
            email=data['email'],
            role=data.get('role', 'customer')
        )
        user.set_password(data['password'])
        user.save()

        return Response({
            'message': 'User created successfully',
            'username': user.username,
            'email': user.email,
            'role': user.role
        }, status=status.HTTP_201_CREATED)

    except NotUniqueError:
        return Response({'error': 'Email or username already exists'}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def login(request):
    serializer = UserLoginSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    data = serializer.validated_data

    try:
        user = User.objects.get(email=data['email'])
    except User.DoesNotExist:
        return Response({'error': 'Invalid email or password'}, status=status.HTTP_401_UNAUTHORIZED)

    if not user.check_password(data['password']):
        return Response({'error': 'Invalid email or password'}, status=status.HTTP_401_UNAUTHORIZED)

    refresh = RefreshToken()
    refresh['user_id'] = str(user.id)
    refresh['email'] = user.email
    refresh['role'] = user.role

    return Response({
        'access': str(refresh.access_token),
        'refresh': str(refresh),
        'username': user.username,
        'email': user.email,
        'role': user.role
    }, status=status.HTTP_200_OK)


@api_view(['GET', 'PATCH'])
@permission_classes([IsAuthenticated])
def profile(request):
    token_payload = request.auth.payload
    email = token_payload.get('email')

    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        return Response({
            'username': user.username,
            'email': user.email,
            'role': user.role,
        }, status=status.HTTP_200_OK)

    new_username = request.data.get('username')
    new_password = request.data.get('password')

    if new_username:
        user.username = new_username

    if new_password:
        user.set_password(new_password)

    user.save()

    return Response({
        'message': 'Profile updated successfully',
        'username': user.username,
        'email': user.email,
        'role': user.role,
    }, status=status.HTTP_200_OK)