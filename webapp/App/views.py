from django.shortcuts import render
def home(request):
    return render(request,'home.html')

# Create your views here.
from django.shortcuts import render,request
from django.contrib sessions.models import sessions
from django.views.deorators.http import require_http_methods
from forms import signupForm,loginForm
from utils import save_user,get_user,verify_password,hash_password
@ require_http_methods(["GET"])
def home(request):
    context={
        'page_title:'Home';'is_logged_in':'
    }
