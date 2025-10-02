from django.contrib import admin
from django.urls import path
from . import views  # import your views.py correctly

urlpatterns = [
    path("", views.home, name="home"),
    path('admin/', admin.site.urls),
    path('ask_ollama/', views.ask_ollama, name='ask_ollama'),
]
