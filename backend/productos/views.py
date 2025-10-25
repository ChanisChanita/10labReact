from django.http import JsonResponse

def listar_productos(request):
    productos = [
        {"codigo": 1, "descripcion": "Coca Cola", "precio": 2.33},
        {"codigo": 2, "descripcion": "Fanta", "precio": 1.70},
        {"codigo": 3, "descripcion": "Sprite", "precio": 1.90}
    ]
    return JsonResponse(productos, safe=False)
