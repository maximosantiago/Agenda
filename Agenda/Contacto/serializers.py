from .models import Contacto
from rest_framework import serializers

class ContactoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contacto
        fields = "__all__"

    def validate_telefono(self, value):

        if value and not value.isdigit():
            raise serializers.ValidationError("El telefono debe contener solo numeros")
        if len(value)<8 or len(value)>15:
            raise serializers.ValidationError("El telefono debe tener entre 8 y 15 caracteres")

        return value
        
        
