import requests
import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

OLLAMA_API_URL = "http://localhost:11434/api/generate"  # or cloud URL
API_KEY = "e8949b92a4474682ae13638f8d99fc0e.UoWxS5kg5r0pAZ35Buf2bCcK"

@csrf_exempt
def ask_ollama(request):
    if request.method == "POST":
        try:
            body = json.loads(request.body)
            prompt = body.get("text", "Hello from Django!")  # match React key
        except Exception:
            prompt = request.POST.get("text", "Hello from Django!")

        payload = {
            "model": "llama3.1",
            "prompt": prompt
        }

        headers = {
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json"
        }

        try:
            response = requests.post(OLLAMA_API_URL, json=payload, headers=headers)
            response.raise_for_status()
            result = response.json()
        except Exception as e:
            result = {
                "error": str(e),
                "response_text": response.text if 'response' in locals() else ""
            }

        return JsonResponse(result, safe=False)

    return JsonResponse({"error": "Only POST allowed"}, status=405)


@csrf_exempt
def home(request):
    return JsonResponse({"message": "Welcome to the Ollama API integration!"})
