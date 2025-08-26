from django.urls import path
from .views import ver_agenda
urlpatterns = [
    path("agenda/", ver_agenda, name="ver_agenda"),
    path("agenda/<int:pk>/", ver_agenda, name="ver_agenda"),
]