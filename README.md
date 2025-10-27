# 🚀 Sistema de Microservicios con Nginx Load Balancer

Este proyecto implementa un sistema de microservicios académico que incluye:
- **Microservicio create-comment**: Recibe comentarios de usuarios
- **Nginx Load Balancer**: Distribuye la carga entre múltiples instancias

## 📋 Arquitectura

```
Cliente → Nginx (Puerto 80) → Múltiples instancias create-comment (3000, 3002, 3003)
```

## 🛠️ Instalación y Uso

### Desarrollo (con nodemon y hot reload)

```bash
docker compose -f docker-compose.dev.yml up --build

docker compose -f docker-compose.dev.yml up -d --build

docker compose -f docker-compose.dev.yml logs -f

docker compose -f docker-compose.dev.yml down
```

### Producción

```bash
docker compose up --build

docker compose up -d --build

docker compose logs -f

docker compose down
```

## 🧪 Pruebas

### Usando curl:
```bash
curl -X POST http://localhost:8080/comments \
  -H "Content-Type: application/json" \
  -d '{"text": "Este es un comentario de prueba", "userId": 123}'

curl http://localhost:8080/comments

curl -X POST http://localhost/comments \
  -H "Content-Type: application/json" \
  -d '{"text": "Este es un comentario de prueba", "userId": 123}'

curl http://localhost/comments
```

### Usando Postman:
- **Desarrollo**: `http://localhost:8080`
- **Producción**: `http://localhost`
- **Endpoints**: `/comments` (POST/GET), `/health` (GET)

## 📊 Monitoreo

### Verificar estado de servicios:
```bash
docker compose ps

docker compose logs -f

docker compose logs -f create-comment-1
```

### Estadísticas de Nginx:
```bash
curl http://localhost:8080/nginx-status

curl http://localhost/nginx-status
```

## 🔧 Configuración

### Nginx (`nginx-config/nginx.conf`):
- **Puerto**: 80
- **Balanceo**: Round-robin
- **Backends**: localhost:3000, localhost:3002, localhost:3003

### Microservicio (`create-comment/`):
- **Puerto**: Configurable via `PORT` env var
- **Endpoints**: POST/GET `/comments`

## 🎯 Próximos Pasos

1. **Microservicio de Validación**: Crear servicio que se conecte con LLM
2. **Base de Datos**: Reemplazar almacenamiento en memoria
3. **Logging**: Implementar sistema de logs centralizado
4. **Métricas**: Agregar Prometheus/Grafana
5. **CI/CD**: Pipeline de despliegue automático

## 🐛 Troubleshooting

### Problemas comunes:

1. **Puerto ocupado**:
   ```bash
   sudo lsof -i :80
   sudo kill -9 <PID>
   ```

2. **Nginx no inicia**:
   ```bash
   sudo nginx -t 
   sudo systemctl status nginx
   ```

3. **Servicios no responden**:
   ```bash
   ./manage-services.sh status
   docker-compose ps
   ```
