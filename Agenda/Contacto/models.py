from django.db import models
from django.utils import timezone

# Create your models here.
class Contacto(models.Model):
    nombre = models.CharField(max_length = 70, blank = False, null =  False)
    email = models.EmailField(max_length = 100, blank = True, null = True)
    telefono = models.CharField(max_length = 15, blank = False, null = False)
    contenido = models.TextField(blank = True, null = True)
    favorito = models.BooleanField(default = False)
    created = models.DateTimeField(default = timezone.now)
