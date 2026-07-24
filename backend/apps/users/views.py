from rest_framework.decorators import api_view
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
    print("=== LOGIN VIEW CALLED ===", flush=True)
    serializer = UserLoginSerializer(data=request.data)
    
    if not serializer.is_valid():
        print("SERIALIZER INVALID:", serializer.errors, flush=True)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    data = serializer.validated_data
    print("LOOKING FOR EMAIL:", repr(data['email']), flush=True)
    
    try:
        user = User.objects.get(email=data['email'])
        print("USER FOUND:", user.email, flush=True)
    except User.DoesNotExist:
        print("USER NOT FOUND FOR:", repr(data['email']), flush=True)
        return Response({'error': 'Invalid email or password'}, status=status.HTTP_401_UNAUTHORIZED)
    
    password_matches = user.check_password(data['password'])
    print("PASSWORD MATCHES:", password_matches, flush=True)
    
    if not password_matches:
        return Response({'error': 'Invalid email or password'}, status=status.HTTP_401_UNAUTHORIZED)

    
    # Generate a fake user id for JWT (since MongoEngine doesn't use Django's auth User)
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