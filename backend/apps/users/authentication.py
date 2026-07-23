from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.models import TokenUser


class CustomJWTAuthentication(JWTAuthentication):
    def get_user(self, validated_token):
        # MongoDB user hai, Django ke default SQL User model se match nahi karega
        # Isliye seedha token ka data use karte hain, database query nahi karte
        return TokenUser(validated_token)