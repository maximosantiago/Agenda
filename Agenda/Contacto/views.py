from django.shortcuts import render
from rest_framework.response import Response
from .serializers import ContactoSerializer
from .models import Contacto
from rest_framework.decorators import api_view

# Create your views here.

@api_view(["GET","POST" ,"DELETE", "PUT", "PATCH"])
def ver_agenda(request, pk=None):
    if request.method=="POST":
        form_serializers = ContactoSerializer(data = request.data)
        if form_serializers.is_valid():
            form_serializers.save()
            return Response(form_serializers.data, status=201)  # 201 Created

        else:
            return Response(form_serializers.errors, status=400)

    if request.method=="GET":

        if pk:
            try:
                
                contactos = Contacto.objects.get(id=pk)
            except Contacto.DoesNotExist:
                print("error")
                return Response({"error": "Contacto no encontrado"}, status=404)
            form_serializers = ContactoSerializer(contactos, many=False) #Many true indica que va a serializar masd e un objeto a la vez

        else:
            contactos = Contacto.objects.all()
            
            form_serializers = ContactoSerializer(contactos, many=True) #Many true indica que va a serializar masd e un objeto a la vez

        return Response(form_serializers.data, status=200)  # 200 OK
    
    if request.method =="DELETE" and pk:
        try:
            contacto_eliminar = Contacto.objects.get(id=pk)
            form_serializers = ContactoSerializer(contacto_eliminar) # esta linea que hace? 
            contacto_eliminar.delete()
            return Response(form_serializers.data, status=204)  # 204 No Content
        except Contacto.DoesNotExist:
            return Response({"error": "Contacto no encontrado"}, status=404)
        
    if request.method in ["PUT", "PATCH"] and pk:
        try: 
            contacto_editar = Contacto.objects.get(id=pk)
        except Contacto.DoesNotExist:
            return Response("Error: Instancia contacto no encontrado", status = 404)
        
        patch_update = request.method == "PATCH"
        form_serializers = ContactoSerializer(contacto_editar, data = request.data, partial = patch_update)

        if form_serializers.is_valid():
            form_serializers.save()
            return Response(form_serializers.data, status = 200)
        
        return Response(form_serializers.errors, status=400)
    